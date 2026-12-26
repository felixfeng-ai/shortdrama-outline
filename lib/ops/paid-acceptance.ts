export class PaidAcceptanceConfigError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "PaidAcceptanceConfigError"
  }
}

export interface PaidAcceptanceConfig {
  baseUrl: string
  projectId: string
  maxBudgetMicros: number
  authHeaders: Record<string, string>
  allowLocal: boolean
  outputDir: string
  videoBatchId: string | null
}

export interface PaidAcceptanceCheck {
  id: string
  label: string
  passed: boolean
  detail: string
}

export interface PaidAcceptanceTask {
  id: string
  batchId: string | null
  providerId: string
  model: string
  status: string
  estimatedCostMicros: number
  actualCostMicros: number
  error: string | null
}

export interface PaidAcceptancePackage {
  id: string
  title: string
  status: string
  itemsTotal: number
  itemsReady: number
}

export interface PaidAcceptanceReport {
  generatedAt: number
  baseUrl: string
  projectId: string
  videoBatchId: string | null
  maxBudgetMicros: number
  passed: boolean
  blockers: string[]
  summary: {
    health: {
      ok: boolean
      checks: Record<string, boolean>
    }
    quota: {
      used: number
      limit: number
      remaining: number
      unlimited: boolean
    } | null
    videoTasks: {
      total: number
      succeeded: number
      failed: number
      canceled: number
      active: number
      failureRate: number
    }
    cost: {
      estimatedCostMicros: number
      actualCostMicros: number
      varianceMicros: number
    }
    delivery: {
      totalPackages: number
      readyPackages: number
    }
  }
  checks: PaidAcceptanceCheck[]
  tasks: PaidAcceptanceTask[]
  packages: PaidAcceptancePackage[]
}

const HARD_MAX_YUAN = 500
const PROJECT_ID_PATTERN = /^[A-Za-z0-9_-]{4,120}$/
const MOCK_PROVIDER_PATTERN = /mock|fake|test/i

function envText(env: Record<string, string | undefined>, key: string): string {
  return env[key]?.trim() ?? ""
}

function isLocalHost(hostname: string): boolean {
  const host = hostname.toLowerCase()
  return host === "localhost"
    || host === "127.0.0.1"
    || host === "::1"
    || host === "[::1]"
    || host.endsWith(".localhost")
}

function assertSafeHeaderValue(value: string, label: string): void {
  if (/[\r\n]/.test(value)) {
    throw new PaidAcceptanceConfigError(`${label} 不能包含换行符`)
  }
}

function positiveNumber(value: unknown): number {
  const parsed = typeof value === "number" ? value : Number(value)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
}

function normalizeText(value: unknown, max = 120): string {
  return typeof value === "string" ? value.trim().slice(0, max) : ""
}

/**
 * 付费验收的配置守卫必须先于任何网络请求执行。
 *
 * 这是唯一会指向真实付费项目的验收入口，任何缺省都应视为「未确认」而不是使用默认值：
 * 需要显式开关、独立项目、预算硬上限和鉴权；非本机站点默认禁止缺少鉴权，
 * 本机地址必须额外打开 allow-local，防止误把本地 mock 结果当成真实付费验收。
 */
