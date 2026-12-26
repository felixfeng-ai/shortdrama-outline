import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { chromium } from "playwright-core"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const artifactDir = path.join(repoRoot, ".artifacts", "paid-acceptance")
const profileDir = path.join(artifactDir, "browser-profile")
const authStatePath = path.join(artifactDir, "auth-state.json")
const loginUrl = process.env.PAID_ACCEPTANCE_LOGIN_URL?.trim() || "https://veyatv.com/login"
const waitMs = Math.max(60_000, Number(process.env.PAID_ACCEPTANCE_LOGIN_WAIT_MS) || 30 * 60_000)

function chromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    process.platform === "win32"
      ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
      : null,
    process.platform === "win32"
      ? "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"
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

const executablePath = chromeExecutable()
if (!executablePath) {
  throw new Error("没有可用的 Chrome/Chromium；请设置 CHROME_PATH")
}

fs.mkdirSync(profileDir, { recursive: true })
const context = await chromium.launchPersistentContext(profileDir, {
  executablePath,
  headless: false,
  viewport: { width: 1440, height: 1000 },
  args: ["--no-first-run", "--no-default-browser-check"],
})

try {
  const page = context.pages()[0] ?? await context.newPage()
  await page.goto(loginUrl, { waitUntil: "domcontentloaded", timeout: 60_000 })
  console.log(`[paid-acceptance-login] 请在打开的 Chrome 窗口完成 ${loginUrl} 登录，检测到登录会话后会自动保存。`)

  const deadline = Date.now() + waitMs
  let authenticated = false
  while (Date.now() < deadline) {
    const cookies = await context.cookies(loginUrl)
    authenticated = cookies.some((cookie) =>
      cookie.name === "chengju_auth" && Boolean(cookie.value)
    )
    if (authenticated) break
    // 同时识别 API Bearer 登录后的 localStorage 会话，避免只等 Cookie。
    authenticated = await page.evaluate(() => {
      try {
        return Object.keys(localStorage).some((key) =>
          /auth|token|session/i.test(key) && Boolean(localStorage.getItem(key))
        )
      } catch {
        return false
      }
    }).catch(() => false)
    if (authenticated) break
    await page.waitForTimeout(1_000)
  }

  if (!authenticated) {
    console.error("[paid-acceptance-login] 等待登录超时，未保存任何登录状态")
    process.exitCode = 1
  } else {
    await context.storageState({ path: authStatePath })
    fs.writeFileSync(
      path.join(artifactDir, "login-status.json"),
      `${JSON.stringify({ ok: true, savedAt: Date.now(), loginUrl }, null, 2)}\n`,
      "utf8",
    )
    console.log(`[paid-acceptance-login] 已检测到登录会话并保存到 ${path.relative(repoRoot, authStatePath)}`)
  }
} finally {
  await context.close()
}
