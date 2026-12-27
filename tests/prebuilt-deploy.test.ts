import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"

test("DEPLOY-PREBUILT-1 CI 上传轻量运行时包，服务器优先使用预构建产物", () => {
  const workflow = fs.readFileSync(".github/workflows/deploy.yml", "utf8")
  const deploy = fs.readFileSync("deploy/cicd-deploy.sh", "utf8")

  assert.match(workflow, /actions\/upload-artifact@v4/)
  assert.match(workflow, /name:\s*prebuilt-next-runtime/)
  assert.match(workflow, /--exclude=\.next\/cache\s+--exclude=\.next\/dev/)
  assert.match(workflow, /actions\/download-artifact@v4/)
  assert.match(workflow, /appleboy\/scp-action@v0\.1\.7/)
  assert.match(workflow, /CHENGJU_PREBUILT_NEXT=\/tmp\/veyatv-prebuild\/next-runtime\.tar\.gz/)

  assert.match(deploy, /if \[ -n "\$\{CHENGJU_PREBUILT_NEXT:-\}" \]/)
  assert.match(deploy, /\.next\/BUILD_ID/)
  assert.match(deploy, /已使用 CI 预构建产物，跳过服务器构建/)
  assert.match(deploy, /npm run build >\/tmp\/chengju-build\.log/)
})
