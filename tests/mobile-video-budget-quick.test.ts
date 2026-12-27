import assert from "node:assert/strict"
import test from "node:test"

import { EMPTY_BRIEF } from "../lib/brief.ts"
import type { AgentState } from "../lib/agent/tools.ts"
import { runMobileAgentTurn } from "../lib/mobile-agent.ts"

function state(shotCount: number): AgentState {
  return {
    projectTitle: "雨夜快递",
    hasIdea: true,
    brief: EMPTY_BRIEF,
    judgments: [],
    decisions: [],
    canonIssues: [],
    episodes: [],
    completed: {
      characters: true,
      acts: true,
      episodes: true,
      visuals: true,
      scenes: true,
      shots: shotCount > 0,
    },
    shots: Array.from({ length: shotCount }, (_, index) => ({
      targetId: `shot-${index + 1}`,
      episode: 1,
      shot: index + 1,
      scene: "别墅门外",
      characters: ["苏婉"],
      missingRefFor: [],
      status: "todo",
      shotSize: "中景",
      camera: "固定",
      prompt: "rainy gate",
      action: "苏婉抬头",
      speaker: "",
      dialogue: "",
    })),
    expiredShots: 0,
    quota: { remaining: 280, limit: 300, projectsLeft: 20 },
  }
}

test("MOBILE-QUICK-BUDGET 视频预算快捷问题确定性生成真实预算卡且不调用模型", async () => {
  const previous = {
    VIDEO_GENERATION_ENABLED: process.env.VIDEO_GENERATION_ENABLED,
    MINIMAX_API_KEY: process.env.MINIMAX_API_KEY,
    MINIMAX_VIDEO_MODEL: process.env.MINIMAX_VIDEO_MODEL,
    MINIMAX_VIDEO_RESOLUTION: process.env.MINIMAX_VIDEO_RESOLUTION,
  }
  process.env.VIDEO_GENERATION_ENABLED = "1"
  process.env.MINIMAX_API_KEY = "quick-budget-test"
  process.env.MINIMAX_VIDEO_MODEL = "MiniMax-H3-Lite"
  process.env.MINIMAX_VIDEO_RESOLUTION = "768P"
  try {
    let modelCalls = 0
    let charges = 0
    const result = await runMobileAgentTurn(
      { prompt: "算两镜视频预算", state: state(5) },
      {
        callModel: async () => {
          modelCalls += 1
          return { reply: "不应该调用模型" }
        },
        charge: () => {
          charges += 1
        },
      },
    )
    assert.equal(modelCalls, 0)
    assert.equal(charges, 0)
    assert.equal(result.modelCalls, 0)
    assert.deepEqual(result.toolNames, ["propose_video_plan"])
    const card = result.cards[0]
    assert.equal(card?.kind, "video-plan")
    if (card?.kind !== "video-plan") return
    assert.deepEqual(card.shotIds, ["shot-1", "shot-2"])
    assert.equal(card.shotCount, 2)
    assert.equal(card.model, "MiniMax-H3-Lite")
    assert.equal(card.resolution, "768P")
    assert.equal(card.durationSeconds, 5)
    assert.equal(card.estimatedCostMicros, 2_600_000)
    assert.equal(card.budgetLimitMicros, 3_120_000)
    assert.match(result.reply, /¥2\.60/)
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  }
})

test("MOBILE-QUICK-BUDGET 没有分镜时明确说明，不伪造预算卡", async () => {
  const result = await runMobileAgentTurn(
    { prompt: "算两镜视频预算", state: state(0) },
    {
      callModel: async () => ({ reply: "不应该调用模型" }),
      charge: () => undefined,
    },
  )
  assert.equal(result.cards.length, 0)
  assert.match(result.reply, /还没有分镜/)
})
