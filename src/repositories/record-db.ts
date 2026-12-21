import { client } from './client'
import { featureSchema, ordered, type Scores } from '@/services/competition'
export async function databaseCompetition(id: string) {
  const e = await client().tournamentEdition.findUniqueOrThrow({
    where: { id },
    select: {
      venue: true,
      format: true,
      feature: true,
      participants: {
        select: {
          orgId: true,
          representation: true,
          badge: true,
          eventName: true,
          eventSource: true,
          organization: { select: { name: true } },
          finish: true,
          place: true,
          coach: true,
          prize: true,
          entries: {
            select: {
              playerId: true,
              displayNick: true,
              nationality: true,
              registeredName: true,
              role: true,
              position: true,
              player: { select: { nick: true } },
            },
          },
        },
      },
      matches: {
        where: { status: 'FINISHED' },
        select: {
          id: true,
          stage: true,
          date: true,
          roundLabel: true,
          scoreA: true,
          scoreB: true,
          winner: true,
          bestOf: true,
          report: true,
          note: true,
          a: { select: { orgId: true } },
          b: { select: { orgId: true } },
          maps: {
            orderBy: { order: 'asc' },
            select: { scoreA: true, scoreB: true, map: { select: { name: true } } },
          },
        },
      },
    },
  })
  return ordered({
    arena: e.venue,
    format: e.format,
    feature: e.feature ? featureSchema.parse(e.feature) : null,
    teams: e.participants.map((t) => ({
      id: t.orgId,
      name: t.eventName ?? t.organization.name,
      country: t.representation ?? '',
      badge: t.badge,
      source: t.eventSource ?? '',
      prize: t.prize?.toNumber() ?? null,
      place: t.finish ?? t.place?.toString() ?? '—',
      coach: t.coach,
      players: t.entries
        .filter((p) => p.position !== 'COACH')
        .map((p) => ({
          id: p.playerId,
          nick: p.displayNick ?? p.player.nick,
          fullName: p.registeredName,
          nationality: p.nationality,
          role: p.role,
          sub: p.position === 'SUBSTITUTE',
        })),
    })),
    matches: e.matches.map((m) => {
      const first = m.winner === 'A'
      const orient = (r: { scoreA: number | null; scoreB: number | null }) => ({
        x: (first ? r.scoreA : r.scoreB)!,
        y: (first ? r.scoreB : r.scoreA)!,
      })
      return {
        id: m.id,
        stage: m.stage,
        round: m.roundLabel ?? '',
        date: m.date?.toISOString().slice(0, 10) ?? '',
        a: (first ? m.a : m.b).orgId,
        b: (first ? m.b : m.a).orgId,
        ...orient(m),
        bestOf: m.bestOf,
        url: m.report ?? '',
        note: m.note,
        maps: m.maps
          .filter((p) => p.scoreA !== null && p.scoreB !== null)
          .map((p) => ({ name: p.map.name, ...orient(p) })),
      }
    }),
  })
}
export async function databaseScores(editionId: string) {
  const rows = await client().playerStat.findMany({
    where: { editionId, matchMapId: { not: null }, kills: { not: null }, deaths: { not: null } },
    select: {
      registration: { select: { playerId: true } },
      matchId: true,
      map: { select: { order: true } },
      kills: true,
      deaths: true,
      headshots: true,
      adr: true,
      kast: true,
      rating: true,
      ratingVersion: true,
      openingKills: true,
      openingDeaths: true,
    },
  })
  const scores: Scores = {}
  for (const s of rows) {
    const series = (scores[s.matchId!] ??= [])
    const map = (series[s.map!.order - 1] ??= [])
    map.push({
      id: s.registration.playerId,
      kills: s.kills!,
      deaths: s.deaths!,
      hs: s.headshots,
      adr: s.adr,
      kast: s.kast,
      rating: s.rating,
      version: s.ratingVersion,
      openingKills: s.openingKills,
      openingDeaths: s.openingDeaths,
    })
  }
  return scores
}
