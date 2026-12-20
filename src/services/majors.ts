import { cache } from 'react'
import { describe } from './major-domain'
import credits from '@/data/gallery-media.json'
export const galleryCredits = credits
export const gallery = cache(async () => {
  const mode = process.env.CS_DATA_SOURCE ?? 'local'
  if (mode !== 'local' && mode !== 'database') throw Error('Origem inválida')
  const rows =
    mode === 'database'
      ? await (await import('@/repositories/major-db')).databaseEditions()
      : (await import('@/repositories/major-local')).localEditions()
  return rows.map(describe).sort((a, b) => b.end.localeCompare(a.end))
})
