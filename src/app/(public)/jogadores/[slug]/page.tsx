import { temporary } from '@/lib/seo/site'
import { collectionEntries } from '@/services/archive'
import { CollectionPreview } from '@/components/shared/collection'
const collection = 'jogadores'
export const dynamicParams = false
export async function generateStaticParams() {
  return (await collectionEntries(collection)).map(({ slug }) => ({ slug }))
}
type Props = { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return temporary(
    (await collectionEntries(collection)).find((e) => e.slug === slug)?.label ??
      'Página não encontrada',
  )
}
export default async function Page({ params }: Props) {
  return <CollectionPreview collection={collection} slug={(await params).slug} />
}
