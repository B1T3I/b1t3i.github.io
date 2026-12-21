import { copyFileSync, existsSync, readdirSync, statSync, unlinkSync } from 'node:fs'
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

// Fail closed if a private file is copied from public into the Pages artifact.
for (const entry of readdirSync('out', { recursive: true, withFileTypes: true })) {
  if (entry.isDirectory()) continue
  const name = entry.name
  // Next also copies local empty directory markers. Keep them out of the export.
  if (entry.isFile() && name === '.gitkeep') {
    const path = join(entry.parentPath, name)
    if (statSync(path).size === 0) {
      unlinkSync(path)
      continue
    }
  }
  const asset = /\.(?:webp|svg|woff2|png|ico|css|js|html|xml)$/i.test(name)
  const text = /^(?:robots|OFL-Barlow|index|__PAGE__|__next\..+)\.txt$/.test(name)
  const stats = name === 'estatisticas.json' && /[\\/]majors[\\/][a-z0-9-]+$/.test(entry.parentPath)
  const notice = name === 'LICENSE' && entry.parentPath === join('out', 'logos', 'participants')
  if (!entry.isFile() || name.startsWith('.') || !(asset || text || stats || notice)) {
    throw new Error('Arquivo inesperado na exportação do Pages: ' + name)
  }
}
