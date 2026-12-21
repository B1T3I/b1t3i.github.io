'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
export function EditionNav() {
  const [active, setActive] = useState('visao-geral')
  const nav = useRef<HTMLElement>(null)
  useEffect(() => {
    const bar = nav.current!
    const links = Array.from(bar.querySelectorAll('a'))
    const sections = links.map((a) => document.getElementById(a.hash.slice(1))!)
    const sync = () => {
      const edge = bar.offsetHeight + (document.querySelector('.header')?.clientHeight ?? 0) + 72
      const section = sections.filter((s) => s && s.getBoundingClientRect().top <= edge).at(-1)
      setActive(section?.id ?? 'visao-geral')
    }
    // The browser can resolve the fragment before streamed sections are mounted.
    const initialHash = window.location.hash
    const alignFragment = () => {
      if (initialHash && window.location.hash === initialHash && window.scrollY === 0) {
        sections
          .find((s) => s?.id === initialHash.slice(1))
          ?.scrollIntoView({ behavior: 'instant' })
      }
      sync()
    }
    const frame = requestAnimationFrame(alignFragment)
    window.addEventListener('load', alignFragment, { once: true })
    window.addEventListener('hashchange', sync)
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('load', alignFragment)
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])
  useEffect(() => {
    const link = nav.current?.querySelector<HTMLElement>('[aria-current]')
    if (link && nav.current)
      nav.current.scrollLeft = link.offsetLeft - (nav.current.clientWidth - link.clientWidth) / 2
  }, [active])
  return (
    <nav className="chapter-nav" aria-label="Seções do campeonato" ref={nav}>
      {Object.entries({
        'visao-geral': 'Visão geral',
        campeoes: 'Campeões',
        historia: 'Momentos',
        playoffs: 'Playoffs',
        final: 'Grande final',
        participantes: 'Participantes',
        resultados: 'Resultados',
        estatisticas: 'Estatísticas',
      }).map(([id, label]) => (
        <a href={'#' + id} key={id} aria-current={active === id ? 'location' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  )
}
const key = 'cs-gallery'
export function useGalleryReturn() {
  useEffect(() => {
    const store = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a')
      if (link?.pathname.startsWith('/majors/'))
        try {
          sessionStorage.setItem(
            key,
            JSON.stringify({ url: location.pathname + location.search, y: scrollY }),
          )
        } catch {}
    }
    document.addEventListener('click', store, true)
    let frame = 0
    try {
      const state = JSON.parse(sessionStorage.getItem(key) ?? 'null')
      if (state?.restore && state.url === location.pathname + location.search) {
        sessionStorage.removeItem(key)
        frame = requestAnimationFrame(() => window.scrollTo({ top: state.y, behavior: 'instant' }))
      }
    } catch {}
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('click', store, true)
    }
  }, [])
}
export function ReturnLink() {
  const [url, setUrl] = useState('/majors')
  useEffect(() => {
    try {
      const state = JSON.parse(sessionStorage.getItem(key) ?? 'null')
      if (state && /^\/majors\/?(\?|$)/.test(state.url)) queueMicrotask(() => setUrl(state.url))
    } catch {}
  }, [])
  return (
    <Link
      href={url}
      className="button secondary"
      onClick={() => {
        try {
          const state = JSON.parse(sessionStorage.getItem(key) ?? 'null')
          if (state) sessionStorage.setItem(key, JSON.stringify({ ...state, restore: true }))
        } catch {}
      }}
    >
      <ArrowLeft size={16} />
      Voltar à galeria
    </Link>
  )
}
