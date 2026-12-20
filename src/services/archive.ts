import media from '@/data/media.json'
import { archive } from '@/repositories/local'
import type { Archive } from '@/repositories/contracts'
import type { Collection, SearchEntry } from '@/types/archive'
import { navigation } from '@/config/navigation'
export function photoCredits() {
  return media
}
export async function homeData(db: Archive = archive) {
  const [teams, players, majors, articles, editorial] = await Promise.all([
    db.teams.list(),
    db.players.list(),
    db.majors.list(),
    db.articles.list(),
    db.editorial(),
  ])
  const byId = new Map(teams.map((t) => [t.id, t]))
  function team(id: string) {
    const result = byId.get(id)
    if (!result) throw new Error('Equipe ausente: ' + id)
    return result
  }
  return {
    ...editorial,
    teams: teams.filter((t) => t.dynasty),
    players: players.map((p) => ({ ...p, team: team(p.teamId) })),
    majors: majors.map((m) => ({ ...m, champion: team(m.championId) })),
    articles: articles.filter((a) => a.category !== 'Especial'),
  }
}
export async function searchIndex(db: Archive = archive): Promise<SearchEntry[]> {
  const [teams, players, majors, articles] = await Promise.all([
    db.teams.list(),
    db.players.list(),
    db.majors.list(),
    db.articles.list(),
  ])
  return [
    ...players.map((p) => ({
      category: 'Jogadores',
      label: p.nick,
      detail: p.name + ' · ' + p.country,
      href: '/jogadores/' + p.id,
    })),
    ...teams.map((t) => ({
      category: 'Equipes',
      label: t.name,
      detail: t.country,
      href: '/equipes/' + t.id,
    })),
    ...majors.map((m) => ({
      category: 'Majors',
      label: m.city + ' ' + m.year,
      detail: m.organizer + ' · ' + m.game,
      href: '/majors/' + m.id,
    })),
    ...articles.map((a) => ({
      category: 'Artigos',
      label: a.title,
      detail: a.category + ' · ' + a.year,
      href: '/artigos/' + a.id,
    })),
    ...navigation
      .slice(1)
      .map((n) => ({ category: 'Seções', label: n.name, href: n.href, detail: 'CS Legacy' })),
  ]
}
export async function collectionEntries(collection: Collection) {
  return (await searchIndex())
    .filter((x) => x.href.startsWith('/' + collection + '/'))
    .map((x) => ({ ...x, slug: x.href.split('/')[2] }))
}
export async function getStory(slug: string) {
  const [article, events] = await Promise.all([archive.articles.find(slug), archive.events.list()])
  return { article, event: events.find((e) => e.articleId === slug) }
}
export async function getTools() {
  return (await archive.editorial()).tools
}
