import { cache } from 'react'
import maps from '@/data/map-art.json'
import { gallery } from './majors'
const database = () => process.env.CS_DATA_SOURCE === 'database'
const local = cache(async (id: string) => (await import('../../prisma/records')).localRecord(id))
export const competition = cache(async (id: string) =>
  database()
    ? (await import('@/repositories/record-db')).databaseCompetition(id)
    : (await local(id)).competition,
)
export const statistics = cache(async (id: string) =>
  database()
    ? (await import('@/repositories/record-db')).databaseScores(id)
    : (await local(id)).scores,
)
export const mapArt = (name: string, game: string) => {
  const views: Record<string, string> = maps
  return views[name + '-' + game] ?? views[name]
}
export async function related(id: string) {
  const all = await gallery(),
    i = all.findIndex((t) => t.id === id)
  const e = all[i]
  return [
    all[i + 1],
    all[i - 1],
    all.find(
      (a, j) => Math.abs(j - i) > 1 && (a.champion === e.champion || (a.brazil && e.brazil)),
    ) ?? all.find((a, j) => Math.abs(j - i) > 1 && a.gameId === e.gameId),
  ]
}
import { getStory, collectionEntries } from './archive'
import { playerLines, hasTeam, record } from './competition'
import type { Poster } from './major-domain'

const teamPhotos: Record<string, string> = {
  'cologne-2016': 'brasil-2016',
  'columbus-2016': 'coldzera-mirage',
}

export async function exhibition(e: Poster) {
  const [data, scores, links, profiles, photo] = await Promise.all([
    competition(e.id),
    statistics(e.id),
    related(e.id),
    collectionEntries('jogadores'),
    teamPhotos[e.id] ? getStory(teamPhotos[e.id]) : undefined,
  ])
  const { teams, matches, feature } = data
  const [winner, runner] = teams
  const final = matches.find((m) => m.stage === 'Final')
  const campaign = matches.filter((m) => hasTeam(m, winner.id))
  const members = playerLines([winner], campaign, scores)
  const totalMaps = matches.reduce((n, m) => n + m.maps.length, 0)
  const sampledMaps = matches.reduce(
    (n, m) => n + m.maps.filter((_, i) => scores[m.id]?.[i]?.length).length,
    0,
  )
  const winnerMaps = campaign.reduce((n, m) => n + m.maps.length, 0)
  const team = (id: string) => teams.find((t) => t.id === id)!
  const moments = (feature?.moments ?? []).map((moment, i) => {
    const game =
      i === 0
        ? final
        : matches.find(
            (m) =>
              m.date === moment.date &&
              [m.a, m.b].every((t) => moment.teams.includes(team(t).name)),
          )
    const scene = game?.maps.find((p) => moment.description.includes(p.name))
    return { ...moment, game, scene: scene && mapArt(scene.name, e.gameId) }
  })
  return {
    ...data,
    links,
    profiles,
    winner,
    runner,
    final,
    campaign,
    members,
    totalMaps,
    sampledMaps,
    winnerMaps,
    team,
    moments,
    hasArchivePortraits: Object.values(feature?.portraits ?? {}).some(
      (path) => !path.startsWith('/images/historical/' + e.id + '/'),
    ),
    teamPhoto: photo?.article?.image ?? feature?.teamPhoto,
    run: record(winner, campaign),
  }
}
