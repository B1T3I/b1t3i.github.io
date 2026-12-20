import { notFound } from 'next/navigation'
import { collectionEntries, getStory } from '@/services/archive'
import type { Collection } from '@/types/archive'
import { ComingSoon } from '@/components/ui/primitives'
export async function CollectionPreview({
  collection,
  slug,
}: {
  collection: Collection
  slug: string
}) {
  const item = (await collectionEntries(collection)).find((e) => e.slug === slug)
  if (!item) notFound()
  const story = collection === 'artigos' ? await getStory(slug) : null
  return (
    <ComingSoon title={item.label}>
      <p>{item.detail}</p>
      {story?.article && <p>{story.article.summary}</p>}
      {story?.event && (
        <p>
          <a href={story.event.source} target="_blank" rel="noopener noreferrer">
            Consultar a fonte na HLTV ↗
          </a>
        </p>
      )}
    </ComingSoon>
  )
}
