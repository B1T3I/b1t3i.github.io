'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { useEffect, useState, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { navigation } from '@/config/navigation'
function NavLinks({ close }: { close?: () => void }) {
  const path = usePathname()
  return navigation.map(({ name, href }) => (
    <Link
      key={href}
      href={href}
      onClick={close}
      aria-current={path === href || path.startsWith(href + '/') ? 'page' : undefined}
    >
      {name}
      {close && <ArrowUpRight size={18} />}
    </Link>
  ))
}
export function DesktopNavigation() {
  return (
    <nav aria-label="Principal" className="desktop-nav">
      <NavLinks />
    </nav>
  )
}
export function MobileNavigation() {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const media = window.matchMedia('(min-width: 901px)')
    function close() {
      setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        close()
        button.current?.focus()
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') close()
    }
    document.addEventListener('keydown', onKey)
    media.addEventListener('change', close)
    return () => {
      document.removeEventListener('keydown', onKey)
      media.removeEventListener('change', close)
    }
  }, [open])
  return (
    <div
      className="mobile-nav"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <button
        className="icon-button"
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={open}
        aria-controls={open ? 'menu-mobile' : undefined}
        onClick={() => setOpen(!open)}
        ref={button}
      >
        {open ? <X /> : <Menu />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Principal móvel"
            id="menu-mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.16 }}
          >
            <NavLinks close={() => setOpen(false)} />
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}
