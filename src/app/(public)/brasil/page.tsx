import { brazilStory } from '@/services/archive'
import Link from 'next/link'
import { temporary } from '@/lib/seo/site'
import { ComingSoon } from '@/components/ui/primitives'
export const metadata = temporary('Brasil')
export default function Page() {
  return (
    <ComingSoon title="Brasil">
      {brazilStory.map((text) => (
        <p key={text}>{text}</p>
      ))}
      <p>
        <Link href="/sobre#fontes">Consultar as fontes</Link>
      </p>
    </ComingSoon>
  )
}
