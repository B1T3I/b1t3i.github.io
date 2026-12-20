import Link from 'next/link'
import { temporary } from '@/lib/seo/site'
import { ComingSoon } from '@/components/ui/primitives'
import { collectionEntries } from '@/services/archive'
export const metadata = temporary('Majors')
export default async function Page() {
  const entries = await collectionEntries('majors')
  return (
    <ComingSoon title="Majors">
      <p>A galeria completa está em preparação. Consulte as edições já disponíveis no acervo.</p>
      {entries.map((entry) => (
        <p key={entry.href}>
          <Link href={entry.href}>{entry.label}</Link> · {entry.detail}
        </p>
      ))}
    </ComingSoon>
  )
}
