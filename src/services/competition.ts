import { z } from 'zod'
export const featureSchema = z.object({
  award: z
    .object({ rating: z.number(), version: z.string(), source: z.url(), scope: z.string() })
    .optional(),
  overview: z.string(),
  legacy: z.string(),
  mvpStory: z.string(),
  sources: z.array(z.url({ protocol: /^https$/ })),
  moments: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.string(),
      teams: z.array(z.string()),
      players: z.array(z.string()),
      source: z.url(),
      video: z.url().nullable(),
    }),
  ),
  photo: z.string().nullable(),
  teamPhoto: z.string().optional(),
  caption: z.string(),
  position: z.string(),
  portraits: z.record(z.string(), z.string()),
})
export type Feature = z.infer<typeof featureSchema>
export type Athlete = {
  id: string
  nick: string
  fullName: string | null
  nationality: string | null
  role: string | null
  sub: boolean
}
export type Club = {
  id: string
  name: string
  country: string
  badge: string | null
  place: string
  prize: number | null
  coach: string | null
  source: string
  players: Athlete[]
}
export type Score = { name: string; x: number; y: number }
export type Duel = {
  id: string
  stage: string
  round: string
  date: string
  a: string
  b: string
  x: number
  y: number
  bestOf: number
  url: string
  note: string | null
  maps: Score[]
}
export type Competition = {
  teams: Club[]
  matches: Duel[]
  feature: Feature | null
  arena: string | null
  format: string | null
}
export type Stat = {
  id: string
  kills: number
  deaths: number
  hs: number | null
  adr: number | null
  kast: number | null
  rating: number | null
  version: string | null
  openingKills: number | null
  openingDeaths: number | null
}
export type Scores = Record<string, Stat[][]>
export const playoff = ['Quartas de final', 'Semifinal', 'Final']
export function bracket(matches: Duel[]) {
  const get = (stage: string) => matches.filter((m) => m.stage === stage)
  const preceding = (targets: Duel[], stage: string) =>
    targets.flatMap((m) => [m.a, m.b].flatMap((id) => get(stage).filter((g) => g.a === id)))
  const final = get('Final')
  const semis = preceding(final, 'Semifinal')
  const quarters = preceding(semis, 'Quartas de final')
  return [quarters, semis, final]
}
export const hasTeam = (m: Duel, id: string) => m.a === id || m.b === id
export const overtime = (map: Score, game: string) =>
  Math.max(map.x, map.y) > (game === 'cs2' ? 13 : 16)
export function record(team: Club, matches: Duel[]) {
  const games = matches.filter((m) => hasTeam(m, team.id))
  if (!games.length) return null
  const wins = games.filter((m) => m.a === team.id).length
  const maps = games.flatMap((m) =>
    m.maps.map((p) => ({ name: p.name, win: p.x > p.y === (m.a === team.id) })),
  )
  const won = maps.filter((p) => p.win).length
  return {
    games: games.length,
    wins,
    losses: games.length - wins,
    rate: (100 * wins) / games.length,
    won,
    lost: maps.length - won,
    breakdown: [...new Set(maps.map((p) => p.name))]
      .sort()
      .map((name) => {
        const selected = maps.filter((p) => p.name === name)
        return name + ' ' + selected.filter((p) => p.win).length + '/' + selected.length
      })
      .join(' · '),
  }
}
export function playerLines(teams: Club[], matches: Duel[], scores: Scores) {
  const samples = new Map<string, Array<Stat & { rounds: number }>>()
  for (const game of matches)
    game.maps.forEach((map, i) => {
      for (const row of scores[game.id]?.[i] ?? []) {
        const bucket = samples.get(row.id) ?? []
        bucket.push({ ...row, rounds: map.x + map.y })
        samples.set(row.id, bucket)
      }
    })
  return teams.flatMap((t) =>
    t.players.flatMap((player) => {
      const data = samples.get(player.id)
      if (!data?.length) return []
      const sum = (k: 'openingKills' | 'openingDeaths' | 'hs') =>
        data.some((p) => p[k] === null && (k !== 'hs' || p.kills))
          ? null
          : data.reduce((v, p) => v + (p[k] ?? 0), 0)
      const weighted = (k: 'kast' | 'adr') =>
        data.some((p) => p[k] === null)
          ? null
          : data.reduce((v, p) => v + p[k]! * p.rounds, 0) / data.reduce((v, p) => v + p.rounds, 0)
      const kills = data.reduce((v, p) => v + p.kills, 0),
        deaths = data.reduce((v, p) => v + p.deaths, 0)
      const hs = sum('hs')
      const peak = data.reduce(
        (best, p) => (p.rating !== null && (!best || p.rating > best.rating!) ? p : best),
        null as Stat | null,
      )
      return [
        {
          id: player.id,
          team: t.id,
          nick: player.nick,
          maps: data.length,
          kills,
          deaths,
          kd: deaths ? kills / deaths : null,
          adr: weighted('adr'),
          kast: weighted('kast'),
          hs: hs !== null && kills ? (100 * hs) / kills : null,
          openingKills: sum('openingKills'),
          openingDeaths: sum('openingDeaths'),
          rating: peak?.rating ?? null,
          version: peak?.version ?? null,
        },
      ]
    }),
  )
}
export const decimal = (n: number | null, digits = 1) =>
  n === null
    ? '—'
    : n.toLocaleString('pt-BR', { maximumFractionDigits: digits, minimumFractionDigits: digits })
export function ordered(c: Competition) {
  c.matches.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id))
  c.teams.sort((a, b) => parseInt(a.place) - parseInt(b.place) || a.id.localeCompare(b.id))
  for (const t of c.teams)
    t.players.sort((a, b) => Number(a.sub) - Number(b.sub) || a.id.localeCompare(b.id))
  return c
}
export function region(code: string) {
  const labels: Record<string, string> = {
    EU: 'Internacional',
    WORLD: 'Internacional',
    NAM: 'América do Norte',
    SAM: 'América do Sul',
    XK: 'Kosovo',
  }
  return (
    labels[code] ??
    (/^[A-Z]{2}$/.test(code) ? new Intl.DisplayNames('pt-BR', { type: 'region' }).of(code) : code)
  )
}
export const datasets = {
  csgo: 'https://github.com/tedtay/CS-GO-Pro-Matches-Comprehensive-Dataset',
  cs2: 'https://www.kaggle.com/datasets/ektarr/counter-strike-pro-matches',
  veto: 'https://www.kaggle.com/datasets/griffindesroches/comprhensive-pro-cs2-hltv-map-veto-data',
}
