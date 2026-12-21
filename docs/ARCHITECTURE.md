# Arquitetura

## Fluxo de leitura

O layout raiz aplica fontes locais, idioma e metadados. O grupo público mantém o cabeçalho e o rodapé entre rotas. A página inicial é um Server Component. Ela pede o catálogo a `homeData`, que resolve jogadores, campeões e equipes por ID com um mapa em memória. Uma relação ausente interrompe a composição com erro identificável.

Componentes chamam serviços em src/services. Archive define os contratos de leitura em src/repositories/contracts.ts. O adaptador local e o seed consomem fixtures. O adaptador PostgreSQL agrega as projeções do catálogo público com select, contagem relacional de títulos e relações em lote. A escolha de origem e os créditos usam cache por renderização React. O cliente Prisma é único por processo, inclusive durante recarga. Os blocos editoriais e os créditos são validados com Zod. As consultas paginadas em history.ts trazem até 50 registros. A projeção pública tem limite de 200 por coleção, suficiente para as prévias. Migrar a busca para paginação antes de atingir esse limite.

Em modo banco, Home, Sobre, Brasil e Busca são dinâmicas. As prévias de slugs continuam geradas no build para preservar o 404 HTTP. Reconstruir para publicar alterações nessas fichas e no índice das rotas estáticas. Uma falha interrompe o build ou aciona a tela de erro, sem troca automática de origem. O [diagrama](DATABASE.md) cobre o modelo persistente.

O índice da busca contém apenas categoria, rótulo, detalhe e destino. O cabeçalho o entrega ao diálogo. O cliente normaliza acentos e caixa e filtra até 80 caracteres. A rota /busca compartilha o painel. Quando o catálogo crescer, trocar a pesquisa em memória por uma consulta limitada em Route Handler, mantendo o mesmo formato de resultado.

## Fronteiras

- Cabeçalho, rodapé, cards e seções editoriais são renderizados no servidor. Carrossel, navegação ativa, menu, busca, fallback de mídia e tratamento de erro usam o cliente.
- `generateStaticParams` lista os IDs existentes de cada coleção. Rotas externas à lista retornam 404. Destinos provisórios usam noindex e não entram no sitemap.
- `Article.videoId` reserva o identificador de um vídeo. Uma futura reprodução exigirá interação. Não há iframes na Home.
- As pastas de funcionalidades, filtros, administração e integrações estão reservadas. Nenhuma rota administrativa ou de API é exposta nesta entrega.
- Recursos pesados de comparação, edição, gráficos e autenticação serão incluídos conforme as funcionalidades correspondentes.

## Mídia em 0.1.1

Os contratos Player.image e Major.art contêm caminhos relativos à origem do site. Os cards recebem esses caminhos pelo serviço de acervo. A função `photoCredits()` expõe os créditos da origem selecionada para o Server Component de Sobre. Nenhuma requisição ao Commons ocorre na renderização. Um teste cruza os créditos com os caminhos de uso. O componente de imagem associa a falha ao caminho afetado e prioriza apenas a primeira foto do carrossel.

## Etapa 05 · fichas individuais

A rota compartilhada majors/[slug] obtém a edição por gallery() e monta o dossiê com exhibition(). O serviço combina o recorte competitivo com as fontes, o acervo e os mapas. O componente servidor MajorExhibit apresenta a abertura, o caminho do campeão, os momentos e a final. Tournament controla a chave, os filtros e o detalhe de partida. As estatísticas ficam disponíveis em majors/[slug]/estatisticas.json. A origem local lê os registros existentes, sem buscar fotos na renderização. A chave opcional teamPhoto complementa as imagens brasileiras já vinculadas aos artigos. A apresentação permanece independente das fixtures.
