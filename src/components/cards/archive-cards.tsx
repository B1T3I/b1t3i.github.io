import Link from 'next/link'
import type { CSSProperties } from 'react'
import {
  Trophy,
  ArrowUpRight,
  Users,
  Mouse,
  Globe2,
  Crosshair,
  Star,
  GitFork,
  BrainCircuit,
  UserRoundSearch,
  Shield,
} from 'lucide-react'
import type { Major, Team, Player, Article, Category, Tool } from '@/types/archive'
import { ImageWithFallback as Photo } from '@/components/shared/image-with-fallback'
import { CountryFlag, Crest } from '@/components/shared/identity'
import { Badge } from '@/components/ui/primitives'
function tone(color: string) {
  return { '--tone': color } as CSSProperties
}
function Organizer({ name }: { name: string }) {
  return (
    <span className="organizer">
      {name === 'BLAST.tv' ? (
        <svg aria-hidden="true" viewBox="0 0 30 30" fill="currentColor">
          <path d="M15 1L29 25H22L15 13L11 20H17L20 25H1Z" />
        </svg>
      ) : name === 'Perfect World' ? (
        <Globe2 size={21} />
      ) : null}
      {name}
    </span>
  )
}
export function MajorCard({ item: m }: { item: Major & { champion: Team } }) {
  return (
    <Link href={'/majors/' + m.id} className="card major" style={tone(m.color)}>
      <div className="poster">
        <Photo src={m.art} sizes="(max-width: 960px) 46vw, (min-width:1900px) 400px, 22vw" />
        <div className="poster-top">
          <Organizer name={m.organizer} />
          <Badge>{m.game}</Badge>
        </div>
        <h3>
          {m.city}
          <span>{m.year}</span>
        </h3>
      </div>
      <div className="champion">
        <Crest team={m.champion} />
        <div>
          <small>Campeã</small>
          <b>{m.champion.shortName ?? m.champion.name}</b>
        </div>
        <Trophy size={20} />
      </div>
      <p className="milestone">{m.milestone}</p>
    </Link>
  )
}
export function PlayerCard({ item: p }: { item: Player & { team: Team } }) {
  return (
    <Link
      className="card player"
      href={'/jogadores/' + p.id}
      style={{ ...tone(p.team.color), '--focus': p.focus } as CSSProperties}
    >
      <div className="portrait">
        <Photo
          src={p.image}
          alt={'Retrato de arquivo de ' + p.nick}
          sizes="(max-width:960px) 45vw, 22vw"
        />
        <span className="period">Foto de arquivo</span>
      </div>
      <div className="profile">
        <h3>{p.nick}</h3>
        <p>{p.name}</p>
        <CountryFlag country={p.country} />
        <small className="player-status">
          {p.current} <span>· {p.role}</span>
        </small>
      </div>
    </Link>
  )
}
export function TeamCard({ item: t }: { item: Team }) {
  return (
    <Link className="card team" href={'/equipes/' + t.id} style={tone(t.color)}>
      <div className="emblem">
        <Crest team={t} />
      </div>
      <h3>{t.name}</h3>
      <p className="era">{t.era}</p>
      <CountryFlag country={t.country} />
      <small>
        <Trophy size={14} />
        {t.majors} {t.majors === 1 ? 'Major' : 'Majors'}
      </small>
    </Link>
  )
}
export function ArticleCard({ item: a }: { item: Article }) {
  return (
    <Link className="card article" href={'/artigos/' + a.id}>
      <div className="story-art">
        <Photo src={a.image} sizes="(max-width:700px) 94vw, 33vw" />
      </div>
      <div className="story-copy">
        <small>
          {a.when} <i>/</i> {a.event}
        </small>
        <h3>
          {a.title}
          <ArrowUpRight size={20} />
        </h3>
        <p>{a.summary}</p>
      </div>
    </Link>
  )
}
const tools = {
  player: UserRoundSearch,
  teams: Users,
  dream: Star,
  bracket: GitFork,
  quiz: BrainCircuit,
  mouse: Mouse,
}
export function ToolCard({ item }: { item: Tool }) {
  const Icon = tools[item.icon]
  return (
    <li className="tool">
      <Icon size={24} />
      <h3>{item.name}</h3>
      <Badge>Em breve</Badge>
    </li>
  )
}
const icons: Record<string, typeof Trophy> = {
  majors: Trophy,
  equipes: Shield,
  jogadores: Users,
  brasil: Globe2,
  ferramentas: Crosshair,
}
export function CategoryCard({ item: c }: { item: Category }) {
  const Icon = icons[c.slug]
  return (
    <Link className="card category" href={'/' + c.slug} style={tone(c.color)}>
      <Photo src={c.image} sizes="(max-width:900px) 47vw,20vw" />
      <div>
        <Icon size={25} />
        <h3>
          {c.label}
          <ArrowUpRight size={19} />
        </h3>
        <p>{c.caption}</p>
      </div>
    </Link>
  )
}
