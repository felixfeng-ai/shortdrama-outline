import { spawnSync } from 'node:child_process'
import path from 'node:path'

const apiUrl = (process.env.EXPO_PUBLIC_API_URL || 'https://veyatv.com').replace(/\/+$/, '')
if (!/^https:\/\//.test(apiUrl)) {
  throw new Error('生产 Web 打包必须使用 HTTPS API 地址')
}

const result = spawnSync(
  process.execPath,
  [
    path.resolve('node_modules/expo/bin/cli'),
    'export',
    '--platform',
    'web',
    '--output-dir',
    'dist',
    '--clear',
  ],
  {
    cwd: process.cwd(),
    stdio: 'inherit',
    env: { ...process.env, EXPO_PUBLIC_API_URL: apiUrl, NODE_ENV: 'production' },
  },
)

if (result.error) throw result.error
process.exit(result.status ?? 1)
