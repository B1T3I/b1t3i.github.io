// CS_DATA_SOURCE=local node --import tsx scripts/audit-major-images.mjs
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import sharp from 'sharp'

if (process.env.CS_DATA_SOURCE === 'database') throw Error('Use o acervo local')
const require = createRequire(import.meta.url)
const { gallery } = require('../src/services/majors.ts')
const { exhibition, mapArt } = require('../src/services/dossier.ts')
const files = new Map(),
  rows = [],
  gaps = []
const editions = await gallery()
for (const e of editions) {
  const d = await exhibition(e)
  const f = d.feature,
    hero = f?.photo ?? e.art
  const roster = d.winner.players
  const row = {
    slug: e.id,
    cityCover: !f?.photo,
    repeatedCover: !d.teamPhoto || d.teamPhoto === hero,
    initials: roster.filter((p) => !f?.portraits[p.nick]).map((p) => p.nick),
    galleryWithoutPortrait: e.portraits?.[e.mvp] || e.portrait ? null : e.mvp,
    slots: {},
  }
  rows.push(row)
  function add(slot, path) {
    if (!path) {
      gaps.push([e.id, slot])
      return
    }
    row.slots[slot] = path
    if (!files.has(path)) files.set(path, [])
    files.get(path).push(e.id + '/' + slot)
  }
  add('city', e.art)
  if (e === editions[0])
    add('galleryCover', e.champion === 'FURIA' ? '/images/teams/furia.webp' : e.art)
  add('logo', e.logo)
  add('championBadge', e.badge)
  if (e.portrait) add('gallery', e.portrait)
  for (const [nick, path] of Object.entries(e.portraits ?? {})) add('hall/' + nick, path)
  add('cover', hero)
  add('winner', d.teamPhoto ?? hero)
  for (const t of d.teams) add('team/' + t.id, t.badge)
  for (const p of roster) if (f?.portraits[p.nick]) add('portrait/' + p.nick, f.portraits[p.nick])
  for (const [i, m] of d.moments.entries()) add('moment/' + i, m.scene)
  for (const p of d.final.maps) add('final/' + p.name, mapArt(p.name, e.gameId))
}
const inventory = [],
  hashes = new Map()
for (const [path, locations] of files) {
  try {
    const bytes = readFileSync('public' + path)
    const image = sharp(bytes, { failOn: 'warning' })
    const { width, height } = await image.metadata()
    const { channels } = await image.stats()
    if (!width || !height || (channels.length === 4 && !channels[3].max))
      throw Error('Imagem vazia')
    const hash = createHash('sha256').update(bytes).digest('hex')
    if (!hashes.has(hash)) hashes.set(hash, [])
    hashes.get(hash).push(path)
    inventory.push({ path, width, height, hash, locations })
  } catch (error) {
    gaps.push([path, error.message])
  }
}
const duplicates = [...hashes.values()].filter((g) => g.length > 1)
const totals = {
  editions: rows.length,
  files: files.size,
  broken: gaps.length,
  duplicateGroups: duplicates.length,
  cityCovers: rows.filter((r) => r.cityCover).length,
  repeatedCovers: rows.filter((r) => r.repeatedCover).length,
  initials: rows.flatMap((r) => r.initials).length,
}
console.log(JSON.stringify({ totals, gaps, duplicates, rows, inventory }, null, 2))
if (gaps.length) process.exitCode = 1
