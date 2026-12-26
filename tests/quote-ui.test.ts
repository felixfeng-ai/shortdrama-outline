import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"

test("QUOTE-UI 生产台账展示全项目报价、逐项明细与预算上限", () => {
  const panel = fs.readFileSync("components/ProductionLedgerPanel.tsx", "utf8")
  assert.match(panel, /\/api\/projects\/\$\{encodeURIComponent\(projectId\)\}\/quote/)
  assert.match(panel, /PRODUCTION QUOTE/)
  assert.match(panel, /estimatedCostMicros/)
  assert.match(panel, /budgetUpperBoundMicros/)
  assert.match(panel, /production-quote/)
  assert.match(panel, /tabular-nums/)
})
