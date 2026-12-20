import { Suspense } from 'react'
import { connection } from 'next/server'
import { temporary } from '@/lib/seo/site'
import { gallery } from '@/services/majors'
import { Gallery } from '@/components/majors/gallery'
import { Button, Container, Skeleton } from '@/components/ui/primitives'
import { ImageWithFallback } from '@/components/shared/image-with-fallback'
import { Trophy } from 'lucide-react'
import './gallery.css'
export const metadata = temporary('Galeria de Majors')
export default async function Page() {
  if (process.env.CS_DATA_SOURCE === 'database') await connection()
  const items = await gallery()
  const latest = items[0]
  if (!latest)
    return (
      <Container>
        <h1>Galeria de Majors</h1>
        <p>Nenhuma edição publicada.</p>
      </Container>
    )
  const archivePhoto = latest.champion === 'FURIA'
  return (
    <div className="museum">
      <section className="major-hero">
        <div className="champion-shot">
          <ImageWithFallback
            priority
            src={archivePhoto ? '/images/teams/furia.webp' : latest.art}
            sizes="(max-width: 700px) 100vw, 60vw"
            alt={
              archivePhoto
                ? 'FURIA ergue a taça ao lado da bandeira brasileira. Foto de arquivo.'
                : latest.city
            }
          />
        </div>
        <Container>
          <div className="hero-copy">
            <div className="archive-label">
              <Trophy size={16} /> Galeria de Majors <span>/</span> {latest.game}
            </div>
            <h1>
              {latest.brazil ? (
                <>
                  O Brasil
                  <br />
                  voltou ao <em>topo</em>
                </>
              ) : (
                <>
                  {latest.champion}
                  <br />
                  <em>campeã</em>
                </>
              )}
            </h1>
            <p>
              {latest.name} · {latest.city}
            </p>
            <div className="final-score">
              {latest.champion} <strong>{latest.score || '×'}</strong> {latest.runner}
            </div>
            <Button href={'/majors/' + latest.id}>Rever a conquista</Button>
          </div>
          {archivePhoto && <small>FURIA · Foto de arquivo / HLTV</small>}
        </Container>
      </section>
      <Container>
        <Suspense fallback={<Skeleton />}>
          <Gallery editions={items} />
        </Suspense>
      </Container>
    </div>
  )
}
