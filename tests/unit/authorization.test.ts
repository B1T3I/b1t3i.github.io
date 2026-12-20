import { test, expect, vi, afterEach } from 'vitest'
import { authorized } from '@/services/authorization'
import { profileById } from '@/repositories/profiles'
vi.mock('@/repositories/profiles', () => ({ profileById: vi.fn() }))
afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})
const request = new Request('https://example.org', { headers: { Authorization: 'Bearer example' } })
function auth(status = 200) {
  vi.stubEnv('SUPABASE_URL', 'https://example.supabase.co')
  vi.stubEnv('SUPABASE_PUBLISHABLE_KEY', 'test-only')
  vi.stubGlobal(
    'fetch',
    vi.fn(async () =>
      Response.json(
        { id: 'bf50abf2-99b8-4a7e-b083-f785dd141998', user_metadata: { role: 'ADMIN' } },
        { status },
      ),
    ),
  )
}
test('sessão recusada pela Auth não consulta perfil', async () => {
  auth(401)
  expect(await authorized(request, 'edit')).toBe(false)
  expect(profileById).not.toHaveBeenCalled()
})
test.each([
  ['READER', true, false, false],
  ['EDITOR', true, true, false],
  ['ADMIN', true, true, true],
  ['ADMIN', false, false, false],
] as const)('permissões de %s ativo %s', async (role, enabled, edit, manage) => {
  auth()
  vi.mocked(profileById).mockResolvedValue({ role, enabled })
  expect(await authorized(request, 'edit')).toBe(edit)
  expect(await authorized(request, 'manage')).toBe(manage)
})
