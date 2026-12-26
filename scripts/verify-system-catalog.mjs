import { createHash } from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import { spawnSync } from "node:child_process"
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"

import { SYSTEM_BGM_TRACKS } from "../lib/audio/system-bgm.ts"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const require = createRequire(import.meta.url)
const ffprobePath = require("@ffprobe-installer/ffprobe").path
const systemDir = path.join(repoRoot, "public", "audio", "bgm", "system")
const errors = []
const tracks = []

function fail(message) {
  errors.push(message)
}

function probeDurationMs(filePath) {
  const result = spawnSync(ffprobePath, [
    "-v", "error",
    "-show_entries", "format=duration",
    "-of", "default=nw=1:nk=1",
    filePath,
  ], { encoding: "utf8" })
  if (result.status !== 0) return null
  const seconds = Number(result.stdout.trim())
  return Number.isFinite(seconds) && seconds > 0 ? Math.round(seconds * 1000) : null
}

const seenIds = new Set()
const seenNames = new Set()
const seenStorageKeys = new Set()
const referencedFiles = new Set()

for (const track of SYSTEM_BGM_TRACKS) {
  if (!track.id || seenIds.has(track.id)) fail(`重复或缺失曲目 ID：${track.id || "(空)"}`)
  seenIds.add(track.id)
  if (!track.name || seenNames.has(track.name)) fail(`重复或缺失曲目名称：${track.name || "(空)"}`)
  seenNames.add(track.name)
  if (!track.storageKey || seenStorageKeys.has(track.storageKey)) {
    fail(`重复或缺失存储键：${track.storageKey || "(空)"}`)
  }
  seenStorageKeys.add(track.storageKey)
  if (!track.storageKey.startsWith("audio/bgm/system/")) {
    fail(`${track.id} storageKey 不在系统曲库目录：${track.storageKey}`)
  }
  const fileName = path.basename(track.storageKey)
  referencedFiles.add(fileName)
  const filePath = path.join(repoRoot, "public", track.storageKey)
  if (!fs.existsSync(filePath)) {
    fail(`${track.id} 缺少音频文件：${track.storageKey}`)
    tracks.push({ id: track.id, ok: false })
    continue
  }
  const bytes = fs.statSync(filePath).size
  if (bytes <= 10_000) fail(`${track.id} 音频文件过小：${bytes} bytes`)
  const sha256 = createHash("sha256").update(fs.readFileSync(filePath)).digest("hex")
  if (!track.sha256 || track.sha256 !== sha256) fail(`${track.id} SHA-256 与磁盘文件不一致`)
  if (track.previewUrl !== `/${track.storageKey}`) {
    fail(`${track.id} previewUrl 未指向系统曲库文件：${track.previewUrl}`)
  }
  if (!track.licenseConfirmed || !track.licenseName || !track.attribution) {
    fail(`${track.id} 版权元数据不完整`)
  }
  const actualDurationMs = probeDurationMs(filePath)
  if (actualDurationMs === null) {
    fail(`${track.id} FFprobe 无法读取时长`)
  } else if (Math.abs(actualDurationMs - track.durationMs) > 1_500) {
    fail(`${track.id} 声明时长 ${track.durationMs}ms 与实际 ${actualDurationMs}ms 偏差超过 1.5 秒`)
  }
  tracks.push({
    id: track.id,
    name: track.name,
    bytes,
    declaredDurationMs: track.durationMs,
    actualDurationMs,
    ok: true,
  })
}

const actualFiles = fs.existsSync(systemDir)
  ? fs.readdirSync(systemDir).filter((name) => name.toLowerCase().endsWith(".mp3"))
  : []
if (!fs.existsSync(systemDir)) fail(`系统曲库目录不存在：${systemDir}`)
for (const file of actualFiles) {
  if (!referencedFiles.has(file)) fail(`目录中存在未被曲库引用的音频：${file}`)
}
for (const file of referencedFiles) {
  if (!actualFiles.includes(file)) fail(`曲库引用的音频不在目录中：${file}`)
}

const result = {
  ok: errors.length === 0,
  checked: SYSTEM_BGM_TRACKS.length,
  directory: path.relative(repoRoot, systemDir).replace(/\\/g, "/"),
  errors,
  tracks,
}
console.log(JSON.stringify(result, null, 2))
process.exit(result.ok ? 0 : 1)
