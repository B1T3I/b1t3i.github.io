import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { Button, Container } from '@/components/ui/primitives'
import { ImageWithFallback } from '@/components/shared/image-with-fallback'
export function SectionHeader({
  title,
  href,
  link,
  note,
}: {
  title: string
  href?: string
  link?: string
  note?: string
}) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {note && <small>{note}</small>}
      {href && (
        <Link href={href}>
          {link}
          <ChevronRight size={18} />
        </Link>
      )}
    </div>
  )
}
export function BrazilFeature({ data }: { data: import('@/repositories/contracts').Brazil }) {
  return (
    <section className="brazil-feature">
      <ImageWithFallback src={data.image} alt={data.alt} sizes="100vw" />
      <Container>
        <div className="eyebrow">{data.label}</div>
        <h2>
          {data.title}
          <br />
          {data.subtitle} <em>{data.accent}</em>
        </h2>
        <p>{data.description}</p>
        <Button href={data.href}>{data.cta}</Button>
      </Container>
    </section>
  )
}
