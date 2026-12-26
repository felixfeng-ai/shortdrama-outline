import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"

import {
  buildFirstFrameCompressionArgs,
  prepareVideoFirstFrame,
} from "../lib/video/first-frame.ts"

test("FIRST-FRAME-1 压缩参数限制 768 宽度并输出 JPEG 字节流", () => {
  const args = buildFirstFrameCompressionArgs()
  assert.ok(args.includes("pipe:0"))
  assert.ok(args.includes("pipe:1"))
  assert.ok(args.includes("scale='min(768,iw)':-2"))
  assert.ok(args.includes("mjpeg"))
  assert.ok(args.includes("-q:v"))
  assert.equal(args.includes("-y"), false)
})

test("FIRST-FRAME-2 大图压缩为更小的 JPEG，小图直接跳过 FFmpeg", () => {
  let calls = 0
  const large = {
    bytes: new Uint8Array(400 * 1024),
    mime: "image/png",
  }
  const compressed = prepareVideoFirstFrame(large, {
    transcode: (_frame, args) => {
      calls += 1
      assert.ok(args.includes("mjpeg"))
      return { bytes: new Uint8Array(80 * 1024), mime: "image/jpeg" }
    },
  })
  assert.equal(calls, 1)
  assert.equal(compressed.mime, "image/jpeg")
  assert.equal(compressed.bytes.length, 80 * 1024)

  const small = { bytes: new Uint8Array(100 * 1024), mime: "image/png" }
  const untouched = prepareVideoFirstFrame(small, {
    transcode: () => {
      calls += 1
      return { bytes: new Uint8Array(10), mime: "image/jpeg" }
    },
  })
  assert.equal(calls, 1)
  assert.equal(untouched, small)
})

test("FIRST-FRAME-3 压缩失败或输出变大时回退原图", () => {
  const frame = { bytes: new Uint8Array(500 * 1024), mime: "image/png" }
  const failed = prepareVideoFirstFrame(frame, {
    transcode: () => null,
  })
  assert.equal(failed, frame)

  const larger = prepareVideoFirstFrame(frame, {
    transcode: () => ({ bytes: new Uint8Array(600 * 1024), mime: "image/jpeg" }),
  })
  assert.equal(larger, frame)
})

test("FIRST-FRAME-4 真实 FFmpeg 能把样例图片压成更小的 JPEG", () => {
  const bytes = fs.readFileSync("public/sample/storyboard-ticket.jpg")
  const frame = { bytes: new Uint8Array(bytes), mime: "image/jpeg" }
  const compressed = prepareVideoFirstFrame(frame, {
    thresholdBytes: 1_000,
    maxWidth: 512,
  })
  assert.equal(compressed.mime, "image/jpeg")
  assert.ok(compressed.bytes.length > 1_000)
  assert.ok(compressed.bytes.length < frame.bytes.length)
})
