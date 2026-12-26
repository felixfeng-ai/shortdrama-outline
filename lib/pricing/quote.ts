import {
  countSpeechCharacters,
  estimateSpeechCostMicros,
} from "../audio/tts-model.ts"
import {
  IMAGE_GENERATION_UNITS,
  QUOTA_PRICING_VERSION,
  QUOTA_UNIT_MICROS,
  RENDER_UNITS,
  quotaUnitsForCostMicros,
} from "../model-pricing.ts"
import {
  estimateVideoSelectionCost,
  resolveVideoSelection,
  videoPricePerSecond,
} from "../video/catalog.ts"
import type { PublicVideoCapabilities } from "../video/model.ts"

export const QUOTE_VERSION = "quote-v1"

export interface QuoteShot {
  entityId?: string
  id?: string
  episode?: number
  shot?: number
  speaker?: string
  dialogue?: string
  params?: { duration?: number }
}

export interface QuoteTtsConfig {
  enabled: boolean
  pricePer1kCharsMicros: number | null
  model?: string | null
}

export interface EpisodeQuoteInput {
  projectId: string
  episode?: number | null
  shots: QuoteShot[]
  videoCapabilities: PublicVideoCapabilities
  videoModel?: string
  videoResolution?: string
  tts: QuoteTtsConfig
  generatedAt?: number
}

export type QuoteLineId = "first-frames" | "video" | "tts" | "render"
export type QuoteLineCategory = "image" | "video" | "tts" | "render"

export interface QuoteLine {
  id: QuoteLineId
  category: QuoteLineCategory
  label: string
  quantity: number
  unitLabel: string
  unitCostMicros: number | null
  costMicros: number
  units: number
  available: boolean
  detail: string
}

export interface EpisodeQuote {
  quoteVersion: string
  pricingVersion: string
  generatedAt: number
  projectId: string
  episode: number | null
  shotCount: number
  videoModel: string
  videoResolution: string
  ttsModel: string | null
  lines: QuoteLine[]
  estimatedCostMicros: number
  estimatedUnits: number
  budgetUpperBoundMicros: number
  warnings: string[]
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

function positiveDuration(value: unknown): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 10
}

/**
 * 报价是用户点击付费生成前的统一口径，不创建任务、不扣额度、不猜测供应商返回。
 * 不可用能力明确标为 available=false 且成本为 0；总价只汇总可用项，
 * 同时给出 20% 重试余量作为预算上限，实际支出仍以任务账本为准。
 */
