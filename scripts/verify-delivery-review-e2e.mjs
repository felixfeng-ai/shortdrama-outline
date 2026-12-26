import fs from "node:fs"
import path from "node:path"
import { mkdir } from "node:fs/promises"
import { fileURLToPath } from "node:url"

import { chromium } from "playwright-core"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const evidenceDir = path.join(repoRoot, ".artifacts", "delivery-review-e2e")
const baseUrl = (process.env.REVIEW_E2E_BASE_URL || process.env.BASE_URL || "https://veyatv.com").replace(/\/+$/, "")
const cookie = process.env.REVIEW_E2E_COOKIE?.trim() || ""
const projectId = process.env.REVIEW_E2E_PROJECT_ID?.trim() || ""
const packageId = process.env.REVIEW_E2E_PACKAGE_ID?.trim() || ""
const reviewerName = process.env.REVIEW_E2E_REVIEWER_NAME?.trim() || "王导"
const roleLabel = process.env.REVIEW_E2E_ROLE_LABEL?.trim() || "导演"

if (!cookie) throw new Error("缺少 REVIEW_E2E_COOKIE（交付包所属账号的登录 Cookie）")
if (!projectId) throw new Error("缺少 REVIEW_E2E_PROJECT_ID")
if (!packageId) throw new Error("缺少 REVIEW_E2E_PACKAGE_ID")

function chromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    process.platform === "win32"
      ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
      : null,
    (() => {
      try {
        return chromium.executablePath()
      } catch {
        return null
      }
    })(),
  ].filter(Boolean)
  return candidates.find((candidate) => fs.existsSync(candidate))
}

async function api(url, init = {}) {
  const response = await fetch(`${baseUrl}${url}`, {
    ...init,
    headers: {
      accept: "application/json",
      ...(init.body ? { "content-type": "application/json" } : {}),
      ...(init.cookie ? {} : { cookie }),
      ...(init.headers || {}),
    },
  })
  const payload = await response.json().catch(() => null)
  if (!response.ok || !payload?.success) {
    throw new Error(payload?.error || `${url} 请求失败（${response.status}）`)
  }
  return payload.data
}

await mkdir(evidenceDir, { recursive: true })
const created = await api(`/api/video/delivery-packages/${encodeURIComponent(packageId)}/review-links`, {
  method: "POST",
  body: JSON.stringify({ projectId, reviewerName, roleLabel, ttlMs: 24 * 60 * 60_000 }),
})
const token = created.token
if (!token) throw new Error("审片链接创建失败：缺少 token")

const executablePath = chromeExecutable()
if (!executablePath) throw new Error("没有可用的 Chrome/Chromium；请设置 CHROME_PATH")
const browser = await chromium.launch({ executablePath, headless: true })
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
})
const page = await context.newPage()
const failedResponses = []
page.on("response", (response) => {
  if (response.status() >= 400) {
    failedResponses.push({ status: response.status(), url: response.url() })
  }
})

let reviewUrl = `${baseUrl}/review/${encodeURIComponent(token)}`
try {
  await page.goto(reviewUrl, { waitUntil: "domcontentloaded", timeout: 60_000 })
  await page.getByRole("heading", { name: /第 1 集|EPISODE|配音验收/ }).first().waitFor({ timeout: 30_000 }).catch(() => {})
  await page.getByText(reviewerName).waitFor({ timeout: 30_000 })
  await page.locator("video").waitFor({ timeout: 30_000 })
  await page.waitForFunction(() => {
    const video = document.querySelector("video")
    return Boolean(video && video.readyState >= 1)
  }, { timeout: 30_000 })

  const feedbackBody = "第 2 镜节奏再快一点"
  await page.getByLabel("审片批注").fill(feedbackBody)
  await page.getByRole("button", { name: "添加时间点批注" }).click()
  await page.getByText(feedbackBody).waitFor({ timeout: 20_000 })
  await page.getByRole("status").filter({ hasText: "添加批注" }).waitFor({ timeout: 20_000 }).catch(() => {})

  const decisionNote = "第 2 镜节奏偏慢，建议压缩后复核"
  await page.getByLabel("审核备注").fill(decisionNote)
  await page.getByRole("button", { name: "退回修改" }).click()
  await page.getByText("退回修改", { exact: true }).first().waitFor({ timeout: 20_000 })
  await page.screenshot({
    path: path.join(evidenceDir, "review-changes-requested.png"),
    fullPage: true,
    animations: "disabled",
  })

  await page.getByLabel("审核备注").fill("已复核，通过。")
  await page.getByRole("button", { name: "审核通过" }).click()
  await page.getByText("已通过", { exact: true }).first().waitFor({ timeout: 20_000 })
  await page.screenshot({
    path: path.join(evidenceDir, "review-approved.png"),
    fullPage: true,
    animations: "disabled",
  })

  const anonymous = await (await fetch(`${baseUrl}/api/reviews/${encodeURIComponent(token)}`)).json()
  if (!anonymous?.success || !anonymous.data) {
    throw new Error("审阅 API 匿名回读失败")
  }
  const review = anonymous.data
  const feedbackMatch = review.feedback.find((item) =>
    item.body === feedbackBody
    && Number(item.timestampMs) === 0
  )
  if (!feedbackMatch) throw new Error("时间点批注未写回审阅 API")
  if (review.decisions.length < 2) throw new Error("审核结论记录数量不足")
  if (review.decisions[0].decision !== "approved") throw new Error("最新审核结论不是 approved")

  if (failedResponses.length > 0) {
    throw new Error(`审片页面出现失败请求：${JSON.stringify(failedResponses.slice(0, 5))}`)
  }

  console.log(JSON.stringify({
    ok: true,
    packageId,
    reviewerName,
    roleLabel,
    feedbackTimestampMs: feedbackMatch.timestampMs,
    feedbackBody: feedbackMatch.body,
    decisions: review.decisions.map((item) => item.decision),
    latestReviewStatus: review.package.reviewStatus,
    screenshots: [
      path.join(evidenceDir, "review-changes-requested.png"),
      path.join(evidenceDir, "review-approved.png"),
    ],
  }, null, 2))
} finally {
  await browser.close()
}
