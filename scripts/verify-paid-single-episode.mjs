import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import {
  PaidAcceptanceConfigError,
  formatPaidAcceptanceMarkdown,
  readPaidAcceptanceConfig,
  runPaidAcceptance,
} from "../lib/ops/paid-acceptance.ts"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

let config
try {
  config = readPaidAcceptanceConfig(process.env)
} catch (error) {
  if (error instanceof PaidAcceptanceConfigError) {
    console.error(`[paid-acceptance] ${error.message}`)
    process.exit(2)
  }
  throw error
}

let report
try {
  report = await runPaidAcceptance(config)
} catch (error) {
  console.error(
    `[paid-acceptance] 验收查询失败：${error instanceof Error ? error.message : String(error)}`,
  )
  process.exit(1)
}

const outputDir = path.isAbsolute(config.outputDir)
  ? config.outputDir
  : path.resolve(repoRoot, config.outputDir)
await fs.mkdir(outputDir, { recursive: true })
const stamp = new Date(report.generatedAt).toISOString().replace(/[:.]/g, "-")
const basePath = path.join(outputDir, `${report.projectId}-${stamp}`)
const reportJson = `${basePath}.json`
const reportMarkdown = `${basePath}.md`
await Promise.all([
  fs.writeFile(reportJson, `${JSON.stringify(report, null, 2)}\n`, "utf8"),
  fs.writeFile(reportMarkdown, `${formatPaidAcceptanceMarkdown(report)}\n`, "utf8"),
])

console.log(JSON.stringify({
  passed: report.passed,
  projectId: report.projectId,
  summary: report.summary,
  blockers: report.blockers,
  reportJson,
  reportMarkdown,
}, null, 2))

process.exit(report.passed ? 0 : 1)
