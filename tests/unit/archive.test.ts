import { expect, test } from 'vitest'
import { matches } from '@/validations/search'
import { archive } from '@/repositories/local'
import { photoCredits, homeData, searchIndex, collectionEntries } from '@/services/archive'
import { existsSync } from 'node:fs'
test('normaliza acentos e rejeita consultas longas', () => {
  expect(matches('Nikola Kovač', '  koVac  ')).toBe(true)
  expect(matches('Gabriel Toledo · Brasil', 'brasil gabriel')).toBe(true)
  expect(matches('Copenhague', 'x'.repeat(81))).toBe(false)
})
test('campeãs e versões são relacionadas por ID', async () => {
  const { majors } = await homeData()
  expect(majors.map((m) => [m.champion.id, m.game])).toEqual([
    ['vitality', 'CS2'],
    ['spirit', 'CS2'],
    ['navi', 'CS2'],
    ['vitality', 'CS:GO'],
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
  expect(await collectionEntries('jogadores')).toHaveLength(6)
})
test('todas as imagens internas estão presentes', async () => {
  const { slides, categories, players, articles, majors } = await homeData()
  const images = [...slides, ...categories, ...articles].map((a) => a.image)
  images.push(...players.map((p) => p.image), ...majors.map((m) => m.art))
  for (const team of await archive.teams.list())
    if (team.logo) images.push('/logos/teams/' + team.logo + '.webp')
  for (const src of images) expect(existsSync('public' + src), src).toBe(true)
})
test('cada evento corresponde a um artigo e a uma fonte', async () => {
  for (const event of await archive.events.list()) {
    expect((await archive.articles.find(event.articleId))?.year).toEqual(event.year)
    expect(new URL(event.source).protocol).toBe('https:')
  }
})

test('as fotografias licenciadas têm crédito, termos e uso na Home', async () => {
  const data = await homeData()
  const paths = [
    ...data.categories.map((c) => c.image),
    ...data.majors.map((m) => m.art),
    ...data.players.map((p) => p.image),
    ...data.slides.map((s) => s.image),
  ]
  const credits = photoCredits()
  expect(new Set(credits.map((c) => c.id)).size).toBe(credits.length)
  for (const c of credits) {
    expect(paths).toContain(c.path)
    expect(c.author).toBeTruthy()
    expect(new URL(c.terms).hostname).toBe('creativecommons.org')
    expect(new URL(c.page).hostname).toBe('commons.wikimedia.org')
  }
})
