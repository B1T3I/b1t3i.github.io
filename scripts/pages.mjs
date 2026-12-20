import { copyFileSync, existsSync, readdirSync } from 'node:fs'
import { join, sep } from 'node:path'

// On Windows, static segment paths can retain directory separators.
// Keep originals and supply the dot-separated URLs requested by the App Router.
for (const file of readdirSync('out', { recursive: true })) {
  if (!file.endsWith('.txt')) continue
  const parts = file.split(sep)
  const start = parts.findIndex((part) => part.startsWith('__next.'))
  if (start < 0 || start === parts.length - 1) continue
  const target = join('out', ...parts.slice(0, start), parts.slice(start).join('.'))
  if (!existsSync(target)) copyFileSync(join('out', file), target)
}
