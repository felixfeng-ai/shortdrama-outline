import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"

test("WFS15 侧栏底部以账号入口和额度仪表构成完整信息区", () => {
  const auth = fs.readFileSync("components/AuthButton.tsx", "utf8")
  const quota = fs.readFileSync("components/QuotaBar.tsx", "utf8")
  const css = fs.readFileSync("app/workspace-shell.css", "utf8")

  assert.match(auth, /is-authenticated/)
  assert.match(auth, /wfx-user-copy/)
  assert.match(auth, /wfx-user-note/)
  assert.match(auth, /wfx-user-chevron/)
  assert.match(quota, /wfx-quota-summary/)
  assert.match(quota, /wfx-quota-summary-track/)
  assert.match(quota, /is-exhausted/)
  assert.match(css, /\.wfx-side-user \.h-install\s*\{[^}]*min-height:\s*52px/s)
  assert.match(css, /\.wfx-quota-summary\s*\{[^}]*--quota-tone/s)
  assert.match(css, /\.signal-desk \.wfx-side-user \.wfx-quota-summary\s*\{[^}]*display:\s*grid/s)
  assert.match(
    css,
    /@media \(min-width:\s*961px\) and \(max-width:\s*1080px\)[\s\S]*?\.wfx-side-user \.wfx-quota-summary\s*\{[^}]*width:\s*44px/s,
  )
})
