import { NextResponse } from "next/server"

import { errorResponse, ok } from "@/lib/api"
import { resolveRuntimeMobileRelease } from "@/lib/mobile-release-store"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

function publicOrigin(req: Request): string {
  const configured = process.env.CHENGJU_SITE_URL?.trim()
  if (configured) {
    try {
      const url = new URL(configured)
      if (url.protocol === "https:") return url.origin
    } catch {}
  }
  const host = req.headers.get("x-forwarded-host")?.split(",")[0]?.trim()
    || req.headers.get("host")?.trim()
  const proto = req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim()
    || new URL(req.url).protocol.replace(":", "")
  return host ? `${proto}://${host}` : new URL(req.url).origin
}

export async function GET(req: Request) {
  try {
    const release = resolveRuntimeMobileRelease()
    const origin = publicOrigin(req)
    return NextResponse.json(ok({
      release,
      stableUrl: new URL("/app/download/android", origin).toString(),
      pageUrl: new URL("/app", origin).toString(),
      qrImage: "/app-download-qr.png?v=2",
    }), {
      headers: { "cache-control": "no-store" },
    })
  } catch (error) {
    const { body, status, headers } = errorResponse(error)
    return NextResponse.json(body, { status, headers })
  }
}
