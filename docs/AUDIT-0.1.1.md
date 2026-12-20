# CS Legacy · Auditoria da Home 0.1.1

20 de dezembro de 2026 · ambiente local · `C:\Users\migue\Desktop\faculdade\Projetos\Projeto 2 Rank teams`

## Diagnóstico inicial

A árvore da extração tinha todos os arquivos do ZIP, README na raiz e documentos canônicos em docs. TASK.md e ROADMAP.md já apontavam para esses documentos. Acrescentamos TASKS.md como entrada compatível. O código usa caminhos relativos, alias `@/*` para src e mídia em public. Nenhum caminho de execução exigia o diretório anterior. Faltavam dependências e metadados Git. Comparamos o conteúdo com o histórico original, restauramos main do bundle local em ad79803 e preservamos as alterações dos documentos. Nenhum remoto configurado.

O build original em Node 26.15.0 e npm 11.21.3 com Next 16.5.3, React 19.3.1 e TypeScript 5.9.3 gerou 38 páginas. A suíte original passou 14 casos em HTTP. A Home manteve as seções previstas, a ordem aprovada no registro de decisões e as rotas preparatórias. As pastas de referência continham apenas marcadores. A avaliação usa o sistema visual, as descrições dos seis conceitos e as capturas da aplicação. Não há base para afirmar correspondência pixel a pixel.

## Achados por prioridade

| Prioridade | Evidência                                                                                                                | Resolução                                                                      |
| ---------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| P0         | Nenhum bloqueio de execução após npm ci                                                                                  | Build e navegador locais operacionais                                          |
| P1         | Autorizações da mídia herdada desconhecidas, inclusive fotos da FURIA e marcas                                           | Bloqueio editorial para publicação. Dez substituições documentadas, sem deploy |
| P2         | Quatro cenários artificiais e destaques sem época comprovada                                                             | Fotografias das sedes, da Astralis, de s1mple e do palco da PGL com créditos   |
| P2         | O menu absoluto não limitava a altura em paisagem. Teclas de direção podiam deixar o link ativo dentro de um slide inert | Rolagem interna e transferência de foco para a seta correspondente             |
| P2         | O fallback podia cobrir o conteúdo sobreposto e persistia na troca de origem                                             | Camada abaixo do texto e estado por URL. Teste com WebP inválido               |
| P2         | Lighthouse marcou falta de prioridade explícita na imagem LCP. Motion atendia apenas ao menu                             | Imagem inicial eager com prioridade alta, secundárias lazy e menu com CSS      |
| P3         | Documentação do Git anterior e caminhos incompletos no README                                                            | Raiz, atalhos, testes e decisões atualizados                                   |

## Engenharia e escopo

Revisados App Router, layouts, parâmetros estáticos, erros, navegação, busca, contratos assíncronos, dados e configurações. As fixtures continuam restritas ao adaptador local. A interface lê caminhos dos contratos, sem reconstruir nomes de arquivos a partir dos IDs dos jogadores e das cidades. O catálogo serve os créditos no servidor. Não houve necessidade de alterar as fronteiras de banco ou criar cliente Supabase.

Mantidos TypeScript estrito, npm, lockfile, estados de erro, uso de fontes locais e páginas em desenvolvimento. A checagem de código não encontrou uso explícito de any em src. Os diretórios vazios estão reservados. A semelhança entre rotas preparatórias decorre dos parâmetros estáticos por coleção. A composição comum já está em CollectionPreview. ESLint 9.39.5 emitiu aviso de fim de suporte na instalação. Planejar atualização com o preset do Next. Não houve auditoria de vulnerabilidades ou avaliação de infraestrutura externa.

## Comparação visual e editorial

| Área                 | Antes                                                               | Depois                                                                                                             |
| -------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Cabeçalho            | Logo, navegação ativa, busca e cabeçalho fixo em rolagem            | Mesma escala e posição. Menu acessível em 740 × 320                                                                |
| Hero                 | Retratos genéricos para dois destaques e taça sem edição confirmada | Astralis em Katowice, s1mple na IEM de 2019 e palco da PGL de 2024. Chamada inicial explicita a liderança da FURIA |
| Majors               | Quatro artes geradas                                                | Fotos urbanas com cor temática, texto e campeã separados. A data de cada foto está nos créditos                    |
| Explore              | Mídia herdada de torneio, equipe e jogador                          | Arena da PGL, Vitality em Paris e ZywOo no RMR                                                                     |
| Lendas               | Etiqueta alta sobre o retrato                                       | Equipe e ano na base e novo retrato de ZywOo                                                                       |
| Dinastias e Brasil   | Recorte por organização e foto da torcida                           | Hierarquia preservada. Símbolos provisórios e foto da torcida pendentes                                            |
| Momentos             | Retrato da NAVI em matéria sobre a Liquid                           | Texto identifica a Liquid e esclarece a função ilustrativa das fotos                                               |
| Ferramentas e rodapé | Seis prévias sem ação e link de fontes                              | Prévias preservadas. O link do rodapé agora leva aos créditos completos das novas fotos                            |

