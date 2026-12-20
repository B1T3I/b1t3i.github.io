import { brazilStory } from '@/services/archive'
import Link from 'next/link'
import { temporary } from '@/lib/seo/site'
import { ComingSoon } from '@/components/ui/primitives'
export const metadata = temporary('Brasil')
import { connection } from 'next/server'
export default async function Page() {
  if (process.env.CS_DATA_SOURCE === 'database') await connection()
  return (
    <ComingSoon title="Brasil">
      {(await brazilStory()).map((text) => (
        <p key={text}>{text}</p>
      ))}
      <p>
        <Link href="/sobre#fontes">Consultar as fontes</Link>
      </p>
    </ComingSoon>
  )
}
