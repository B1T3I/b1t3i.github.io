import { editions, organizations, fixtures } from '../../prisma/catalog'
import { teams, majors, players } from '@/data/fixtures/archive'
import type { Edition } from '@/services/major-domain'
export function localEditions(): Edition[] {
  const team = (id: string) => teams.find((t) => t.id === id)?.name ?? organizations[id]
  return editions.map((e) => {
    const m = majors.find((m) => m.id === e.id)
    const final = fixtures.find((f) => f[0] === e.id && f[1] === 'Final')
    return {
      ...e,
      currency: 'USD',
      champion: team(e.champion),
      runner: team(e.runner),
      art: m?.art ?? '/images/cities/' + e.id + '.webp',
      logo: '/logos/tournaments/' + e.id + '.webp',
      badge: '/logos/teams/major-' + e.champion + '.webp',
      summary: m?.result ?? '',
      score: final ? final[5] + ' × ' + final[6] : '',
      portrait: players.find((p) => p.nick === e.mvp)?.image,
    }
  })
}
