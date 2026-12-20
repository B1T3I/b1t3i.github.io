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
export function BrazilFeature() {
  return (
    <section className="brazil-feature">
      <ImageWithFallback
        src="/images/brazil/torcida.webp"
        alt="Torcida com bandeiras brasileiras na arena de Counter-Strike."
        sizes="100vw"
      />
      <Container>
        <div className="eyebrow">Especial Brasil</div>
        <h2>
          O coração do
          <br />
          CS <em>brasileiro</em>
        </h2>
        <p>
          Do MIBR na ESWC de 2006 à FURIA em Singapura, vinte anos de história entre o 1.6 e o CS2.
        </p>
        <Button href="/brasil">Explorar nossa história</Button>
      </Container>
    </section>
  )
}