export function readPaidAcceptanceConfig(
  env: Record<string, string | undefined> = process.env,
): PaidAcceptanceConfig {
  if (envText(env, "PAID_ACCEPTANCE") !== "1") {
    throw new PaidAcceptanceConfigError(
      "未开启付费验收：必须显式设置 PAID_ACCEPTANCE=1，脚本不会自动发起真实付费任务",
    )
  }

  const rawBaseUrl = envText(env, "PAID_ACCEPTANCE_BASE_URL") || envText(env, "BASE_URL")
  if (!rawBaseUrl) {
    throw new PaidAcceptanceConfigError(
      "缺少 PAID_ACCEPTANCE_BASE_URL（或 BASE_URL），无法确定验收目标站点",
    )
  }
  let parsed: URL
  try {
    parsed = new URL(rawBaseUrl)
  } catch {
    throw new PaidAcceptanceConfigError("PAID_ACCEPTANCE_BASE_URL 不是有效 URL")
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new PaidAcceptanceConfigError("PAID_ACCEPTANCE_BASE_URL 只支持 http/https")
  }
  if (parsed.username || parsed.password) {
    throw new PaidAcceptanceConfigError("PAID_ACCEPTANCE_BASE_URL 不能包含用户名或密码")
  }

  const allowLocal = envText(env, "PAID_ACCEPTANCE_ALLOW_LOCAL") === "1"
  const local = isLocalHost(parsed.hostname)
  if (local && !allowLocal) {
    throw new PaidAcceptanceConfigError(
      "默认禁止在本机地址执行付费验收；本地联调请显式设置 PAID_ACCEPTANCE_ALLOW_LOCAL=1",
    )
  }

  const projectId = envText(env, "PAID_ACCEPTANCE_PROJECT_ID")
  if (!PROJECT_ID_PATTERN.test(projectId)) {
    throw new PaidAcceptanceConfigError(
      "缺少或无效的 PAID_ACCEPTANCE_PROJECT_ID（需为 4-120 位字母、数字、下划线或短横线）",
    )
  }

  const rawVideoBatchId = envText(env, "PAID_ACCEPTANCE_VIDEO_BATCH_ID")
  if (rawVideoBatchId && !PROJECT_ID_PATTERN.test(rawVideoBatchId)) {
    throw new PaidAcceptanceConfigError(
      "PAID_ACCEPTANCE_VIDEO_BATCH_ID 格式不正确（需为 4-120 位字母、数字、下划线或短横线）",
    )
  }

  const maxYuan = positiveNumber(envText(env, "PAID_ACCEPTANCE_MAX_YUAN"))
  if (maxYuan <= 0) {
    throw new PaidAcceptanceConfigError(
      "必须设置 PAID_ACCEPTANCE_MAX_YUAN 为正数，用于限制单集验收的实际视频成本",
    )
  }
  if (maxYuan > HARD_MAX_YUAN) {
    throw new PaidAcceptanceConfigError(
      `PAID_ACCEPTANCE_MAX_YUAN 不能超过 ${HARD_MAX_YUAN} 元硬上限`,
    )
  }

  const authHeaders: Record<string, string> = {}
  const bearerToken = envText(env, "PAID_ACCEPTANCE_BEARER_TOKEN")
  if (bearerToken) {
    assertSafeHeaderValue(bearerToken, "PAID_ACCEPTANCE_BEARER_TOKEN")
    authHeaders.Authorization = `Bearer ${bearerToken}`
  }
  const cookie = envText(env, "PAID_ACCEPTANCE_COOKIE")
  if (cookie) {
    assertSafeHeaderValue(cookie, "PAID_ACCEPTANCE_COOKIE")
    authHeaders.Cookie = cookie
  }
  if (!local && Object.keys(authHeaders).length === 0) {
    throw new PaidAcceptanceConfigError(
      "生产验收必须提供 PAID_ACCEPTANCE_COOKIE 或 PAID_ACCEPTANCE_BEARER_TOKEN",
    )
  }

  return {
    baseUrl: parsed.toString().replace(/\/+$/, ""),
    projectId,
    maxBudgetMicros: Math.round(maxYuan * 1_000_000),
    authHeaders,
    allowLocal,
    outputDir: envText(env, "PAID_ACCEPTANCE_OUTPUT_DIR") || ".artifacts/paid-acceptance",
    videoBatchId: rawVideoBatchId || null,
  }
}

async function fetchJson(
  fetchImpl: typeof fetch,
  url: string,
  headers: Record<string, string>,
  label: string,
  allowErrorBody = false,
): Promise<Record<string, unknown>> {
  let response: Response
  try {
    response = await fetchImpl(url, {
      method: "GET",
      headers: {
        accept: "application/json",
        ...headers,
      },
    })
  } catch (error) {
    throw new Error(`${label} 请求失败：${error instanceof Error ? error.message : String(error)}`)
  }
  const text = await response.text().catch(() => "")
  let payload: unknown = null
  try {
    payload = text ? JSON.parse(text) : null
  } catch {
    payload = null
  }
  if (!response.ok && !allowErrorBody) {
    const message = payload && typeof payload === "object"
      ? normalizeText((payload as Record<string, unknown>).error, 300)
      : ""
    throw new Error(`${label} 返回 ${response.status}${message ? `：${message}` : ""}`)
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error(`${label} 返回了无法解析的 JSON`)
  }
  return payload as Record<string, unknown>
}

