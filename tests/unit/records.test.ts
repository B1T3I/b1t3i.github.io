import { strict as assert } from 'node:assert'
import { existsSync } from 'node:fs'
import { expect, test } from 'vitest'
import { editions } from '../../prisma/catalog'
import { localRecord } from '../../prisma/records'
import {
  bracket,
  decimal,
  hasTeam,
  overtime,
  playerLines,
  record,
  region,
  type Duel,
} from '@/services/competition'
import marks from '@/data/entrant-marks.json'

const participants = (match: Duel) => [match.a, match.b]

test.each(editions)('Inscrições, premiação e campanha em $id', (e) => {
  const {
    competition: { teams, matches, feature, arena, format },
  } = localRecord(e.id)
  expect(feature?.overview).toBeTruthy()
  expect(feature?.legacy).toBeTruthy()
  expect(feature?.sources.length).toBeGreaterThan(0)
  expect(feature?.moments.length).toBeGreaterThan(0)
  expect(feature?.mvpStory).toBeTruthy()
  expect(arena).toBeTruthy()
  expect(format).toBeTruthy()
  if (feature?.photo) expect(existsSync('public' + feature.photo)).toBe(true)
  const [champion, runner] = teams
  expect(champion).toMatchObject({ id: e.champion, country: e.representation, place: '1' })
  expect(runner).toMatchObject({ id: e.runner, place: '2' })
  const starters = champion.players.filter((p) => !p.sub)
  const portraits = feature?.portraits ?? {}
  expect(Object.keys(portraits).sort()).toEqual(starters.map((p) => p.nick).sort())
  expect(new Set(Object.values(portraits)).size).toBe(starters.length)
  for (const path of Object.values(portraits)) expect(existsSync('public' + path), path).toBe(true)
  expect(starters.map((p) => p.nick).sort()).toEqual([...e.lineup].sort())
  expect(starters.every((p) => p.fullName && p.nationality)).toBe(true)
  expect(starters.map((p) => p.nick)).toContain(e.mvp)
  expect(teams.reduce((sum, t) => sum + (t.prize ?? 0), 0)).toBe(e.prize)
  expect(new Set(teams.map((t) => t.id)).size).toBe(teams.length)
  const players = teams.flatMap((t) => t.players.map((p) => p.id))
  expect(new Set(players).size).toBe(players.length)
  let wins = 0,
    losses = 0,
    mapsWon = 0,
    mapsLost = 0
  for (const [i, t] of teams.entries()) {
    const [first, last = first] = t.place.split('-').map(Number)
    assert(first <= i + 1 && i + 1 <= last, t.name + ' ' + t.place)
    assert.equal(t.players.filter((p) => !p.sub).length, 5)
    assert(t.badge && existsSync('public' + t.badge), t.name)
    assert(region(t.country))
    assert.match(t.source, /^https:\/\//)
    const tally = record(t, matches)
    assert(tally)
    assert.equal(tally.games, tally.wins + tally.losses)
    assert(tally.rate >= 0 && tally.rate <= 100)
    wins += tally.wins
    losses += tally.losses
    mapsWon += tally.won
    mapsLost += tally.lost
  }
  expect([wins, losses]).toEqual([matches.length, matches.length])
  const mapCount = matches.flatMap((m) => m.maps).length
  expect([mapsWon, mapsLost]).toEqual([mapCount, mapCount])
})

test.each(editions)('Chaveamento, decisão e séries em $id', (e) => {
  const {
    competition: { matches, teams },
    scores,
  } = localRecord(e.id)
  const [quarters, semis, final] = bracket(matches)
  expect([quarters.length, semis.length, final.length]).toEqual([4, 2, 1])
  expect(quarters.flatMap(participants).sort()).toEqual(
    teams
      .slice(0, 8)
      .map((t) => t.id)
      .sort(),
  )
  expect(quarters.map((m) => m.a)).toEqual(semis.flatMap(participants))
  expect(semis.map((m) => m.a)).toEqual(final.flatMap(participants))
  expect(final[0]).toMatchObject({ a: e.champion, b: e.runner, date: e.end })
  expect(new Set(matches.map((m) => m.id)).size).toBe(matches.length)
  const byId = new Map(teams.map((t) => [t.id, new Set(t.players.map((p) => p.id))]))
  for (const m of matches) {
    assert(m.date >= e.start && m.date <= e.end, m.id)
    assert(m.a !== m.b && byId.has(m.a) && byId.has(m.b), m.id)
    assert([1, 3, 5].includes(m.bestOf))
    assert.equal(m.x, Math.ceil(m.bestOf / 2), m.id)
    assert(m.x > m.y, m.id)
    const walkover = m.id === 'jonkoping-2014-2293634'
    if (walkover) {
      expect(m.note).toMatch(/desistência/i)
      expect(m.maps.map((p) => p.name)).toEqual(['Dust2', 'Cache'])
    }
    assert.equal(m.maps.filter((p) => p.x > p.y).length + Number(walkover), m.x, m.id)
    assert.equal(m.maps.filter((p) => p.y > p.x).length, m.y, m.id)
    assert.equal(m.maps.length, scores[m.id].length, m.id)
    assert.equal(new Set(m.maps.map((p) => p.name)).size, m.maps.length)
    for (const [index, map] of m.maps.entries()) {
      assert(Math.max(map.x, map.y) >= (e.gameId === 'cs2' ? 13 : 16), m.id)
      assert(Math.abs(map.x - map.y) >= 2, m.id)
      const stats = scores[m.id][index]
      if (!stats.length) continue
      assert.equal(new Set(stats.map((p) => p.id)).size, 10, m.id)
      for (const side of participants(m))
        assert.equal(stats.filter((p) => byId.get(side)?.has(p.id)).length, 5, m.id)
      for (const p of stats) {
        assert(p.hs === null || p.hs <= p.kills, m.id)
        assert(p.kast === null || p.kast <= 100, m.id)
        assert.equal(p.rating === null, p.version === null, m.id)
      }
    }
  }
  const athletes = playerLines(teams, matches, scores)
  const source = Object.values(scores).flat(2)
  expect(athletes.reduce((n, p) => n + p.maps, 0)).toBe(source.length)
  expect(athletes.reduce((n, p) => n + p.kills, 0)).toBe(source.reduce((n, p) => n + p.kills, 0))
  expect(athletes.reduce((n, p) => n + p.deaths, 0)).toBe(source.reduce((n, p) => n + p.deaths, 0))
})

test('Marcas locais mantêm a indicação da coleção e da revisão consultada', () => {
  for (const [file, source] of Object.entries(marks)) {
    assert(existsSync('public' + file), file)
    assert.match(source, /^https:\/\/raw\.githubusercontent\.com\/.+\/[a-f0-9]{40}\/.+\.(png|svg)$/)
  }
})

test('Grupos, suíço, repescagem e fase de abertura não recebem o mesmo formato', () => {
  const stages = (slug: string) =>
    new Set(localRecord(slug).competition.matches.map((m) => m.stage))
  expect(stages('columbus-2016')).toContain('Grupos')
  expect(stages('atlanta-2017')).toContain('Suíço')
  expect(stages('boston-2018')).toContain('Desempate')
  expect(localRecord('boston-2018').competition.teams).toHaveLength(23)
  expect(stages('copenhagen-2024')).toContain('Opening Stage')
  expect(stages('austin-2025')).toContain('Stage 3')
  expect(stages('singapore-2026')).toContain('3º lugar')
})

test('O limite de rounds do CS2 não se aplica ao CS:GO', () => {
  const map = { name: 'Mirage', x: 16, y: 13 }
  expect(overtime(map, 'csgo')).toBe(false)
  expect(overtime(map, 'cs2')).toBe(true)
  expect(overtime({ ...map, x: 19, y: 17 }, 'csgo')).toBe(true)
})

test('Sem amostra, não há desempenho a exibir. Uma métrica ausente não vira zero', () => {
  const {
    competition: { teams, matches },
    scores,
  } = localRecord('columbus-2016')
  const [m] = matches.filter((m) => m.stage === 'Final')
  expect(hasTeam(m, 'luminosity')).toBe(true)
  expect(record(teams[0], [])).toBeNull()
  expect(playerLines(teams, [m], {})).toEqual([])
  expect(decimal(null)).toBe('—')
  expect(decimal(0)).toBe('0,0')
  const [p] = scores[m.id][0]
  const sample = { ...p, kills: 2, deaths: 0, hs: 1, adr: 70, rating: null, version: null }
  const second = { ...sample, kills: 3, hs: null, adr: null }
  const [line] = playerLines(teams, [m], { [m.id]: [[sample], [second]] })
  expect(line).toMatchObject({
    maps: 2,
    kills: 5,
    deaths: 0,
    kd: null,
    hs: null,
    adr: null,
    rating: null,
    version: null,
  })
})
