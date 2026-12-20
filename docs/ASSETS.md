# Inventário de mídia

## Acervo fotográfico e marcas

A pasta de origem local é `Projeto 2 Rank teams/images/` do projeto acadêmico anterior. Os arquivos originais foram apenas lidos. Cada caminho da segunda coluna é relativo a essa pasta. As cópias locais foram convertidas em WebP e dimensionadas para a interface.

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

- `public/images/majors/{austin,shanghai,copenhagen,paris}.webp` são quatro ilustrações de cidades geradas neste projeto por IA. Não são fotos dos eventos. A origem é a composição local, sem URL externa. Uso como pôsteres editoriais, sem pessoas ou títulos embutidos.
- `src/components/layout/logo.tsx` e `src/app/icon.svg` são desenhos vetoriais criados para o projeto. As bandeiras são representações em CSS. Os símbolos provisórios em `src/components/shared/identity.tsx` representam SK, Astralis, Fnatic, NIP, FaZe e Spirit. Confirmar e substituir pelas marcas oficiais do período, com condições de uso, antes da publicação.
- `public/fonts/barlow-condensed-latin-{700,800,900}-normal.woff2` vieram do pacote local [Barlow Condensed](https://fontsource.org/fonts/barlow-condensed), de Jeremy Tribby. Licença SIL OFL incluída em `public/fonts/OFL-Barlow.txt`.
- `anton-latin-400-normal.woff2` e `inter-latin-wght-normal.woff2` são carregadas dos pacotes [Anton](https://fontsource.org/fonts/anton) e [Inter](https://fontsource.org/fonts/inter) via next/font. Fontes sob SIL OFL. Os avisos de licença acompanham as dependências. Ícones [Lucide](https://lucide.dev/license) sob licença ISC e avisos de origem do Feather.
- Os conceitos “O Brasil voltou ao topo”, “Galeria de Majors”, “Galeria das grandes dinastias do CS”, “Galeria de lendas do Counter-Strike” e “Marcos do CS brasileiro” orientaram os rótulos e a hierarquia a partir do texto extraído. Os originais não foram baixados nem incorporados como telas. Não foi identificada uma referência visual de Ferramentas entre os cinco arquivos.
