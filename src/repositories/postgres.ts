import { z } from 'zod'
import { client } from './client'
import { local as list } from './list'
import type { Archive } from './contracts'

const text = z.string()
const internal = text.regex(/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/)
const photo = text.regex(/^\/images\/[\w./-]+$/)
const slide = z.object({
  label: text,
  tag: text,
  lines: z.tuple([text, text, text]),
  description: text,
  caption: text.optional(),
  cta: text,
  href: internal,
  image: photo,
  alt: text,
  style: text,
})
const category = z.object({
  slug: text.regex(/^[a-z0-9-]+$/),
  label: text,
  caption: text,
  image: photo,
  color: text,
})
const tool = z.object({
  name: text,
  icon: z.enum(['player', 'teams', 'dream', 'bracket', 'quiz', 'mouse']),
})
const brazil = z.object({
  image: photo,
  alt: text,
  label: text,
  title: text,
  subtitle: text,
  accent: text,
  description: text,
  href: internal,
  cta: text,
})
const url = z.url({ protocol: /^https$/ })
const credit = z.object({
  id: text,
  path: photo,
  title: text,
  author: text,
  date: text,
  page: url,
  source: url,
  file: url,
  license: text,
  terms: url,
  obtained: text,
  status: text,
  changes: text,
})
const published = { position: { not: null } }
const orderBy = { position: 'asc' } as const
const page = { where: published, orderBy, take: 200 }
const image = { select: { path: true } }
async function credits() {
  const db = client()
  const [sources, images] = await Promise.all([
    db.source.findMany({ ...page, select: { url: true, name: true } }),
    db.mediaAsset.findMany({ ...page, select: { credit: true } }),
  ])
  return {
    references: sources.map((r) => ({ url: url.parse(r.url), title: r.name })),
    media: images.map((m) => credit.parse(m.credit)),
  }
}
async function editorial() {
  const now = new Date()
  const rows = await client().featuredContent.findMany({
    where: {
      active: true,
      AND: [
        { OR: [{ start: null }, { start: { lte: now } }] },
        { OR: [{ end: null }, { end: { gt: now } }] },
      ],
    },
    orderBy,
    take: 200,
    select: {
      kind: true,
      payload: true,
      playerId: true,
      orgId: true,
      articleId: true,
      editionId: true,
      title: true,
      description: true,
      image,
    },
  })
  const of = (kind: string) => rows.filter((r) => r.kind === kind)
  function blocks<T>(kind: string, schema: z.ZodType<T>) {
    return of(kind).map((r) =>
      schema.parse({
        ...z.record(text, z.unknown()).parse(r.payload),
        ...(r.image ? { image: r.image.path } : {}),
        ...(r.title ? { title: r.title } : {}),
        ...(kind === 'slide' && r.title
          ? { lines: z.tuple([text, text, text]).parse(r.title.split('\n')) }
          : {}),
        ...(r.description ? { description: r.description } : {}),
      }),
    )
  }
  const slides = blocks('slide', slide)
  if (!slides.length) throw Error('Sem banners ativos')
  return {
    slides,
    categories: blocks('category', category),
    tools: blocks('tool', tool),
    brazil: blocks('brazil', brazil)[0] ?? null,
    paragraphs: blocks('paragraph', z.object({ text })).map((p) => p.text),
    picks: {
      players: of('player').map((r) => text.parse(r.playerId)),
      teams: of('team').map((r) => text.parse(r.orgId)),
      articles: of('article').map((r) => text.parse(r.articleId)),
      majors: of('major').map((r) => text.parse(r.editionId)),
    },
  }
}
export async function databaseArchive(): Promise<Archive> {
  const db = client()
  const [teams, players, majors, articles] = await Promise.all([
    db.organization.findMany({
      ...page,
      select: {
        id: true,
        name: true,
        code: true,
        country: true,
        shortName: true,
        color: true,
        logo: true,
        era: true,
        _count: { select: { participants: { where: { place: 1, edition: { major: true } } } } },
      },
    }),
    db.player.findMany({
      ...page,
      select: {
        id: true,
        nick: true,
        name: true,
        fullName: true,
        role: true,
        country: true,
        teamId: true,
        status: true,
        period: true,
        focus: true,
        bio: true,
        profileUrl: true,
        portrait: image,
        members: {
          where: { status: 'CURRENT' },
          select: { roster: { select: { organization: { select: { name: true } } } } },
        },
      },
    }),
    db.tournamentEdition.findMany({
      ...page,
      where: { ...published, major: true },
      select: {
        id: true,
        city: true,
        start: true,
        name: true,
        gameId: true,
        organizer: true,
        color: true,
        art: image,
        summary: true,
        milestone: true,
        resultUrl: true,
        participants: { where: { place: 1 }, select: { orgId: true } },
      },
    }),
    db.article.findMany({
      ...page,
      where: { ...published, status: 'PUBLISHED' },
      select: {
        id: true,
        title: true,
        summary: true,
        when: true,
        event: true,
        year: true,
        category: true,
        videoId: true,
        image,
        events: { select: { id: true, sourceUrl: true } },
      },
    }),
  ])
  return {
    teams: list(
      teams.map((t) => ({
        id: t.id,
        name: t.name,
        code: text.parse(t.code),
        color: text.parse(t.color),
        country: text.parse(t.country),
        shortName: t.shortName ?? undefined,
        era: t.era ?? undefined,
        logo: t.logo ?? undefined,
        majors: t._count.participants,
      })),
    ),
    players: list(
      players.map((p) => ({
        id: p.id,
        nick: p.nick,
        name: text.parse(p.name),
        fullName: p.fullName ?? undefined,
        country: text.parse(p.country),
        role: text.parse(p.role),
        period: text.parse(p.period),
        teamId: text.parse(p.teamId),
        focus: text.parse(p.focus),
        legacy: text.parse(p.bio),
        current: text.parse(p.members[0]?.roster.organization.name ?? p.status),
        image: photo.parse(p.portrait?.path),
        source: url.parse(p.profileUrl),
      })),
    ),
    majors: list(
      majors.map((m) => ({
        id: m.id,
        name: m.name,
        city: text.parse(m.city),
        organizer: m.organizer,
        year: z.date().parse(m.start).getUTCFullYear(),
        game:
          z.enum(['csgo', 'cs2']).parse(m.gameId) === 'csgo'
            ? ('CS:GO' as const)
            : ('CS2' as const),
        art: photo.parse(m.art?.path),
        color: text.parse(m.color),
        milestone: m.milestone ?? undefined,
        result: m.summary ?? undefined,
        source: url.optional().parse(m.resultUrl ?? undefined),
        championId: text.parse(m.participants[0]?.orgId),
      })),
    ),
    articles: list(
      articles.map(({ id, title, summary, when, event, year, category, videoId, image }) => ({
        id,
        title,
        summary,
        when,
        event,
        year,
        category,
        videoId: videoId ?? undefined,
        image: photo.parse(image?.path),
      })),
    ),
    events: list(
      articles.flatMap((a) =>
        a.events.map((e) => ({
          id: e.id,
          articleId: a.id,
          year: a.year,
          source: url.parse(e.sourceUrl),
        })),
      ),
    ),
    editorial,
    credits,
  }
}
