import { client } from './client'
import type { Edition } from '@/services/major-domain'
export async function databaseEditions(): Promise<Edition[]> {
  const rows = await client().tournamentEdition.findMany({
    where: { major: true, participants: { some: { place: 1 } } },
    orderBy: { end: 'asc' },
    select: {
      series: { select: { name: true } },
      id: true,
      name: true,
      start: true,
      end: true,
      city: true,
      country: true,
      organizer: true,
      gameId: true,
      prize: true,
      currency: true,
      summary: true,
      eventLogo: true,
      color: true,
      art: { select: { path: true } },
      evidence: { where: { url: { contains: '/events/' } }, select: { url: true } },
      awards: {
        where: { type: 'MVP' },
        select: { player: { select: { nick: true, portrait: { select: { path: true } } } } },
      },
      matches: {
        where: { stage: 'Final', status: 'FINISHED' },
        select: { scoreA: true, scoreB: true, winner: true },
      },
      participants: {
        where: { place: { lte: 2 } },
        orderBy: { place: 'asc' },
        select: {
          organization: { select: { name: true } },
          badge: true,
          representation: true,
          entries: {
            where: { position: 'STARTER' },
            select: { player: { select: { nick: true } } },
          },
        },
      },
    },
  })
  return rows.map((e) => {
    const [first, second] = e.participants,
      award = e.awards[0]?.player,
      f = e.matches[0]
    if (
      !first ||
      !second ||
      !e.start ||
      !e.end ||
      !e.city ||
      !e.country ||
      !e.currency ||
      !e.prize ||
      !e.eventLogo ||
      !e.art ||
      !first.badge ||
      !first.representation ||
      !e.evidence.length
    )
      throw Error('Edição incompleta ' + e.id)
    return {
      series: e.series.name,
      id: e.id,
      name: e.name,
      start: e.start.toISOString().slice(0, 10),
      end: e.end.toISOString().slice(0, 10),
      city: e.city,
      country: e.country,
      organizer: e.organizer,
      gameId: e.gameId,
      prize: e.prize.toNumber(),
      currency: e.currency,
      champion: first.organization.name,
      runner: second.organization.name,
      representation: first.representation,
      lineup: first.entries.map((x) => x.player.nick),
      tone: e.color ?? '#ff7900',
      art: e.art.path,
      logo: e.eventLogo,
      badge: first.badge,
      url: e.evidence[0].url,
      summary: e.summary ?? '',
      mvp: award?.nick ?? '',
      portrait: award?.portrait?.path,
      score: f ? (f.winner === 'A' ? [f.scoreA, f.scoreB] : [f.scoreB, f.scoreA]).join(' × ') : '',
    }
  })
}
