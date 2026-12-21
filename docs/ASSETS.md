# Inventário de mídia

## Acervo fotográfico e marcas herdados da etapa 01

Na etapa 01 a pasta de origem era `Projeto 2 Rank teams/images/` do projeto acadêmico anterior. Os arquivos originais foram apenas lidos. Cada caminho da segunda coluna é relativo a essa pasta. As cópias locais foram convertidas em WebP e dimensionadas para a interface.

Para todas as linhas com status pendente, o URL original, o fotógrafo e a licença de publicação ainda precisam ser confirmados. A indicação após a barra descreve a marca observável na imagem ou no evento. Não comprova autoria nem permissão de uso. Estas cópias servem à avaliação local. Substituir ou autorizar antes de distribuição pública. Evitar cortes que ocultem créditos em versões públicas.

| Arquivo                                     | Origem local                | Finalidade e identificação visível    | Direitos |
| ------------------------------------------- | --------------------------- | ------------------------------------- | -------- |
| `public/images/banners/furia.webp`          | `times/furia/win4.jpg`      | FalleN e a taça, foto de apoio / HLTV | Pendente |
| `public/images/banners/chengdu.webp`        | `times/furia/win5.jpg`      | Especial FURIA / ESL                  | Pendente |
| `public/images/banners/copenhagen.webp`     | `times/natus/win1.jpg`      | Destaque NAVI / HLTV                  | Pendente |
| `public/images/brazil/torcida.webp`         | `ui/major_arena.jpg`        | Especial Brasil / ESL                 | Pendente |
| `public/images/brazil/colonia.webp`         | `ui/majors/cologne.jpg`     | Bicampeonato de 2016                  | Pendente |
| `public/images/brazil/luminosity.webp`      | `ui/majors/columbos.jpg`    | Matéria sobre coldzera                | Pendente |
| `public/images/players/fallen.webp`         | `jogadores/fallen.jpg`      | Retrato / BLAST                       | Pendente |
| `public/images/players/coldzera.webp`       | `jogadores/coldzera.jpg`    | Retrato / PGL                         | Pendente |
| `public/images/players/s1mple.webp`         | `jogadores/s1mple.jpg`      | Retrato e destaque NAVI               | Pendente |
| `public/images/players/zywoo.webp`          | `jogadores/zywoo.jpg`       | Retrato / BLAST                       | Pendente |
| `public/images/players/niko.webp`           | `jogadores/niko.png`        | Retrato / HLTV                        | Pendente |
| `public/images/players/device.webp`         | `jogadores/device.jpeg`     | Retrato e destaque Astralis / ESL     | Pendente |
| `public/images/teams/vitality.webp`         | `times/vitality/win1.jpg`   | Categoria Equipes / HLTV              | Pendente |
| `public/images/teams/furia.webp`            | `times/furia/win1.jpg`      | Categoria Brasil / HLTV               | Pendente |
| `public/images/teams/falcons.webp`          | `times/falcons/win1.jpg`    | Reserva, equipe Falcons               | Pendente |
| `public/logos/teams/furia.webp`             | `logos/furialogo.png`       | Marca FURIA                           | Pendente |
| `public/logos/teams/navi.webp`              | `logos/navilogo.png`        | Marca NAVI                            | Pendente |
| `public/logos/teams/vitality.webp`          | `logos/vitalitylogo.png`    | Marca Vitality                        | Pendente |
| `public/logos/teams/falcons.webp`           | `logos/falconslogo.png`     | Marca Falcons                         | Pendente |
| `public/images/tournaments/paris.webp`      | `ui/majors/paris.jpg`       | Categoria Majors / BLAST              | Pendente |
| `public/images/tournaments/copenhagen.webp` | `ui/majors/copenhagen.jpeg` | Reserva, torneio PGL                  | Pendente |
| `public/images/teams/stage.webp`            | `times/mouz/win3.jpg`       | Reserva, palco de competição          | Pendente |

A foto da taça ilustra a FURIA e não é apresentada como registro do instante da atualização do ranking. Confirmar a data de cada foto, em especial da NAVI e dos retratos. Os cards têm uma nota que distingue a fase selecionada do momento da fotografia. O retrato de coldzera ainda precisa de uma foto da fase SK.

## Arte e tipografia

