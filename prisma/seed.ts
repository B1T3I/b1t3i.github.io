import { seedRecords } from './seed-records'
import { createHash } from 'node:crypto'
import type { Prisma } from '@prisma/client'
import { client, requireDevelopment } from '../src/repositories/client'
import { players, teams, articles, events, majors } from '../src/data/fixtures/archive'
import { slides, categories, tools, brazil } from '../src/data/fixtures/editorial'
import galleryMedia from '../src/data/gallery-media.json'
import media from '../src/data/media.json'
import references from '../src/data/sources.json'
import paragraphs from '../src/data/brazil.json'
import {
  editions,
  organizations,
  groups,
  groupSource,
  skSource,
  mapSource,
  formations,
  games,
  fixtures,
  stories,
} from './catalog'
const storiesSource = (id: string) => events.find((e) => e.articleId === id)!.source
const liquidSource = 'https://www.hltv.org/matches/2303393/liquid-vs-fnatic-esl-one-cologne-2016'
const badgeSource = 'https://commons.wikimedia.org/wiki/File:Astralis_logo.svg'
const verified = new Date('2026-12-20')
const digest = (s: string) => createHash('sha256').update(s).digest('hex')
const insert = (id: string) => ({ where: { id }, update: {} })
const evidence = (...urls: string[]) => ({ connect: urls.map((url) => ({ url })) })
const slug = (s: string) => s.toLowerCase().replace(/ +/g, '-')
const playerId = (nick: string) =>
  nick === 'GeT_RiGhT' ? 'get-right' : nick === 'dev1ce' ? 'device' : slug(nick).replace(/-$/, '')
