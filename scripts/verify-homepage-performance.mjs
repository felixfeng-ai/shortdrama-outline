import { spawn } from "node:child_process"
import fs from "node:fs"
import { mkdir, mkdtemp } from "node:fs/promises"
import net from "node:net"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { chromium } from "playwright-core"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const evidenceDir = path.join(repoRoot, ".artifacts", "homepage-performance-p0")
await mkdir(evidenceDir, { recursive: true })

async function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer()
    server.once("error", reject)
    server.listen(0, "127.0.0.1", () => {
      const address = server.address()
      const port = typeof address === "object" && address ? address.port : 0
      server.close(() => resolve(port))
    })
  })
}

async function waitForHealth(url, timeoutMs = 60_000) {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url)
      if (response.ok) return
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250))
  }
  throw new Error(`服务未在 ${timeoutMs}ms 内就绪：${url}`)
}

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

const tempDir = await mkdtemp(path.join(os.tmpdir(), "veya-home-perf-"))
const port = await freePort()
const baseUrl = `http://127.0.0.1:${port}`
const nextBin = path.join(repoRoot, "node_modules", "next", "dist", "bin", "next")
let serverLogs = ""
const server = spawn(process.execPath, [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)], {
  cwd: repoRoot,
  env: {
    ...process.env,
    CHENGJU_DATA_DIR: path.join(tempDir, "data"),
    CHENGJU_GENERATED_DIR: path.join(tempDir, "generated"),
    AUTH_ALLOW_DEV_CODE: "0",
    TTS_ENABLED: "0",
    VIDEO_GENERATION_ENABLED: "0",
    DEEPSEEK_API_KEY: "mock-model-key",
    ALIYUN_DASHSCOPE_API_KEY: "mock-image-key",
  },
  stdio: ["ignore", "pipe", "pipe"],
})
server.stdout.on("data", (chunk) => {
  serverLogs += chunk.toString()
})
server.stderr.on("data", (chunk) => {
  serverLogs += chunk.toString()
})

let browser
try {
  await waitForHealth(`${baseUrl}/api/health`)
  const executablePath = chromeExecutable()
  if (!executablePath) throw new Error("没有可用的 Chromium/Chrome")
  browser = await chromium.launch({ executablePath, headless: true })

  async function audit(viewport) {
    const context = await browser.newContext({
      viewport,
      deviceScaleFactor: 1,
    })
    await context.addCookies([{
      name: "chengju_sid",
      value: "anon_local_development_session_0000000000000000",
      domain: "127.0.0.1",
      path: "/",
    }])
    const page = await context.newPage()
    const consoleErrors = []
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text())
    })
    page.on("pageerror", (error) => consoleErrors.push(error.message))
    try {
      await page.goto(`${baseUrl}/`, { waitUntil: "networkidle", timeout: 60_000 })
      await page.getByRole("button", { name: /查看完整示例项目/ }).waitFor()
      await page.waitForTimeout(500)
      const result = await page.evaluate(() => {
        const resources = performance.getEntriesByType("resource").map((entry) => ({
          name: entry.name,
          transferSize: entry.transferSize || 0,
          decodedBodySize: entry.decodedBodySize || 0,
        }))
        const imageResources = resources.filter((entry) => entry.name.includes("/visuals/premium/"))
        const originals = imageResources.filter((entry) =>
          /\/visuals\/premium\/[^/]+\.webp$/.test(entry.name)
          && !/-(?:320|640)\.webp$/.test(entry.name),
        )
        const visibleImages = Array.from(
          document.querySelectorAll(".wfx-onboarding-showcase img, .wfx-onboarding-outcome-media img"),
        ).map((image) => ({
          currentSrc: image.currentSrc,
          complete: image.complete,
          naturalWidth: image.naturalWidth,
        }))
        return {
          imageTransfer: imageResources.reduce((total, entry) => total + entry.transferSize, 0),
          originalImages: originals.map((entry) => entry.name),
          visibleImages,
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        }
      })
      await page.screenshot({
        path: path.join(evidenceDir, `${viewport.name}-homepage.png`),
        fullPage: true,
        animations: "disabled",
      })
      if (result.overflow) throw new Error(`${viewport.name} 首页出现横向溢出`)
      if (result.originalImages.length > 0) {
        throw new Error(`${viewport.name} 被迫下载原始大图：${result.originalImages.join(", ")}`)
      }
      if (result.imageTransfer > 160 * 1024) {
        throw new Error(`${viewport.name} 首屏视觉资源超过 160KB：${result.imageTransfer}`)
      }
      if (result.visibleImages.some((image) =>
        image.complete && image.naturalWidth > 0 && !/-320\.webp|-640\.webp/.test(image.currentSrc)
      )) {
        throw new Error(`${viewport.name} 响应式图片没有选择轻量变体`)
      }
      if (consoleErrors.length > 0) throw new Error(`浏览器控制台错误：${consoleErrors.join(" | ")}`)
      return {
        viewport: viewport.name,
        imageTransfer: result.imageTransfer,
        originalImages: result.originalImages,
        visibleImages: result.visibleImages,
      }
    } finally {
      await context.close()
    }
  }

  const desktop = await audit({ name: "desktop", width: 1440, height: 1000 })
  const mobile = await audit({ name: "mobile", width: 390, height: 844 })
  console.log(JSON.stringify({
    checked: ["desktop responsive images", "mobile responsive images", "no original image eager download", "no overflow"],
    desktop,
    mobile,
    screenshots: evidenceDir,
  }, null, 2))
} catch (error) {
  fs.writeFileSync(path.join(evidenceDir, "server.log"), serverLogs)
  throw error
} finally {
  if (browser) await browser.close()
  server.kill("SIGTERM")
}
