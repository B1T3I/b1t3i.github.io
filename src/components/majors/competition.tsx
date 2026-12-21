'use client'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { ChevronDown, ChevronRight, X } from 'lucide-react'
import {
  bracket,
  hasTeam,
  overtime,
  playoff,
  record,
  region,
  type Club,
  type Duel,
  type Scores,
} from '@/services/competition'
import { date } from '@/services/major-domain'
import { Crest, Chapter } from './crest'
import { PlayerTable, TeamPicker, Stats } from './stats'
type Props = { teams: Club[]; matches: Duel[] }
type Open = (m: Duel) => void
const Viewer = createContext<(id: string, map?: number) => void>(() => {})
export function MatchLink({
  id,
  children,
  map,
}: {
  id: string
  children: ReactNode
  map?: number
}) {
  const view = useContext(Viewer)
  return (
    <button className="view-game" onClick={() => view(id, map)}>
      {children}
      <ChevronRight size={16} />
    </button>
  )
}
function Participants({ teams, matches }: Props) {
  const [query, search] = useState(''),
    [group, groupBy] = useState(''),
    [order, sort] = useState('asc')
  const items = teams.filter(
    (t) =>
      [t.name, ...t.players.map((p) => p.nick)]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase().trim()) &&
      (group === 'br' ? t.country === 'BR' : group === 'top' ? parseInt(t.place) <= 8 : true),
  )
  if (order === 'desc') items.reverse()
  if (order === 'name') items.sort((a, b) => a.name.localeCompare(b.name))
  return (
    <section id="participantes" className="chapter">
      <Chapter number="06" title="Participantes" />
      <div className="record-tools">
        <input
          type="search"
          placeholder="Equipe ou jogador"
          aria-label="Buscar participante"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Filtrar participantes"
          value={group}
          onChange={(e) => groupBy(e.target.value)}
        >
          <option value="">Todas as equipes</option>
          <option value="top">Playoffs</option>
          <option value="br">Brasil</option>
        </select>
        <select
          aria-label="Ordenar participantes"
          value={order}
          onChange={(e) => sort(e.target.value)}
        >
          <option value="asc">Melhor colocação</option>
          <option value="desc">Ordem inversa</option>
          <option value="name">Nome</option>
        </select>
        <small role="status">
          {items.length} de {teams.length} equipes
        </small>
      </div>
      <div className="team-list">
        {items.map((t) => {
          const r = record(t, matches)
          return (
            <details
              key={t.id}
              className={t.country === 'BR' ? 'br-team' : ''}
              data-top={parseInt(t.place) <= 4}
            >
              <summary>
                <b>{t.place}º</b>
                <Crest team={t} />
                <span>
                  {t.name}
                  <small>
                    {region(t.country)}
                    {parseInt(t.place) <= 4
                      ? ' · ' +
                        (t.place === '1'
                          ? 'Campeã'
                          : t.place === '2'
                            ? 'Vice-campeã'
                            : 'Semifinalista')
                      : ''}
                  </small>
                </span>
                <em>
                  {t.prize !== null
                    ? 'US$ ' + t.prize.toLocaleString('pt-BR')
                    : 'Sem registro confiável'}
                </em>
                <ChevronDown size={16} />
              </summary>
              <div>
                {t.players.map((p) => (
                  <span key={p.id}>
                    {p.nick}
                    {p.sub ? ' (substituto)' : ''}
                  </span>
                ))}
                <p>Técnico · {t.coach ?? 'Sem registro confiável'}</p>
                {r && (
                  <p>
                    {r.wins} vitórias e {r.losses} derrotas em séries
                  </p>
                )}
                {t.source && <a href={t.source}>Ver inscrição ↗</a>}
              </div>
            </details>
          )
        })}
      </div>
    </section>
  )
}
function MatchCard({
  game,
  teams,
  open,
  focus,
  compact = false,
}: {
  game: Duel
  teams: Club[]
  open: Open
  focus?: string
  compact?: boolean
}) {
  const names = [game.a, game.b].map((id) => teams.find((t) => t.id === id)!)
  return (
    <button
      className={
        'duel' +
        (compact ? ' bracket-game' : '') +
        (focus && hasTeam(game, focus) ? ' path-on' : '')
      }
      onClick={() => open(game)}
    >
      {!compact && (
        <small>
          {game.date && date(game.date)} · {game.stage} {game.round && ' · ' + game.round}
        </small>
      )}
      {names.map((t, i) => (
        <span className={i ? 'defeat' : 'winner'} key={t.id}>
          <Crest team={t} />
          <strong>{t.name}</strong>
          <b>{i ? game.y : game.x}</b>
        </span>
      ))}
      {!compact && (
        <small>
          MD{game.bestOf} · {game.maps.map((p) => p.name).join(' / ')}
          {game.maps.length < game.x + game.y && ' · Decisão administrativa'}
          <ChevronRight size={16} />
        </small>
      )}
    </button>
  )
}
function Results({ teams, matches, open }: Props & { open: Open }) {
  const [stage, filter] = useState(''),
    [club, choose] = useState(''),
    [map, select] = useState(''),
    [day, pick] = useState(''),
    [limit, more] = useState(6)
  const filtered = matches
    .filter(
      (m) =>
        (!stage || m.stage === stage) &&
        (!club || hasTeam(m, club)) &&
        (!map || m.maps.some((p) => p.name === map)) &&
        (!day || m.date === day),
    )
    .reverse()
  return (
    <section id="resultados" className="chapter">
      <Chapter number="07" title="Resultados" />
      <div className="record-tools" onChange={() => more(6)}>
        <select
          aria-label="Fase dos resultados"
          value={stage}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">Todas as fases</option>
          {[...new Set(matches.map((m) => m.stage))].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <TeamPicker teams={teams} value={club} change={choose} label="Equipe dos resultados" />
        <select
          aria-label="Mapa dos resultados"
          value={map}
          onChange={(e) => select(e.target.value)}
        >
          <option value="">Todos os mapas</option>
          {[...new Set(matches.flatMap((m) => m.maps.map((p) => p.name)))].sort().map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select aria-label="Data dos resultados" value={day} onChange={(e) => pick(e.target.value)}>
          <option value="">Todas as datas</option>
          {[...new Set(matches.map((m) => m.date))].filter(Boolean).map((s) => (
            <option value={s} key={s}>
              {date(s)}
            </option>
          ))}
        </select>
        <button
          onClick={() => {
            filter('')
            choose('')
            select('')
            pick('')
            more(6)
          }}
        >
          Limpar
        </button>
        <small role="status">{filtered.length} partidas</small>
      </div>
      <div className="match-grid">
        {filtered.slice(0, limit).map((m) => (
          <MatchCard key={m.id} game={m} teams={teams} open={open} />
        ))}
      </div>
      {filtered.length > limit && (
        <button className="view-game" onClick={() => more(limit + 12)}>
          Mais partidas <ChevronDown size={16} />
        </button>
      )}
      {!filtered.length && <p className="no-record">Nenhuma partida corresponde aos filtros.</p>}
    </section>
  )
}
function Bracket({ teams, matches, open }: Props & { open: Open }) {
  const [focus, select] = useState(teams[0].id)
  const third = matches.find((m) => m.stage === '3º lugar')
  const tree = bracket(matches)
  return (
    <section id="playoffs" className="chapter">
      <Chapter number="04" title="Playoffs" />
      <div className="record-tools">
        <span>Destacar trajetória</span>
        <TeamPicker
          teams={teams.filter((t) => parseInt(t.place) <= 8)}
          label="Trajetória nos playoffs"
          value={focus}
          change={select}
          empty="Sem destaque"
        />
      </div>
      <div className="bracket">
        {tree.map((round, i) => (
          <div key={playoff[i]}>
            <h3>{playoff[i]}</h3>
            <div>
              {round.map((m) => (
                <div key={m.id}>
                  <MatchCard compact game={m} teams={teams} focus={focus} open={open} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {third && (
        <div className="bronze">
          <h3>Disputa de 3º lugar</h3>
          <MatchCard compact game={third} teams={teams} focus={focus} open={open} />
        </div>
      )}
    </section>
  )
}
function FetchStats({ load, error }: { load: () => void; error: boolean }) {
  useEffect(() => {
    if (!error) load()
  }, [load, error])
  return error ? (
    <button onClick={load} className="view-game">
      Falha na consulta. Tentar novamente
    </button>
  ) : (
    <p role="status" className="data-note">
      Carregando estatísticas…
    </p>
  )
}
export function Tournament({
  teams,
  matches,
  slug,
  game,
  final,
  children,
}: Props & { slug: string; game: string; final: ReactNode; children: ReactNode }) {
  const [selected, select] = useState<Duel | null>(null),
    [scores, setScores] = useState<Scores | null>(null),
    [error, fail] = useState(false)
  const dlg = useRef<HTMLDialogElement>(null),
    busy = useRef(false),
    previous = useRef<HTMLElement | null>(null)
  const load = useCallback(async () => {
    if (busy.current) return
    busy.current = true
    fail(false)
    try {
      const response = await fetch('/majors/' + slug + '/estatisticas.json')
      if (!response.ok) throw Error()
      setScores(await response.json())
    } catch {
      fail(true)
    } finally {
      busy.current = false
    }
  }, [slug])
  const [mapIndex, setMapIndex] = useState<number | undefined>()
  function open(m: Duel, index?: number) {
    setMapIndex(index)
    previous.current = document.activeElement as HTMLElement
    select(m)
    dlg.current?.showModal()
    dlg.current?.scrollTo(0, 0)
  }
  const request = () => <FetchStats load={load} error={error} />
  return (
    <Viewer.Provider
      value={(id, index) => {
        const m = matches.find((m) => m.id === id)
        if (m) open(m, index)
      }}
    >
      {children}
      {matches.some((m) => m.stage === 'Final') && (
        <Bracket teams={teams} matches={matches} open={open} />
      )}
      {final}
      <Participants teams={teams} matches={matches} />
      {matches.length > 0 && <Results teams={teams} matches={matches} open={open} />}
      <section className="chapter" id="estatisticas">
        <Chapter number="08" title="Estatísticas" />
        <Stats matches={matches} teams={teams} scores={scores} request={request} />
      </section>
      <dialog
        className="game-dialog"
        ref={dlg}
        aria-labelledby="match-heading"
        onClose={() => {
          select(null)
          previous.current?.focus({ preventScroll: true })
        }}
      >
        <button
          className="close-match"
          onClick={() => dlg.current?.close()}
          aria-label="Fechar partida"
        >
          <X />
        </button>
        {selected && (
          <>
            <p className="section-key">
              {selected.stage} · {selected.round && selected.round + ' · '}{' '}
              {selected.date && date(selected.date)} · MD{selected.bestOf}
            </p>
            <h2 id="match-heading">
              <span>{teams.find((t) => t.id === selected.a)?.name}</span>{' '}
              <b>
                {selected.x} × {selected.y}
              </b>{' '}
              <span>{teams.find((t) => t.id === selected.b)?.name}</span>
            </h2>
            <div className="map-options">
              <button aria-pressed={mapIndex === undefined} onClick={() => setMapIndex(undefined)}>
                Série completa
              </button>
              {selected.maps.map((p, i) => (
                <button
                  className="dialog-map"
                  aria-pressed={i === mapIndex}
                  onClick={() => setMapIndex(i)}
                  key={p.name}
                >
                  {p.name} {overtime(p, game) && ' · Prorrogação'}
                  <strong>
                    {p.x} × {p.y}
                  </strong>
                </button>
              ))}
            </div>
            {selected.note && <p className="data-note">{selected.note}</p>}
            {[selected.a, selected.b].map((id) => {
              const t = teams.find((t) => t.id === id)!
              const logs = scores?.[selected.id]
              const played = new Set(
                (mapIndex === undefined ? logs?.flat() : logs?.[mapIndex])
                  ?.filter(Boolean)
                  .map((s) => s.id),
              )
              const known = t.players.filter((p) => played.has(p.id))
              return (
                <p key={id} className="match-lineup">
                  <b>
                    {t.name} · {known.length ? 'Em jogo' : 'Inscrição'}
                  </b>
                  {(known.length ? known : t.players).map((p) => p.nick).join(' · ')}
                </p>
              )
            })}
            {scores ? (
              <PlayerTable
                teams={teams.filter((t) => hasTeam(selected, t.id))}
                matches={
                  mapIndex === undefined
                    ? [selected]
                    : [{ ...selected, maps: [selected.maps[mapIndex]] }]
                }
                scores={
                  mapIndex === undefined
                    ? scores
                    : { [selected.id]: [scores[selected.id]?.[mapIndex] ?? []] }
                }
              />
            ) : (
              request()
            )}
            {selected.url && (
              <a className="view-game" href={selected.url}>
                Ficha da partida na HLTV ↗
              </a>
            )}
          </>
        )}
      </dialog>
    </Viewer.Provider>
  )
}