const imageId = (path: string) => media.find((m) => m.path === path)?.id ?? digest(path)
const edition = (id: string) => editions.find((e) => e.id === id)!
async function assets(db: Prisma.TransactionClient) {
  const sources = new Map<string, string>()
  for (const e of editions) sources.set(e.url, e.name)
  for (const p of players) sources.set(p.source, p.nick)
  for (const e of events) sources.set(e.source, e.id)
  for (const m of majors) if (m.source) sources.set(m.source, m.name)
  for (const m of media) sources.set(m.source, m.title)
  sources.set(badgeSource, 'Astralis · marca de arquivo')
  sources.set(groupSource, 'Grupos de Columbus')
  sources.set(skSource, 'Transferências da SK')
  sources.set(mapSource, 'Mirage · Liquid e Luminosity')
  for (const s of references) sources.set(s.url, s.title)
  for (const [url, name] of sources) {
    const position = references.findIndex((s) => s.url === url)
    const id = digest(url)
    await db.source.upsert({
      ...insert(id),
      create: {
        id,
        url,
        name,
        position: position < 0 ? null : position,
        organization: new URL(url).hostname,
        type: media.some((m) => m.source === url) ? 'MEDIA' : 'REFERENCE',
        consulted: verified,
        status: 'CONSULTED',
      },
    })
  }
  for (const [key, url] of Object.entries(galleryMedia.logos)) {
    const path = '/logos/' + (key.includes('-') ? 'tournaments/' : 'teams/major-') + key + '.webp'
    const id = imageId(path)
    await db.mediaAsset.upsert({
      ...insert(id),
      create: { id, path, type: 'LOGO', title: key, status: 'TRADEMARK', credit: { url } },
    })
  }
  const paths = new Set([
    ...media.map((m) => m.path),
    ...majors.map((m) => m.art),
    ...[...players, ...articles, ...slides, ...categories, brazil].map((m) => m.image),
    ...teams.flatMap((t) => (t.logo ? ['/logos/teams/' + t.logo] : [])),
  ])
  for (const path of paths) {
    const m = media.find((m) => m.path === path),
      id = imageId(path)
    await db.mediaAsset.upsert({
      ...insert(id),
      update:
        m && (m.id === digest(path) || path.startsWith('/images/historical/'))
          ? {
              title: m.title,
              credit: m,
              position: media.indexOf(m),
              status: m.status,
              evidence: evidence(m.source),
            }
          : {},
      create: {
        id,
        path,
        type: path.startsWith('/logos/') ? 'LOGO' : 'PHOTO',
        title: m?.title ?? path,
        alt: [...slides, brazil].find((s) => s.image === path)?.alt,
        author: m?.author,
        period: m?.date || null,
        status: m?.status ?? 'ORIGINAL',
        credit: m,
        position: m ? media.indexOf(m) : null,
        evidence: m ? evidence(m.source) : undefined,
      },
    })
  }
}
async function people(db: Prisma.TransactionClient) {
  for (const [id, name] of Object.entries(games))
    await db.gameVersion.upsert({ ...insert(id), create: { id, name } })
  for (const [id, name] of Object.entries(organizations))
    await db.organization.upsert({ ...insert(id), create: { id, name } })
  for (const [position, t] of teams.entries()) {
    const { id, name, code, country, logo, shortName, color, era } = t
    await db.organization.upsert({
      ...insert(id),
      create: { id, name, code, country, logo, shortName, color, era, position },
    })
    const identity = id + '-archive'
    await db.organizationIdentity.upsert({
      ...insert(identity),
      create: {
        id: identity,
        orgId: id,
        name,
        colors: [color],
        logoId: logo ? imageId('/logos/teams/' + logo) : null,
        observed: verified,
      },
    })
  }
  await db.organizationIdentity.upsert({
    ...insert('astralis-2016'),
    create: {
      id: 'astralis-2016',
      orgId: 'astralis',
      name: 'Astralis',
      colors: [],
      logoId: imageId('/logos/teams/astralis-2016.svg'),
      evidence: evidence(badgeSource),
    },
  })
  for (const [position, p] of players.entries()) {
    const { id, nick, name, fullName, country, teamId, focus, role, period } = p
    const orgId =
      teams.find((t) => t.name === p.current)?.id ??
      Object.keys(organizations).find((k) => organizations[k] === p.current)
    await db.player.upsert({
      ...insert(id),
      create: {
        id,
        nick,
        name,
        fullName,
        country,
        teamId,
        focus,
        role,
        period,
        position,
        portraitId: imageId(p.image),
        bio: p.legacy,
        profileUrl: p.source,
        externalId: p.source.match(/player\/(\d+)/)?.[1],
        verifiedAt: verified,
        status: orgId ? 'ACTIVE' : p.current,
        evidence: evidence(p.source),
      },
    })
    if (orgId) {
      const rosterId = 'observed-20261220-' + orgId
      await db.roster.upsert({
        ...insert(rosterId),
        create: {
          id: rosterId,
          name: p.current,
          orgId,
          observed: verified,
          gameId: 'cs2',
          evidence: evidence(p.source),
        },
      })
      const member = rosterId + '-' + id
      await db.rosterMember.upsert({
        ...insert(member),
        create: {
          id: member,
          rosterId,
          playerId: id,
          role,
          status: 'CURRENT',
          evidence: evidence(p.source),
        },
      })
    }
  }
  for (const [nick, country] of Object.entries({
    fer: 'Brasil',
    fnx: 'Brasil',
    TACO: 'Brasil',
    yuurih: 'Brasil',
    KSCERATO: 'Brasil',
    YEKINDAR: 'Letônia',
    molodoy: 'Cazaquistão',
  })) {
    const id = playerId(nick)
    await db.player.upsert({
      ...insert(id),
      create: {
        id,
        nick,
        country,
        evidence: evidence(
          ['fer', 'fnx', 'taco'].includes(id) ? skSource : storiesSource('singapura-2026'),
        ),
      },
    })
  }
}
async function tournaments(db: Prisma.TransactionClient) {
  for (const e of editions) {
    const { id, name, organizer, city, country, gameId, prize, url } = e
    const card = majors.find((m) => m.id === id)
    if (card && card.championId !== e.champion) throw Error(id)
    const seriesId = slug(e.series),
      end = new Date(e.end)
    await db.tournamentSeries.upsert({
      ...insert(seriesId),
      create: { id: seriesId, name: e.series },
    })
    const artId = imageId(card?.art ?? '/images/cities/' + id + '.webp')
    const eventLogo = '/logos/tournaments/' + id + '.webp'
    await db.tournamentEdition.upsert({
      ...insert(id),
      update: { artId, eventLogo, color: e.tone },
      create: {
        id,
        name,
        seriesId,
        organizer,
        city,
        country,
        gameId,
        prize,
        currency: 'USD',
        start: new Date(e.start),
        end,
        major: true,
        artId,
        eventLogo,
        color: e.tone,
        position: card ? majors.indexOf(card) : null,
        summary: card?.result,
        resultUrl: card?.source,
        milestone: card?.milestone,
        evidence: evidence(url, ...(card?.source ? [card.source] : [])),
      },
    })
    const mvp = playerId(e.mvp)
    await db.player.upsert({
      ...insert(mvp),
      create: { id: mvp, nick: e.mvp, evidence: evidence(url) },
    })
    const award = id + '-mvp'
    await db.achievement.upsert({
      ...insert(award),
      create: {
        id: award,
        editionId: id,
        type: 'MVP',
        name: 'HLTV MVP',
        playerId: mvp,
        date: end,
        evidence: evidence(url),
      },
    })
    const extra = id === 'columbus-2016' ? groups : id === 'cologne-2016' ? ['fnatic'] : []
    for (const orgId of new Set([e.champion, e.runner, ...extra])) {
      const participantId = id + '-' + orgId
      const members = e.lineup.map(playerId)
      const formation =
        orgId === e.champion
          ? (formations.find((f) => f.editionId === id) ?? {
              members,
              core: members.slice().sort().join('+'),
            })
          : undefined
      const symbols = formation
        ? { representation: e.representation, badge: '/logos/teams/major-' + orgId + '.webp' }
        : {}
      if (formation)
        for (const nick of e.lineup) {
          const id = playerId(nick)
          await db.player.upsert({ ...insert(id), create: { id, nick, evidence: evidence(url) } })
        }
      const rosterId = formation ? participantId : undefined
      if (formation && rosterId) {
        await db.roster.upsert({
          ...insert(rosterId),
          create: {
            id: rosterId,
            orgId,
            gameId,
            core: formation.core,
            name,
            observed: end,
            evidence: evidence(url, ...(orgId === 'sk' ? [skSource] : [])),
          },
        })
        for (const player of formation.members) {
          const member = rosterId + '-' + player
          await db.rosterMember.upsert({
            ...insert(member),
            create: {
              id: member,
              playerId: player,
              rosterId,
              status: 'OBSERVED',
              position: 'STARTER',
              captain: player === 'fallen' ? true : null,
              role: player === 'fallen' ? 'IGL' : null,
              evidence: evidence(url),
            },
          })
        }
      }
      await db.tournamentParticipant.upsert({
        ...insert(participantId),
        update: { ...symbols, rosterId },
        create: {
          ...symbols,
          id: participantId,
          editionId: id,
          gameId,
          orgId,
          place: orgId === e.champion ? 1 : orgId === e.runner ? 2 : null,
          rosterId,
          evidence: evidence(url, ...(id === 'columbus-2016' ? [groupSource] : [])),
        },
      })
      for (const player of formation?.members ?? (orgId === 'liquid' ? ['s1mple'] : [])) {
        const key = participantId + '-' + player
        await db.registration.upsert({
          ...insert(key),
          create: {
            id: key,
            participantId,
            playerId: player,
            editionId: id,
            position: 'STARTER',
            evidence: evidence(url),
          },
        })
      }
    }
  }
}

