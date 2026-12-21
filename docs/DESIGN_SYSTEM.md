# Sistema visual

As variáveis globais ficam em `src/app/globals.css`. Os estilos específicos de cards, busca e rodapé ficam em `src/styles`. As cores temáticas usam `--tone`.

| Uso                          | Token e cor                                         |
| ---------------------------- | --------------------------------------------------- |
| Fundo, superfície e elevação | --bg #0A0A0B, --surface #111113, --elevated #18181B |
| Ação e hover                 | --orange #FF7900, --hover #FF922B                   |
| Texto                        | --fg #FFFFFF, --secondary #A1A1AA, --muted #71717A  |
| Borda e estados              | --line #27272A, --success #22C55E, --error #EF4444  |

Anton assina os títulos de impacto, Barlow Condensed os títulos de seção, cards e placares, Inter a navegação e a leitura. O logotipo vetorial é inclinado. As imagens dos destaques têm gradientes de proteção e o texto continua selecionável. A Home começa com a foto de FalleN e a taça, o título em duas linhas e as duas chamadas do conceito. O destaque explica o ranking de 2025. As cidades dos Majors aparecem em fotografias independentes de texto e escudos.

## Medidas e interação

A área útil ocupa 87,5% da tela até 1660 px, 91% em tablet e 90% em telas pequenas. Grades usam intervalos de 12 a 26 px e cantos de 11 px. Botões têm raio de 6 px. O cabeçalho varia de 61 a 90 px. As grades passam de seis para três em 1200 px e para duas em 700 px. Os Majors passam a duas colunas em 960 px. Em 900 px surge o menu móvel. Até 700 px o texto do hero fica sob o foco da foto. Acima de 2050 px a foto tem máscara lateral.

O carrossel troca a cada 11 s. Aceita swipe, setas, indicadores e pausa explícita. O foco de teclado, toque e navegação manual interrompem a rotação. O ponteiro sobre o banner, diálogos e abas ocultas suspendem o avanço. A preferência de movimento reduzido desliga o início automático e encurta as transições. O menu usa CSS, fecha imediatamente e permite rolagem interna em paisagem. Entradas de seção são progressivas com CSS. Foco laranja visível e link para pular a navegação.

Componentes principais incluem Logo, Header, Footer, DesktopNavigation, MobileNavigation, SearchDialog, SearchPanel, HeroCarousel, HeroSlide, CarouselControls, SectionHeader, CategoryCard, MajorCard, TeamCard, PlayerCard, ArticleCard, ToolCard, BrazilFeature, ImageWithFallback, Crest, CountryFlag, Badge, Button, Container, Skeleton, EmptyState, ErrorState, CollectionPreview e ComingSoon.

## Fotografia

O pôster recorta as cidades em 1,14:1. Uma camada tonal distingue as sedes e os gradientes escurecem as áreas do organizador e do título. A etiqueta de equipe e ano fica no rodapé do retrato, longe dos olhos. O palco de Copenhague e a foto de s1mple em Katowice são imagens de contexto. A cor, hierarquia, tipografia, ordem das seções e chamadas originais foram preservadas, com ajuste de texto para identificar a liderança da FURIA.

## Galeria de Majors

O cabeçalho permanece global. O hero combina o título Anton inclinado, a fotografia de arquivo e o placar em Barlow Condensed. Uma linha laranja identifica a aba selecionada. A grade varia entre quatro, três, duas e uma coluna. Cada cartão usa a cor editorial da edição, uma fotografia independente e um rodapé com o escudo da campeã. A imagem de sede pode ser de outro período.

A variante brazil-win combina verde #009B3A, verde escuro #006B2D, amarelo #FFDF00 e dourado #D4AF37. O selo textual e a bandeira acompanham o brilho nas bordas. O zoom e o deslocamento de luz respeitam movimento reduzido. O marcador da linha do tempo também tem texto. As consultas e seleções mantêm seu estado na URL.

## Etapa 05 · fichas individuais

Abertura com a foto da edição ou vista identificada da sede, placar e emblemas. Navegação fixa por capítulos, formação, trajetória, momentos, chave, final e acervo. O tema verde e amarelo cobre Columbus 2016, Cologne 2016 e Singapura 2026. Rio 2022 conserva as cores do evento. A revisão de imagens preserva as proporções, o desenho das seções e os estados de foco e movimento reduzido. A formação prioriza a foto da edição. Uma nota identifica a presença de retratos de arquivo. As iniciais ficam reservadas para a falta de identificação confiável.
