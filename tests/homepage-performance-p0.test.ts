import assert from "node:assert/strict"
import fs from "node:fs"
import test from "node:test"

const PREMIUM_IMAGES = [
  "estate-rain",
  "umbrella-heir",
  "night-letter",
  "green-corridor",
] as const

test("PERF-P0-A 首页与公共图片具备明确缓存策略，API 仍不缓存", () => {
  const nginx = fs.readFileSync("deploy/nginx-veyatv.com.conf", "utf8")

  assert.match(nginx, /location = \/ \{[\s\S]*?proxy_hide_header Cache-Control[\s\S]*?s-maxage=3600/)
  assert.match(nginx, /location \^~ \/visuals\/ \{[\s\S]*?proxy_hide_header Cache-Control[\s\S]*?max-age=2592000/)
  assert.match(nginx, /location \^~ \/docs\/ \{[\s\S]*?proxy_hide_header Cache-Control[\s\S]*?max-age=2592000/)
  assert.match(nginx, /og\\\.png\|app-download-qr\\\.png[\s\S]*?max-age=86400/)
  assert.match(nginx, /proxy_pass http:\/\/127\.0\.0\.1:3001/)
})

test("PERF-P0-B 四张首屏视觉图提供轻量 320/640 WebP 变体", () => {
  for (const name of PREMIUM_IMAGES) {
    const small = `public/visuals/premium/${name}-320.webp`
    const medium = `public/visuals/premium/${name}-640.webp`
    assert.ok(fs.existsSync(small), `缺少 ${small}`)
    assert.ok(fs.existsSync(medium), `缺少 ${medium}`)
    assert.ok(fs.statSync(small).size <= 55 * 1024, `${small} 超过 55KB`)
    assert.ok(fs.statSync(medium).size <= 90 * 1024, `${medium} 超过 90KB`)
  }
})

test("PERF-P0-C 首页使用响应式图片和合理加载优先级", () => {
  const onboarding = fs.readFileSync("components/WorkspaceOnboarding.tsx", "utf8")
  const workspaceHome = fs.readFileSync("components/WorkspaceHome.tsx", "utf8")
  const helper = fs.readFileSync("lib/media/responsive-images.ts", "utf8")

  assert.match(helper, /export function premiumImage/)
  assert.match(helper, /320w/)
  assert.match(helper, /640w/)
  assert.match(onboarding, /srcSet=/)
  assert.match(onboarding, /sizes=/)
  assert.match(onboarding, /fetchPriority=/)
  assert.match(onboarding, /loading=\{index === 0 \? "eager" : "lazy"\}/)
  assert.match(onboarding, /decoding="async"/)
  assert.match(workspaceHome, /premiumImage\("umbrella-heir"\)/)
  assert.match(workspaceHome, /loading="lazy"/)
})

test("PERF-P0-D CSS 不再提前请求被覆盖的大图，背景使用 640 变体", () => {
  const css = fs.readFileSync("app/workspace-shell.css", "utf8")
  const skills = fs.readFileSync("app/skills/skills.css", "utf8")

  assert.doesNotMatch(
    css,
    /\.wfx-onboarding-head::before\s*\{[^}]*url\("\/visuals\/premium\/green-corridor\.webp"\)/s,
  )
  assert.match(css, /url\("\/visuals\/premium\/night-letter-640\.webp"\)/)
  assert.match(css, /url\("\/visuals\/premium\/umbrella-heir-640\.webp"\)/)
  assert.doesNotMatch(css, /\.wfx-command::before\s*\{[^}]*umbrella-heir\.webp/s)
  assert.match(skills, /night-letter-640\.webp/)
})

test("PERF-P0-E 浏览器性能验收脚本存在", () => {
  assert.ok(fs.existsSync("scripts/verify-homepage-performance.mjs"))
})
