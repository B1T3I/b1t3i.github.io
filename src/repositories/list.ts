import type { Repository } from './contracts'
import type { Entity } from '@/types/archive'
export function local<T extends Entity>(items: T[]): Repository<T> {
  return {
    async list() {
      return items
    },
    async find(id) {
      return items.find((item) => item.id === id) ?? null
    },
  }
}
