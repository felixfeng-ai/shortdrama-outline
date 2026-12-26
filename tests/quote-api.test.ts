import { test } from "node:test"
import assert from "node:assert/strict"

import { GET as getQuote } from "../app/api/projects/[id]/quote/route.ts"
import { createProject, createSnapshot } from "../lib/assets/repo.ts"
import { __resetDbForTests, getDbForRequest } from "../lib/assets/store.ts"

const OWNER = `anon_${"q".repeat(48)}`

test("QUOTE-API 单集报价接口只读复用项目分镜与服务端能力", async () => {
  const previous = {
    VIDEO_GENERATION_ENABLED: process.env.VIDEO_GENERATION_ENABLED,
    MINIMAX_API_KEY: process.env.MINIMAX_API_KEY,
    MINIMAX_VIDEO_MODEL: process.env.MINIMAX_VIDEO_MODEL,
    MINIMAX_VIDEO_RESOLUTION: process.env.MINIMAX_VIDEO_RESOLUTION,
    TTS_ENABLED: process.env.TTS_ENABLED,
    MINIMAX_TTS_API_KEY: process.env.MINIMAX_TTS_API_KEY,
    MINIMAX_TTS_PRICE_MICROS_PER_1K_CHARS: process.env.MINIMAX_TTS_PRICE_MICROS_PER_1K_CHARS,
  }
  process.env.VIDEO_GENERATION_ENABLED = "1"
  process.env.MINIMAX_API_KEY = "quote-test-key"
  process.env.MINIMAX_VIDEO_MODEL = "MiniMax-H3-Lite"
  process.env.MINIMAX_VIDEO_RESOLUTION = "768P"
  process.env.TTS_ENABLED = "1"
  process.env.MINIMAX_TTS_API_KEY = "quote-tts-key"
  process.env.MINIMAX_TTS_PRICE_MICROS_PER_1K_CHARS = "600000"
  try {
    __resetDbForTests(":memory:")
    const db = getDbForRequest()
    const project = createProject(db, "报价接口测试", OWNER)
    createSnapshot(db, {
      projectId: project.id,
      kind: "shots",
      payload: [
        { entityId: "quote-shot-1", episode: 1, shot: 1, speaker: "陈默", dialogue: "成交。", params: { duration: 10 } },
        { entityId: "quote-shot-2", episode: 1, shot: 2, speaker: "", dialogue: "", params: { duration: 10 } },
        { entityId: "quote-shot-3", episode: 2, shot: 1, speaker: "陈默", dialogue: "下一集。", params: { duration: 10 } },
      ],
    })
    const response = await getQuote(
      new Request(`http://localhost/api/projects/${project.id}/quote?episode=1`, {
        headers: { cookie: `chengju_sid=${OWNER}` },
      }),
      { params: Promise.resolve({ id: project.id }) },
    )
    const payload = await response.json()
    assert.equal(response.status, 200)
    assert.equal(payload.success, true)
    const quote = payload.data.quote
    assert.equal(quote.episode, 1)
    assert.equal(quote.shotCount, 2)
    assert.equal(quote.lines.find((line: { id: string }) => line.id === "video").costMicros, 5_200_000)
    assert.equal(quote.lines.find((line: { id: string }) => line.id === "first-frames").units, 4)

    const otherUser = await getQuote(
      new Request(`http://localhost/api/projects/${project.id}/quote?episode=1`, {
        headers: { cookie: `chengju_sid=anon_${"x".repeat(48)}` },
      }),
      { params: Promise.resolve({ id: project.id }) },
    )
    assert.equal(otherUser.status, 403)
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  }
})
