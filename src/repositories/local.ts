import { articles, events, majors, teams, players } from '@/data/fixtures/archive'
import { categories, slides, tools } from '@/data/fixtures/editorial'
import type { Archive, Repository } from './contracts'
import type { Entity } from '@/types/archive'
function local<T extends Entity>(items: T[]): Repository<T> {
  return {
    async list() {
      return items
    },
    async find(id) {
      return items.find((item) => item.id === id) ?? null
    },
  }
}
export const archive: Archive = {
  players: local(players),
  teams: local(teams),
  articles: local(articles),
  majors: local(majors),
  events: local(events),
  async editorial() {
    return { slides, categories, tools }
  },
}
