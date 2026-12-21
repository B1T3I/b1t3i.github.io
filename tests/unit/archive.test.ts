import { localEditions } from '@/repositories/major-local'
import { expect, test } from 'vitest'
import { matches } from '@/validations/search'
import { archive } from '@/repositories/local'
import { photoCredits, homeData, searchIndex, collectionEntries } from '@/services/archive'
import art from '../../src/data/edition-art.json'
import mapArt from '../../src/data/map-art.json'
import { existsSync } from 'node:fs'
test('normaliza acentos e rejeita consultas longas', () => {
  expect(matches('Nikola Kovač', '  koVac  ')).toBe(true)
  expect(matches('Gabriel Toledo · Brasil', 'brasil gabriel')).toBe(true)
  expect(matches('Copenhague', 'x'.repeat(81))).toBe(false)
})
test('campeãs e versões são relacionadas por ID', async () => {
  const { majors } = await homeData()
  expect(majors.map((m) => [m.champion.id, m.game])).toEqual([
    ['fnatic', 'CS:GO'],
    ['luminosity', 'CS:GO'],
    ['navi', 'CS2'],
    ['furia', 'CS2'],
  ])
  expect(await archive.majors.find('inexistente')).toBeNull()
})
test('não aceita equipe inexistente', async () => {
  const [player] = await archive.players.list()
  await expect(
    homeData({
      ...archive,
      players: { ...archive.players, list: async () => [{ ...player, teamId: 'faltante' }] },
    }),
  ).rejects.toThrow('Equipe ausente')
})
test('slugs únicos e destaques navegáveis', async () => {
  const index = await searchIndex(),
    { slides, categories } = await homeData()
  const paths = index.map((i) => i.href)
  expect(new Set(paths).size).toBe(paths.length)
  for (const item of slides) expect(paths).toContain(item.href)
  for (const c of categories) expect(paths).toContain('/' + c.slug)
  expect(await collectionEntries('jogadores')).toHaveLength(8)
})
test('todas as imagens internas estão presentes', async () => {
  const { slides, categories, players, articles, majors } = await homeData()
  const images = [...slides, ...categories, ...articles].map((a) => a.image)
  images.push(...players.map((p) => p.image), ...majors.map((m) => m.art))
  for (const team of await archive.teams.list())
    if (team.logo) images.push('/logos/teams/' + team.logo)
  for (const src of images) expect(existsSync('public' + src), src).toBe(true)
})
test('cada evento corresponde a um artigo e a uma fonte', async () => {
  for (const event of await archive.events.list()) {
    expect((await archive.articles.find(event.articleId))?.year).toEqual(event.year)
    expect(new URL(event.source).protocol).toBe('https:')
  }
})

test('as fotografias licenciadas têm crédito, termos e uso no acervo', async () => {
  const data = await homeData()
  const paths = [
    ...Object.values(art).flatMap((item) => [
      item.photo,
      ...('teamPhoto' in item ? [item.teamPhoto] : []),
      ...Object.values(item.portraits),
    ]),
    ...Object.values(mapArt),
    ...data.categories.map((c) => c.image),
    ...localEditions().map((m) => m.art),
    ...data.players.map((p) => p.image),
    ...data.slides.map((s) => s.image),
  ]
  const credits = await photoCredits()
  expect(new Set(credits.map((c) => c.id)).size).toBe(credits.length)
  const credited = new Set(credits.map((c) => c.path))
  for (const path of paths) {
    if (path?.startsWith('/images/historical/') || path?.startsWith('/images/players/archive/'))
      expect(credited.has(path), path).toBe(true)
  }
  for (const c of credits) {
    expect(paths).toContain(c.path)
    expect(existsSync('public' + c.path)).toBe(true)
    expect(c.author).toBeTruthy()
    expect(new URL(c.page).protocol).toBe('https:')
    if (c.status === 'autorizada pela direção') {
      expect(c.path).toMatch(/^\/images\/players\/archive\//)
      expect(c.license).toBe('Direitos reservados')
      expect(c.terms).toBe(c.page)
      expect(['blast.tv', 'www.cybersport.ru']).toContain(new URL(c.page).hostname)
      expect(['assets.blast.tv', 'images.cybersport.ru']).toContain(new URL(c.file).hostname)
    } else {
      expect(c.status).toBe('autorizada')
      expect(new URL(c.terms).hostname).toBe('creativecommons.org')
      expect(['commons.wikimedia.org', 'www.flickr.com']).toContain(new URL(c.page).hostname)
    }
  }
})

test('separa o elenco brasileiro de 2016 das três organizações campeãs', async () => {
  const teams = await archive.teams.list()
  for (const slug of ['luminosity', 'sk', 'furia'])
    expect(teams.find((t) => t.id === slug)?.majors).toBe(1)
  expect(teams.find((t) => t.id === 'vitality')?.majors).toBe(3)
  expect(teams.find((t) => t.id === 'falcons')?.majors).toBe(1)
  const home = await homeData()
  expect(home.majors.map((m) => m.year)).toEqual([2013, 2016, 2024, 2026])
  expect(home.players.find((p) => p.id === 's1mple')?.current).toBe('BC.Game')
  expect(home.players.find((p) => p.id === 'coldzera')?.current).toBe('Sem equipe')
  expect(home.players.find((p) => p.id === 'get-right')?.current).toBe('Aposentado')
})
