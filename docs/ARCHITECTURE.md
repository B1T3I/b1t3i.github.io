# Arquitetura

## Fluxo de leitura

O layout raiz aplica fontes locais, idioma e metadados. O grupo público mantém o cabeçalho e o rodapé entre rotas. A página inicial é um Server Component. Ela pede o catálogo a `homeData`, que resolve jogadores, campeões e equipes por ID com um mapa em memória. Uma relação ausente interrompe a composição com erro identificável.

A interface depende dos dados resolvidos. Os serviços dependem de `Archive` e dos contratos de jogador, equipe, Major, artigo e evento em `src/repositories/contracts.ts`. O adaptador em `local.ts` é o único consumidor das fixtures. O próximo adaptador pode implementar os mesmos métodos assíncronos e montar as projeções por período. Não há consultas ao banco no build atual.

O índice da busca contém apenas categoria, rótulo, detalhe e destino. O cabeçalho o entrega ao diálogo. O cliente normaliza acentos e caixa e filtra até 80 caracteres. A rota /busca compartilha o painel. Quando o catálogo crescer, trocar a pesquisa em memória por uma consulta limitada em Route Handler, mantendo o mesmo formato de resultado.

## Fronteiras

- Cabeçalho, rodapé, cards e seções editoriais são renderizados no servidor. Carrossel, navegação ativa, menu, busca, fallback de mídia e tratamento de erro usam o cliente.
- `generateStaticParams` lista os IDs existentes de cada coleção. Rotas externas à lista retornam 404. Destinos provisórios usam noindex e não entram no sitemap.
- `Article.videoId` reserva o identificador de um vídeo. Uma futura reprodução exigirá interação. Não há iframes na Home.
- As pastas de funcionalidades, filtros, administração e integrações estão reservadas. Nenhuma rota administrativa ou de API é exposta nesta entrega.
- Recursos pesados de comparação, edição, gráficos e autenticação serão incluídos conforme as funcionalidades correspondentes.

## Mídia em 0.1.1

Os contratos Player.image e Major.art contêm caminhos relativos à origem do site. Os cards recebem esses caminhos pelo serviço de acervo. A função `photoCredits()` expõe o catálogo local para o Server Component de Sobre. Nenhuma requisição ao Commons ocorre na renderização. Um teste cruza os créditos com os caminhos de uso. O componente de imagem associa a falha ao caminho afetado e prioriza apenas a primeira foto do carrossel.
