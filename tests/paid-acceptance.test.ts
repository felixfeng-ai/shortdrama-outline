import { test } from "node:test"
import assert from "node:assert/strict"

import {
  PaidAcceptanceConfigError,
  formatPaidAcceptanceMarkdown,
  readPaidAcceptanceConfig,
  runPaidAcceptance,
} from "../lib/ops/paid-acceptance.ts"

const PROD_ENV = {
  PAID_ACCEPTANCE: "1",
  PAID_ACCEPTANCE_BASE_URL: "https://veyatv.com",
  PAID_ACCEPTANCE_PROJECT_ID: "project-paid-001",
  PAID_ACCEPTANCE_MAX_YUAN: "80",
  PAID_ACCEPTANCE_BEARER_TOKEN: "cj1.test-token",
}

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json" },
  })
}

function acceptanceFetch(options: {
  healthOk?: boolean
  tasks?: Array<Record<string, unknown>>
  packages?: Array<Record<string, unknown>>
} = {}) {
  const requests: Array<{ url: string; method: string }> = []
  const fetchImpl = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input)
    requests.push({ url, method: init?.method ?? "GET" })
    if (url.endsWith("/api/health")) {
      return jsonResponse({ ok: options.healthOk !== false, checks: { db: true } })
    }
    if (url.endsWith("/api/quota")) {
      return jsonResponse({
        success: true,
        data: { used: 12, limit: 300, remaining: 288, unused: 0, globalUsed: 12, globalLimit: 1000, unlimited: false },
      })
    }
    if (url.includes("/api/video/generations?")) {
      return jsonResponse({
        success: true,
        data: {
          tasks: options.tasks ?? [{
            id: "video-task-1",
            providerId: "minimax",
            model: "MiniMax-H3-Lite",
            status: "succeeded",
            estimatedCostMicros: 1_300_000,
            actualCostMicros: 1_300_000,
            error: null,
          }],
          assets: [],
          batches: [],
        },
      })
    }
    if (url.includes("/api/video/delivery-packages?")) {
      return jsonResponse({
        success: true,
        data: {
          packages: options.packages ?? [{
            id: "pkg-1",
            title: "第 1 集",
            scope: "episode",
            status: "ready",
            items: [{ id: "item-1", status: "ready" }],
          }],
        },
      })
    }
    throw new Error(`unexpected request ${url}`)
  }) as typeof fetch
  return { fetchImpl, requests }
}

test("ACCEPT-1 付费验收必须显式开启并限制预算与鉴权", () => {
  assert.throws(
    () => readPaidAcceptanceConfig({}),
    (error) => error instanceof PaidAcceptanceConfigError && /PAID_ACCEPTANCE=1/.test(error.message),
  )
  assert.throws(
    () => readPaidAcceptanceConfig({ ...PROD_ENV, PAID_ACCEPTANCE_BASE_URL: "http://127.0.0.1:3000" }),
    /本机地址/,
  )
  assert.doesNotThrow(() => readPaidAcceptanceConfig({
    ...PROD_ENV,
    PAID_ACCEPTANCE_BASE_URL: "http://127.0.0.1:3000",
    PAID_ACCEPTANCE_ALLOW_LOCAL: "1",
    PAID_ACCEPTANCE_BEARER_TOKEN: "",
  }))
  assert.throws(
    () => readPaidAcceptanceConfig({ ...PROD_ENV, PAID_ACCEPTANCE_BEARER_TOKEN: "" }),
    /PAID_ACCEPTANCE_COOKIE|PAID_ACCEPTANCE_BEARER_TOKEN/,
  )
  assert.throws(
    () => readPaidAcceptanceConfig({ ...PROD_ENV, PAID_ACCEPTANCE_MAX_YUAN: "0" }),
    /PAID_ACCEPTANCE_MAX_YUAN/,
  )
  assert.throws(
    () => readPaidAcceptanceConfig({ ...PROD_ENV, PAID_ACCEPTANCE_MAX_YUAN: "501" }),
    /500/,
  )
  const config = readPaidAcceptanceConfig(PROD_ENV)
  assert.equal(config.baseUrl, "https://veyatv.com")
  assert.equal(config.maxBudgetMicros, 80_000_000)
  assert.equal(config.authHeaders.Authorization, "Bearer cj1.test-token")
  assert.equal(JSON.stringify(config).includes("cj1.test-token"), true)
})

