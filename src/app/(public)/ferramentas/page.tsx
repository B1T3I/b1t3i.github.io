import { temporary } from '@/lib/seo/site'
import { ComingSoon } from '@/components/ui/primitives'
import { ToolCard } from '@/components/cards/archive-cards'
import { getTools } from '@/services/archive'
export const metadata = temporary('Ferramentas')
export default async function Page() {
  return (
    <ComingSoon title="Ferramentas">
      <ul className="cards three">
        {(await getTools()).map((t) => (
          <ToolCard key={t.icon} item={t} />
        ))}
      </ul>
    </ComingSoon>
  )
}
