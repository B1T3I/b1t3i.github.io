import { z } from 'zod'
import { profileById } from '@/repositories/profiles'

type Permission = 'edit' | 'manage'
export async function authorized(request: Request, permission: Permission) {
  const bearer = request.headers.get('authorization')
  if (!bearer || !/^Bearer [\w.-]+$/.test(bearer)) return false
  const key = process.env.SUPABASE_PUBLISHABLE_KEY
  const origin = process.env.SUPABASE_URL
  if (!key || !origin) return false
  try {
    const endpoint = new URL('/auth/v1/user', origin)
    if (endpoint.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(endpoint.hostname))
      return false
    const response = await fetch(endpoint, {
      headers: { apikey: key, Authorization: bearer },
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) return false
    const { id } = z.object({ id: z.uuid() }).parse(await response.json())
    const profile = await profileById(id)
    return (
      !!profile?.enabled &&
      (profile.role === 'ADMIN' || (permission === 'edit' && profile.role === 'EDITOR'))
    )
  } catch {
    return false
  }
}
export function protect(permission: Permission, handler: (request: Request) => Promise<Response>) {
  return async (request: Request) =>
    (await authorized(request, permission)) ? handler(request) : new Response(null, { status: 403 })
}
