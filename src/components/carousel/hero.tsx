'use client'
import useEmblaCarousel from 'embla-carousel-react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, History } from 'lucide-react'
import type { Slide } from '@/types/archive'
import { Button, Container } from '@/components/ui/primitives'
import { ImageWithFallback } from '@/components/shared/image-with-fallback'
import { carouselSettings } from '@/config/navigation'

const reducedQuery = '(prefers-reduced-motion: reduce)'
function watchMotion(change: () => void) {
  const media = window.matchMedia(reducedQuery)
  media.addEventListener('change', change)
  return () => media.removeEventListener('change', change)
}
const getMotion = () => window.matchMedia(reducedQuery).matches
const serverMotion = () => false
export function HeroSlide({
  slide,
  index,
  active,
}: {
  slide: Slide
  index: number
  active: boolean
}) {
  const [first, second, accent] = slide.lines
  return (
    <article
      className={'hero-slide ' + slide.style}
      inert={!active}
      aria-label={'Destaque ' + (index + 1)}
      aria-roledescription="slide"
    >
      <div className="hero-picture">
        <ImageWithFallback
          src={slide.image}
          alt={slide.alt}
          sizes="(max-width:900px) 100vw, (min-width:2050px) 1580px, 78vw"
          priority={index === 0}
        />
      </div>
      <Container className="hero-inner">
        <div className="eyebrow">
          <span>{slide.label}</span>
          <i>/</i>
          {slide.tag}
        </div>
        <h2>
          {first}
          <br />
          {second && second + ' '}
          <em>{accent}</em>
        </h2>
        <p>{slide.description}</p>
        {slide.caption && <small className="photo-note">{slide.caption}</small>}
        <div className="ctas">
          <Button href={slide.href}>{slide.cta}</Button>
          <Button href="/majors" secondary>
            <History size={17} />
            História dos Majors
          </Button>
        </div>
      </Container>
    </article>
  )
}
type Controls = {
  slides: Slide[]
  index: number
  playing: boolean
  toggle: () => void
  select: (to: number) => void
}
export function CarouselControls({ slides, index, playing, toggle, select }: Controls) {
  return (
    <Container className="controls">
      <div className="indicators">
        {slides.map((slide, i) => (
          <button
            key={slide.href}
            aria-label={'Mostrar destaque ' + (i + 1)}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => select(i)}
          >
            <span />
          </button>
        ))}
        <button
          className="icon-button play"
          aria-label={playing ? 'Pausar carrossel' : 'Reproduzir carrossel'}
          onClick={toggle}
        >
          {playing ? (
            <Pause size={15} fill="currentColor" />
          ) : (
            <Play size={15} fill="currentColor" />
          )}
        </button>
      </div>
      <div className="arrows">
        <button
          className="icon-button"
          aria-label="Destaque anterior"
          onClick={() => select(index - 1)}
        >
          <ChevronLeft />
        </button>
        <button
          className="icon-button"
          aria-label="Próximo destaque"
          onClick={() => select(index + 1)}
        >
          <ChevronRight />
        </button>
      </div>
    </Container>
  )
}
export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const reduced = useSyncExternalStore(watchMotion, getMotion, serverMotion)
  const [ref, api] = useEmblaCarousel({ loop: true, duration: reduced ? 0 : 27, watchFocus: false })
  const [index, setIndex] = useState(0)
  const [manual, setManual] = useState<boolean | null>(null)
  const [hover, setHover] = useState(false)
  const playing = manual ?? (carouselSettings.autoplay && !reduced)
  useEffect(() => {
    if (!api) return
    const onSelect = () => setIndex(api.selectedScrollSnap())
    const stop = () => setManual(false)
    api.on('select', onSelect).on('pointerDown', stop)
    return () => {
      api.off('select', onSelect).off('pointerDown', stop)
    }
  }, [api])
  useEffect(() => {
    if (!api || !playing || hover) return
    const timer = window.setInterval(() => {
      if (!document.hidden && !document.querySelector('dialog[open]'))
        api.scrollNext(Boolean(reduced))
    }, carouselSettings.delay)
    return () => window.clearInterval(timer)
  }, [api, playing, hover, reduced])
  function select(to: number) {
    setManual(false)
    api?.scrollTo((to + slides.length) % slides.length, Boolean(reduced))
  }
  return (
    <section
      className="hero"
      aria-label="Destaques"
      aria-roledescription="carrossel"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHover(true)
      }}
      onPointerLeave={() => setHover(false)}
      onFocusCapture={(e) => {
        if (e.target.matches(':focus-visible') && !e.target.closest('.play')) setManual(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          if (e.target instanceof Element && e.target.closest('.hero-slide')) {
            e.currentTarget
              .querySelector<HTMLButtonElement>(
                e.key === 'ArrowRight' ? '.arrows button:last-child' : '.arrows button:first-child',
              )
              ?.focus({ preventScroll: true })
          }
          select(index + (e.key === 'ArrowRight' ? 1 : -1))
        }
      }}
    >
      <div ref={ref} className="viewport">
        <div className="track" aria-live={playing ? 'off' : 'polite'}>
          {slides.map((slide, i) => (
            <HeroSlide key={slide.href} index={i} slide={slide} active={index === i} />
          ))}
        </div>
      </div>
      <CarouselControls
        slides={slides}
        index={index}
        playing={playing}
        select={select}
        toggle={() => setManual(!playing)}
      />
    </section>
  )
}
