import { z } from 'zod'
import rows from './majors.json'
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
export const editions = z
  .array(
    z
      .object({
        id: slug,
        name: z.string().min(1),
        start: z.iso.date(),
        end: z.iso.date(),
        city: z.string(),
        country: z.string().length(2),
        organizer: z.string(),
        series: z.string(),
        gameId: z.enum(['csgo', 'cs2']),
        prize: z.number().positive(),
        url: z.url({ protocol: /^https$/ }),
        champion: slug,
        runner: slug,
        mvp: z.string().min(1),
        representation: z.string().length(2),
        tone: z.string().regex(/^#[a-f0-9]{6}$/),
        lineup: z
          .array(z.string().min(1))
          .length(5)
          .refine((a) => new Set(a).size === 5),
      })
      .refine((e) => e.start <= e.end && e.champion !== e.runner),
  )
  .refine((items) => new Set(items.map((e) => e.id)).size === items.length)
  .parse(rows)
export const organizations: Record<string, string> = {
  vp: 'Virtus.pro',
  ldlc: 'Team LDLC',
  envy: 'Team EnVyUs',
  liquid: 'Team Liquid',
  gambit: 'Gambit',
  immortals: 'Immortals',
  cloud9: 'Cloud9',
  ence: 'ENCE',
  avangar: 'AVANGAR',
  g2: 'G2 Esports',
  outsiders: 'Outsiders',
  heroic: 'HEROIC',
  gamerlegion: 'GamerLegion',
  mongolz: 'The MongolZ',
  mouz: 'mousesports',
  splyce: 'Splyce',
  clg: 'Counter Logic Gaming',
  flipsid3: 'FlipSid3 Tactics',
  bc: 'BC.Game',
  thieves: '100 Thieves',
}
export const groups =
  'nip faze envy navi luminosity fnatic astralis vp mouz splyce gambit g2 flipsid3 liquid clg cloud9'.split(
    ' ',
  )
export const groupSource = 'https://www.hltv.org/news/17310/columbus-groups-c-and-d-revealed'
export const skSource = 'https://www.hltv.org/team/6137/sk'
export const mapSource = 'https://www.hltv.org/stats/matches/mapstatsid/29601/liquid-vs-luminosity'
export const quintet = ['fallen', 'fer', 'fnx', 'coldzera', 'taco']
export const formations = [
  { orgId: 'luminosity', editionId: 'columbus-2016', core: 'br-2016', members: quintet },
  { orgId: 'sk', editionId: 'cologne-2016', core: 'br-2016', members: quintet },
  {
    orgId: 'furia',
    editionId: 'singapore-2026',
    core: 'furia-2026',
    members: ['fallen', 'yuurih', 'kscerato', 'yekindar', 'molodoy'],
  },
]
export const games = {
  cs16: 'Counter-Strike 1.6',
  source: 'Counter-Strike: Source',
  csgo: 'Counter-Strike: Global Offensive',
  cs2: 'Counter-Strike 2',
}
export const fixtures = [
  ['columbus-2016', 'Final', '2016-04-03', 'luminosity', 'navi', 2, 0],
  ['columbus-2016', 'Semifinal', '2016-04-02', 'luminosity', 'liquid', 2, 0],
  ['cologne-2016', 'Final', '2016-07-10', 'sk', 'liquid', 2, 0],
  ['singapore-2026', 'Final', '2026-12-13', 'furia', 'navi', 3, 1],
  ['shanghai-2024', 'Final', '2024-12-15', 'spirit', 'faze', 2, 1],
  ['katowice-2019', 'Final', '2019-03-03', 'astralis', 'ence', 2, 0],
  ['cologne-2016', 'Semifinal', '2016-07-09', 'liquid', 'fnatic', 2, 0],
] as const
export const stories: Record<string, [string, string?, string?]> = {
  'singapura-2026': ['2026-12-13', 'singapore-2026-final', 'fallen'],
  'donk-shanghai': ['2024-12-15', 'shanghai-2024-final', 'donk'],
  'astralis-katowice': ['2019-03-03', 'katowice-2019-final', 'device'],
  'coldzera-mirage': ['2016-04-02', 'columbus-2016-semifinal', 'coldzera'],
  's1mple-cache': ['2016-07-09', 'cologne-2016-semifinal', 's1mple'],
  'brasil-2016': ['2016-07-10', 'cologne-2016-final', 'fallen'],
  'furia-no-topo': ['2025-11-24'],
}
