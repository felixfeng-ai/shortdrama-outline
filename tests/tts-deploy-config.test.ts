import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"

test("TTS-DEPLOY-1 生产部署启用在线 TTS 并注入通用 Key、模型、端点和价格", () => {
  const workflow = fs.readFileSync(".github/workflows/deploy.yml", "utf8")
  const apply = fs.readFileSync("scripts/apply-deploy-env.mjs", "utf8")

  assert.match(workflow, /TTS_ENABLED:\s*"1"/)
  assert.match(workflow, /MINIMAX_TTS_MODEL:\s*"speech-02-hd"/)
  assert.match(workflow, /MINIMAX_TTS_BASE_URL:\s*"https:\/\/api\.minimaxi\.com"/)
  assert.match(workflow, /MINIMAX_TTS_PRICE_MICROS_PER_1K_CHARS:\s*"600000"/)
  assert.match(workflow, /MINIMAX_TTS_API_KEY:\s*\$\{\{\s*secrets\.MINIMAX_TTS_API_KEY\s*\}\}/)
  assert.match(workflow, /envs:[\s\S]*TTS_ENABLED[\s\S]*MINIMAX_TTS_API_KEY[\s\S]*MINIMAX_TTS_PRICE_MICROS_PER_1K_CHARS/)

  for (const key of [
    "TTS_ENABLED",
    "MINIMAX_TTS_API_KEY",
    "MINIMAX_TTS_MODEL",
    "MINIMAX_TTS_BASE_URL",
    "MINIMAX_TTS_PRICE_MICROS_PER_1K_CHARS",
  ]) {
    assert.match(apply, new RegExp(`${key}:\\s*process\\.env\\.${key}`))
  }
})