function unwrapApiData(payload: Record<string, unknown>, label: string): Record<string, unknown> {
  if (payload.success !== true) {
    throw new Error(`${label} 返回失败：${normalizeText(payload.error, 300) || "未知错误"}`)
  }
  const data = payload.data
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error(`${label} 缺少 data`)
  }
  return data as Record<string, unknown>
}

function normalizeTask(raw: unknown): PaidAcceptanceTask | null {
  if (!raw || typeof raw !== "object") return null
  const record = raw as Record<string, unknown>
  return {
    id: normalizeText(record.id, 160),
    batchId: normalizeText(record.batchId, 160) || null,
    providerId: normalizeText(record.providerId, 80),
    model: normalizeText(record.model, 120),
    status: normalizeText(record.status, 40) || "unknown",
    estimatedCostMicros: Math.max(0, Math.floor(Number(record.estimatedCostMicros) || 0)),
    actualCostMicros: Math.max(0, Math.floor(Number(record.actualCostMicros) || 0)),
    error: typeof record.error === "string" ? record.error.slice(0, 300) : null,
  }
}

function normalizePackage(raw: unknown): PaidAcceptancePackage | null {
  if (!raw || typeof raw !== "object") return null
  const record = raw as Record<string, unknown>
  const items = Array.isArray(record.items) ? record.items : []
  const itemsReady = items.filter((item) =>
    item && typeof item === "object"
    && (item as Record<string, unknown>).status === "ready"
  ).length
  return {
    id: normalizeText(record.id, 160),
    title: normalizeText(record.title, 160),
    status: normalizeText(record.status, 40) || "unknown",
    itemsTotal: items.length,
    itemsReady,
  }
}

function yuan(micros: number): string {
  return `¥${(micros / 1_000_000).toFixed(2)}`
}

/**
 * 只读验收：任何失败都会落在报告 checks 中，不修改项目、不创建生成任务。
 * 真实付费判断依赖任务实际 providerId 与 actualCostMicros，mock 任务即使状态成功也不能通过。
 */
