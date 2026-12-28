import fs from "node:fs"
import { Readable } from "node:stream"
import { NextResponse } from "next/server"

import { mobileApkFilePath } from "@/lib/mobile-apk"
import { resolveRuntimeMobileRelease } from "@/lib/mobile-release-store"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

function apkDownloadHeaders(size: number, version: string) {
  const safeVersion = version.replace(/[^0-9A-Za-z._-]/g, "") || "1.0.0"
  return {
    "Content-Type": "application/vnd.android.package-archive",
    "Content-Length": String(size),
    "Content-Disposition": `attachment; filename="VeyaTV-${safeVersion}.apk"`,
    "Cache-Control": "public, max-age=0, must-revalidate",
    "X-Content-Type-Options": "nosniff",
  }
}

/**
 * 稳定下载地址：二维码永远指向这里。
 * 优先直接流式返回服务器托管的 APK；文件尚未发布时才回退到运行时清单外部链接。
 */
export async function GET(req: Request) {
  const release = resolveRuntimeMobileRelease()
  const apkPath = mobileApkFilePath()
  try {
    const stat = await fs.promises.stat(apkPath)
    if (stat.isFile() && stat.size > 0) {
      const body = Readable.toWeb(fs.createReadStream(apkPath)) as ReadableStream
      return new Response(body, {
        status: 200,
        headers: apkDownloadHeaders(stat.size, release.version),
      })
    }
  } catch {}

  const target = release.android.url
  let targetUrl: URL | null = null
  try {
    targetUrl = new URL(target)
  } catch {}
  if (!targetUrl || targetUrl.pathname === "/app/download/android") {
    return NextResponse.json(
      { success: false, data: null, error: "Android 安装包暂未发布" },
      { status: 503, headers: { "cache-control": "no-store" } },
    )
  }
  const response = NextResponse.redirect(target, 302)
  response.headers.set("cache-control", "no-store, max-age=0")
  return response
}
