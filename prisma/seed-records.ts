import { createHash } from 'node:crypto'
import type { Prisma } from '@prisma/client'
import { editions, fixtures, groups } from './catalog'
import { localRecord } from './records'
import { datasets } from '../src/services/competition'
const digest = (s: string) => createHash('sha256').update(s).digest('hex')
export async function seedRecords(tx: Prisma.TransactionClient) {
  const known = await tx.organization.findMany({ select: { id: true, name: true } })
  const orgNames = new Map(known.map((t) => [t.id, t.name]))
  const names = new Set(orgNames.values())
  for (const e of editions) {
    const { id: editionId, gameId } = e
    const {
      competition: { feature, teams, matches, arena, format },
      scores,
    } = localRecord(editionId)
    const urls = new Set([
      ...teams.map((t) => t.source),
      ...matches.map((m) => m.url),
      ...Object.values(datasets),
      ...(feature?.award ? [feature.award.source] : []),
      ...(feature?.sources ?? []),
      ...(feature?.moments ?? []).flatMap((m) => (m.video ? [m.source, m.video] : [m.source])),
    ])
    await tx.source.createMany({
      data: [...urls].map((url) => ({
        id: digest(url),
        name: e.name + ' · ' + new URL(url).hostname,
        url,
        type: 'REFERENCE',
        status: 'CONSULTED',
        organization: new URL(url).hostname,
        consulted: new Date('2026-12-21'),
      })),
      skipDuplicates: true,
    })
    await tx.tournamentEdition.update({
      where: { id: editionId },
      data: { teamCount: teams.length, venue: arena, format, feature: feature ?? undefined },
    })
    const who = new Map<string, string>()
    const rosterRows: Prisma.RosterCreateManyInput[] = []
    const members: Prisma.RosterMemberCreateManyInput[] = []
    const entries: Prisma.RegistrationCreateManyInput[] = []
    const people: Prisma.PlayerCreateManyInput[] = []
    const participants: Prisma.TournamentParticipantCreateManyInput[] = []
    const orgs: Prisma.OrganizationCreateManyInput[] = []
    for (const t of teams) {
      const orgId = t.id,
        id = editionId + '-' + orgId
      if (!orgNames.has(orgId)) {
        const name = names.has(t.name) ? t.name + ' (' + orgId + ')' : t.name
        names.add(name)
        orgNames.set(orgId, name)
        orgs.push({ id: orgId, name })
      }
      rosterRows.push({
        id,
        orgId,
        gameId,
        name: t.name + ' · ' + e.name,
        observed: new Date(e.end),
      })
      participants.push({
        id,
        editionId,
        orgId,
        rosterId: id,
        gameId,
        place: parseInt(t.place),
        finish: t.place,
        prize: t.prize,
        representation: t.country,
        eventName: t.name,
        eventSource: t.source,
        badge: t.place === '1' ? '/logos/teams/major-' + orgId + '.webp' : t.badge,
        coach: t.coach,
      })
      for (const p of t.players) {
        const key = id + '-' + p.id
        who.set(p.id, key)
        people.push({ id: p.id, nick: p.nick, fullName: p.fullName, country: p.nationality })
        const common = {
          id: key,
          playerId: p.id,
          role: p.role,
          position: p.sub ? 'SUBSTITUTE' : 'STARTER',
        }
        members.push({ ...common, rosterId: id, status: 'OBSERVED' })
        entries.push({
          ...common,
          participantId: id,
          editionId,
          displayNick: p.nick,
          nationality: p.nationality,
          registeredName: p.fullName,
        })
      }
    }
    await tx.organization.createMany({ data: orgs, skipDuplicates: true })
    await tx.player.createMany({ data: people, skipDuplicates: true })
    await tx.roster.createMany({ data: rosterRows, skipDuplicates: true })
    await tx.rosterMember.createMany({ data: members, skipDuplicates: true })
    await tx.tournamentParticipant.createMany({ data: participants, skipDuplicates: true })
    // Concilia inscrições da etapa anterior sem substituir vínculos da carreira.
    for (const t of participants) {
      if (
        t.place! <= 2 ||
        (editionId === 'columbus-2016' && groups.includes(t.orgId)) ||
        (editionId === 'cologne-2016' && t.orgId === 'fnatic')
      ) {
        await tx.tournamentParticipant.update({
          where: { id: t.id },
          data: {
            rosterId: t.id,
            eventName: t.eventName,
            finish: t.finish,
            place: t.place,
            coach: t.coach,
            eventSource: t.eventSource,
            prize: t.prize,
            representation: t.representation,
            badge: t.badge,
          },
        })
      }
    }
    await tx.registration.createMany({ data: entries, skipDuplicates: true })
    for (const p of entries.filter(
      (p) =>
        p.participantId === editionId + '-' + e.champion ||
        (p.playerId === 's1mple' && p.participantId.endsWith('-liquid')),
    ))
      await tx.registration.update({
        where: { id: p.id },
        data: {
          role: p.role,
          displayNick: p.displayNick,
          registeredName: p.registeredName,
          nationality: p.nationality,
        },
      })
    const maps: Prisma.MatchMapCreateManyInput[] = [],
      stats: Prisma.PlayerStatCreateManyInput[] = []
    const games = new Map<string, Prisma.GameMapCreateManyInput>()
    const duels: Prisma.MatchCreateManyInput[] = matches.map((m) => {
      m.maps.forEach((map, i) => {
        const id = m.id + '-' + (i + 1),
          mapId = map.name.toLowerCase() + '-' + gameId
        games.set(mapId, { id: mapId, gameId, name: map.name })
        maps.push({
          id,
          mapId,
          gameId,
          matchId: m.id,
          order: i + 1,
          scoreA: map.x,
          scoreB: map.y,
          winner: map.x > map.y ? 'A' : 'B',
          overtime: Math.max(map.x, map.y) > (gameId === 'cs2' ? 13 : 16),
        })
        for (const p of scores[m.id][i]) {
          const registrationId = who.get(p.id)
          if (!registrationId) throw Error('Inscrição inválida ' + m.id)
          const key = id + '-' + p.id
          stats.push({
            id: key,
            editionId,
            matchId: m.id,
            matchMapId: id,
            registrationId,
            sourceUrl: m.date < '2016' ? m.url : datasets[gameId],
            kills: p.kills,
            deaths: p.deaths,
            headshots: p.hs,
            headshot: p.hs !== null && p.kills ? (100 * p.hs) / p.kills : null,
            adr: p.adr,
            kast: p.kast,
            rating: p.rating,
            ratingVersion: p.version,
          })
        }
      })
      return {
        id: m.id,
        gameId,
        editionId,
        stage: m.stage,
        date: new Date(m.date),
        aId: editionId + '-' + m.a,
        bId: editionId + '-' + m.b,
        bestOf: m.bestOf,
        scoreA: m.x,
        scoreB: m.y,
        winner: 'A',
        status: 'FINISHED',
        roundLabel: m.round,
        note: m.note,
        report: m.url,
      }
    })
    await tx.gameMap.createMany({ data: [...games.values()], skipDuplicates: true })
    await tx.match.createMany({ data: duels, skipDuplicates: true })
    for (const [slug, stage] of fixtures)
      if (slug === editionId) {
        const id = slug + '-' + stage.toLowerCase()
        const match = duels.find((m) => m.id === id)!
        await tx.match.update({
          where: { id },
          data: { report: match.report, roundLabel: match.roundLabel, note: match.note },
        })
      }
    await tx.matchMap.createMany({ data: maps, skipDuplicates: true })
    await tx.playerStat.createMany({ data: stats, skipDuplicates: true })
    if (editionId === 'columbus-2016')
      for (const p of stats.filter(
        (p) =>
          p.matchMapId === 'columbus-2016-semifinal-1' &&
          ['fallen', 'taco', 'coldzera'].some((n) => p.id.endsWith('-' + n)),
      ))
        await tx.playerStat.update({
          where: { id: p.id },
          data: {
            kills: p.kills,
            deaths: p.deaths,
            headshot: p.headshot,
            headshots: p.headshots,
            rating: p.rating,
            ratingVersion: p.ratingVersion,
            adr: p.adr,
            kast: p.kast,
          },
        })
  }
}
