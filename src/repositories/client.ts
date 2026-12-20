import { PrismaClient } from '@prisma/client'
import { z } from 'zod'

const globalDb = globalThis as typeof globalThis & { archiveClient?: PrismaClient }
export function client() {
  if (typeof window !== 'undefined') throw new Error('Somente servidor')
  const parsed = z.string().url().safeParse(process.env.DATABASE_URL)
  if (!parsed.success) throw Error('Configure DATABASE_URL no servidor')
  const url = parsed.data
  if (!/^postgres(ql)?:/.test(url)) throw new Error('Configure PostgreSQL')
  return (globalDb.archiveClient ??= new PrismaClient({
    datasourceUrl: url,
    errorFormat: 'minimal',
  }))
}
export function requireDevelopment() {
  const url = new URL(process.env.DATABASE_URL ?? '')
  if (
    process.env.NODE_ENV === 'production' ||
    (!['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname) &&
      process.env.CS_DEV_HOST !== url.hostname) ||
    url.searchParams.get('schema') !== 'cs_legacy'
  )
    throw new Error('Use o esquema cs_legacy em desenvolvimento autorizado')
}
