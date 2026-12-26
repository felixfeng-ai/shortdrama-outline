# 图片批次重试恢复与限流冷却

## 背景

生产真实付费单集验收中，13 张首帧批次触发通义万相限流：

- 仅把供应商文本错误当普通失败，三次短间隔重试后全部永久失败。
- 调用 `retry-failed` / `retry-task` 后任务变成 queued，但批次仍停在 `stopped/failed`，
  Worker 不领取该批次，任务永久卡住。

## R1 批次状态恢复

- `retryFailedImageBatch` 与 `retryFailedImageTask` 在重置失败任务的同时，必须把批次
  恢复为 `confirmed`，清空 `paused_at` 与 `finished_at`。
- 恢复后 Worker 能按原优先级与项目归属重新领取任务，成功后批次正常收敛为 `completed`。
- 没有失败任务时 `retryFailedImageBatch` 不得把已结束批次改为运行态。

## R2 限流识别与队列冷却

- 供应商错误文本包含 `rate limit`、`too many requests`、`429`、`限流/频率/频繁/请求过于频繁`
  时，视为可重试的限流错误，即使 HTTP 状态不是 429。
- 没有 `Retry-After` 时，首次限流等待 60 秒，第二次等待 120 秒。
- 同一数据库的图片队列共享供应商冷却窗口，冷却期内不领取新任务，避免并发任务轮流撞限流耗尽重试次数。
- 带 `retryAfterSeconds` 的 429 仍按供应商给出的时间等待。

## 非目标

- 不改变图片批次并发配置与优先级顺序。
- 不无限重试；单任务仍遵守 `maxAttempts`。
- 不修改供应商请求协议。