test("ACCEPT-2 真实完成单集时生成通过报告且只做只读查询", async () => {
  const config = readPaidAcceptanceConfig(PROD_ENV)
  const { fetchImpl, requests } = acceptanceFetch()
  const report = await runPaidAcceptance(config, { fetchImpl, now: 1_800_000_000_000 })

  assert.equal(report.passed, true)
  assert.deepEqual(report.blockers, [])
  assert.equal(report.summary.videoTasks.total, 1)
  assert.equal(report.summary.videoTasks.succeeded, 1)
  assert.equal(report.summary.videoTasks.failureRate, 0)
  assert.equal(report.summary.cost.estimatedCostMicros, 1_300_000)
  assert.equal(report.summary.cost.actualCostMicros, 1_300_000)
  assert.equal(report.summary.delivery.readyPackages, 1)
  assert.equal(requests.every((item) => item.method === "GET"), true)
  assert.equal(requests.length, 4)
})

test("ACCEPT-3 mock 供应商、失败任务、无成本、超预算和未就绪交付包都会阻断通过", async () => {
  const config = readPaidAcceptanceConfig({ ...PROD_ENV, PAID_ACCEPTANCE_MAX_YUAN: "1" })
  const { fetchImpl } = acceptanceFetch({
    healthOk: false,
    tasks: [
      {
        id: "mock-task",
        providerId: "mock-minimax",
        model: "mock-model",
        status: "succeeded",
        estimatedCostMicros: 1_300_000,
        actualCostMicros: 0,
      },
      {
        id: "failed-task",
        providerId: "minimax",
        model: "MiniMax-H3-Lite",
        status: "failed",
        estimatedCostMicros: 1_300_000,
        actualCostMicros: 0,
      },
    ],
    packages: [{
      id: "pkg-failed",
      title: "第 1 集",
      scope: "episode",
      status: "failed",
      items: [{ id: "item-1", status: "failed" }],
    }],
  })

  const report = await runPaidAcceptance(config, { fetchImpl })
  assert.equal(report.passed, false)
  const ids = report.checks.filter((check) => !check.passed).map((check) => check.id)
  assert.deepEqual(ids, [
    "health",
    "video-terminal",
    "real-provider",
    "actual-cost-recorded",
    "cost-within-budget",
    "delivery-ready",
  ])
  assert.ok(report.blockers.some((item) => /mock/.test(item)))
})

test("ACCEPT-4 Markdown 报告保留成本事实与人工验收清单", async () => {
  const config = readPaidAcceptanceConfig(PROD_ENV)
  const { fetchImpl } = acceptanceFetch()
  const report = await runPaidAcceptance(config, { fetchImpl })
  const markdown = formatPaidAcceptanceMarkdown(report)

  assert.match(markdown, /真实付费单集验收报告/)
  assert.match(markdown, /结论：通过/)
  assert.match(markdown, /¥1\.30/)
  assert.match(markdown, /邮箱/)
  assert.match(markdown, /审阅/)
  assert.match(markdown, /Push/)
  assert.match(markdown, /verify:system-catalog/)
})

test("ACCEPT-5 指定视频批次时只审计该批次，历史失败不污染当前验收", async () => {
  const config = readPaidAcceptanceConfig({
    ...PROD_ENV,
    PAID_ACCEPTANCE_VIDEO_BATCH_ID: "batch-current",
  })
  assert.equal(config.videoBatchId, "batch-current")
  const { fetchImpl } = acceptanceFetch({
    tasks: [
      {
        id: "old-failed",
        batchId: "batch-old",
        providerId: "minimax",
        model: "MiniMax-H3-Lite",
        status: "failed",
        estimatedCostMicros: 2_600_000,
        actualCostMicros: 0,
      },
      {
        id: "current-success",
        batchId: "batch-current",
        providerId: "minimax",
        model: "MiniMax-H3-Lite",
        status: "succeeded",
        estimatedCostMicros: 1_300_000,
        actualCostMicros: 1_300_000,
      },
    ],
  })
  const report = await runPaidAcceptance(config, { fetchImpl })
  assert.equal(report.passed, true)
  assert.equal(report.videoBatchId, "batch-current")
  assert.equal(report.summary.videoTasks.total, 1)
  assert.equal(report.summary.videoTasks.failed, 0)
  assert.equal(report.tasks[0].id, "current-success")
  assert.match(formatPaidAcceptanceMarkdown(report), /验收视频批次：batch-current/)

  assert.throws(
    () => readPaidAcceptanceConfig({
      ...PROD_ENV,
      PAID_ACCEPTANCE_VIDEO_BATCH_ID: "bad batch id!",
    }),
    /PAID_ACCEPTANCE_VIDEO_BATCH_ID/,
  )
})
