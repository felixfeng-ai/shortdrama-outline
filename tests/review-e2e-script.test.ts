import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"

test("REVIEW-E2E 审片点击验收脚本与 npm 入口存在", () => {
  assert.equal(fs.existsSync("scripts/verify-delivery-review-e2e.mjs"), true)
  const pkg = JSON.parse(fs.readFileSync("package.json", "utf8")) as {
    scripts?: Record<string, string>
  }
  assert.equal(pkg.scripts?.["test:e2e:review"], "node scripts/verify-delivery-review-e2e.mjs")
})
