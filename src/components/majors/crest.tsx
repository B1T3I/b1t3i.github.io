import { ImageWithFallback } from '@/components/shared/image-with-fallback'
import type { Club } from '@/services/competition'
export function Crest({ team }: { team: Club }) {
  return (
    <span className="team-crest" aria-hidden="true">
      {team.badge ? (
        <ImageWithFallback src={team.badge} sizes="72px" />
      ) : (
        team.name.slice(0, 2).toUpperCase()
      )}
    </span>
  )
}
export function Chapter({ number, title }: { number: string; title: string }) {
  return (
    <h2 className="chapter-title">
      <small>{number}</small>
      {title}
    </h2>
  )
}
