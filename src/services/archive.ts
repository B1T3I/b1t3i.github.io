import { gallery } from './majors'
import { cache } from 'react'
import type { Archive } from '@/repositories/contracts'
import type { Collection, SearchEntry } from '@/types/archive'
import { navigation } from '@/config/navigation'
const selected = cache(async (): Promise<Archive> => {
  const mode = process.env.CS_DATA_SOURCE ?? 'local'
  if (mode === 'local') return (await import('@/repositories/local')).archive
  if (mode !== 'database') throw Error('Origem de dados inválida')
  return (await import('@/repositories/postgres')).databaseArchive()
})
export async function brazilStory() {
  return (await (await selected()).editorial()).paragraphs
}
const credits = cache(async () => (await selected()).credits())
export async function creditSources() {
  const archive = await selected()
  const [players, records, articles, { references }] = await Promise.all([
    archive.players.list(),
    archive.events.list(),
    archive.articles.list(),
    credits(),
  ])
  const events = records.map((e) => ({
    ...e,
    title: articles.find((a) => a.id === e.articleId)?.title ?? e.id,
  }))
  return { players, events, references }
}
export async function photoCredits() {
  return (await credits()).media
}
export async function homeData(source?: Archive) {
  const db = source ?? (await selected())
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
  function pick<T extends { id: string }>(all: readonly T[], ids?: string[]) {
    if (!ids) return all
    const index = new Map(all.map((x) => [x.id, x]))
    return ids.flatMap((id) => index.get(id) ?? [])
  }
  const picks = editorial.picks
  return {
    slides: editorial.slides,
    categories: editorial.categories,
    tools: editorial.tools,
    brazil: editorial.brazil,
    teams: picks
      ? pick(teams, picks.teams)
      : teams.filter((t) => t.era).sort((a, b) => (a.era ?? '').localeCompare(b.era ?? '')),
    players: pick(players, picks?.players).map((p) => ({ ...p, team: team(p.teamId) })),
    majors: pick(majors, picks?.majors)
      .filter((m) => picks || m.milestone)
      .map((m) => ({ ...m, champion: team(m.championId) })),
    articles: picks
      ? pick(articles, picks.articles)
      : articles.filter((a) => a.category !== 'Especial'),
  }
}
export async function searchIndex(source?: Archive): Promise<SearchEntry[]> {
  const db = source ?? (await selected())
  const [teams, players, majors, articles] = await Promise.all([
    db.teams.list(),
    db.players.list(),
    gallery(),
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
  const archive = await selected()
  const [article, events] = await Promise.all([archive.articles.find(slug), archive.events.list()])
  return { article, event: events.find((e) => e.articleId === slug) }
}
export async function getTools() {
  return (await (await selected()).editorial()).tools
}

export async function editorialNote(collection: Collection, slug: string) {
  const archive = await selected()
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
