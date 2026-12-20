export { default as brazilStory } from '@/data/brazil.json'
import references from '@/data/sources.json'
import media from '@/data/media.json'
import { archive } from '@/repositories/local'
import type { Archive } from '@/repositories/contracts'
import type { Collection, SearchEntry } from '@/types/archive'
import { navigation } from '@/config/navigation'
export async function creditSources() {
  const [players, records, articles] = await Promise.all([
    archive.players.list(),
    archive.events.list(),
    archive.articles.list(),
  ])
  const events = records.map((e) => ({
    ...e,
    title: articles.find((a) => a.id === e.articleId)?.title ?? e.id,
  }))
  return { players, events, references }
}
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
    teams: teams.filter((t) => t.era).sort((a, b) => (a.era ?? '').localeCompare(b.era ?? '')),
    players: players.map((p) => ({ ...p, team: team(p.teamId) })),
    majors: majors.filter((m) => m.milestone).map((m) => ({ ...m, champion: team(m.championId) })),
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
      detail: [p.name, p.country, p.current, p.nick === 'dev1ce' ? 'device' : '']
        .filter(Boolean)
        .join(' · '),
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
      label: m.name,
      detail: m.city + ' · ' + m.game,
      href: '/majors/' + m.id,
    })),
    ...articles.map((a) => ({
      category: 'Artigos',
      label: a.title,
      detail: a.event + ' · ' + a.when,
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

export async function editorialNote(collection: Collection, slug: string) {
  if (collection === 'jogadores') {
    const p = await archive.players.find(slug)
    if (p)
      return {
        text: [p.fullName ?? p.name, p.role].join(' · ') + '. ' + p.legacy,
        source: p.source,
      }
  }
  if (collection === 'majors') {
    const m = await archive.majors.find(slug)
    if (m?.result && m.source) return { text: m.result, source: m.source }
  }
  return null
}
