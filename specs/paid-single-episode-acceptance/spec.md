# 真实付费单集验收与成本账本

## 目标

把「真实付费单集验收」变成可重复执行、可审计、不会误触发的工程能力：
用真实供应商完成一集短剧后，能够核对视频任务终态、实际成本、交付包与基础设施健康状态，
并把结果留成 JSON / Markdown 证据。

本轮不自动创建付费任务、不发送真实邮件或 Push、不改变首页与工作台 UI。

## R1 付费验收配置守卫

- 必须显式设置 `PAID_ACCEPTANCE=1`，缺省或其它值一律拒绝执行。
- 必须提供 `PAID_ACCEPTANCE_PROJECT_ID` 与 `PAID_ACCEPTANCE_MAX_YUAN`（大于 0 且不超过 500 元），
  预算上限用于拦截错误项目或异常任务导致的高额验收。
- 必须提供 `PAID_ACCEPTANCE_BASE_URL` 或 `BASE_URL`。非本机地址必须同时提供
  `PAID_ACCEPTANCE_COOKIE` 或 `PAID_ACCEPTANCE_BEARER_TOKEN`。
- 默认禁止本机地址，只有显式设置 `PAID_ACCEPTANCE_ALLOW_LOCAL=1` 才允许，避免把本地 mock 数据当成真实付费验收。
- 配置错误只能以非零退出码结束并输出明确原因，不能发起任何网络请求。

## R2 实际视频成本账本

- 视频任务成功时，优先按供应商回传的 `usage.output_seconds` 计费；缺失时依次使用
  供应商返回的实际时长、请求时长、任务预估成本。
- 实际分辨率缺失或不支持时回退到请求分辨率；仍无法计算时保留任务预估成本，不能把实际成本记成 0。
- 实际成本写回 `generation_tasks.actual_cost_micros`，并同步到 `generation_batches.actual_cost_micros`。
- 任务 `generation_meta` 保存计费来源、计费秒数、实际分辨率与原始 usage，便于验收和复盘。
- 异步视频提交成功后保留预扣，对账成功才结算；失败或取消全额释放，不向用户收取未成功任务的额度。

## R3 单集验收报告

- 验收脚本只做只读查询：`/api/health`、`/api/quota`、`/api/video/generations`、
  `/api/video/delivery-packages`，不得 POST 或修改项目。
- 以下条件全部满足才判定通过：
  - 健康检查 `ok === true`；
  - 至少存在 1 个成功的视频任务，且所有视频任务均为 `succeeded`；
  - 所有视频任务的 providerId 都不含 mock / fake / test；
  - 每个成功视频任务都有大于 0 的实际成本记录；
  - 视频实际成本合计不超过验收预算；
  - 至少存在 1 个 `ready` 交付包，且包内交付项全部 `ready`。
- 报告包含任务状态分布、失败率、预估/实际成本、交付包状态与逐项检查结果。
- 报告同时输出 JSON 与 Markdown；Markdown 附带邮箱、审阅、Push、系统曲库人工验收清单，
  人工项不参与自动通过判定，避免把未验证事项伪装成已完成。

## R4 系统曲库验收

- 新增 `verify:system-catalog` 脚本，逐首检查系统 BGM：
  文件存在且非空、SHA-256 一致、`previewUrl` 指向真实文件、版权元数据完整、
  ID/名称/文件不重复、FFprobe 读取的真实时长与声明时长误差不超过 1.5 秒。
- 目录中存在未被曲库引用的 MP3 或曲库引用不存在的 MP3 都判定失败。

## 非目标

- 不自动调用真实供应商生成内容。
- 不新增数据库表，不迁移 SQLite。
- 不重构视频任务队列或供应商适配层。
- 不自动验证邮箱收件、审阅页面点击与设备 Push 到达，本轮以人工清单保留验收责任。
