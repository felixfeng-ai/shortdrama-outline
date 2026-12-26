import { test } from "node:test"
import assert from "node:assert/strict"

import { openDb } from "../lib/assets/db.ts"
import { createProject, createSnapshot } from "../lib/assets/repo.ts"
import {
  completeGenerationTask,
  getGenerationTask,
  saveGeneratedAsset,
} from "../lib/generation/repo.ts"
import {
  enqueueImageBatch,
  getImageBatchState,
  retryFailedImageBatch,
  retryFailedImageTask,
} from "../lib/generation/image-batch.ts"
import { runImageQueueTick } from "../lib/generation/image-queue.ts"

const OWNER = `anon_${"r".repeat(48)}`
const LOOK = { palette: "", light: "", lens: "", banned: "" }

function setup() {
  const db = openDb(":memory:")
  const project = createProject(db, "重试状态机", OWNER)
  createSnapshot(db, {
    projectId: project.id,
    kind: "visualPlaces",
    payload: [
      { id: "place-a", name: "码头", entityId: "place-a" },
      { id: "place-b", name: "仓库", entityId: "place-b" },
    ],
  })
  const batch = enqueueImageBatch(db, {
    projectId: project.id,
    identity: OWNER,
    targets: [{
      key: "place-a",
      name: "码头",
      targetType: "place",
      targetId: "place-a",
      prompt: "empty dock",
      aspect: "landscape",
    }],
    look: LOOK,
    idempotencyKey: `retry-state-${Math.random()}`,
  })
  return { db, project, batch }
}

async function succeed(db: ReturnType<typeof openDb>, task: ReturnType<typeof getGenerationTask> & {}) {
  const asset = saveGeneratedAsset(db, {
    taskId: task.id,
    projectId: task.projectId,
    targetType: task.targetType,
    targetId: task.targetId,
    storageKey: `${task.id}.png`,
    mime: "image/png",
    bytes: 1,
    providerId: "aliyun",
    model: "test-image",
    prompt: task.prompt,
  })
  completeGenerationTask(db, task.id, asset.id)
}

test("IMAGE-RETRY-1 批次失败后 retry-failed 会恢复批次状态并可被 Worker 重新领取", async () => {
  const previous = process.env.UNLIMITED_QUOTA_ACCOUNTS
  process.env.UNLIMITED_QUOTA_ACCOUNTS = OWNER
  const { db, project, batch } = setup()
  try {
    await runImageQueueTick(db, {
      concurrency: 1,
      runner: async () => {
        throw Object.assign(new Error("内容审核未通过"), { status: 422 })
      },
    })
    const failed = getImageBatchState(db, batch.batch.id, project.id)
    assert.equal(failed.batch.status, "failed")
    assert.equal(failed.counts.failed, 1)

    const retried = retryFailedImageBatch(db, batch.batch.id, OWNER, project.id)
    assert.equal(retried.batch.status, "confirmed")
    assert.equal(retried.batch.finishedAt, null)
    assert.equal(retried.counts.queued, 1)
    assert.equal(getGenerationTask(db, retried.items[0].taskId)?.attempt, 1)

    const claimed = await runImageQueueTick(db, {
      concurrency: 1,
      runner: async (dbRef, task) => {
        await succeed(dbRef, task)
      },
    })
    assert.equal(claimed, 1)
    const done = getImageBatchState(db, batch.batch.id, project.id)
    assert.equal(done.batch.status, "completed")
    assert.equal(done.counts.succeeded, 1)
  } finally {
    db.close()
    if (previous === undefined) delete process.env.UNLIMITED_QUOTA_ACCOUNTS
    else process.env.UNLIMITED_QUOTA_ACCOUNTS = previous
  }
})

test("IMAGE-RETRY-2 单任务 retry-task 同样恢复批次状态，不再让任务卡在 stopped 批次", async () => {
  const previous = process.env.UNLIMITED_QUOTA_ACCOUNTS
  process.env.UNLIMITED_QUOTA_ACCOUNTS = OWNER
  const { db, project, batch } = setup()
  try {
    await runImageQueueTick(db, {
      concurrency: 1,
      runner: async () => {
        throw Object.assign(new Error("内容审核未通过"), { status: 422 })
      },
    })
    const retried = retryFailedImageTask(db, batch.batch.id, OWNER, "place-a", project.id)
    assert.equal(retried.batch.status, "confirmed")
    assert.equal(retried.batch.finishedAt, null)
    assert.equal(retried.counts.queued, 1)

    const claimed = await runImageQueueTick(db, {
      concurrency: 1,
      runner: async (dbRef, task) => {
        await succeed(dbRef, task)
      },
    })
    assert.equal(claimed, 1)
    assert.equal(getImageBatchState(db, batch.batch.id, project.id).batch.status, "completed")
  } finally {
    db.close()
    if (previous === undefined) delete process.env.UNLIMITED_QUOTA_ACCOUNTS
    else process.env.UNLIMITED_QUOTA_ACCOUNTS = previous
  }
})

test("IMAGE-RETRY-3 供应商文本限流会识别为 rate limit 并触发队列级冷却", async () => {
  const previous = process.env.UNLIMITED_QUOTA_ACCOUNTS
  process.env.UNLIMITED_QUOTA_ACCOUNTS = OWNER
  const db = openDb(":memory:")
  const now = 1_800_000_000_000
  try {
    const project = createProject(db, "限流冷却", OWNER)
    createSnapshot(db, {
      projectId: project.id,
      kind: "visualPlaces",
      payload: [
        { id: "place-a", name: "码头", entityId: "place-a" },
        { id: "place-b", name: "仓库", entityId: "place-b" },
      ],
    })
    const queued = enqueueImageBatch(db, {
      projectId: project.id,
      identity: OWNER,
      targets: [
        { key: "place-a", name: "码头", targetType: "place", targetId: "place-a", prompt: "dock", aspect: "landscape" },
        { key: "place-b", name: "仓库", targetType: "place", targetId: "place-b", prompt: "warehouse", aspect: "landscape" },
      ],
      look: LOOK,
      idempotencyKey: "rate-limit-cooldown",
    })
    const firstTaskId = queued.items[0].taskId
    let calls = 0
    await runImageQueueTick(db, {
      concurrency: 1,
      now,
      runner: async () => {
        calls += 1
        throw new Error("通义万相请求失败：Requests rate limit exceeded, please try again later")
      },
    })
    assert.equal(calls, 1)
    const retried = getGenerationTask(db, firstTaskId)
    assert.equal(retried?.status, "queued")
    assert.equal(retried?.attempt, 2)
    assert.ok((retried?.nextPollAt ?? 0) >= now + 60_000)

    const duringCooldown = await runImageQueueTick(db, {
      concurrency: 1,
      now: now + 10_000,
      runner: async (dbRef, task) => {
        await succeed(dbRef, task)
      },
    })
    assert.equal(duringCooldown, 0)

    const afterCooldown = await runImageQueueTick(db, {
      concurrency: 1,
      now: now + 61_000,
      runner: async (dbRef, task) => {
        await succeed(dbRef, task)
      },
    })
    assert.equal(afterCooldown, 1)
    assert.equal(getGenerationTask(db, firstTaskId)?.status, "succeeded")
  } finally {
    db.close()
    if (previous === undefined) delete process.env.UNLIMITED_QUOTA_ACCOUNTS
    else process.env.UNLIMITED_QUOTA_ACCOUNTS = previous
  }
})
