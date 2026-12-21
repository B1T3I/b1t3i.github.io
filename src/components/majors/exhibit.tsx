import type { CSSProperties } from 'react'
import Link from 'next/link'
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  CirclePlay,
  GitFork,
  MapPin,
  Medal,
  Trophy,
} from 'lucide-react'
import { Container } from '@/components/ui/primitives'
import { ImageWithFallback as Photo } from '@/components/shared/image-with-fallback'
import { exhibition, mapArt } from '@/services/dossier'
import { date, money, type Poster } from '@/services/major-domain'
import { region, decimal, overtime, datasets } from '@/services/competition'
import { Chapter, Crest } from './crest'
import { EditionNav, ReturnLink } from './edition-nav'
import { MatchLink, Tournament } from './competition'

type Archive = Awaited<ReturnType<typeof exhibition>>
type Props = { e: Poster; data: Archive }
const absent = 'Sem registro confiável'
function Hero({ e, data: d }: Props) {
  const { feature: f, winner, runner } = d
  const suffix = e.name.endsWith(e.year) ? e.name.slice(0, -4).trim() : e.name
  const head = suffix.split(' ')
  const title = head.splice(head.at(-1) === 'Major' ? -2 : -1).join(' ')
  const scale = Math.min(1, 11.4 / (title.length + 4.4))
  return (
    <header className="exhibit-hero">
      <div className="trophy-frame">
        <Photo
          priority
          src={f?.photo ?? e.art}
          alt={f?.caption ?? e.city}
          sizes="(max-width:700px) 100vw, 70vw"
        />
      </div>
      <div className="light-field" aria-hidden="true" />
      <Container>
        <div className="exhibit-path">
          <Link href="/majors">Majors</Link>
          <ChevronRight size={13} />
          {e.game}
          <ChevronRight size={13} />
          {e.year}
        </div>
        <div className="opening-copy">
          {e.brazil && (
            <div className="champion-seal">
              <i aria-hidden="true" />
              Conquista brasileira
            </div>
          )}
          <h1 style={{ '--title-fit': scale } as CSSProperties}>
            <span>
              <span className="edition-emblem">
                <Photo src={e.logo} sizes="46px" />
              </span>
              {head.join(' ')}
            </span>{' '}
            {title} <em>{e.year}</em>
          </h1>
          <div className="opening-details">
            <span>
              <MapPin />
              {e.city}, {e.host}
            </span>
            <span>
              <CalendarDays />
              {date(e.start)} – {date(e.end)}
            </span>
          </div>
          <div className="opening-score">
            <Crest team={winner} />
            <strong>{winner.name}</strong>
            <b>{e.score || absent}</b>
            <span>{runner.name}</span>
            <Crest team={runner} />
          </div>
          <div className="opening-buttons">
            <a className="button" href="#visao-geral">
              Explorar história
              <ArrowDown size={18} />
            </a>
            <a className="button secondary" href="#playoffs">
              <GitFork size={17} />
              Playoffs
            </a>
          </div>
        </div>
        <small className="photo-caption">{f?.caption ?? e.city}</small>
      </Container>
    </header>
  )
}
function Journey({ e, data: d }: Props) {
  return (
    <section id="visao-geral" className="chapter opening-story">
      <div>
        <Chapter number="01" title="O caminho até a taça" />
        <p className="story-text">{d.feature?.overview || e.summary || absent}</p>
        <figure className="host-shot">
          <Photo src={e.art} sizes="(max-width:850px) 90vw, 42vw" />
          <figcaption>
            <MapPin size={17} />
            {d.arena ?? absent} · {e.city}
          </figcaption>
        </figure>
      </div>
      <div className="journey">
        <div className="section-key">Campanha · {d.winner.name}</div>
        <ol>
          {d.campaign.map((m) => {
            const rival = d.team(m.a === d.winner.id ? m.b : m.a)
            const win = d.winner.id === m.a
            return (
              <li key={m.id}>
                <MatchLink id={m.id}>
                  <span className="journey-day">{date(m.date).slice(0, 5)}</span>
                  <span className="rival">
                    <Crest team={rival} />
                    <span>
                      <small>
                        {m.stage} {m.round && ' · ' + m.round}
                        {m.maps.length < m.x + m.y && ' · Decisão administrativa'}
                      </small>
                      {rival.name}
                    </span>
                  </span>
                  <strong>
                    {win ? m.x : m.y} <i>×</i> {win ? m.y : m.x}
                  </strong>
                </MatchLink>
              </li>
            )
          })}
        </ol>
      </div>
      <dl className="key-facts">
        {[
          ['Arena', d.arena],
          ['Organização', e.organizer],
          ['Premiação', money(e)],
          ['Equipes', d.teams.length],
          ['MVP da HLTV', e.mvp],
        ].map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v ?? absent}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
function Champions({ e, data: d }: Props) {
  const { winner: t, feature: f } = d
  const award = f?.award
  return (
    <section className="chapter" id="campeoes">
      <Chapter number="02" title="A formação campeã" />
      <div className="victory">
        <figure>
          <Photo
            src={d.teamPhoto ?? f?.photo ?? e.art}
            alt={d.teamPhoto ? 'Campanha de ' + t.name + ' em ' + e.name : (f?.caption ?? e.city)}
            sizes="(max-width:760px) 95vw, 50vw"
          />
        </figure>
        <div className="victory-copy">
          <div className="winner-name">
            <Crest team={t} />
            <div>
              <small className="section-key">
                {region(t.country)} · {e.year}
              </small>
              <h3>{t.name}</h3>
            </div>
          </div>
          <p>{f?.legacy ?? absent}</p>
          <p className="squad-record">Técnico · {t.coach ?? absent}</p>
          {d.run && (
            <p className="squad-record">
              {d.run.wins} vitórias em {d.run.games} séries · {d.run.won} de{' '}
              {d.run.won + d.run.lost} mapas
            </p>
          )}
        </div>
      </div>
      {d.hasArchivePortraits && (
        <p className="data-note">
          Os retratos de arquivo identificam os jogadores. A data e o uniforme podem ser de outra
          fase da carreira.
        </p>
      )}
      {d.members.some((p) => p.maps < d.winnerMaps) && (
        <p className="data-note">
          Cobertura parcial. Os números abaixo consideram apenas os mapas com registro individual,
          de um total de {d.winnerMaps} disputados pela equipe.
        </p>
      )}
      <ul className="roster">
        {t.players.map((p) => {
          const stats = d.members.find((line) => line.id === p.id)
          const profile = d.profiles.find((profile) => profile.slug === p.id)
          const portrait = f?.portraits[p.nick]
          return (
            <li key={p.id} className={p.nick === e.mvp ? 'best-player' : ''}>
              <div className="athlete-head">
                {portrait ? (
                  <div className="portrait">
                    <Photo src={portrait} sizes="56px" alt={'Retrato de ' + p.nick} />
                  </div>
                ) : (
                  <span className="type-mark" aria-hidden="true">
                    {p.nick.slice(0, 2)}
                  </span>
                )}
                {p.nick === e.mvp && (
                  <b>
                    <Medal size={15} />
                    MVP
                  </b>
                )}
              </div>
              <h3>
                {profile ? (
                  <Link href={profile.href}>
                    {p.nick}
                    <ArrowUpRight size={15} />
                  </Link>
                ) : (
                  p.nick
                )}
              </h3>
              <p>{p.fullName ?? absent}</p>
              <small>
                {p.nationality ? region(p.nationality) : absent} · {p.role ?? absent}
                {p.sub && ' · Substituto'}
              </small>
              {stats ? (
                <div className="player-split">
                  <strong>{stats.kills} K</strong>
                  <span>{stats.deaths} D</span>
                  <span>
                    {stats.maps} {stats.maps === 1 ? 'mapa' : 'mapas'}
                  </span>
                </div>
              ) : (
                <small>{absent}</small>
              )}
            </li>
          )
        })}
      </ul>
      <div className="mvp-feature">
        <div>
          <small className="section-key">
            <Medal size={17} />
            MVP da HLTV
          </small>
          <h3>{e.mvp}</h3>
        </div>
        <p>{f?.mvpStory ?? absent}</p>
        {!award && <small>Rating · {absent}</small>}
        {award && (
          <a href={award.source}>
            <strong>{decimal(award.rating, 2)}</strong>
            <span>
              Rating {award.version} ↗<small>{award.scope}</small>
            </span>
          </a>
        )}
      </div>
      {award && (
        <p className="data-note">
          O rating histórico da HLTV pode ter sido recalculado desde a premiação.
        </p>
      )}
    </section>
  )
}
function Moments({ e, data: d }: Props) {
  return (
    <section id="historia" className="chapter">
      <Chapter number="03" title="Momentos decisivos" />
      <div className="moment-list">
        {d.moments
          .slice()
          .reverse()
          .map((m) => (
            <article key={m.title}>
              <div className="moment-still">
                <Photo
                  src={m.scene ?? d.feature?.photo ?? e.art}
                  sizes="(max-width:700px) 90vw, 42vw"
                />
                {m.video && (
                  <a
                    href={m.video}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={'Vídeo da edição · ' + m.title}
                  >
                    <CirclePlay />
                    Ver vídeo ↗
                  </a>
                )}
              </div>
              <div className="moment-copy">
                <small className="section-key">
                  {m.game?.stage} · {date(m.date)}
                </small>
                <h3>{m.title}</h3>
                <p>{m.description}</p>
                <div>
                  {m.game && <MatchLink id={m.game.id}>{m.teams.join(' × ')}</MatchLink>}
                  <a href={m.source}>Fonte ↗</a>
                </div>
              </div>
            </article>
          ))}
      </div>
    </section>
  )
}
function GrandFinal({ e, data: d }: Props) {
  const m = d.final
  if (!m) return null
  return (
    <section className="chapter" id="final">
      <Chapter number="05" title="Grande final" />
      <div className="decider">
        <div className="section-key">
          {date(m.date)} · {d.arena ?? e.city} · MD{m.bestOf}
        </div>
        <div className="duel-final">
          <div>
            <Crest team={d.winner} />
            {d.winner.name}
          </div>
          <b>
            {m.x} <i>×</i> {m.y}
          </b>
          <div>
            <Crest team={d.runner} />
            {d.runner.name}
          </div>
        </div>
        <MatchLink id={m.id}>Escalações e estatísticas</MatchLink>
      </div>
      <div className="map-pair">
        {m.maps.map((p, i) => {
          const art = mapArt(p.name, e.gameId)
          return (
            <div className="map-panel" key={p.name}>
              {art && <Photo src={art} sizes="(max-width:700px) 90vw, 46vw" />}
              <MatchLink id={m.id} map={i}>
                <span>
                  <small>
                    Mapa {i + 1} {overtime(p, e.gameId) && ' · Prorrogação'}
                  </small>
                  <strong>{p.name}</strong>
                  <small>{p.x > p.y ? d.winner.name : d.runner.name} venceu</small>
                </span>
                <b>
                  {p.x} × {p.y}
                </b>
              </MatchLink>
            </div>
          )
        })}
      </div>
    </section>
  )
}
function References({ e, data: d }: Props) {
  const list = [
    ...new Set([
      e.url,
      ...(d.feature?.sources ?? []),
      e.gameId === 'cs2' ? datasets.cs2 : datasets.csgo,
    ]),
  ]
  return (
    <footer className="edition-end">
      <details>
        <summary>Fontes e cobertura do acervo</summary>
        <p>
          {d.matches.length} séries · {d.totalMaps} mapas. Há estatísticas individuais para{' '}
          {d.sampledMaps} mapas. As fichas de partida incluem os links dos resultados. As imagens
          dos mapas ilustram os cenários. Os retratos sem confirmação de época dão lugar às iniciais
          dos jogadores.
        </p>
        <ul>
          {list.map((url) => (
            <li key={url}>
              <a href={url}>
                {new URL(url).hostname.replace(/^www\./, '')} ·{' '}
                {new URL(url).pathname.split('/').filter(Boolean).at(-1)?.replaceAll('-', ' ')} ↗
              </a>
            </li>
          ))}
          <li>
            <Link href="/sobre#fontes">Créditos e fontes do CS Legacy</Link>
          </li>
        </ul>
      </details>
      <nav aria-label="Outros Majors">
        {d.links.map(
          (t, i) =>
            t && (
              <Link key={t.id} href={'/majors/' + t.id} prefetch={false}>
                <small>{['Anterior', 'Seguinte', 'Relacionado'][i]}</small>
                {t.name}
                <ArrowUpRight size={18} />
              </Link>
            ),
        )}
      </nav>
      <ReturnLink />
    </footer>
  )
}
export async function MajorExhibit({ edition: e }: { edition: Poster }) {
  const d = await exhibition(e)
  return (
    <article
      className={'exhibit' + (e.brazil ? ' brazil-title' : '')}
      style={{ '--event': e.tone, '--crop': d.feature?.position ?? 'center' } as CSSProperties}
    >
      <Hero e={e} data={d} />
      <EditionNav />
      <Container>
        <Tournament
          key={e.id}
          teams={d.teams}
          matches={d.matches}
          slug={e.id}
          game={e.gameId}
          final={<GrandFinal e={e} data={d} />}
        >
          <Journey e={e} data={d} />
          <Champions e={e} data={d} />
          <Moments e={e} data={d} />
          <section className="format-note">
            <Trophy size={21} />
            <div>
              <h3>Formato da competição</h3>
              <p>{d.format ?? absent}</p>
            </div>
          </section>
        </Tournament>
        <References e={e} data={d} />
      </Container>
    </article>
  )
}
