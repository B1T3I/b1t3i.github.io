// Reprocessa o inventário conferido. A origem de cada escudo aponta a um commit imutável.
// node scripts/import-entrants-badges.mjs [pasta-local-de-originais]
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { setTimeout as pause } from 'node:timers/promises'
import sharp from 'sharp'

const inventory = JSON.parse(await readFile('src/data/entrant-marks.json', 'utf8'))
const inputDir = process.argv[2]
await mkdir('public/logos/participants', { recursive: true })
for (const [path, url] of Object.entries(inventory)) {
  if (
    !/^\/logos\/participants\/(old|csgo|cs2)-[a-z0-9]+\.webp$/.test(path) ||
    !/^https:\/\/raw\.githubusercontent\.com\/(Juknum\/counter-strike-icons|kokarn\/csgo-data)\/[a-f0-9]{40}\/[^?]*\.(svg|png)$/.test(
      url,
    )
  )
    throw Error(path)
  const file = path.split('/').at(-1).replace('-', '_').replace('.webp', url.slice(-4))
  let original
  if (inputDir) original = await readFile(join(inputDir, file))
  else {
    await pause(600)
    const response = await fetch(url, { redirect: 'error' })
    if (!response.ok) throw Error(url)
    original = Buffer.from(await response.arrayBuffer())
  }
  const raster = await sharp(original, url.endsWith('.svg') ? { density: 288 } : {})
    .resize(192, 192, { fit: 'inside', withoutEnlargement: url.endsWith('.png') })
    .webp({ lossless: true })
    .toBuffer()
  await writeFile('public' + path, raster)
}
