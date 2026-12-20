import { HeroCarousel } from '@/components/carousel/hero'
import { SectionHeader, BrazilFeature } from '@/components/home/sections'
import {
  MajorCard,
  CategoryCard,
  PlayerCard,
  TeamCard,
  ArticleCard,
  ToolCard,
} from '@/components/cards/archive-cards'
import { Container } from '@/components/ui/primitives'
import { homeData } from '@/services/archive'
export default async function Home() {
  const data = await homeData()
  return (
    <>
      <h1 className="sr-only">CS Legacy — A História do Counter-Strike</h1>
      <HeroCarousel slides={data.slides} />
      <Container>
        <section className="section majors">
          <SectionHeader title="Majors históricos" href="/majors" link="Ver todos os Majors" />
          <div className="cards four">
            {data.majors.map((m) => (
              <MajorCard key={m.id} item={m} />
            ))}
          </div>
        </section>
        <section className="section">
          <SectionHeader title="Explore o CS Legacy" />
          <div className="cards five">
            {data.categories.map((c) => (
              <CategoryCard key={c.slug} item={c} />
            ))}
          </div>
        </section>
        <section className="section">
          <SectionHeader
            title="Lendas do Counter-Strike"
            href="/jogadores"
            link="Conhecer todas as lendas"
          />
          <div className="cards six">
            {data.players.map((p) => (
              <PlayerCard key={p.id} item={p} />
            ))}
          </div>
          <p className="caption">
            Equipe e ano indicam a fase em destaque. Alguns retratos são de outras temporadas.
          </p>
        </section>
        <section className="section">
          <SectionHeader title="Dinastias" href="/equipes" link="Ver todas as equipes" />
          <div className="cards six">
            {data.teams.map((t) => (
              <TeamCard key={t.id} item={t} />
            ))}
          </div>
          <p className="caption">
            País de origem da organização e títulos de Major em CS:GO e CS2 até Austin 2025.
          </p>
        </section>
      </Container>
      <BrazilFeature />
      <Container>
        <section className="section">
          <SectionHeader title="Momentos inesquecíveis" href="/artigos" link="Todos os artigos" />
          <div className="cards three">
            {data.articles.map((a) => (
              <ArticleCard key={a.id} item={a} />
            ))}
          </div>
          <p className="caption">
            As fotos ilustram os protagonistas. As jogadas de 2016 aconteceram no CS:GO.
          </p>
        </section>
        <section className="section">
          <SectionHeader title="Ferramentas" />
          <ul className="cards three">
            {data.tools.map((t) => (
              <ToolCard key={t.icon} item={t} />
            ))}
          </ul>
        </section>
      </Container>
    </>
  )
}
