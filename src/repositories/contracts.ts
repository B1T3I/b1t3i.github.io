import type {
  Entity,
  Player,
  Team,
  Article,
  HistoricalEvent,
  Major,
  Slide,
  Category,
  Tool,
} from '@/types/archive'
export interface Repository<T extends Entity> {
  list(): Promise<readonly T[]>
  find(id: string): Promise<T | null>
}
export type PlayerRepository = Repository<Player>
export type TeamRepository = Repository<Team>
export type ArticleRepository = Repository<Article>
export type MajorRepository = Repository<Major>
export type HistoricalEventRepository = Repository<HistoricalEvent>
export type Brazil = {
  image: string
  alt: string
  label: string
  title: string
  subtitle: string
  accent: string
  description: string
  href: string
  cta: string
}
export type Picks = { players: string[]; teams: string[]; articles: string[]; majors: string[] }
export interface Archive {
  players: PlayerRepository
  teams: TeamRepository
  articles: ArticleRepository
  majors: MajorRepository
  events: HistoricalEventRepository
  credits(): Promise<{
    references: typeof import('@/data/sources.json')
    media: typeof import('@/data/media.json')
  }>
  editorial(): Promise<{
    slides: Slide[]
    categories: Category[]
    tools: Tool[]
    brazil: Brazil | null
    paragraphs: string[]
    picks?: Picks
  }>
}
