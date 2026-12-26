import { test } from "node:test"
import assert from "node:assert/strict"

import { openDb } from "../lib/assets/db.ts"
import { createProject } from "../lib/assets/repo.ts"
import {
  completeGenerationTask,
  createGenerationBatch,
  createGenerationTask,
  getGenerationBatch,
  getGenerationTask,
} from "../lib/generation/repo.ts"
import { resolveVideoActualCost } from "../lib/video/actual-cost.ts"

test("ACTUAL-COST-1 优先使用供应商 usage.output_seconds 计算实际成本", () => {
  const result = resolveVideoActualCost({
    model: "MiniMax-H3-Lite",
    requestedResolution: "768P",
    requestedDuration: 5,
    actualResolution: "768P",
    actualDurationSeconds: 6,
    usage: { output_seconds: 6 },
    estimatedCostMicros: 1_300_000,
  })

  assert.equal(result.actualCostMicros, 1_560_000)
  assert.equal(result.billableSeconds, 6)
  assert.equal(result.resolution, "768P")
  assert.equal(result.source, "provider_usage")
})

test("ACTUAL-COST-2 usage 缺失时依次使用实际时长、请求时长与预估成本", () => {
  const fromDuration = resolveVideoActualCost({
    model: "MiniMax-H3-Lite",
    requestedResolution: "768P",
    requestedDuration: 5,
    actualDurationSeconds: 4,
    usage: {},
    estimatedCostMicros: 1_300_000,
  })
  assert.equal(fromDuration.actualCostMicros, 1_040_000)
  assert.equal(fromDuration.source, "provider_duration")

  const fromRequested = resolveVideoActualCost({
    model: "MiniMax-H3-Lite",
    requestedResolution: "768P",
    requestedDuration: 5,
    actualDurationSeconds: null,
    usage: null,
    estimatedCostMicros: 1_300_000,
  })
  assert.equal(fromRequested.actualCostMicros, 1_300_000)
  assert.equal(fromRequested.source, "requested_duration")
})

test("ACTUAL-COST-3 实际分辨率或时长异常时回退到请求口径与预估成本", () => {
  const fallbackResolution = resolveVideoActualCost({
    model: "MiniMax-H3-Lite",
    requestedResolution: "768P",
    requestedDuration: 5,
    actualResolution: "4K",
    usage: { output_seconds: "5" },
    estimatedCostMicros: 1_300_000,
  })
  assert.equal(fallbackResolution.actualCostMicros, 1_300_000)
  assert.equal(fallbackResolution.resolution, "768P")
  assert.equal(fallbackResolution.source, "provider_usage")

  const fallbackEstimate = resolveVideoActualCost({
    model: "MiniMax-H3-Lite",
    requestedResolution: "768P",
    requestedDuration: 5,
    actualDurationSeconds: 99,
    estimatedCostMicros: 1_300_000,
  })
  assert.equal(fallbackEstimate.actualCostMicros, 1_300_000)
  assert.equal(fallbackEstimate.source, "estimated_fallback")
})

test("ACTUAL-COST-4 完成任务时写回实际成本并同步批次汇总", () => {
  const db = openDb(":memory:")
  const project = createProject(db, "实际成本账本", "owner-cost")
  const batch = createGenerationBatch(db, {
    projectId: project.id,
    episode: 1,
    scope: { shotIds: ["shot-cost-1"] },
    budgetLimitMicros: 5_000_000,
    mediaKind: "video",
  })
  const task = createGenerationTask(db, {
    projectId: project.id,
    targetType: "shot",
    targetId: "shot-cost-1",
    providerId: "minimax",
    model: "MiniMax-H3-Lite",
    prompt: "actual cost",
    mediaKind: "video",
    batchId: batch.id,
    estimatedCostMicros: 1_300_000,
  })

  const completed = completeGenerationTask(db, task.id, "asset-cost-1", {
    actualCostMicros: 1_560_000,
  })

  assert.equal(completed.actualCostMicros, 1_560_000)
  assert.equal(getGenerationTask(db, task.id)?.actualCostMicros, 1_560_000)
  assert.equal(getGenerationBatch(db, batch.id)?.actualCostMicros, 1_560_000)

  const fallbackTask = createGenerationTask(db, {
    projectId: project.id,
    targetType: "shot",
    targetId: "shot-cost-2",
    providerId: "minimax",
    model: "MiniMax-H3-Lite",
    prompt: "fallback cost",
    mediaKind: "video",
    batchId: batch.id,
    estimatedCostMicros: 2_600_000,
  })
  const fallbackCompleted = completeGenerationTask(db, fallbackTask.id, "asset-cost-2")
  assert.equal(fallbackCompleted.actualCostMicros, 2_600_000)
  assert.equal(getGenerationBatch(db, batch.id)?.actualCostMicros, 4_160_000)
})
