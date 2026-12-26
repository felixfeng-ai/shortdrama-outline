import { estimateVideoCostMicros } from "./model.ts"

export type VideoActualCostSource =
  | "provider_usage"
  | "provider_duration"
  | "requested_duration"
  | "estimated_fallback"

export interface VideoActualCostInput {
  model: string
  requestedResolution: string
  requestedDuration: number
  actualResolution?: string | null
  actualDurationSeconds?: number | null
  usage?: Record<string, unknown> | null
  estimatedCostMicros?: number | null
}

export interface VideoActualCostResult {
  actualCostMicros: number
  billableSeconds: number
  resolution: string
  source: VideoActualCostSource
}

const USAGE_SECONDS_KEYS = ["output_seconds", "video_seconds", "duration_seconds"] as const

function positiveNumber(value: unknown): number | null {
  if (typeof value === "number") {
    return Number.isFinite(value) && value > 0 ? value : null
  }
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value)
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null
  }
  return null
}

function usageSeconds(usage: Record<string, unknown> | null | undefined): number | null {
  if (!usage) return null
  for (const key of USAGE_SECONDS_KEYS) {
    const seconds = positiveNumber(usage[key])
    if (seconds !== null) return seconds
  }
  return null
}

/**
 * 真实付费验收需要把「用户预估」与「供应商实际计费」分开。
 *
 * 计算优先级固定为 usage → 实际时长 → 请求时长 → 预估成本：
 * 供应商只要返回了 usage，就按真实秒数计费；缺失时用可验证的返回时长；
 * 返回的分辨率或时长超出模型能力时不猜测价格，回退到提交时的预估成本，
 * 确保账本永远有数，同时不把异常返回值静默算成更便宜的价格。
 */
export function resolveVideoActualCost(input: VideoActualCostInput): VideoActualCostResult {
  const fromUsage = usageSeconds(input.usage)
  const actualDuration = positiveNumber(input.actualDurationSeconds)
  const requestedDuration = positiveNumber(input.requestedDuration) ?? 5

  const source: VideoActualCostSource = fromUsage !== null
    ? "provider_usage"
    : actualDuration !== null
      ? "provider_duration"
      : "requested_duration"
  const rawSeconds = fromUsage ?? actualDuration ?? requestedDuration
  const billableSeconds = Math.max(1, Math.round(rawSeconds))

  const resolutionCandidates = [
    typeof input.actualResolution === "string" ? input.actualResolution.trim() : "",
    input.requestedResolution.trim(),
  ].filter(Boolean)

  for (const resolution of resolutionCandidates) {
    try {
      const actualCostMicros = estimateVideoCostMicros({
        model: input.model,
        resolution,
        duration: billableSeconds,
      })
      if (actualCostMicros > 0) {
        return { actualCostMicros, billableSeconds, resolution, source }
      }
    } catch {
      // 供应商返回值或模型配置不匹配时继续尝试下一个可用口径。
    }
  }

  const estimated = Math.max(0, Math.floor(input.estimatedCostMicros ?? 0))
  return {
    actualCostMicros: estimated,
    billableSeconds,
    resolution: input.requestedResolution.trim() || resolutionCandidates[0] || "",
    source: estimated > 0 ? "estimated_fallback" : source,
  }
}
