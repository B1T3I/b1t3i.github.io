export type Entity = { id: string }
export type Team = Entity & {
  name: string
  code: string
  country: string
  majors: number
  color: string
  logo?: string
  dynasty?: boolean
}
export type Player = Entity & {
  nick: string
  name: string
  country: string
  role: string
  teamId: string
  period: string
  focus: string
  image: string
}
export type Major = Entity & {
  city: string
  year: number
  organizer: string
  game: 'CS2' | 'CS:GO'
  championId: string
  art: string
  color: string
}
export type Article = Entity & {
  title: string
  summary: string
  category: string
  year: number
  image: string
  videoId?: string
}
export type HistoricalEvent = Entity & { articleId: string; source: string; year: number }
export type Slide = {
  label: string
  tag: string
  lines: [string, string, string]
  description: string
  cta: string
  href: string
  image: string
  alt: string
  style: string
}
export type Category = {
  slug: string
  label: string
  caption: string
  image: string
  color: string
}
export type Tool = {
  name: string
  icon: 'player' | 'teams' | 'dream' | 'bracket' | 'quiz' | 'mouse'
}
export type SearchEntry = { label: string; detail: string; href: string; category: string }
export type Collection = 'majors' | 'jogadores' | 'equipes' | 'artigos'
