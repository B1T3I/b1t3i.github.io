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
export interface Archive {
  players: PlayerRepository
  teams: TeamRepository
  articles: ArticleRepository
  majors: MajorRepository
  events: HistoricalEventRepository
  editorial(): Promise<{ slides: Slide[]; categories: Category[]; tools: Tool[] }>
}
