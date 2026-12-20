import { galleryCredits } from '@/services/majors'
import { creditSources, photoCredits } from '@/services/archive'
import { temporary } from '@/lib/seo/site'
import { Container } from '@/components/ui/primitives'

export const metadata = temporary('Sobre o projeto')
const groups = [
  [
    'Fotografias de jogadores',
    ['players'],
    'Também usamos retratos de arquivo de FalleN, coldzera, s1mple, NiKo e dev1ce. Os uniformes nas imagens de arquivo não indicam vínculo atual.',
  ],
  [
    'Fotografias de equipes',
    ['teams'],
    'As fotos da FURIA, incluindo a de FalleN com a taça, pertencem ao acervo original. As datas não foram confirmadas.',
  ],
  [
    'Campeonatos',
    ['cities', 'majors'],
    'As paisagens mostram as sedes. A data de cada fotografia pode ser diferente da data do torneio.',
  ],
  [
    'Fotografias históricas',
    ['banners'],
    'O acervo original inclui fotos da torcida brasileira e dos campeões de 2016, Luminosity e SK. As imagens ilustram os artigos e não são quadros das jogadas.',
  ],
] as const

import { connection } from 'next/server'
export default async function Page() {
  if (process.env.CS_DATA_SOURCE === 'database') await connection()
  const [{ players, references, events }, photos] = await Promise.all([
    creditSources(),
    photoCredits(),
  ])
  return (
    <Container className="temporary credits">
      <div className="eyebrow">CS Legacy</div>
      <h1>Sobre o projeto</h1>
      <p>
        O CS Legacy é um acervo independente, educacional e sem fins comerciais sobre a história do
        Counter-Strike. Não há associação oficial com a Valve, equipes ou organizadoras.
      </p>
      <h2 id="fontes">Créditos e fontes</h2>
      <p>
        O acervo original é usado com permissão informada pela direção do projeto. Algumas fotos
        ainda não têm autoria identificada. As adaptações abaixo preservam as licenças indicadas.
      </p>
      {groups.map(([label, dirs, note]) => (
        <section key={label}>
          <h3>{label}</h3>
          <p>{note}</p>
          <ul>
            {photos
              .filter((m) => dirs.some((d) => m.path.startsWith('/images/' + d + '/')))
              .map((m) => (
                <li key={m.id}>
                  <a href={m.page}>{m.title}</a>
                  <span>
                    {m.author}
                    {m.date && ' · ' + m.date.split('-').reverse().join('/')}
                  </span>
                  <span>
                    {m.changes} · <a href={m.terms}>{m.license}</a>
                  </span>
                  {m.source !== m.page && <a href={m.source}>Ver original no Flickr</a>}
                </li>
              ))}
          </ul>
        </section>
      ))}
      <section>
        <h3>Escudos e identidades visuais</h3>
        <details>
          <summary>Galeria de Majors · marcas</summary>
          <p>
            Marcas de equipes, séries e eventos consultadas na HLTV para identificação editorial. A
            versão disponível pode diferir da usada na edição. Direitos dos respectivos titulares.
          </p>
          <ul>
            {Object.entries(galleryCredits.logos).map(([name, url]) => (
              <li key={name}>
                <a href={url}>{name} · HLTV</a>
              </li>
            ))}
          </ul>
        </details>
        <p>
          <a href="https://commons.wikimedia.org/wiki/File:Astralis_logo.svg">
            Astralis · símbolo de 2016
          </a>
          . FURIA, NAVI, Falcons e Vitality vieram do acervo original. SK, NIP, Fnatic, FaZe e
          Spirit têm símbolos editoriais provisórios. LG é uma abreviação. As marcas pertencem aos
          respectivos titulares.
        </p>
      </section>
      <section>
        <h3>Fontes estatísticas</h3>
        <p>
          <a href="https://www.hltv.org/major/">Histórico de Majors da HLTV</a> ·{' '}
          <a href="https://liquipedia.net/counterstrike/Majors">Edições na Liquipedia</a>
        </p>
        <ul>
          {players.map((p) => (
            <li key={p.id}>
              <a href={p.source}>{p.nick} · HLTV</a>
              <span>{p.fullName ?? p.name}</span>
              <span>
                {p.current} · {p.role}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3>Fontes editoriais</h3>
        <ul>
          {references.map((r) => (
            <li key={r.url}>
              <a href={r.url}>{r.title}</a>
              <span>{new URL(r.url).hostname}</span>
            </li>
          ))}
          {events
            .filter((e) => !references.some((r) => r.url === e.source))
            .map((e) => (
              <li key={e.id}>
                <a href={e.source}>{e.title}</a>
                <span>HLTV · {e.year}</span>
              </li>
            ))}
        </ul>
      </section>
    </Container>
  )
}
