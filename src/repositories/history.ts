import { z } from 'zod'
import { client } from './client'
const offset = z.number().int().min(0)
const page = (skip: number) => ({ skip: offset.parse(skip), take: 50 })
const person = { select: { id: true, nick: true, country: true } }
export function history(db = client()) {
  return {
    players(query: string, skip = 0) {
      return db.player.findMany({
        ...page(skip),
        where: { OR: [{ id: query }, { nick: { equals: query, mode: 'insensitive' } }] },
        orderBy: { id: 'asc' },
        ...person,
      })
    },
    career(playerId: string, skip = 0) {
      return db.rosterMember.findMany({
        ...page(skip),
        where: { playerId },
        orderBy: [{ roster: { observed: 'asc' } }, { id: 'asc' }],
        select: {
          role: true,
          start: true,
          end: true,
          roster: { select: { orgId: true, observed: true, core: true } },
        },
      })
    },
    rosters(orgId: string, from: Date, to: Date, skip = 0) {
      return db.roster.findMany({
        ...page(skip),
        where: {
          orgId,
          OR: [{ observed: { gte: from, lte: to } }, { start: { lte: to }, end: { gte: from } }],
        },
        orderBy: { id: 'asc' },
        select: { name: true, observed: true, members: { select: { player: person, role: true } } },
      })
    },
    identity(orgId: string, at: Date) {
      return db.organizationIdentity.findFirst({
        where: { orgId, OR: [{ observed: at }, { start: { lte: at }, end: { gte: at } }] },
        orderBy: { start: 'desc' },
        select: { name: true, colors: true, logo: { select: { path: true } } },
      })
    },
    participants(editionId: string, skip = 0) {
      return db.tournamentParticipant.findMany({
        ...page(skip),
        where: { editionId },
        orderBy: [{ place: 'asc' }, { id: 'asc' }],
        select: {
          orgId: true,
          place: true,
          entries: { select: { player: person, position: true } },
        },
      })
    },
    titles(core: string, skip = 0) {
      return db.tournamentParticipant.findMany({
        ...page(skip),
        where: { place: 1, roster: { core } },
        orderBy: { edition: { end: 'asc' } },
        select: { editionId: true, orgId: true },
      })
    },
    leaders() {
      return db.tournamentParticipant.groupBy({
        by: ['orgId'],
        where: { place: 1, edition: { major: true } },
        _count: { orgId: true },
        orderBy: [{ _count: { orgId: 'desc' } }, { orgId: 'asc' }],
        take: 10,
      })
    },
    nationality(country: string, skip = 0) {
      return db.registration.findMany({
        ...page(skip),
        where: {
          player: { OR: [{ country }, { secondCountry: country }] },
          participant: { edition: { major: true } },
        },
        orderBy: { id: 'asc' },
        select: { player: person, editionId: true },
      })
    },
    matches(editionId: string, stage: string, skip = 0) {
      return db.match.findMany({
        ...page(skip),
        where: { editionId, stage },
        orderBy: { id: 'asc' },
        select: {
          a: { select: { orgId: true } },
          b: { select: { orgId: true } },
          winner: true,
          scoreA: true,
          scoreB: true,
        },
      })
    },
    majors(skip = 0) {
      return db.tournamentEdition.findMany({
        ...page(skip),
        where: { major: true },
        orderBy: [{ start: 'asc' }, { id: 'asc' }],
        select: {
          id: true,
          name: true,
          start: true,
          end: true,
          participants: {
            where: { place: { lte: 2 } },
            orderBy: { place: 'asc' },
            select: { orgId: true, place: true },
          },
        },
      })
    },
  }
}
