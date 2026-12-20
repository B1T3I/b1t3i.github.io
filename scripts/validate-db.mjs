import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const url = 'postgresql://localhost:5432/cs_legacy_validation'
const entry = fileURLToPath(new URL('../node_modules/prisma/build/index.js', import.meta.url))
const result = spawnSync(process.execPath, [entry, 'validate'], {
  stdio: 'inherit',
  env: { ...process.env, DATABASE_URL: url, DIRECT_URL: url },
})
if (result.error) throw result.error
process.exitCode = result.status ?? 1
