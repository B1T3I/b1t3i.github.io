'use client'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { Search, Trophy, LayoutGrid, History, SlidersHorizontal, ArrowUpRight } from 'lucide-react'
import { ImageWithFallback } from '@/components/shared/image-with-fallback'
import {
  country,
  date,
  facets,
  keys,
  filterEditions,
  milestones,
  ranking,
  type Poster,
} from '@/services/major-domain'
import { useGalleryReturn } from './edition-nav'
import { MajorCard } from './poster'

const tabs = [
  ['edicoes', 'Edições', LayoutGrid],
  ['tempo', 'Linha do tempo', History],
  ['hall', 'Hall da Fama', Trophy],
] as const
export function Gallery({ editions }: { editions: Poster[] }) {
  useGalleryReturn()
  const params = new URLSearchParams(useSearchParams().toString())
  const [open, setOpen] = useState(false)
  const active = tabs.find((t) => t[0] === params.get('aba'))?.[0] ?? 'edicoes'
  function change(key: string, value: string) {
    const next = new URLSearchParams(location.search)

    if (value) next.set(key, value)
    else next.delete(key)
    const url = location.pathname + (key && next.size ? '?' + next : '')
    if (key === 'aba') history.pushState(null, '', url)
    else history.replaceState(null, '', url)
  }
  const results = filterEditions(editions, params)
  const br = params.get('br') === '1'
  const count = keys.filter((k) => params.has(k)).length
  return (
    <div className="major-collection">
      <nav className="archive-tabs" aria-label="Galeria de Majors">
        {tabs.map(([key, name, Icon]) => (
          <button key={key} aria-pressed={active === key} onClick={() => change('aba', key)}>
            <Icon size={17} />
            {name}
          </button>
        ))}
      </nav>
      {active === 'tempo' ? (
        <Timeline items={editions} />
      ) : active === 'hall' ? (
        <Hall items={editions} />
      ) : (
        <>
          <div className="archive-tools">
            <label className="edition-search">
              <Search size={18} />
              <input
                type="search"
                aria-label="Buscar Major"
                placeholder="Buscar campeonato, cidade, equipe..."
                maxLength={100}
                value={params.get('q') ?? ''}
                onChange={(e) => change('q', e.target.value)}
              />
            </label>
            <button aria-expanded={open} aria-controls="filters" onClick={() => setOpen(!open)}>
              <SlidersHorizontal size={16} />
              Filtros {count || ''}
            </button>
            <button
              className="quick-br"
              aria-pressed={br}
              onClick={() => change('br', br ? '' : '1')}
            >
              <i aria-hidden="true" />
              Conquistas do Brasil
            </button>
            <select
              aria-label="Ordenação"
              value={params.get('ordem') ?? ''}
              onChange={(e) => change('ordem', e.target.value)}
            >
              <option value="">Mais recentes</option>
              <option value="antigas">Mais antigos</option>
              <option value="premio" disabled={new Set(editions.map((e) => e.currency)).size > 1}>
                Maior premiação
              </option>
              <option value="nome">Nome do campeonato</option>
            </select>
          </div>
          <div id="filters" hidden={!open}>
            {keys.map((k) => (
              <label key={k}>
                {facets[k]}
                <select
                  aria-label={facets[k]}
                  value={params.get(k) ?? ''}
                  onChange={(e) => change(k, e.target.value)}
                >
                  <option value="">Todos</option>
                  {[...new Set(editions.map((e) => e[k]))]
                    .sort((a, b) => a.localeCompare(b, 'pt-BR'))
                    .map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                </select>
              </label>
            ))}
          </div>
          <div className="result-total">
            <span role="status">
              {results.length} de {editions.length} edições
            </span>
            {count || br || params.has('q') || params.has('ordem') ? (
              <button onClick={() => change('', '')}>Limpar filtros</button>
            ) : null}
          </div>
          {results.length ? (
            <div className="poster-grid">
              {results.map((e) => (
                <MajorCard key={e.id} edition={e} />
              ))}
            </div>
          ) : (
            <p className="empty">
              Nenhuma edição encontrada. Tente outra busca ou limpe os filtros.
            </p>
          )}
        </>
      )}
    </div>
  )
}
function Timeline({ items }: { items: Poster[] }) {
  return (
    <ol className="major-timeline">
      {milestones(items).map((e) => (
        <li key={e.id} className={e.brazil ? 'won-br' : ''}>
          <Link href={'/majors/' + e.id} prefetch={false}>
            <div>
              <b>{e.year}</b>
              <span>{e.game}</span>
            </div>
            <div>
              <h2>{e.name}</h2>
              <span>
                {date(e.start)} – {date(e.end)} · {e.city}
              </span>
              <p>{e.note}</p>
            </div>
            <div>
              <strong>{e.champion}</strong>
              {e.brazil && <small>Conquista brasileira</small>}
            </div>
            <ArrowUpRight />
          </Link>
        </li>
      ))}
    </ol>
  )
}
function Hall({ items }: { items: Poster[] }) {
  const portrait = (nick: string) =>
    items.find((e) => e.portraits?.[nick])?.portraits?.[nick] ??
    items.find((e) => e.mvp === nick)?.portrait
  const groups = [
    {
      title: 'Organizações',
      values: items.map((e) => e.champion),
      image: (n: string) => items.find((e) => e.champion === n)?.badge,
    },
    {
      title: 'Jogadores campeões',
      values: items.flatMap((e) => e.lineup),
      image: portrait,
    },
    {
      title: 'MVPs de Majors',
      values: items.map((e) => e.mvp).filter(Boolean),
      image: portrait,
    },
    {
      title: 'Países das formações',
      values: items.filter((e) => e.representation !== 'EU').map((e) => country(e.representation)),
    },
    {
      title: 'Quintetos campeões',
      values: items
        .filter((e) => e.lineup.length === 5)
        .map((e) => [...e.lineup].sort().join(' · ')),
    },
  ]
  const record = ranking(groups[1].values).filter((r) => r.rank === 1)
  return (
    <div className="major-hall">
      <div>
        <h2>Hall da Fama</h2>
        <p>
          {items.length} edições · {record.map((r) => r.name).join(', ')} no topo com{' '}
          {record[0]?.count} títulos individuais.
        </p>
        <p>
          Contamos os cinco titulares de cada conquista. O mesmo quinteto pode vencer por
          organizações diferentes. A tabela de países usa a bandeira competitiva da edição e exclui{' '}
          {items.filter((e) => e.representation === 'EU').length} vitórias de times internacionais.
        </p>
      </div>
      {groups.map((g) => (
        <section key={g.title}>
          <h3>{g.title}</h3>
          <div className="rank-scroll" tabIndex={0} role="region" aria-label={g.title}>
            <table aria-label={g.title}>
              <thead>
                <tr>
                  <th>Pos.</th>
                  <th>{g.title}</th>
                  <th>{g.title === 'MVPs de Majors' ? 'MVPs' : 'Títulos'}</th>
                </tr>
              </thead>
              <tbody>
                {ranking(g.values).map((r) => {
                  const image = g.image?.(r.name)
                  return (
                    <tr key={r.name}>
                      <td>{r.rank}º</td>
                      <td>
                        <div className="rank-label">
                          {image && (
                            <span className="rank-image">
                              <ImageWithFallback src={image} sizes="36px" />
                            </span>
                          )}
                          {g.title === 'Países das formações' && (
                            <i className="flag" data-country={r.name} aria-hidden="true" />
                          )}
                          <span>{r.name}</span>
                        </div>
                      </td>
                      <td>
                        <strong>{r.count}</strong>
                        <Trophy size={15} />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  )
}
