import { test } from "node:test"
import assert from "node:assert/strict"

import { getPublicVideoCapabilities } from "../lib/video/model.ts"
import { countSpeechCharacters, estimateSpeechCostMicros } from "../lib/audio/tts-model.ts"
import { quotaUnitsForCostMicros } from "../lib/model-pricing.ts"
import { buildEpisodeQuote } from "../lib/pricing/quote.ts"

const CAPABILITIES = getPublicVideoCapabilities({
  VIDEO_GENERATION_ENABLED: "1",
  MINIMAX_API_KEY: "test-key",
  MINIMAX_VIDEO_MODEL: "MiniMax-H3-Lite",
  MINIMAX_VIDEO_RESOLUTION: "768P",
})

const SHOTS = [
  { entityId: "shot-1", episode: 1, shot: 1, speaker: "陈默", dialogue: "成交。", params: { duration: 10 } },
  { entityId: "shot-2", episode: 1, shot: 2, speaker: "", dialogue: "", params: { duration: 10 } },
  { entityId: "shot-3", episode: 1, shot: 3, speaker: "沈星野", dialogue: "代码给我。", params: { duration: 10 } },
  { entityId: "shot-4", episode: 2, shot: 1, speaker: "陈默", dialogue: "下一集。", params: { duration: 10 } },
]

test("QUOTE-1 单集报价汇总首帧、视频、TTS 与渲染并可解释", () => {
  const quote = buildEpisodeQuote({
    projectId: "project-quote",
    episode: 1,
    shots: SHOTS,
    videoCapabilities: CAPABILITIES,
    tts: { enabled: true, pricePer1kCharsMicros: 600_000, model: "speech-02-hd" },
    generatedAt: 1_800_000_000_000,
  })

  assert.equal(quote.episode, 1)
  assert.equal(quote.shotCount, 3)
  const byId = new Map(quote.lines.map((line) => [line.id, line]))
  assert.equal(byId.get("first-frames")?.costMicros, 600_000)
  assert.equal(byId.get("first-frames")?.units, 6)
  assert.equal(byId.get("video")?.costMicros, 7_800_000)
  assert.equal(byId.get("video")?.units, quotaUnitsForCostMicros(2_600_000) * 3)
  const ttsCharacters =
    countSpeechCharacters("成交。") + countSpeechCharacters("代码给我。")
  const ttsCost = estimateSpeechCostMicros({
    characters: ttsCharacters,
    pricePer1kCharsMicros: 600_000,
  })
  assert.equal(byId.get("tts")?.costMicros, ttsCost)
  assert.equal(byId.get("render")?.units, 8)
  assert.equal(byId.get("render")?.costMicros, 800_000)
  assert.equal(quote.estimatedCostMicros, 600_000 + 7_800_000 + ttsCost + 800_000)
  assert.equal(quote.estimatedUnits, 6 + 78 + byId.get("tts")!.units + 8)
  assert.equal(quote.budgetUpperBoundMicros, Math.ceil(quote.estimatedCostMicros * 1.2))
  assert.equal(quote.lines.every((line) => line.available), true)
  assert.deepEqual(quote.warnings, [])
})

test("QUOTE-2 视频/TTS 未启用时不计价并明确 warning", () => {
  const quote = buildEpisodeQuote({
    projectId: "project-quote",
    episode: 1,
    shots: SHOTS,
    videoCapabilities: getPublicVideoCapabilities({ VIDEO_GENERATION_ENABLED: "0" }),
    tts: { enabled: false, pricePer1kCharsMicros: null },
    generatedAt: 1_800_000_000_000,
  })

  const byId = new Map(quote.lines.map((line) => [line.id, line]))
  assert.equal(byId.get("video")?.available, false)
  assert.equal(byId.get("video")?.costMicros, 0)
  assert.equal(byId.get("tts")?.available, false)
  assert.equal(byId.get("tts")?.costMicros, 0)
  assert.equal(quote.warnings.some((item) => item.includes("视频生成")), true)
  assert.equal(quote.warnings.some((item) => item.includes("语音生成")), true)
})

test("QUOTE-3 没有分镜时返回 0 报价与提示，不伪造成本", () => {
  const quote = buildEpisodeQuote({
    projectId: "project-quote",
    shots: [],
    videoCapabilities: CAPABILITIES,
    tts: { enabled: true, pricePer1kCharsMicros: 600_000 },
  })
  assert.equal(quote.shotCount, 0)
  assert.equal(quote.estimatedCostMicros, 0)
  assert.equal(quote.estimatedUnits, 0)
  assert.equal(quote.warnings.some((item) => item.includes("分镜")), true)
})
