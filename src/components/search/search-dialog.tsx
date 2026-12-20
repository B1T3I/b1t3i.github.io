'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Search, X, ArrowUpRight } from 'lucide-react'
import type { SearchEntry } from '@/types/archive'
import { matches } from '@/validations/search'
import { EmptyState } from '@/components/ui/primitives'
export function SearchPanel({ entries, close }: { entries: SearchEntry[]; close?: () => void }) {
  const [query, setQuery] = useState('')
  const panel = useRef<HTMLDivElement>(null)
  const results = entries.filter((item) =>
    matches(item.label + ' ' + item.detail + ' ' + item.category, query),
  )
  const groups = [...new Set(results.map((i) => i.category))]
  return (
    <div
      ref={panel}
      className="search-panel"
      onKeyDown={(e) => {
        const links = Array.from(panel.current?.querySelectorAll('a') ?? [])
        const current = links.findIndex((el) => el === document.activeElement)
        if (e.key === 'Enter' && e.target instanceof HTMLInputElement) {
          e.preventDefault()
          links[0]?.click()
        }
        if (links.length && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
          e.preventDefault()
          if (e.key === 'ArrowUp' && current === 0) {
            panel.current?.querySelector('input')?.focus()
            return
          }
          const next =
            e.key === 'ArrowDown'
              ? (current + 1) % links.length
              : current < 0
                ? links.length - 1
                : current - 1
          links[next]?.focus()
        }
      }}
    >
      <div className="search-input">
        <Search size={22} />
        <input
          type="search"
          maxLength={80}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar no acervo"
          placeholder="Buscar jogador, equipe, Major…"
        />
        {close && (
          <button className="icon-button" onClick={close} aria-label="Fechar busca">
            <X />
          </button>
        )}
      </div>
      <div className="results" key={query}>
        <span className="sr-only" role="status">
          {results.length} resultados
        </span>
        {groups.length === 0 ? (
          <EmptyState />
        ) : (
          groups.map((group) => (
            <section key={group}>
              <h2>{group}</h2>
              {results
                .filter((x) => x.category === group)
                .map((x) => (
                  <Link key={x.href} href={x.href} onClick={close}>
                    <span>
                      <b>{x.label}</b>
                      <small>{x.detail}</small>
                    </span>
                    <ArrowUpRight size={18} />
                  </Link>
                ))}
            </section>
          ))
        )}
      </div>
    </div>
  )
}
export function SearchDialog({ entries }: { entries: SearchEntry[] }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [session, setSession] = useState(0)
  const open = useCallback(() => {
    ref.current?.showModal()
    ref.current?.querySelector('input')?.focus()
  }, [])
  useEffect(() => {
    const dialog = ref.current
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && dialog?.open) {
        e.preventDefault()
        dialog.close()
        return
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (dialog?.open) dialog.close()
        else open()
      }
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [open])
  return (
    <>
      <button
        className="icon-button search-toggle"
        onClick={open}
        aria-label="Abrir busca"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k"
        title="Buscar (Ctrl + K)"
      >
        <Search size={23} />
      </button>
      <dialog
        ref={ref}
        aria-label="Pesquisa do CS Legacy"
        onClose={() => setSession((i) => i + 1)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
      >
        <SearchPanel key={session} entries={entries} close={() => ref.current?.close()} />
      </dialog>
    </>
  )
}
