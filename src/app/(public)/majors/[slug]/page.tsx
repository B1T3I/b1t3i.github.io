import { notFound } from 'next/navigation'
import { temporary } from '@/lib/seo/site'
import { gallery } from '@/services/majors'
import { money, date, country } from '@/services/major-domain'
import { Container, Button } from '@/components/ui/primitives'
import { ImageWithFallback } from '@/components/shared/image-with-fallback'
import '../gallery.css'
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
  return temporary((await find(props)).name)
}
export default async function Page(props: Props) {
  const e = await find(props)
  return (
    <article className="museum dossier">
      <div className="edition-banner">
        <ImageWithFallback priority src={e.art} alt={e.city} sizes="100vw" />
        <Container>
          <div className="archive-label">
            {e.game} · {e.city}, {e.host} · {e.year}
          </div>
          <h1>{e.name}</h1>
          <p>
            {date(e.start)} — {date(e.end)}
          </p>
        </Container>
      </div>
      <Container>
        <div className="edition-winner">
          <span className="badge-box">
            <ImageWithFallback src={e.badge} sizes="64px" />
          </span>
          <div>
            <span>{e.brazil ? 'Conquista brasileira' : 'Campeã'}</span>
            <h2>{e.champion}</h2>
          </div>
        </div>
        <dl>
          {[
            ['Vice-campeã', e.runner],
            ['Premiação', money(e)],
            ['MVP', e.mvp],
            ['Organizadora', e.organizer],
          ].map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p>
          {e.summary ||
            e.champion +
              ' venceu ' +
              e.runner +
              ' na final em ' +
              e.city +
              ' e conquistou o Major de ' +
              e.year +
              '. O MVP foi ' +
              e.mvp +
              '.'}
        </p>
        <h3>Formação campeã · {country(e.representation)}</h3>
        <p>{e.lineup.join(' · ')}</p>
        <p>
          <a href={e.url}>Resultados e escalações na HLTV ↗</a> ·{' '}
          <a href="/sobre#fontes">Créditos e fontes</a>
        </p>
        <Button href="/majors" back>
          Voltar à galeria
        </Button>
      </Container>
    </article>
  )
}
