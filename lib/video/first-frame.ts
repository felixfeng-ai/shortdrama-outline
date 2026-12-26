import { spawnSync } from "node:child_process"

import { resolveFfmpegPath } from "./render-engine.ts"

export interface VideoFirstFrame {
  bytes: Uint8Array
  mime: string
}

export interface FirstFrameCompressionOptions {
  maxWidth?: number
  quality?: number
}

export type FirstFrameTranscode = (
  frame: VideoFirstFrame,
  args: string[],
) => VideoFirstFrame | null

const DEFAULT_THRESHOLD_BYTES = 320 * 1024
const DEFAULT_MAX_WIDTH = 768
const DEFAULT_QUALITY = 5

export function buildFirstFrameCompressionArgs(
  maxWidth = DEFAULT_MAX_WIDTH,
  quality = DEFAULT_QUALITY,
): string[] {
  const width = Math.max(64, Math.floor(maxWidth))
  const q = Math.max(1, Math.min(31, Math.floor(quality)))
  return [
    "-hide_banner",
    "-loglevel", "error",
    "-i", "pipe:0",
    "-vf", `scale='min(${width},iw)':-2`,
    "-frames:v", "1",
    "-q:v", String(q),
    "-f", "image2pipe",
    "-vcodec", "mjpeg",
    "pipe:1",
  ]
}

function isJpeg(bytes: Uint8Array): boolean {
  return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
}

function ffmpegTranscode(frame: VideoFirstFrame, args: string[]): VideoFirstFrame | null {
  try {
    const result = spawnSync(resolveFfmpegPath(), args, {
      input: Buffer.from(frame.bytes),
      maxBuffer: 32 * 1024 * 1024,
      windowsHide: true,
    })
    if (result.error || result.status !== 0 || !result.stdout?.length) return null
    const bytes = new Uint8Array(result.stdout)
    if (!isJpeg(bytes)) return null
    return { bytes, mime: "image/jpeg" }
  } catch {
    return null
  }
}

/**
 * 生产服务器到 MiniMax 的大请求上传带宽可能很慢，1.4MB PNG 转成 data URI 后会超过
 * 60 秒提交超时。这里只压缩发往供应商的请求字节：缩小到最大宽度 768 的 JPEG；
 * 已落盘的首帧资产、质量检查与用户下载都保持原图。压缩失败或变大时回退原图，
 * 不能让一次转码异常阻断视频任务。
 */
export function prepareVideoFirstFrame(
  frame: VideoFirstFrame,
  options: FirstFrameCompressionOptions & {
    thresholdBytes?: number
    transcode?: FirstFrameTranscode
  } = {},
): VideoFirstFrame {
  const threshold = Math.max(0, options.thresholdBytes ?? DEFAULT_THRESHOLD_BYTES)
  if (frame.bytes.length <= threshold) return frame

  const args = buildFirstFrameCompressionArgs(
    options.maxWidth ?? DEFAULT_MAX_WIDTH,
    options.quality ?? DEFAULT_QUALITY,
  )
  const transcode = options.transcode ?? ffmpegTranscode
  const compressed = transcode(frame, args)
  if (!compressed || compressed.bytes.length === 0) return frame
  if (compressed.bytes.length >= frame.bytes.length) return frame
  return compressed
}
