import { z } from 'zod'
const term = z.string().trim().max(80)
export function normalize(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}
export function matches(text: string, query: string) {
  const parsed = term.safeParse(query)
  return (
    parsed.success &&
    normalize(parsed.data)
      .split(/\s+/)
      .every((word) => normalize(text).includes(word))
  )
}
