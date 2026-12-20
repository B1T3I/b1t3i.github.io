import { ImageWithFallback } from './image-with-fallback'
import type { Team } from '@/types/archive'
export function CountryFlag({ country }: { country: string }) {
  return (
    <span className="country">
      <span aria-hidden="true" className="flag" data-country={country} />
      {country}
    </span>
  )
}
// Insígnias editoriais provisórias quando o arquivo não tem a marca da época.
const marks: Record<string, string> = {
  astralis:
    'M47 6 57 37 92 37 64 57 74 90 47 69 18 90 30 56 4 37 34 37Z M47 26 39 47 28 47 43 57 35 76 56 55Z',
  faze: 'M3 14H94L82 29H21Z M24 36H75L63 51H56V87L41 76V51H35V68L24 59Z',
  sk: 'M3 20H45L39 34H18L16 41H39L29 76H0L4 62H19L21 55H0Z M50 20H65L59 41L80 20H97L68 50L82 76H64L54 57L49 76H33Z',
  fnatic:
    'M9 27Q50 1 91 27L89 40Q67 27 55 29L80 63L66 82L51 59L39 87L18 66L43 29Q23 30 10 40Z M43 48L30 65L35 70Z M58 46L68 67L71 62Z',
  nip: 'M50 4L86 25L70 36L51 24L30 36L64 59L50 71L10 44L10 28Z M90 55V72L49 96L13 75L28 64L49 76L70 64L36 41L50 30Z',
  spirit:
    'M14 70L26 39L47 25L37 5L72 23L90 47L70 36L86 60L66 51L80 74L49 94L30 80L55 81L64 64L45 51L30 68Z M23 57L49 38L33 39Z',
}
export function Crest({ team }: { team: Team }) {
  return (
    <span className="crest" aria-hidden="true">
      {team.logo ? (
        <ImageWithFallback src={'/logos/teams/' + team.logo + '.webp'} sizes="88px" />
      ) : (
        <svg viewBox="0 0 100 100" fill="currentColor" fillRule="evenodd">
          <path d={marks[team.id]} />
        </svg>
      )}
    </span>
  )
}
