// node --import tsx scripts/audit-majors.mjs [snapshot-local.json]
// Leitura offline. Produz somente o relatório JSON em stdout.
import { createRequire } from 'node:module'
import { existsSync, readFileSync } from 'node:fs'
import { isDeepStrictEqual } from 'node:util'

const require = createRequire(import.meta.url)
const { editions } = require('../prisma/catalog.ts')
const { localRecord } = require('../prisma/records.ts')
const { bracket } = require('../src/services/competition.ts')
const art = require('../src/data/map-art.json')
const db = process.argv[2] ? JSON.parse(readFileSync(process.argv[2], 'utf8')) : null
const count = (list, fn) => list.filter(fn).length
const rows = editions.map((e) => {
  const { competition, scores } = localRecord(e.id)
  const { teams, matches, feature: f, arena, format } = competition
  const players = teams.flatMap((t) => t.players)
  const maps = matches.flatMap((m) => m.maps)
  const stats = Object.values(scores).flat(2)
  const final = matches.find((m) => m.stage === 'Final')
  const files = [
    ...teams.map((t) => t.badge),
    f?.photo,
    f?.teamPhoto,
    ...Object.values(f?.portraits ?? {}),
    ...final.maps.map((m) => art[m.name + '-' + e.gameId] ?? art[m.name]),
  ].filter(Boolean)
  const report = {
    slug: e.id,
    fields: {
      arena: !!arena,
      format: !!format,
      overview: !!f?.overview,
      legacy: !!f?.legacy,
      players: players.length,
      teams: teams.length,
      coaches: count(teams, (t) => t.coach),
      badges: count(teams, (t) => t.badge),
      prizes: count(teams, (t) => t.prize !== null),
      fullNames: count(players, (p) => p.fullName),
      championNames: count(teams[0].players, (p) => p.fullName),
      championRoles: count(teams[0].players, (p) => p.role),
      stages: [...new Set(matches.map((m) => m.stage))],
      matches: matches.length,
      playoff: bracket(matches).flat().length,
      final: final?.a === teams[0].id && teams[0].id === e.champion,
      maps: maps.length,
      matchesWithNotes: matches.filter((m) => m.note).map((m) => m.id),
      scoreExceptions: matches.filter((m) => m.x + m.y !== m.maps.length).map((m) => m.id),
      mapsWithStats: count(Object.values(scores).flat(), (s) => s.length > 0),
      playerMapRows: stats.length,
      ratings: count(stats, (s) => s.rating !== null),
      adr: count(stats, (s) => s.adr !== null),
      kast: count(stats, (s) => s.kast !== null),
      headshots: count(stats, (s) => s.hs !== null),
      openingKills: count(stats, (s) => s.openingKills !== null),
      openingDeaths: count(stats, (s) => s.openingDeaths !== null),
      mvp: !!e.mvp,
      award: !!f?.award,
      matchSources: count(matches, (m) => m.url),
      sources: f?.sources.length ?? 0,
      moments: f?.moments.length ?? 0,
      videos: count(f?.moments ?? [], (m) => m.video),
      eventPhoto: !!f?.photo,
      portraits: Object.keys(f?.portraits ?? {}).length,
      missingFiles: files.filter((path) => !existsSync('public' + path)),
    },
  }
  if (db) {
    const stored = db.TournamentEdition.find((t) => t.id === e.id)
    const subset = (key) => db[key].filter((t) => t.editionId === e.id)
    const games = subset('Match'),
      clubs = subset('TournamentParticipant'),
      entries = subset('Registration')
    const ids = new Set(games.map((m) => m.id))
    const dbMaps = db.MatchMap.filter((m) => ids.has(m.matchId))
    const diff = matches.filter((m) => {
      const g = games.find((a) => a.id === m.id)
      return (
        !g ||
        g.aId !== e.id + '-' + m.a ||
        g.bId !== e.id + '-' + m.b ||
        g.scoreA !== m.x ||
        g.scoreB !== m.y ||
        g.date !== m.date
      )
    })
    const mismatchedMaps = matches.flatMap((m) =>
      m.maps.flatMap((p, i) => {
        const row = dbMaps.find((a) => a.matchId === m.id && a.order === i + 1)
        return row?.scoreA === p.x &&
          row?.scoreB === p.y &&
          row?.mapId === p.name.toLowerCase() + '-' + e.gameId
          ? []
          : [m.id + '-' + (i + 1)]
      }),
    )
    report.snapshot = {
      matches: games.length,
      maps: dbMaps.length,
      teams: clubs.length,
      players: entries.length,
      playerMapRows: subset('PlayerStat').length,
      differentMatches: diff.map((m) => m.id),
      differentMaps: mismatchedMaps,
      differentPrizes: teams
        .filter((t) => clubs.find((c) => c.orgId === t.id)?.prize !== t.prize)
        .map((t) => t.id),
      differentFeatureFields: Object.keys(f ?? {}).filter(
        (k) => !isDeepStrictEqual(f[k], stored?.feature?.[k]),
      ),
    }
  }
  return report
})
const totals = {}
for (const { fields } of rows) {
  for (const [key, v] of Object.entries(fields)) {
    const n = Array.isArray(v) ? v.length : Number(v)
    if (Number.isFinite(n) && key !== 'stages') totals[key] = (totals[key] ?? 0) + n
  }
}
console.log(JSON.stringify({ editions: rows.length, totals, rows }, null, 2))
