import path from "node:path"

import { getDataDir } from "./assets/db.ts"

export const MOBILE_APK_FILENAME = "veyatv-android.apk"

/**
 * 生产 APK 放在数据目录，避免 git reset 或 Next 构建覆盖。
 * 部署脚本下载并校验后原子替换，下载路由直接读取该文件。
 */
export function mobileApkFilePath(
  env: Record<string, string | undefined> = process.env,
): string {
  const configured = env.CHENGJU_APP_APK_FILE?.trim()
  if (configured && configured !== "undefined") return path.resolve(configured)
  return path.join(getDataDir(), "app-releases", MOBILE_APK_FILENAME)
}