export function buildEpisodeQuote(input: EpisodeQuoteInput): EpisodeQuote {
  const allShots = (Array.isArray(input.shots) ? input.shots : [])
    .filter((shot): shot is QuoteShot => Boolean(shot) && typeof shot === "object")
  const episode = Number.isInteger(input.episode) && Number(input.episode) > 0
    ? Number(input.episode)
    : null
  const shots = episode === null
    ? allShots
    : allShots.filter((shot) => Math.floor(Number(shot.episode)) === episode)
  const warnings: string[] = []
  if (shots.length === 0) {
    warnings.push("还没有分镜，暂时无法生成报价")
  }

  const selection = resolveVideoSelection(
    input.videoCapabilities,
    input.videoModel,
    input.videoResolution,
  )
  const videoPrice = videoPricePerSecond(
    input.videoCapabilities,
    selection.model,
    selection.resolution,
  )
  let videoCostMicros = 0
  let videoUnits = 0
  let videoSeconds = 0
  let unsupportedVideoShots = 0
  if (input.videoCapabilities.enabled) {
    for (const shot of shots) {
      const duration = positiveDuration(shot.params?.duration)
      const cost = estimateVideoSelectionCost(
        input.videoCapabilities,
        selection.model,
        selection.resolution,
        duration,
      )
      if (cost === null) {
        unsupportedVideoShots += 1
        continue
      }
      videoSeconds += duration
      videoCostMicros += cost
      videoUnits += quotaUnitsForCostMicros(cost)
    }
    if (unsupportedVideoShots > 0) {
      warnings.push(`有 ${unsupportedVideoShots} 个镜头时长不在当前视频模型支持范围内`)
    }
  } else {
    warnings.push("视频生成未启用，报价未包含视频费用")
  }

  const dialogueShots = shots.filter((shot) =>
    Boolean(text(shot.dialogue) && text(shot.speaker))
  )
  const speechCharacters = dialogueShots.reduce(
    (sum, shot) => sum + countSpeechCharacters(text(shot.dialogue)),
    0,
  )
  const ttsPrice = Number(input.tts.pricePer1kCharsMicros)
  const ttsEnabled = input.tts.enabled
    && Number.isSafeInteger(ttsPrice)
    && ttsPrice > 0
  const ttsCostMicros = ttsEnabled && speechCharacters > 0
    ? estimateSpeechCostMicros({
        characters: speechCharacters,
        pricePer1kCharsMicros: ttsPrice,
      })
    : 0
  const ttsUnits = ttsCostMicros > 0 ? quotaUnitsForCostMicros(ttsCostMicros) : 0
  if (!ttsEnabled) {
    warnings.push("语音生成未启用或未配置价格，报价未包含对白配音费用")
  }

  const firstFrameUnits = shots.length > 0 ? shots.length * IMAGE_GENERATION_UNITS : 0
  const firstFrameCostMicros = firstFrameUnits * QUOTA_UNIT_MICROS
  const renderUnits = shots.length > 0 ? RENDER_UNITS : 0
  const renderCostMicros = renderUnits * QUOTA_UNIT_MICROS

  const lines: QuoteLine[] = [
    {
      id: "first-frames",
      category: "image",
      label: "镜头首帧图",
      quantity: shots.length,
      unitLabel: "张",
      unitCostMicros: IMAGE_GENERATION_UNITS * QUOTA_UNIT_MICROS,
      costMicros: firstFrameCostMicros,
      units: firstFrameUnits,
      available: shots.length > 0,
      detail: `${shots.length} 张首帧 · 每张 ${IMAGE_GENERATION_UNITS} 额度`,
    },
    {
      id: "video",
      category: "video",
      label: "镜头视频",
      quantity: videoSeconds,
      unitLabel: "秒",
      unitCostMicros: videoPrice === null ? null : Math.round(videoPrice * 1_000_000),
      costMicros: input.videoCapabilities.enabled && unsupportedVideoShots === 0
        ? videoCostMicros
        : 0,
      units: input.videoCapabilities.enabled && unsupportedVideoShots === 0
        ? videoUnits
        : 0,
      available: input.videoCapabilities.enabled
        && shots.length > 0
        && unsupportedVideoShots === 0,
      detail: `${shots.length} 镜 · ${videoSeconds} 秒 · ${selection.model} / ${selection.resolution}`,
    },
    {
      id: "tts",
      category: "tts",
      label: "对白配音",
      quantity: speechCharacters,
      unitLabel: "字符",
      unitCostMicros: ttsEnabled ? Math.round(ttsPrice / 1000) : null,
      costMicros: ttsCostMicros,
      units: ttsUnits,
      available: ttsEnabled,
      detail: `${dialogueShots.length} 句 · ${speechCharacters} 字符${input.tts.model ? ` · ${input.tts.model}` : ""}`,
    },
    {
      id: "render",
      category: "render",
      label: "成片渲染与交付",
      quantity: shots.length > 0 ? 1 : 0,
      unitLabel: "集",
      unitCostMicros: RENDER_UNITS * QUOTA_UNIT_MICROS,
      costMicros: renderCostMicros,
      units: renderUnits,
      available: shots.length > 0,
      detail: "单集 FFmpeg 成片、字幕、封面与交付包处理",
    },
  ]

  const estimatedCostMicros = lines
    .filter((line) => line.available)
    .reduce((sum, line) => sum + line.costMicros, 0)
  const estimatedUnits = lines
    .filter((line) => line.available)
    .reduce((sum, line) => sum + line.units, 0)

  return {
    quoteVersion: QUOTE_VERSION,
    pricingVersion: QUOTA_PRICING_VERSION,
    generatedAt: input.generatedAt ?? Date.now(),
    projectId: input.projectId,
    episode,
    shotCount: shots.length,
    videoModel: selection.model,
    videoResolution: selection.resolution,
    ttsModel: ttsEnabled ? input.tts.model || "speech-02-hd" : null,
    lines,
    estimatedCostMicros,
    estimatedUnits,
    budgetUpperBoundMicros: Math.ceil(estimatedCostMicros * 1.2),
    warnings,
  }
}
