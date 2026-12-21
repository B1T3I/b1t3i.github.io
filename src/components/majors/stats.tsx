'use client'
import { useState, type ReactNode } from 'react'
import { ArrowDownUp, MoveHorizontal } from 'lucide-react'
import {
  record,
  decimal,
  playerLines,
  type Scores,
  type Club,
  type Duel,
} from '@/services/competition'

export function TeamPicker({
  teams,
  value,
  change,
  label = 'Equipe',
  empty = 'Todas as equipes',
}: {
  teams: Club[]
  value: string
  change: (s: string) => void
  label?: string
  empty?: string
}) {
  return (
    <select value={value} onChange={(e) => change(e.target.value)} aria-label={label}>
      <option value="">{empty}</option>
      {teams.map((t) => (
        <option value={t.id} key={t.id}>
          {t.name}
        </option>
      ))}
    </select>
  )
}
type Cell = number | string | null
type Row = { id: string; values: Cell[] }
function Table({
  head,
  rows,
  label,
  initial,
  first,
}: {
  head: string[]
  rows: Row[]
  label: string
  initial: number
  first?: (value: string) => ReactNode
}) {
  const [sort, setSort] = useState({ index: initial, desc: true })
  if (!rows.length)
    return (
      <p className="no-record" role="status">
        Sem registros para esta seleção.
      </p>
    )
  const sorted = [...rows].sort((a, b) => {
    const x = a.values[sort.index],
      y = b.values[sort.index]
    if (x === null || y === null) return Number(x === null) - Number(y === null)
    return (
      (sort.desc ? -1 : 1) *
      (typeof x === 'number' && typeof y === 'number'
        ? x - y
        : String(x).localeCompare(String(y), 'pt-BR'))
    )
  })
  return (
    <>
      <p className="table-cue">
        <MoveHorizontal size={16} /> Deslize para ver as colunas ou use as setas com a tabela em
        foco.
      </p>
      <div className="stat-scroll" tabIndex={0} role="region" aria-label={label}>
        <table>
          <caption className="sr-only">{label}</caption>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th
                  scope="col"
                  key={h}
                  aria-sort={
                    sort.index === i ? (sort.desc ? 'descending' : 'ascending') : undefined
                  }
                >
                  <button
                    onClick={() =>
                      setSort({ index: i, desc: i === sort.index ? !sort.desc : i > 0 })
                    }
                  >
                    {h}
                    <ArrowDownUp size={12} />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <tr key={r.id}>
                {r.values.map((v, i) => {
                  const cell =
                    typeof v === 'number' && !Number.isInteger(v)
                      ? decimal(v, ['K/D', 'Pico'].includes(head[i]) ? 2 : 1)
                      : (v ?? '—')
                  return i === 0 ? (
                    <th key={i} scope="row">
                      {first ? first(String(cell)) : cell}
                    </th>
                  ) : (
                    <td key={i}>{cell}</td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
export function PlayerTable({
  teams,
  matches,
  scores,
  query = '',
}: {
  teams: Club[]
  matches: Duel[]
  scores: Scores
  query?: string
}) {
  const all = playerLines(teams, matches, scores)
  const lines = all.filter((p) => p.nick.toLowerCase().includes(query.trim().toLowerCase()))
  const rating = lines.find((p) => p.version)?.version
  const rows = lines.map((p) => ({
    id: p.id,
    values: [
      p.nick,
      teams.find((t) => t.id === p.team)?.name ?? null,
      p.maps,
      p.kills,
      p.deaths,
      p.kd,
      p.adr,
      p.kast,
      p.hs,
      p.openingKills,
      p.openingDeaths,
      p.rating,
    ],
  }))
  if (!all.length)
    return (
      <p className="no-record">
        Sem registro confiável para este recorte. Consulte os placares e as escalações registradas.
      </p>
    )
  return (
    <>
      <Table
        head={[
          'Jogador',
          'Equipe',
          'Mapas',
          'K',
          'D',
          'K/D',
          'ADR',
          'KAST %',
          'HS %',
          'Aberturas',
          'Mortes de abertura',
          'Pico',
        ]}
        rows={rows}
        label="Estatísticas individuais"
        initial={3}
      />
      <p className="data-note">
        {rating ? 'Pico indica o maior rating ' + rating + ' em um mapa deste recorte. ' : ''}K e D
        indicam eliminações e mortes. ADR e KAST usam médias ponderadas por rounds. Traços indicam
        “Sem registro confiável”. O total de mapas considera apenas registros individuais
        confirmados.
      </p>
    </>
  )
}
export function Stats({
  teams,
  matches,
  scores,
  request,
}: {
  teams: Club[]
  matches: Duel[]
  scores: Scores | null
  request: () => ReactNode
}) {
  const [club, select] = useState(''),
    [query, search] = useState(''),
    [stage, filter] = useState(''),
    [players, mode] = useState(false)
  const games = matches.filter((m) => !stage || m.stage === stage)
  const selected = teams.filter((t) => !club || t.id === club)
  const rows = selected.flatMap((t) => {
    const line = record(t, games)
    if (!line || !t.name.toLowerCase().includes(query.trim().toLowerCase())) return []
    return [
      {
        id: t.id,
        values: [
          t.name,
          line.games,
          line.wins,
          line.losses,
          line.rate,
          line.won,
          line.lost,
          line.breakdown,
        ],
      },
    ]
  })
  return (
    <>
      <div className="record-tools">
        <div className="switch-stat">
          {['Equipes', 'Jogadores'].map((n, i) => (
            <button
              key={n}
              aria-pressed={players === !!i}
              onClick={() => {
                mode(!!i)
                search('')
              }}
            >
              {n}
            </button>
          ))}
        </div>
        <input
          type="search"
          placeholder={players ? 'Buscar jogador' : 'Buscar equipe'}
          aria-label={players ? 'Buscar jogador' : 'Pesquisar equipe nas estatísticas'}
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <TeamPicker teams={teams} value={club} change={select} label="Equipe nas estatísticas" />
        <select
          aria-label="Fase nas estatísticas"
          value={stage}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">Todas as fases</option>
          {[...new Set(matches.map((m) => m.stage))].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      {players ? (
        scores ? (
          <PlayerTable teams={selected} matches={games} scores={scores} query={query} />
        ) : (
          request()
        )
      ) : (
        <>
          <Table
            label="Estatísticas coletivas"
            head={[
              'Equipe',
              'Séries',
              'Vitórias',
              'Derrotas',
              'Aproveit. %',
              'Mapas ganhos',
              'Mapas perdidos',
              'Vitórias / mapas jogados',
            ]}
            rows={rows}
            initial={2}
          />
          <p className="data-note">
            Aproveitamento calculado por série. O desempenho em cada mapa conta apenas partidas com
            placar de rounds registrado.
          </p>
        </>
      )}
    </>
  )
}
