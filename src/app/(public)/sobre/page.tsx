import { photoCredits } from '@/services/archive'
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
        As fotos das cidades ilustram as sedes em diferentes anos. As demais imagens do acervo local
        e as marcas ainda aguardam revisão de direitos para publicação.
      </p>
      {photoCredits().map((m) => (
        <p key={m.id}>
          <a href={m.page}>{m.title}</a> ({m.date.slice(0, 4)}) · {m.author} ·{' '}
          <a href={m.terms}>{m.license}</a>
          <br />
          {m.changes}. Versão adaptada sob a mesma licença.
        </p>
      ))}
    </ComingSoon>
  )
}