A [triagem](IMAGE-RESEARCH.md) registra 41 fichas examinadas. Dez fotos foram selecionadas e integradas, quatro urbanas e seis de competição. Ver [catálogo](../src/data/media.json), [inventário](ASSETS.md) e [fontes históricas](SOURCES.md). Há seis símbolos provisórios, além de representações editoriais das organizadoras. As quatro artes de cidade saíram da Home. Revisar fotos herdadas, uniformes, marcas e arquivos de reserva antes de expor public. Sem licença comprovada para substituir todos os registros brasileiros e os frames das jogadas.

## Evidências locais

Capturas em `artifacts/audit/before/` e `artifacts/audit/after/`, com arquivos home-LARGURA.png e dobra-390.png e dobra-1366.png. Os tamanhos foram 360 × 800, 390 × 844, 768 × 1024, 1024 × 768, 1366 × 768, 1536 × 864, 1920 × 1080 e 2560 × 1440. O protocolo em [TESTING](TESTING.md) separa os resultados originais em modo estático da execução HTTP local da etapa 02.

### Resultados da versão revisada

- Instalação limpa com npm ci pelo lockfile, repetida offline após remover Motion. 495 pacotes instalados. O npm avisou sobre scripts de instalação de Prisma e engines. A validação via npm run db:validate executou o CLI do Prisma com URLs locais descartáveis e passou.
- Passaram npm run typecheck, npm run lint, npm run test (9 testes), npm run build (38 páginas) e npm run test:e2e (17 testes). A primeira conferência do Prettier acusou 12 arquivos. Normalizamos a formatação e definimos LF em .gitattributes. npm run format:check passou na repetição.
- As oito resoluções passaram sem overflow detectado, quebra indevida nos títulos do hero e Brasil ou falha de decodificação. A suíte incluiu busca com teclado, foco, movimento reduzido, reprodução automática, pausa, toque, menu, links internos, 404 em quatro famílias de slugs e resposta inválida de imagem. Nenhum erro inesperado de console foi capturado. A imagem inválida foi injetada apenas no teste de fallback.
- A inspeção visual em 390 e 1366 px incluiu os quatro slides. Corrigimos a borda abrupta da foto de s1mple no desktop e repetimos o build e os 17 testes. O comparativo em `artifacts/audit/comparacao.png` reúne Majors, categorias e perfis. As imagens de teste e os relatórios Lighthouse ficam no disco local fora do commit.
- O CLI não encontrou links internos quebrados nos 34 links Markdown locais conferidos. Esta verificação não cobre a disponibilidade futura das fontes externas.

## Lighthouse móvel

Execução local com perfil simulado no Edge, sem credenciais e sem integração externa. Pontuações de laboratório podem variar com cache e carga da máquina. A amostra inicial tem apenas uma execução.

| Execução | Desempenho | Acessibilidade | Boas práticas | SEO | FCP    | LCP    | Bloqueio total | CLS |
| -------- | ---------- | -------------- | ------------- | --- | ------ | ------ | -------------- | --- |
| Antes    | 85         | 100            | 100           | 66  | 1,67 s | 3,43 s | 253 ms         | 0   |
| Depois 1 | 79         | 100            | 100           | 66  | 1,13 s | 3,30 s | 515 ms         | 0   |
| Depois 2 | 92         | 100            | 100           | 66  | 1,01 s | 3,29 s | 47,5 ms        | 0   |
| Depois 3 | 94         | 100            | 100           | 66  | 1,07 s | 3,11 s | 59 ms          | 0   |

Mediana final de desempenho 92. A primeira execução revisada ficou abaixo da meta por maior bloqueio da thread principal. As duas repetições ocorreram após os testes, sem recompilação. Os relatórios estão em lighthouse.json, lighthouse-2.json e lighthouse-3.json na pasta after. Nenhum registrou resposta HTTP 4xx ou 5xx nem erro de console na Home. O diagnóstico de prioridade da imagem LCP passou. O bloqueio deliberado de indexação sem domínio mantém SEO em 66.

Na primeira medição de cada versão, o JavaScript transferido caiu de 249.652 para 208.587 bytes (16,4%). As imagens passaram de 206.494 para 227.124 bytes. Quatro fontes somaram 113.088 bytes nas duas versões. A transferência total caiu de 628.201 para 608.094 bytes, com 54 requisições na versão final e 55 na inicial.

## Recomendação

Prosseguir localmente com a ficha de Austin. Antes de publicar, fechar as autorizações, revisar as identidades por época e comparar os conceitos originais quando disponíveis. Repetir Lighthouse e investigar o LCP e a variabilidade do bloqueio em dispositivos físicos. Validar Safari, Android e CI. A auditoria não autoriza publicação, conexão a banco ou envio ao remoto.
