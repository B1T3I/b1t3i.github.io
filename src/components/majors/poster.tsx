import Link from 'next/link'
import { Trophy } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { Poster } from '@/services/major-domain'
import { ImageWithFallback } from '@/components/shared/image-with-fallback'
export function MajorCard({ edition: e }: { edition: Poster }) {
  return (
    <Link
      className={'event-poster' + (e.brazil ? ' brazil-win' : '')}
      href={'/majors/' + e.id}
      prefetch={false}
      style={{ '--ink': e.tone } as CSSProperties}
    >
      <div className="poster-art">
        <ImageWithFallback
          src={e.art}
          sizes="(max-width:940px) 95vw, (max-width: 1500px) 62vw, 920px"
        />
      </div>
      <div className="poster-copy">
        <div className="poster-head">
          <span className="event-mark">
            <ImageWithFallback src={e.logo} sizes="48px" alt={e.organizer} />
          </span>
          <span>{e.game}</span>
        </div>
        <span className="poster-series">{e.name}</span>
        <h3 style={{ fontSize: Math.min(17, 148 / e.city.length) + 'cqw' }}>{e.city}</h3>
        <b>{e.year}</b>
      </div>
      {e.brazil && (
        <span className="br-stamp">
          <i aria-hidden="true" />
          Conquista brasileira
        </span>
      )}
      <div className="poster-foot">
        <span className="badge-box">
          <ImageWithFallback src={e.badge} sizes="36px" />
        </span>
        <div>
          <small>Campeã</small>
          <strong>{e.champion}</strong>
        </div>
        <Trophy size={19} />
      </div>
    </Link>
  )
}
