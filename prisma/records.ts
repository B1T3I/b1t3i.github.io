import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import entries from './entrants.json'
import awards from './awards.json'
import stories from './chronicles.json'
import pictures from '../src/data/edition-art.json'
import { editions } from './catalog'
import {
  featureSchema,
  ordered,
  type Club,
  type Duel,
  type Scores,
} from '../src/services/competition'
import { z } from 'zod'
const number = z.number().int().nonnegative()
const value = z.number().nonnegative().nullable()
const card = z.object({
  id: number,
  stage: z.string(),
  round: z.string(),
  date: z.iso.date(),
  a: number,
  b: number,
  x: number,
  y: number,
  bestOf: number,
  url: z.url(),
  note: z.string().optional(),
  maps: z.array(
    z.object({
      name: z.string(),
      x: number,
      y: number,
      stats: z.array(z.tuple([number, number, number, value, value, value, value, value])),
    }),
  ),
})
type Cards = Record<string, z.infer<typeof card>[]>
let inventory: Cards
const teams: Record<
  string,
  Array<{
    id: number
    name: string
    coach: string | null
    place: string
    source: string
    badge: string | null
    country: string
    prize: number | null
    players: Array<{
      id: number
      nick: string
      nationality?: string | null
      fullName?: string | null
    }>
  }>
> = entries
const orgs = new Map<number, string>([
  [4494, 'mouz'],
  [6301, 'splyce'],
  [5974, 'clg'],
  [5988, 'flipsid3'],
  [12878, 'bc'],
  [8474, 'thieves'],
])
const people = new Map<number, string>([
  [3741, 'niko'],
  [39, 'get-right'],
  [7592, 'device'],
  [7998, 's1mple'],
])
for (const e of editions) {
  const [first, second] = teams[e.id]
  orgs.set(first.id, e.champion)
  orgs.set(second.id, e.runner)
  for (const p of first.players)
    if (!people.has(p.id)) people.set(p.id, p.nick.toLowerCase().replace(/-$/, ''))
}
function cards(slug: string) {
  inventory ??= JSON.parse(readFileSync(join(process.cwd(), 'prisma/scorecards.json'), 'utf8'))
  return inventory[slug] ?? []
}
export function localFinal(slug: string) {
  return cards(slug).find((m) => m.stage === 'Final')
}
export function localRecord(slug: string) {
  const story = stories[slug as keyof typeof stories]
  const roles: Record<string, string> = story?.roles ?? {}
  const art = pictures[slug as keyof typeof pictures]
  const feature = story
    ? featureSchema.parse({ ...story, ...art, award: awards[slug as keyof typeof awards] })
    : null
  const ids = new Map<number, string>()
  const org = (n: number) => orgs.get(n) ?? 'club-' + n
  const clubs: Club[] = (teams[slug] ?? []).map((t) => {
    const ps = t.players.slice()
    if (slug === 'cologne-2016' && t.id === 6665)
      ps.push({ id: 7398, nick: 'dupreeh', nationality: 'DK', fullName: 'Peter Rasmussen' })
    if (slug === 'boston-2018' && t.id === 5991)
      ps.push({ id: 15186, nick: 'maLeK', nationality: 'FR', fullName: 'Damien Marcel' })
    const id = org(t.id)
    const players = ps.map((p) => {
      const code = people.get(p.id) ?? 'athlete-' + p.id
      ids.set(p.id, code)
      return {
        id: code,
        nick: p.nick,
        nationality: p.nationality ?? null,
        fullName: p.fullName ?? null,
        role: t.place === '1' ? (roles[p.nick] ?? null) : null,
        sub: p.id === 15186 || (slug === 'cologne-2016' && p.id === 21),
      }
    })
    return {
      ...t,
      id,
      players,
      coach: t.coach ?? (t.place === '1' ? story?.coach : null) ?? null,
      badge: t.place === '1' ? '/logos/teams/major-' + id + '.webp' : t.badge,
    }
  })
  const scores: Scores = {}
  const matches: Duel[] = card
    .array()
    .parse(cards(slug))
    .map((m) => {
      const id =
        slug +
        '-' +
        (m.stage === 'Final' ? 'final' : [2303393, 2301879].includes(m.id) ? 'semifinal' : m.id)
      scores[id] = m.maps.map((p) =>
        p.stats.map(([athlete, kills, deaths, , hs, adr, kast, rating]) => {
          const player = ids.get(athlete)
          if (!player) throw Error('Inscrição ausente ' + slug + ' ' + athlete)
          return {
            id: player,
            kills,
            deaths,
            hs,
            adr,
            kast,
            rating,
            version: rating === null ? null : m.date < '2016' ? 'HLTV 1.0' : 'HLTV 2.0',
            openingKills: null,
            openingDeaths: null,
          }
        }),
      )
      return {
        ...m,
        id,
        a: org(m.a),
        b: org(m.b),
        note: m.note ?? null,
        maps: m.maps.map(({ name, x, y }) => ({ name, x, y })),
      }
    })
  return {
    competition: ordered({
      teams: clubs,
      matches,
      feature,
      arena: story?.arena ?? null,
      format: story?.format ?? null,
    }),
    scores,
  }
}
