import { NextResponse } from "next/server"

import { InputError, errorResponse, ok } from "@/lib/api"
import { assertProjectAccess } from "@/lib/assets/access"
import { latestSnapshot } from "@/lib/assets/repo"
import { getDbForRequest } from "@/lib/assets/store"
import { getMiniMaxSpeechAvailability } from "@/lib/audio/tts-model"
import { resolveProjectOwner } from "@/lib/auth/request"
import { buildEpisodeQuote, type QuoteShot } from "@/lib/pricing/quote"
import { getPublicVideoCapabilities } from "@/lib/video/model"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type RouteContext = {
  params: { id: string } | Promise<{ id: string }>
}

async function projectIdFrom(context: RouteContext): Promise<string> {
  const params = await context.params
  const id = typeof params.id === "string" ? params.id.trim() : ""
  if (!id) throw new InputError("缺少项目 id")
  return id
}

export async function GET(req: Request, context: RouteContext) {
  try {
    const projectId = await projectIdFrom(context)
    const db = getDbForRequest()
    assertProjectAccess(db, projectId, resolveProjectOwner(db, req))
    const url = new URL(req.url)
    const rawEpisode = url.searchParams.get("episode")
    let episode: number | null = null
    if (rawEpisode !== null && rawEpisode.trim() !== "") {
      const parsed = Number(rawEpisode)
      if (!Number.isSafeInteger(parsed) || parsed < 1) {
        throw new InputError("集号不正确")
      }
      episode = parsed
    }
    const snapshot = latestSnapshot(db, projectId, "shots")
    const shots = snapshot && Array.isArray(snapshot.payload)
      ? snapshot.payload as QuoteShot[]
      : []
    const tts = getMiniMaxSpeechAvailability()
    const quote = buildEpisodeQuote({
      projectId,
      episode,
      shots,
      videoCapabilities: getPublicVideoCapabilities(),
      videoModel: url.searchParams.get("model")?.trim() || undefined,
      videoResolution: url.searchParams.get("resolution")?.trim() || undefined,
      tts: {
        enabled: tts.enabled,
        pricePer1kCharsMicros: tts.pricePer1kCharsMicros,
        model: tts.model,
      },
    })
    return NextResponse.json(ok({ quote }), {
      headers: { "cache-control": "no-store" },
    })
  } catch (error) {
    const { body, status, headers } = errorResponse(error)
    return NextResponse.json(body, { status, headers })
  }
}
