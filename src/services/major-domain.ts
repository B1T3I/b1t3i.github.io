export type Edition = {
  series: string
  id: string
  name: string
  start: string
  end: string
  city: string
  country: string
  organizer: string
  gameId: string
  prize: number
  currency: string
  champion: string
  runner: string
  mvp: string
  lineup: string[]
  representation: string
  tone: string
  art: string
  logo: string
  badge: string
  url: string
  summary: string
  score: string
  portrait?: string
  portraits?: Record<string, string>
}
const names = new Intl.DisplayNames('pt-BR', { type: 'region' })
export function country(code: string) {
  return code === 'EU' ? 'Internacional' : (names.of(code) ?? code)
}
export function describe(e: Edition) {
  return {
    ...e,
    year: e.end.slice(0, 4),
    game: e.gameId === 'csgo' ? 'CS:GO' : 'CS2',
    brazil: e.representation === 'BR',
    host: country(e.country),
    region:
      e.country === 'US'
        ? 'América do Norte'
        : e.country === 'BR'
          ? 'América do Sul'
          : ['CN', 'SG'].includes(e.country)
            ? 'Ásia'
            : 'Europa',
  }
}
export type Poster = ReturnType<typeof describe>
export const money = (e: Edition) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: e.currency,
    maximumFractionDigits: 0,
  }).format(e.prize)
export const date = (value: string) =>
  new Date(value).toLocaleDateString('pt-BR', { timeZone: 'UTC' })
const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
export const facets = {
  year: 'Ano',
  host: 'País',
  region: 'Região',
  champion: 'Campeão',
  organizer: 'Organizadora',
  game: 'Jogo',
}
export const keys = Object.keys(facets) as (keyof typeof facets)[]
export function filterEditions(all: Poster[], params: URLSearchParams) {
  const query = normalize(params.get('q')?.trim() ?? '')
  const selected = all.filter(
    (e) =>
      (params.get('br') !== '1' || e.brazil) &&
      keys.every((k) => !params.get(k) || params.get(k) === e[k]) &&
      normalize([e.name, e.city, e.year, e.organizer, e.champion, e.id].join(' ')).includes(query),
  )
  const order = params.get('ordem')
  return selected.sort((a, b) => {
    if (order === 'nome') return a.name.localeCompare(b.name, 'pt-BR')
    if (
      order === 'premio' &&
      selected.every((e) => e.currency === a.currency) &&
      a.prize !== b.prize
    )
      return b.prize - a.prize
    return order === 'antigas' ? a.end.localeCompare(b.end) : b.end.localeCompare(a.end)
  })
}
export function ranking(labels: string[]) {
  const counts = new Map<string, number>()
  for (const label of labels) counts.set(label, (counts.get(label) ?? 0) + 1)
  const sorted = [...counts].sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
  return sorted.map(([name, count]) => ({
    name,
    count,
    rank: sorted.findIndex(([, n]) => n === count) + 1,
  }))
}
export function milestones(all: Poster[]) {
  const ordered = [...all].sort((a, b) => a.end.localeCompare(b.end))
  const wins = new Map<string, number>()
  return ordered.map((e, i) => {
    const n = (wins.get(e.champion) ?? 0) + 1
    wins.set(e.champion, n)
    const notes = [
      i === 0 ? 'Primeiro Major oficial' : '',
      e.gameId === 'csgo' && ordered[i + 1]?.gameId === 'cs2' ? 'Último Major de CS:GO' : '',
      e.gameId === 'cs2' && ordered[i - 1]?.gameId === 'csgo' ? 'Primeiro Major de CS2' : '',
      n === 1 ? 'Primeiro título da organização' : n + 'º título da organização',
      i >= 2 && ordered[i - 1].champion === e.champion && ordered[i - 2].champion === e.champion
        ? 'Três conquistas consecutivas'
        : '',
    ]
    return { ...e, note: notes.filter(Boolean).join(' · ') }
  })
}
