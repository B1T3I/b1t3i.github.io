import { datasets } from '@/services/competition'
import { galleryCredits } from '@/services/majors'
import { creditSources, photoCredits } from '@/services/archive'
import { temporary } from '@/lib/seo/site'
import { Container } from '@/components/ui/primitives'
import { connection } from 'next/server'

export const metadata = temporary('Sobre o projeto')
const groups = [
  [
    'Fotografias de jogadores',
    ['players'],
    'Os retratos de arquivo podem vir de outra fase da carreira. O uniforme da foto não determina a equipe inscrita no Major. Para fotos de perfil sem fotógrafo identificado, indicamos a plataforma de origem.',
  ],
  [
    'Fotografias de equipes',
    ['teams'],
    'As imagens da campanha podem mostrar a equipe, a torcida ou a cabine de jogo. As fotos da FURIA, incluindo a de FalleN com a taça, pertencem ao acervo original. As datas dessas fotos não foram confirmadas.',
  ],
  [
    'Campeonatos',
    ['cities', 'majors'],
    'As paisagens mostram as sedes. A data de cada fotografia pode ser diferente da data do torneio.',
  ],
  [
    'Fotografias históricas',
    ['banners'],
    'As fotos de palco, torcida e comemorações contextualizam cada edição. Quando a data da câmera diverge do evento, indicamos apenas a edição documentada pelo álbum.',
  ],
] as const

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
        ainda não têm autoria identificada. A direção confirmou a autorização para publicar os 57
        retratos de perfil com direitos reservados.
      </p>
      {groups.map(([label, dirs, note]) => (
        <section key={label}>
          <h3>{label}</h3>
          <p>{note}</p>
          {label === 'Fotografias históricas' && (
            <p>
              Do acervo original, a foto da torcida no{' '}
              <a href="https://www.hltv.org/matches/2359811/vitality-vs-natus-vincere-iem-rio-major-2022">
                Major do Rio de 2022
              </a>{' '}
              traz a marca da ESL. A comemoração da Vitality em Budapeste vem da HLTV. A{' '}
              <a href="https://www.hltv.org/gallery/view/254499">série de theMAKKU</a> registra o
              momento da conquista.
            </p>
          )}
          <ul>
            {photos
              .filter((m) => {
                const category = m.path.startsWith('/images/historical/')
                  ? m.path.endsWith('/stage.webp')
                    ? 'banners'
                    : m.path.endsWith('/team.webp')
                      ? 'teams'
                      : 'players'
                  : m.path.split('/')[2]
                return dirs.some((d) => d === category)
              })
              .map((m) => (
                <li key={m.id}>
                  <a href={m.page}>{m.title}</a>
                  <span>
                    {m.author}
                    {m.date && ' · ' + m.date.split('-').reverse().join('/')}
                  </span>
                  <span>
                    {m.changes} ·{' '}
                    {m.status === 'autorizada pela direção' ? (
                      m.license
                    ) : (
                      <a href={m.terms}>{m.license}</a>
                    )}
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
          <summary>Escudos das equipes participantes</summary>
          <p>
            Marcas de cada organização nos arquivos de torneios de CS:GO e CS2 da Valve,
            disponibilizados por <a href="https://github.com/Juknum/counter-strike-icons">Juknum</a>
            . Versões antigas também foram consultadas no{' '}
            <a href="https://github.com/kokarn/csgo-data">acervo de Oskar Risberg</a> de 2015 (
            <a href="/logos/participants/LICENSE" download>
              licença MIT do acervo
            </a>
            ).
          </p>
          <p>
            As organizações conservam os direitos sobre seus símbolos. Quando a versão da época está
            ausente, a ficha pode usar uma marca posterior para identificar a equipe.
          </p>
        </details>
        <details>
          <summary>Imagens dos mapas das finais</summary>
          <p>
            Imagens de Counter-Strike da Valve. As vistas ilustram os cenários e podem mostrar
            versões posteriores às usadas em cada partida. Uso em projeto de fãs sem fins
            comerciais, conforme a{' '}
            <a href="https://store.steampowered.com/subscriber_agreement/#2">
              seção 2.D do contrato Steam
            </a>
            .
          </p>
          <p>
            <a href="https://www.counter-strike.net/cs2">Dust II, Nuke e Overpass</a> ·{' '}
            <a href="https://www.counter-strike.net/inferno/">Inferno</a> ·{' '}
            <a href="https://www.counter-strike.net/brokenfang">Ancient</a> ·{' '}
            <a href="https://www.counter-strike.net/reintroducing_train/">Train</a>
          </p>
          <p>
            Créditos das capturas de CS2 para Mirage, Cache, Anubis, Train, Inferno e Ancient ·{' '}
            <a href="https://github.com/NATroutter/game-map-images">NATroutter e colaboradores</a>.
            A ilustração de Cobblestone vem do{' '}
            <a href="https://github.com/MurkyYT/cs2-map-icons">acervo de MurkyYT</a>.
          </p>
        </details>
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
          Resultados e escalações por edição na HLTV. Mapas e séries de CS:GO a partir de{' '}
          <a href={datasets.csgo}>tedtay · CS:GO Pro Matches</a> (MIT). Em CS2,{' '}
          <a href={datasets.cs2}>ektarr · Counter-Strike Pro Matches</a> e{' '}
          <a href={datasets.veto}>Griffin Desroches · Map Veto</a>. Os recortes adaptados de ektarr
          mantêm a licença{' '}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Cruzamos
          adversários e datas, corrigimos a ordem dos mapas e excluímos amostras incompletas. As
          fontes de cada partida constam na respectiva ficha.
        </p>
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
