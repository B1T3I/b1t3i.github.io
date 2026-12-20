import { expect, test } from 'vitest'
import { localEditions } from '@/repositories/major-local'
import { describe, filterEditions, milestones, ranking } from '@/services/major-domain'
import { existsSync } from 'node:fs'
const all = localEditions().map(describe)
const filter = (query: string) => filterEditions(all, new URLSearchParams(query))
test('25 campeões com cinco titulares e pôsteres completos', () => {
  expect(all).toHaveLength(25)
  expect(new Set(all.map((e) => e.art)).size).toBe(25)
  for (const e of all) {
    expect(e.lineup).toHaveLength(5)
    for (const path of [e.art, e.badge, e.logo])
      expect(existsSync('public' + path), path).toBe(true)
  }
})
test('a bandeira da participação define a conquista', () => {
  expect(filter('br=1').map((e) => e.id)).toEqual([
    'singapore-2026',
    'cologne-2016',
    'columbus-2016',
  ])
  expect(describe({ ...all[7], representation: 'EU' }).brazil).toBe(false)
  expect(describe({ ...all[0], representation: 'BR' }).brazil).toBe(true)
})
test('combina filtros e respeita acentos, moeda e datas', () => {
  expect(filter('q=JONKOPING&year=2013')).toHaveLength(1)
  expect(filter('q=SK+Gaming&br=1&game=CS%3AGO')).toHaveLength(1)
  expect(filter('q=nada-aqui')).toHaveLength(0)
  expect(filter('ordem=antigas')[0].year).toBe('2013')
  expect(filter('ordem=premio')[0].id).toBe('stockholm-2021')
  expect(filter('ordem=nome')[0].name).toContain('BLAST')
  expect(filter('')[0].year).toBe('2026')
})
test('conquistas individuais, continuidade e empates', () => {
  expect(ranking(all.flatMap((e) => e.lineup))[0]).toEqual({ name: 'dupreeh', count: 5, rank: 1 })
  expect(ranking(all.map((e) => e.mvp))[0].count).toBe(3)
  expect(ranking(['a', 'b', 'a', 'c', 'b']).map((r) => r.rank)).toEqual([1, 1, 3])
  expect(milestones(all)[14].note).toContain('consecutivas')
})
