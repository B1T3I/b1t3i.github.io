import Link from 'next/link'
export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="CS Legacy, início">
      <svg viewBox="0 0 209 34" aria-hidden="true" fill="currentColor">
        <g transform="translate(7 2) skewX(-12)">
          <path d="M5 0H23V7H8V23H23V30H0V5Z M26 0H50V7H34V11H50V25L45 30H25V23H42V19H26Z" />
          <path
            fill="var(--orange)"
            fillRule="evenodd"
            d="M58 0H66V23H78V30H58Z M80 0H101V7H88V11H100V18H88V23H101V30H80Z M108 0H126V7H111V23H119V18H115V12H127V30H103V5Z M129 30V5L134 0H152V30H144V20H137V30Z M137 7V14H144V7Z M159 0H177V7H162V23H177V30H154V5Z M179 0H187V11H192V0H200V14L193 20V30H185V20L179 14Z"
          />
        </g>
      </svg>
    </Link>
  )
}
