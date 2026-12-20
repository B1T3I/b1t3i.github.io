import { articles, events, majors, teams, players } from '@/data/fixtures/archive'
import { categories, slides, tools, brazil } from '@/data/fixtures/editorial'
import type { Archive } from './contracts'
import { local } from './list'
import paragraphs from '@/data/brazil.json'
import references from '@/data/sources.json'
import media from '@/data/media.json'
export const archive: Archive = {
  async credits() {
    return { references, media }
  },
  players: local(players),
  teams: local(teams),
  articles: local(articles),
  majors: local(majors),
  events: local(events),
  async editorial() {
    return { slides, categories, tools, brazil, paragraphs }
  },
}
