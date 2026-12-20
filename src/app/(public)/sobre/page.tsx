import { temporary } from '@/lib/seo/site'
import { ComingSoon } from '@/components/ui/primitives'
export const metadata = temporary('Sobre o projeto')
export default function Page() {
  return (
    <ComingSoon title="Sobre o CS Legacy">
      <p>
        O CS Legacy é um projeto independente de memória do Counter-Strike competitivo, das
        primeiras lan houses aos Majors de CS2.
      </p>
      <h2 id="fontes">Fontes e créditos</h2>
      <p>
        Consultamos o <a href="https://www.hltv.org/major/">arquivo de Majors da HLTV</a> e os
        registros da <a href="https://eslfaceitgroup.com/">ESL FACEIT Group</a>. Os artigos do
        acervo apontam para os registros de cada evento.
      </p>
      <p>
        O protótipo usa imagens do acervo do projeto, com registros da HLTV, ESL, BLAST e PGL. Os
        cenários das cidades são ilustrações geradas por IA. Marcas e fotos pertencem a seus
        titulares.
      </p>
    </ComingSoon>
  )
}
