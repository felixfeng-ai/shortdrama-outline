import { test } from "node:test"
import assert from "node:assert/strict"

import { isAllowedPushEndpoint, readPushSubscription } from "../lib/push/subscription.ts"

test("PUSH-HOST-1 Chrome 的 jmt 数字.google.com 推送端点被接受", () => {
  const endpoint = "https://jmt17.google.com/send/chrome-push-token"
  assert.equal(isAllowedPushEndpoint(endpoint), true)
  const parsed = readPushSubscription({
    endpoint,
    keys: { p256dh: "p256dh-key", auth: "auth-key" },
  })
  assert.equal(parsed?.endpoint, endpoint)
})

test("PUSH-HOST-2 不放行任意 google.com 或非 HTTPS 端点", () => {
  assert.equal(isAllowedPushEndpoint("https://evil.google.com/send/token"), false)
  assert.equal(isAllowedPushEndpoint("http://jmt17.google.com/send/token"), false)
  assert.equal(isAllowedPushEndpoint("https://jmt17.google.com.evil.example/send"), false)
  assert.equal(isAllowedPushEndpoint("https://fcm.googleapis.com/fcm/send/token"), true)
})
