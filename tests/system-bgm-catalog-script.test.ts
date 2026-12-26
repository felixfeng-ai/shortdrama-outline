import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"

test("SYS-BGM-CATALOG 系统曲库验收脚本与 npm 入口存在", () => {
  assert.equal(fs.existsSync("scripts/verify-system-catalog.mjs"), true)
  const pkg = JSON.parse(fs.readFileSync("package.json", "utf8")) as {
    scripts?: Record<string, string>
  }
  assert.equal(pkg.scripts?.["verify:system-catalog"], "node scripts/verify-system-catalog.mjs")
  assert.equal(pkg.scripts?.["acceptance:paid-episode"], "node scripts/verify-paid-single-episode.mjs")
})
