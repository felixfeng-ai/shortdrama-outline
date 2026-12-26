import { test } from "node:test"
import assert from "node:assert/strict"

import { recoverAutoMutedDialogue } from "../lib/video/smart-film.ts"
import type { TimelineDialogueLine } from "../lib/video/render-types.ts"
import type { TimelineClip, TimelinePayload } from "../lib/timeline/types.ts"

function clip(overrides: Partial<TimelineClip>): TimelineClip {
  return {
    id: "clip-1",
    shotId: "shot-1",
    shotNumber: 1,
    scene: "码头",
    speaker: "陈默",
    dialogue: "台词",
    sourceAssetId: "video-1",
    sourceDurationMs: 10_000,
    durationMs: 10_000,
    expectedDurationMs: 10_000,
    inMs: 0,
    outMs: 10_000,
    muted: true,
    volume: 1,
    status: "ready",
    reason: null,
    ...overrides,
  }
}

function line(id: string, overrides: Partial<TimelineDialogueLine> = {}): TimelineDialogueLine {
  return {
    clipId: id,
    shotId: `shot-${id}`,
    shotNumber: 1,
    startMs: 0,
    effectiveDurationMs: 10_000,
    speaker: "陈默",
    dialogue: "台词",
    muted: true,
    taskId: "task-1",
    assetId: "tts-1",
    storageKey: "generated/tts.mp3",
    previewUrl: "/api/generated-assets/tts-1",
    durationMs: 2_000,
    overflow: false,
    ...overrides,
  }
}

test("SMART-FILM-RECOVER-1 自动静音与旧版无标记静音在补配音后恢复，手动静音保持", () => {
  const payload = {
    schemaVersion: 1,
    projectId: "project-1",
    episode: 1,
    fps: 30,
    clips: [
      clip({ id: "legacy" }),
      clip({ id: "auto", autoMuted: true }),
      clip({ id: "manual", autoMuted: false }),
      clip({ id: "no-dialogue", dialogue: "", speaker: "" }),
    ],
    readyCount: 4,
    blockedCount: 0,
    totalDurationMs: 40_000,
    subtitle: { enabled: true },
    audio: { dialogueVolume: 1, bgmAssetId: null, bgmVolume: 0.3 },
  } satisfies TimelinePayload
  const lines = [
    line("legacy"),
    line("auto"),
    line("manual"),
    line("no-dialogue", { dialogue: "" }),
  ]

  const recovered = recoverAutoMutedDialogue(payload, lines)

  assert.equal(recovered, 2)
  const byId = new Map(payload.clips.map((item) => [item.id, item]))
  assert.equal(byId.get("legacy")?.muted, false)
  assert.equal(byId.get("legacy")?.autoMuted, true)
  assert.equal(byId.get("auto")?.muted, false)
  assert.equal(byId.get("auto")?.autoMuted, true)
  assert.equal(byId.get("manual")?.muted, true)
  assert.equal(byId.get("manual")?.autoMuted, false)
  assert.equal(byId.get("no-dialogue")?.muted, true)
})