async function matches(db: Prisma.TransactionClient) {
  for (const [editionId, stage, date, a, b, scoreA, scoreB] of fixtures) {
    const e = edition(editionId),
      id = editionId + '-' + slug(stage)
    await db.match.upsert({
      ...insert(id),
      create: {
        id,
        editionId,
        gameId: e.gameId,
        stage,
        date: new Date(date),
        aId: editionId + '-' + a,
        bId: editionId + '-' + b,
        scoreA,
        scoreB,
        winner: 'A',
        bestOf: scoreA === 3 ? 5 : 3,
        status: 'FINISHED',
        evidence: evidence(
          stage === 'Final' ? e.url : editionId === 'columbus-2016' ? mapSource : liquidSource,
        ),
      },
    })
  }
  const mapId = 'mirage-csgo',
    matchId = 'columbus-2016-semifinal',
    matchMapId = matchId + '-1'
  await db.gameMap.upsert({
    ...insert(mapId),
    create: { id: mapId, name: 'Mirage', gameId: 'csgo' },
  })
  await db.matchMap.upsert({
    ...insert(matchMapId),
    create: {
      id: matchMapId,
      gameId: 'csgo',
      matchId,
      mapId,
      order: 1,
      scoreA: 19,
      scoreB: 15,
      overtime: true,
      winner: 'A',
      evidence: evidence(mapSource),
    },
  })
  for (const [player, stats] of Object.entries({
    coldzera: { kills: 29 },
    fallen: { rating: 1.36, ratingVersion: 'HLTV 2.0' },
    taco: { assists: 7 },
  })) {
    const id = matchMapId + '-' + player
    await db.playerStat.upsert({
      ...insert(id),
      create: {
        id,
        registrationId: 'columbus-2016-luminosity-' + player,
        editionId: 'columbus-2016',
        matchMapId,
        matchId,
        sourceUrl: mapSource,
        ...stats,
      },
    })
  }
}
async function editorial(db: Prisma.TransactionClient) {
  for (const [position, a] of articles.entries()) {
    const { image, ...article } = a
    const { id, source } = events.find((e) => e.articleId === a.id)!
    const [date, match, player] = stories[id]
    const fixture = fixtures.find(([edition, stage]) => edition + '-' + slug(stage) === match)
    const relations = {
      imageId: imageId(image),
      evidence: evidence(source),
      relatedMatch: match ? { connect: { id: match } } : undefined,
      relatedPlayer: player ? { connect: { id: player } } : undefined,
      relatedTournamentEdition: fixture ? { connect: { id: fixture[0] } } : undefined,
      relatedOrganization: {
        connect: (fixture ? [fixture[3], fixture[4]] : ['furia']).map((id) => ({ id })),
      },
    }
    await db.article.upsert({
      ...insert(id),
      create: { ...article, ...relations, position, status: 'PUBLISHED' },
    })
    await db.historicalEvent.upsert({
      ...insert(id),
      create: {
        id,
        ...relations,
        articleId: id,
        title: a.title,
        start: new Date(date),
        description: a.summary,
        category: a.category,
        sourceUrl: source,
      },
    })
  }
  const sections = {
    slide: slides,
    category: categories,
    tool: tools,
    brazil: [brazil],
    paragraph: paragraphs.map((text) => ({ text })),
    player: players.map((p) => ({ playerId: p.id })),
    team: teams
      .filter((t) => t.era)
      .sort((a, b) => a.era!.localeCompare(b.era!))
      .map((t) => ({ orgId: t.id })),
    major: majors.filter((m) => m.milestone).map((m) => ({ editionId: m.id })),
    article: articles.filter((a) => a.category !== 'Especial').map((a) => ({ articleId: a.id })),
  }
  for (const [kind, items] of Object.entries(sections))
    for (const [position, item] of items.entries()) {
      const id = kind + '-' + position
      const link = 'href' in item ? item.href.split('/') : null
      const fields: Record<string, string> = {
        artigos: 'articleId',
        jogadores: 'playerId',
        equipes: 'orgId',
        majors: 'editionId',
      }
      const target = link && link[2] ? { [fields[link[1]]]: link[2] } : {}
      const data =
        'playerId' in item || 'orgId' in item || 'editionId' in item || 'articleId' in item
          ? item
          : { payload: item, ...target, imageId: 'image' in item ? imageId(item.image) : undefined }
      await db.featuredContent.upsert({ ...insert(id), create: { id, kind, position, ...data } })
    }
}
async function main() {
  requireDevelopment()
  const db = client()
  try {
    await db.$transaction(
      async (tx) => {
        await assets(tx)
        await people(tx)
        await tournaments(tx)
        await matches(tx)
        await editorial(tx)
        await seedRecords(tx)
      },
      { timeout: 120000 },
    )
    console.log(
      'Importação concluída',
      await db.tournamentEdition.count({ where: { major: true } }),
      'Majors',
    )
  } finally {
    await db.$disconnect()
  }
}
main().catch((e) => {
  console.error('Falha na importação', e.code ?? e.name, e.meta?.modelName, e.meta?.target)
  process.exitCode = 1
})
