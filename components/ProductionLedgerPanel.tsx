'use client'

import { useEffect, useState } from 'react'
import { copyText } from '@/lib/export'
import {
  productionLedgerCsv,
  type ProductionLedger,
} from '@/lib/production-ledger'
import type { EpisodeQuote } from '@/lib/pricing/quote'
import SmoothCollapse from './SmoothCollapse'

interface Props {
  open: boolean
  ledger: ProductionLedger
  projectId: string | null
}

function priority(row: ProductionLedger['rows'][number]): number {
  return (row.status === 'rework' ? 100 : 0)
    + row.openComments * 20
    + row.qcIssues.length * 10
    + row.missingReferences.length * 5
    + (row.status === 'todo' ? 1 : 0)
}

function statusLabel(status: ProductionLedger['rows'][number]['status']): string {
  if (status === 'done') return '已出图'
  if (status === 'rework') return '需返修'
  return '待出图'
}

function yuan(micros: number): string {
  return `¥${(Math.max(0, micros) / 1_000_000).toFixed(2)}`
}

export default function ProductionLedgerPanel({ open, ledger, projectId }: Props) {
  const [copied, setCopied] = useState(false)
  const [delivery, setDelivery] = useState<null | {
    totalPackages: number
    readyPackages: number
    approvedEpisodes: number
    publishedEpisodes: number
    totalViews: number
    weightedRetention3s: number
    completionRate: number
    totalCostUnits: number
    costPerThousandViews: number
  }>(null)
  const [quote, setQuote] = useState<EpisodeQuote | null>(null)
  const rows = ledger.rows.slice().sort((left, right) =>
    priority(right) - priority(left)
    || left.episode - right.episode
    || left.shot - right.shot
  )

  async function copyLedger() {
    const done = await copyText(productionLedgerCsv(ledger))
    setCopied(done)
  }

  useEffect(() => {
    if (!open || !projectId) return
    let cancelled = false
    fetch(`/api/projects/${encodeURIComponent(projectId)}/delivery-summary`, {
      cache: 'no-store',
    })
      .then((response) => response.json())
      .then((payload) => {
        if (!cancelled && payload?.success) setDelivery(payload.data.summary)
      })
      .catch(() => undefined)
    return () => { cancelled = true }
  }, [open, projectId])

  useEffect(() => {
    if (!open || !projectId) return
    let cancelled = false
    // 报价是只读辅助信息；读取失败时保持台账原样，不阻断生产操作。
    fetch(`/api/projects/${encodeURIComponent(projectId)}/quote`, { cache: 'no-store' })
      .then((response) => response.json())
      .then((payload) => {
        if (!cancelled && payload?.success) setQuote(payload.data.quote as EpisodeQuote)
      })
      .catch(() => undefined)
    return () => { cancelled = true }
  }, [open, projectId])

  return (
    <SmoothCollapse open={open} className="brief">
      <div className="brief-body production-ledger-panel">
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 rounded-chip border border-surface-line bg-surface-soft px-3 py-2 text-[10.5px] text-ink-500 sm:grid-cols-4">
          <span>镜头 {ledger.summary.totalShots}</span>
          <span>完成 {ledger.summary.doneShots}</span>
          <span>返修 {ledger.summary.reworkShots}</span>
          <span>待出图 {ledger.summary.todoShots}</span>
          <span>质检问题 {ledger.summary.issueShots}</span>
          <span>缺参考 {ledger.summary.missingReferenceShots}</span>
          <span>未处理批注 {ledger.summary.openComments}</span>
          <span>失败任务 {ledger.summary.failedTasks}</span>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-1 rounded-chip border border-surface-line bg-surface-soft px-3 py-2 text-[10.5px] text-ink-500 sm:grid-cols-4">
          <span>交付包 {delivery?.totalPackages ?? 0}</span>
          <span>可用 {delivery?.readyPackages ?? 0}</span>
          <span>审核通过 {delivery?.approvedEpisodes ?? 0} 集</span>
          <span>已发布 {delivery?.publishedEpisodes ?? 0} 集</span>
          <span>播放 {delivery?.totalViews ?? 0}</span>
          <span>3 秒留存 {Math.round((delivery?.weightedRetention3s ?? 0) * 100)}%</span>
          <span>完播率 {Math.round((delivery?.completionRate ?? 0) * 100)}%</span>
          <span>千播成本 {(delivery?.costPerThousandViews ?? 0).toFixed(2)} 额度</span>
        </div>

        <section className="production-quote border-t border-surface-line pt-3" aria-label="生产报价">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <p className="text-[9.5px] font-medium uppercase text-ink-400">
                PRODUCTION QUOTE
              </p>
              <h3 className="mt-0.5 text-[13px] font-medium text-ink-800">
                全项目预计报价
                {quote?.shotCount ? ` · ${quote.shotCount} 镜` : ''}
              </h3>
              <p className="mt-0.5 text-[10px] leading-relaxed text-ink-400">
                按当前分镜、视频能力与已启用配音计算；实际支出以任务账本为准。
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-[10px] text-ink-400">
                预计
                <b className="ml-1.5 font-mono text-[18px] font-semibold tabular-nums text-ink-900">
                  {quote ? yuan(quote.estimatedCostMicros) : '—'}
                </b>
              </span>
              <span className="text-[10px] tabular-nums text-ink-500">
                预算上限 {quote ? yuan(quote.budgetUpperBoundMicros) : '—'}
              </span>
              <span className="text-[10px] tabular-nums text-ink-500">
                预计 {quote ? `${quote.estimatedUnits} 额度` : '—'}
              </span>
            </div>
          </div>

          {quote && quote.lines.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-chip border border-surface-line bg-surface-line sm:grid-cols-4">
              {quote.lines.map((line) => (
                <div key={line.id} className="min-w-0 bg-surface-soft px-3 py-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[10px] text-ink-500">{line.label}</span>
                    <b className={`shrink-0 font-mono text-[11px] font-medium tabular-nums ${
                      line.available ? 'text-ink-800' : 'text-ink-400'
                    }`}>
                      {line.available ? yuan(line.costMicros) : '未启用'}
                    </b>
                  </div>
                  <p className="mt-1 truncate text-[9.5px] leading-relaxed text-ink-400">
                    {line.detail}
                  </p>
                  <p className="mt-0.5 text-[9px] tabular-nums text-ink-400">
                    {line.available ? `${line.units} 额度` : '不计入总价'}
                  </p>
                </div>
              ))}
            </div>
          )}

          {quote && quote.warnings.length > 0 && (
            <p className="mt-2 text-[10px] leading-relaxed text-accent-700">
              {quote.warnings.join('；')}
            </p>
          )}
        </section>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[10.5px] text-ink-400">
            逐镜汇总批注、质检、任务与采用图；按问题优先排序。
          </p>
          <button
            type="button"
            onClick={() => void copyLedger()}
            className="min-h-8 rounded-chip border border-surface-line px-2.5 text-[10px] text-ink-600
              transition-colors hover:border-accent-300 hover:text-accent-700"
          >
            {copied ? '台账已复制' : '复制台账 CSV'}
          </button>
          {projectId && (
            <a
              href={`/delivery/${encodeURIComponent(projectId)}`}
              className="min-h-8 rounded-chip border border-surface-line px-2.5 text-[10px] leading-8 text-ink-600
                transition-colors hover:border-accent-300 hover:text-accent-700"
            >
              打开交付中心
            </a>
          )}
        </div>

        {rows.length === 0 ? (
          <p className="text-[11px] text-ink-500">还没有分镜，暂时无法生成生产台账。</p>
        ) : (
          <ul className="grid gap-2">
            {rows.slice(0, 20).map((row) => (
              <li
                key={row.entityId}
                className="grid gap-1 rounded-chip border border-surface-line bg-surface-soft px-3 py-2"
              >
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <strong className="text-[11.5px] font-medium text-ink-800">
                    第 {row.episode || '?'} 集 · 第 {row.shot} 镜 · {row.scene}
                  </strong>
                  <span className="text-[10px] text-ink-400">{statusLabel(row.status)}</span>
                  {row.openComments > 0 && (
                    <span className="text-[10px] text-accent-700">批注 {row.openComments}</span>
                  )}
                  {row.qcIssues.length > 0 && (
                    <span className="text-[10px] text-accent-700">质检 {row.qcIssues.length}</span>
                  )}
                </div>
                <p className="text-[10.5px] leading-relaxed text-ink-500">
                  {row.qcIssues[0] || row.latestComment || row.latestTask?.error || '当前没有阻断信息'}
                </p>
                <p className="truncate text-[9.5px] text-ink-400">
                  {row.entityId} · {row.ratio} · {row.duration}s · 采用图 {row.hasSelectedAsset ? '有' : '无'}
                </p>
              </li>
            ))}
          </ul>
        )}
        {rows.length > 20 && (
          <p className="text-[10.5px] text-ink-400">另有 {rows.length - 20} 镜未展开；导出 CSV 可查看完整台账。</p>
        )}
      </div>
    </SmoothCollapse>
  )
}