export async function runPaidAcceptance(
  config: PaidAcceptanceConfig,
  options: { fetchImpl?: typeof fetch; now?: number } = {},
): Promise<PaidAcceptanceReport> {
  const fetchImpl = options.fetchImpl ?? fetch
  const now = options.now ?? Date.now()
  const healthPayload = await fetchJson(
    fetchImpl,
    `${config.baseUrl}/api/health`,
    config.authHeaders,
    "健康检查",
    true,
  )
  const healthChecks: Record<string, boolean> = {}
  if (healthPayload.checks && typeof healthPayload.checks === "object") {
    for (const [key, value] of Object.entries(healthPayload.checks as Record<string, unknown>)) {
      if (typeof value === "boolean") healthChecks[key] = value
    }
  }
  const healthOk = healthPayload.ok === true

  const quotaData = unwrapApiData(
    await fetchJson(
      fetchImpl,
      `${config.baseUrl}/api/quota`,
      config.authHeaders,
      "额度查询",
    ),
    "额度查询",
  )
  const quota = {
    used: Math.max(0, Number(quotaData.used) || 0),
    limit: Math.max(0, Number(quotaData.limit) || 0),
    remaining: Math.max(0, Number(quotaData.remaining) || 0),
    unlimited: quotaData.unlimited === true,
  }

  const query = `projectId=${encodeURIComponent(config.projectId)}`
  const generationsData = unwrapApiData(
    await fetchJson(
      fetchImpl,
      `${config.baseUrl}/api/video/generations?${query}`,
      config.authHeaders,
      "视频任务查询",
    ),
    "视频任务查询",
  )
  const allTasks = (Array.isArray(generationsData.tasks) ? generationsData.tasks : [])
    .map(normalizeTask)
    .filter((task): task is PaidAcceptanceTask => task !== null)
  const tasks = config.videoBatchId
    ? allTasks.filter((task) => task.batchId === config.videoBatchId)
    : allTasks

  const deliveryData = unwrapApiData(
    await fetchJson(
      fetchImpl,
      `${config.baseUrl}/api/video/delivery-packages?${query}`,
      config.authHeaders,
      "交付包查询",
    ),
    "交付包查询",
  )
  const packages = (Array.isArray(deliveryData.packages) ? deliveryData.packages : [])
    .map(normalizePackage)
    .filter((pkg): pkg is PaidAcceptancePackage => pkg !== null)

  const succeeded = tasks.filter((task) => task.status === "succeeded").length
  const failed = tasks.filter((task) => task.status === "failed").length
  const canceled = tasks.filter((task) => task.status === "canceled").length
  const active = tasks.filter((task) => task.status === "queued" || task.status === "running").length
  const estimatedCostMicros = tasks.reduce((sum, task) => sum + task.estimatedCostMicros, 0)
  const actualCostMicros = tasks.reduce((sum, task) => sum + task.actualCostMicros, 0)
  const readyPackages = packages.filter((pkg) => pkg.status === "ready").length
  const failureRate = tasks.length > 0 ? (failed + canceled) / tasks.length : 0

  const succeededTasks = tasks.filter((task) => task.status === "succeeded")
  const checks: PaidAcceptanceCheck[] = [
    {
      id: "health",
      label: "基础设施健康检查",
      passed: healthOk,
      detail: healthOk ? "健康检查通过" : "健康检查返回异常",
    },
    {
      id: "video-terminal",
      label: "视频任务全部成功完成",
      passed: tasks.length > 0 && succeeded > 0 && succeeded === tasks.length,
      detail: `成功 ${succeeded} / 失败 ${failed} / 取消 ${canceled} / 处理中 ${active}`,
    },
    {
      id: "real-provider",
      label: "全部视频任务来自真实供应商",
      passed: tasks.length > 0
        && tasks.every((task) =>
          !MOCK_PROVIDER_PATTERN.test(task.providerId)
          && !MOCK_PROVIDER_PATTERN.test(task.model)
        ),
      detail: tasks.length === 0
        ? "没有视频任务"
        : tasks.some((task) => MOCK_PROVIDER_PATTERN.test(task.providerId) || MOCK_PROVIDER_PATTERN.test(task.model))
          ? "检测到 mock/fake/test 任务，不能作为真实付费验收"
          : "全部为真实供应商任务",
    },
    {
      id: "actual-cost-recorded",
      label: "成功任务已记录实际成本",
      passed: succeededTasks.length > 0
        && succeededTasks.every((task) => task.actualCostMicros > 0),
      detail: succeededTasks.length === 0
        ? "没有成功视频任务"
        : succeededTasks.every((task) => task.actualCostMicros > 0)
          ? `${succeededTasks.length} 个成功任务均有实际成本`
          : "存在实际成本为 0 的成功任务",
    },
    {
      id: "cost-within-budget",
      label: "实际成本未超过验收预算",
      passed: actualCostMicros > 0 && actualCostMicros <= config.maxBudgetMicros,
      detail: `实际 ${yuan(actualCostMicros)} / 预算 ${yuan(config.maxBudgetMicros)}`,
    },
    {
      id: "delivery-ready",
      label: "交付包与交付项全部就绪",
      passed: readyPackages > 0
        && packages
          .filter((pkg) => pkg.status === "ready")
          .every((pkg) => pkg.itemsTotal > 0 && pkg.itemsReady === pkg.itemsTotal),
      detail: `就绪 ${readyPackages} / 共 ${packages.length} 个交付包`,
    },
  ]
  const blockers = checks
    .filter((check) => !check.passed)
    .map((check) => `${check.label}：${check.detail}`)

  return {
    generatedAt: now,
    baseUrl: config.baseUrl,
    projectId: config.projectId,
    videoBatchId: config.videoBatchId,
    maxBudgetMicros: config.maxBudgetMicros,
    passed: blockers.length === 0,
    blockers,
    summary: {
      health: { ok: healthOk, checks: healthChecks },
      quota,
      videoTasks: {
        total: tasks.length,
        succeeded,
        failed,
        canceled,
        active,
        failureRate,
      },
      cost: {
        estimatedCostMicros,
        actualCostMicros,
        varianceMicros: actualCostMicros - estimatedCostMicros,
      },
      delivery: {
        totalPackages: packages.length,
        readyPackages,
      },
    },
    checks,
    tasks,
    packages,
  }
}

