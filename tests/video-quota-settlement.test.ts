import { test } from "node:test"
import assert from "node:assert/strict"

import { openDb } from "../lib/assets/db.ts"
import { createProject } from "../lib/assets/repo.ts"
import {
  completeGenerationTask,
  createGenerationTask,
  failGenerationTask,
  markGenerationTaskRunning,
} from "../lib/generation/repo.ts"
import { getQuota, reserveQuota } from "../lib/quota.ts"

test("VIDEO-QUOTA-1 异步视频运行中保留预扣，失败释放，成功才结算", () => {
  const db = openDb(":memory:")
  const project = createProject(db, "视频额度结算", "owner-video-quota")

  const failedHold = reserveQuota(db, "owner-video-quota", "video", {
    requestId: "video-hold-failed",
    units: 3,
  })
  const failedTask = createGenerationTask(db, {
    projectId: project.id,
    targetType: "shot",
    targetId: "shot-video-failed",
    providerId: "minimax",
    model: "MiniMax-H3-Lite",
    prompt: "failed video",
    mediaKind: "video",
    quotaReservationId: failedHold.id,
    quotaUnits: 3,
  })
  markGenerationTaskRunning(db, failedTask.id, { settleQuota: false })
  const failedReservation = db.prepare(
    "SELECT status FROM usage_reservations WHERE id = ?",
  ).get(failedHold.id) as { status: string }
  assert.equal(failedReservation.status, "reserved")

  failGenerationTask(db, failedTask.id, "provider failed")
  const released = db.prepare(
    "SELECT status FROM usage_reservations WHERE id = ?",
  ).get(failedHold.id) as { status: string }
  assert.equal(released.status, "released")
  assert.equal(getQuota(db, "owner-video-quota").used, 0)

  const successHold = reserveQuota(db, "owner-video-quota", "video", {
    requestId: "video-hold-success",
    units: 3,
  })
  const successTask = createGenerationTask(db, {
    projectId: project.id,
    targetType: "shot",
    targetId: "shot-video-success",
    providerId: "minimax",
    model: "MiniMax-H3-Lite",
    prompt: "success video",
    mediaKind: "video",
    quotaReservationId: successHold.id,
    quotaUnits: 3,
  })
  markGenerationTaskRunning(db, successTask.id, { settleQuota: false })
  completeGenerationTask(db, successTask.id, "video-asset-success")
  const settled = db.prepare(
    "SELECT status, settled_units FROM usage_reservations WHERE id = ?",
  ).get(successHold.id) as { status: string; settled_units: number }
  assert.equal(settled.status, "settled")
  assert.equal(settled.settled_units, 3)
  assert.equal(getQuota(db, "owner-video-quota").used, 3)
})