- `public/images/majors/{austin,shanghai,copenhagen,paris}.webp` são quatro ilustrações de cidades geradas neste projeto por IA. Não são fotos dos eventos. A origem é a composição local, sem URL externa. Preservadas como reserva. A Home 0.1.1 usa as quatro fotografias de cidades do catálogo.
- `src/components/layout/logo.tsx` e `src/app/icon.svg` são desenhos vetoriais criados para o projeto. As bandeiras são representações em CSS. Os símbolos provisórios em `src/components/shared/identity.tsx` representam SK, Astralis, Fnatic, NIP, FaZe e Spirit. Confirmar e substituir pelas marcas oficiais do período, com condições de uso, antes da publicação.
- `public/fonts/barlow-condensed-latin-{700,800,900}-normal.woff2` vieram do pacote local [Barlow Condensed](https://fontsource.org/fonts/barlow-condensed), de Jeremy Tribby. Licença SIL OFL incluída em `public/fonts/OFL-Barlow.txt`.
- `anton-latin-400-normal.woff2` e `inter-latin-wght-normal.woff2` são carregadas dos pacotes [Anton](https://fontsource.org/fonts/anton) e [Inter](https://fontsource.org/fonts/inter) via next/font. Fontes sob SIL OFL. Os avisos de licença acompanham as dependências. Ícones [Lucide](https://lucide.dev/license) sob licença ISC e avisos de origem do Feather.
- Os conceitos “O Brasil voltou ao topo”, “Galeria de Majors”, “Galeria das grandes dinastias do CS”, “Galeria de lendas do Counter-Strike” e “Marcos do CS brasileiro” orientaram os rótulos e a hierarquia a partir do texto extraído. Os originais não foram baixados nem incorporados como telas. Não foi identificada uma referência visual de Ferramentas entre os cinco arquivos.

## Fotos autorizadas da etapa 02

O [catálogo de dez fotos](../src/data/media.json) registra identificador, caminho a partir de public, descrição, página do Commons, fonte, URL do arquivo, autoria, data da foto, licença, adaptações, obtenção e estado. A [triagem](IMAGE-RESEARCH.md) relaciona 41 fichas. O site exibe os créditos em /sobre#fontes.

Sharp gerou WebP com qualidade 86 e sem metadados EXIF. Para as fontes maiores, o download usou o original ou a prévia de 1280 px distribuída pelo Commons. Cidades com 900 × 790, retrato de ZywOo com 740 × 740, destaques com largura de 1280 e categorias com 800 px. As adaptações mantêm a licença indicada em cada registro, inclusive [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) para Paris. As condições referem-se à fotografia. Não há autorização implícita para endosso ou uso independente das marcas.

Os caminhos antigos de ZywOo, NAVI em Copenhague, categoria Paris e equipe Vitality permanecem de reserva. Nos itens herdados sem autoria, URL ou data de obtenção comprovada, esses campos são desconhecidos. Os nomes dos arquivos funcionam como identificadores. As pendências da tabela abrangem verificação de origem e autorização. A data do ZIP não identifica a data das fotografias. Revisar também arquivos de reserva em public antes de publicar.

## Revisão 02.1 · 20/12/2026

O diretor confirmou permissão para usar o acervo antigo no projeto pessoal, educacional e não comercial. Esta informação substitui a pendência de autorização local da tabela de 0.1.0. Autoria desconhecida continua sem atribuição presumida. Não se estende essa declaração a usos comerciais, a terceiros ou a novas aquisições.

O catálogo passou a 16 fotos com termos próprios. Ver [dados individuais](../src/data/media.json) e /sobre#fontes. As adaptações em WebP mantêm a licença de origem. Para os novos registros a qualidade foi 88. Sem ampliação para atingir metas de tamanho.

| Arquivo                | Dimensões   | Uso e crédito                                                                                                                               |
| ---------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| jonkoping-vaster       | 508 × 416   | Panorama de Kristofer2, CC BY 3.0                                                                                                           |
| columbus-scioto        | 1100 × 825  | Reflexos no rio, puroticorico, CC BY 2.0                                                                                                    |
| singapore-marina-bay   | 2200 × 1467 | Sede e artigo, Basile Morin, CC BY-SA 4.0                                                                                                   |
| get-right-cologne-2016 | 517 × 654   | Recorte do entrevistado à direita no vídeo de VaKarM, CC BY 3.0. Foto histórica, não retrato recente                                        |
| donk-spirit-2025       | 880 × 1020  | Dia de mídia da Spirit, TS.BigFARGO, CC BY-SA 4.0                                                                                           |
| zywoo-medalha          | 340 × 400   | Recorte da publicação de Nicolas Twister, CC BY-SA 4.0. O arquivo original mede 600 × 400. Data de envio em vez de data presumida do evento |

As imagens de Katowice de Esports Kingdom passaram de 1280 para 2048 px de largura por nova conversão dos originais. O [SVG da Astralis](https://commons.wikimedia.org/wiki/File:Astralis_logo.svg), de [autoria da organização](https://astralis.gg), foi obtido em 20/12/2026 e preservado em `public/logos/teams/astralis-2016.svg`. [Arquivo original](https://upload.wikimedia.org/wikipedia/commons/7/7d/Astralis_logo.svg). Ficha do Commons de junho de 2016 classificada como PD-textlogo. Uso identificativo, com direitos de marca preservados. LG é monograma editorial. Cinco símbolos provisórios continuam no código.

A [sala de imprensa da ESL](https://photos.eslgaming.com/Press) restringe o material a veículos editoriais e de notícias. Não presumimos enquadramento automático do projeto. A [foto de Nohte em Singapura](https://www.hltv.org/gallery/view/289682) fica como referência sem cópia. A [HLTV](https://www.hltv.org/terms) restringe modificações. Os perfis oficiais e galerias foram pesquisados, sem autorização confirmada para adaptar cinco retratos atuais. Permanecem pendentes imagens recentes de FalleN, coldzera, s1mple, NiKo, dev1ce e GeT_RiGhT. As fotos herdadas e o retrato anterior de ZywOo permanecem preservados.

## Galeria de Majors · 0.3.0

Sete fotos de cidades reaproveitadas e 18 novas fotos da Wikimedia Commons, uma imagem distinta por edição. O [catálogo fotográfico](../src/data/media.json) registra autoria, página de origem, licença e alterações. Os derivados preservam a licença de cada original. As datas de captura desconhecidas ficam em branco. Conversão em WebP com orientação e redução conforme a resolução disponível. As miniaturas de algumas sedes limitam o detalhe nos enquadramentos verticais.

O [inventário das marcas](../src/data/gallery-media.json) aponta aos arquivos de referência da HLTV para 25 edições e 17 equipes. Os caminhos locais são public/logos/tournaments/{slug}.webp e public/logos/teams/major-{id}.webp. Utilização identificativa. Algumas imagens identificam a série ou organizadora, e alguns escudos representam versões posteriores. Confirmar versões de época e permissões antes de publicação externa. FURIA em public/images/teams/furia.webp vem do acervo anterior, com marca HLTV preservada. A fotografia não tem data de captura confirmada. As fichas do Commons e as referências das marcas estão em Sobre.

## Etapa 05 · fichas individuais

O inventário local anterior à revisão de retratos discrimina os 308 caminhos verificados, dimensões, SHA-256 e usos. Os 288 caminhos do levantamento inicial cobriam as fichas e os itens da galeria. A conferência final acrescentou o banner de arquivo da FURIA e 19 arquivos novos (1.752.656 bytes). Nenhum erro de leitura. O retrato de arquivo de ZywOo permanece disponível como alternativa no Hall. O novo Hall prefere o registro da competição.

- Preservadas as 21 aberturas com foto do evento, as 25 fotos de sedes e os 17 retratos anteriores. Acrescentadas 16 vistas das campanhas e três retratos de Katowice 2019. As fotos de campanha usam originais com lado maior de 1.024 px, convertidos em WebP com qualidade 86. Retratos de 146 a 180 px de largura para exibição a 56 px. Sem ampliação, geração artificial ou remoção de marcas.
- A mesma foto aparecia na abertura e na seção do campeão em 23 edições. Permanecem sete casos. Jönköping 2013, Rio 2022 e Budapeste 2025 mantêm a foto do evento. Xangai 2024, Austin 2025, Cologne 2026 e Singapura 2026 mostram a sede, identificada na legenda. Não foi confirmada uma foto alternativa reutilizável dessas campanhas.
- Três grupos de marcas idênticas foram preservados. IEM em Rio 2022 e Cologne 2026, ESL One em Cologne 2014, Katowice 2015 e Cologne 2015 e DreamHack Winter em Jönköping 2013 e 2014. Confirmar emblemas exclusivos de cada edição. As vistas dos mapas são ilustrativas e podem se repetir, inclusive Mirage nos dois momentos de Columbus 2016. O crédito de mou remete ao recorte identificado no Commons e ao mesmo original do álbum da Gambit.
- Os 543 participantes têm escudo. A licença MIT de logos/participants segue no pacote. Os escudos de época ainda precisam de revisão individual. A foto da FURIA na galeria continua identificada como arquivo. As 105 lacunas iniciais foram preenchidas na revisão abaixo.

## Revisão dos retratos · bloco 3

Foram mantidos os 20 retratos da própria edição. Em public/images/players/archive há 59 arquivos WebP novos com lado entre 120 e 160 px, totalizando 256.718 bytes. Os cards reservam aproximadamente 52 px para o retrato. Houve conferência visual dos rostos e do enquadramento. O retrato de Stewie2K na BLAST era uma silhueta e foi substituído por uma imagem identificada da Esports Kingdom. A seleção distingue Nikola Kovač de Nikolaj Kristensen e usa o perfil de Dauren Kystaubayev para AdreN.

O [catálogo](../src/data/media.json) registra cada origem. Dois retratos têm licença Creative Commons e 57 são fotos públicas de perfil sem licença aberta confirmada. A direção confirmou a autorização para publicação dos 57 retratos no CS Legacy. Quando não há autoria individual, a plataforma é identificada como fonte. Os arquivos anteriores de coldzera, dev1ce e s1mple foram reaproveitados com as referências do inventário original acima. A autorização informada para o acervo original não se estende aos novos arquivos.
