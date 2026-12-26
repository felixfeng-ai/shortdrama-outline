const baseUrl = (process.env.QUOTE_E2E_BASE_URL || "https://veyatv.com").replace(/\/+$/, "")
const cookie = process.env.QUOTE_E2E_COOKIE?.trim() || ""
const projectId = process.env.QUOTE_E2E_PROJECT_ID?.trim() || ""
const episode = process.env.QUOTE_E2E_EPISODE?.trim() || "1"

if (!cookie) throw new Error("缺少 QUOTE_E2E_COOKIE")
if (!projectId) throw new Error("缺少 QUOTE_E2E_PROJECT_ID")

const url = `${baseUrl}/api/projects/${encodeURIComponent(projectId)}/quote?episode=${encodeURIComponent(episode)}`
const response = await fetch(url, {
  headers: { cookie, accept: "application/json" },
})
const payload = await response.json().catch(() => null)
if (!response.ok || !payload?.success || !payload.data?.quote) {
  throw new Error(payload?.error || `报价接口失败（${response.status}）`)
}
const quote = payload.data.quote
const lines = Object.fromEntries((quote.lines || []).map((line) => [line.id, line]))
if (Number(quote.shotCount) <= 0) throw new Error("报价镜头数为 0")
if (!lines.video || !lines.video.available || Number(lines.video.costMicros) <= 0) {
  throw new Error("视频报价未生成")
}
if (!lines["first-frames"] || Number(lines["first-frames"].units) !== quote.shotCount * 2) {
  throw new Error("首帧报价额度不等于镜头数 × 2")
}
if (!lines.render || Number(lines.render.units) !== 8) throw new Error("渲染报价额度不等于 8")
if (Number(quote.budgetUpperBoundMicros) !== Math.ceil(Number(quote.estimatedCostMicros) * 1.2)) {
  throw new Error("预算上限未按预计成本 120% 计算")
}

console.log(JSON.stringify({
  ok: true,
  projectId,
  episode: quote.episode,
  shotCount: quote.shotCount,
  estimatedCostMicros: quote.estimatedCostMicros,
  estimatedYuan: Number((quote.estimatedCostMicros / 1_000_000).toFixed(2)),
  budgetUpperBoundMicros: quote.budgetUpperBoundMicros,
  estimatedUnits: quote.estimatedUnits,
  video: lines.video,
  tts: lines.tts,
  warnings: quote.warnings,
}, null, 2))
