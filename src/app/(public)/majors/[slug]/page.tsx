import { notFound } from 'next/navigation'
import { gallery } from '@/services/majors'
import { MajorExhibit } from '@/components/majors/exhibit'
import { siteUrl } from '@/lib/seo/site'
import './exhibit.css'

export const dynamicParams = false
export async function generateStaticParams() {
  return (await gallery()).map((e) => ({ slug: e.id }))
}
type Props = { params: Promise<{ slug: string }> }
async function find({ params }: Props) {
  const { slug } = await params
  return (await gallery()).find((e) => e.id === slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const e = await find(props)
  const description =
    e.name +
    ' · ' +
    e.champion +
    ' ' +
    e.score +
    ' ' +
    e.runner +
    '. A campanha, os mapas da decisão e o MVP ' +
    e.mvp +
    '.'
  const url = siteUrl ? new URL('/majors/' + e.id + '/', siteUrl).href : undefined
  return {
    title: e.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: e.name,
      description,
      url,
      locale: 'pt_BR',
      images: siteUrl ? [e.art] : undefined,
    },
  }
}
export default async function Page(props: Props) {
  const e = await find(props)
  return <MajorExhibit edition={e} />
}