/**
 * 人工验收项不参与自动通过判定。
 * 邮箱、审阅、Push 的真实到达需要外部账号和设备，自动化脚本只输出清单，
 * 避免在报告里把「未验证」写成「通过」。
 */
export function formatPaidAcceptanceMarkdown(report: PaidAcceptanceReport): string {
  const lines: string[] = [
    "# 真实付费单集验收报告",
    "",
    `- 结论：${report.passed ? "通过" : "未通过"}`,
    `- 站点：${report.baseUrl}`,
    `- 项目：${report.projectId}`,
    ...(report.videoBatchId ? [`- 验收视频批次：${report.videoBatchId}`] : []),
    `- 生成时间：${new Date(report.generatedAt).toISOString()}`,
    `- 预算上限：${yuan(report.maxBudgetMicros)}`,
    `- 预估成本：${yuan(report.summary.cost.estimatedCostMicros)}`,
    `- 实际成本：${yuan(report.summary.cost.actualCostMicros)}`,
    `- 成本差额：${yuan(report.summary.cost.varianceMicros)}`,
    `- 视频任务：成功 ${report.summary.videoTasks.succeeded} / 失败 ${report.summary.videoTasks.failed} / 取消 ${report.summary.videoTasks.canceled} / 处理中 ${report.summary.videoTasks.active}，失败率 ${(report.summary.videoTasks.failureRate * 100).toFixed(1)}%`,
    `- 交付包：就绪 ${report.summary.delivery.readyPackages} / 共 ${report.summary.delivery.totalPackages}`,
    "",
    "## 验收项",
    "",
    "| 状态 | 验收项 | 说明 |",
    "| --- | --- | --- |",
    ...report.checks.map((check) =>
      `| ${check.passed ? "通过" : "失败"} | ${check.label} | ${check.detail.replace(/\|/g, "/")} |`
    ),
    "",
  ]

  if (report.blockers.length > 0) {
    lines.push("## 阻断项", "")
    for (const blocker of report.blockers) lines.push(`- ${blocker}`)
    lines.push("")
  }

  lines.push(
    "## 视频任务明细",
    "",
    "| 任务 | 供应商 | 模型 | 状态 | 预估 | 实际 | 错误 |",
    "| --- | --- | --- | --- | --- | --- | --- |",
  )
  if (report.tasks.length === 0) {
    lines.push("| - | - | - | 无任务 | - | - | - |")
  } else {
    for (const task of report.tasks) {
      lines.push(
        `| ${task.id || "-"} | ${task.providerId || "-"} | ${task.model || "-"} | ${task.status} | ${yuan(task.estimatedCostMicros)} | ${yuan(task.actualCostMicros)} | ${(task.error ?? "").replace(/\|/g, "/") || "-"} |`,
      )
    }
  }
  lines.push(
    "",
    "## 人工验收清单",
    "",
    "- [ ] 邮箱：真实邮箱收到登录验证码与交付通知，发件人与文案正确",
    "- [ ] 审阅：审片链接可匿名打开，时间码反馈与通过/驳回决定能回写交付包",
    "- [ ] Push：浏览器 Web Push 与原生 App 至少各有一台真实设备收到生成完成通知",
    "- [ ] 系统曲库：执行 `npm run verify:system-catalog` 通过，并在配乐选择器中可试听、可选择",
    "- [ ] 付费真实性：确认所有视频任务均来自真实供应商，报告与实际账单一致",
    "",
  )
  return lines.join("\n")
}
