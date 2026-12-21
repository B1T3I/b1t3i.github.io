# Controle do CS Legacy

## Etapa 02

- Verificado na revisão inicial da etapa 02 — HTTP local, oito tamanhos, navegação, foco, busca, carrossel, gesto, menu em paisagem, imagem inválida e 404. O [relatório](AUDIT-0.1.1.md) registra a última execução.
- Implementado — dez novas fotos, créditos, otimização do menu e atualização dos caminhos.
- Em andamento — autorizações do acervo herdado, identificação de uniformes e escudos por temporada.
- Bloqueado — comparação direta com os seis conceitos ausentes.
- Pendente — CI remoto, Safari, Android e aparelhos reais.

## Histórico da etapa 01

Os resultados da etapa 01 foram registrados no ambiente original. Consulte o [README](../README.md) para executar o projeto extraído e o [roadmap](ROADMAP.md) para planejar as próximas entregas.

Estados adotados: Pendente, Em andamento, Bloqueado, Implementado e Verificado. A evidência delimita o alcance de cada estado.

| Estado       | Entrega                                         | Evidência ou condição                                         |
| ------------ | ----------------------------------------------- | ------------------------------------------------------------- |
| Verificado   | Arquitetura, fontes e Home                      | Compilação, 38 páginas estáticas geradas pelo Next e capturas |
| Verificado   | Layout nas oito resoluções                      | Testes do Playwright sobre o build e inspeção das capturas    |
| Verificado   | Busca, menu, autoplay, pausa e gesto            | Testes de integração e navegador                              |
| Verificado   | Rotas internas e slugs inválidos                | 33 respostas 200 e quatro 404 do manipulador do Next          |
| Verificado   | Acervo local sem chaves                         | Testes de relações, origem de eventos e mídia                 |
| Verificado   | PostgreSQL em Prisma                            | Validação de esquema sem conexão                              |
| Verificado   | Tipos, lint e testes unitários                  | TypeScript, ESLint e oito casos Vitest                        |
| Implementado | Pipeline de CI                                  | Arquivo local. Execução remota pendente                       |
| Implementado | SEO e estados de navegação                      | Domínio ausente, conteúdo temporário sem indexação            |
| Em andamento | Curadoria de fotos e marcas                     | Ver ASSETS.md e SOURCES.md                                    |
| Bloqueado    | Comparação com as imagens de conceito originais | Falha de DNS na transferência das cinco imagens               |
| Bloqueado    | Teste HTTP completo nesta sessão                | Conexão local indisponível. Ver TESTING.md                    |
| Pendente     | Lighthouse e aparelhos reais                    | Sem pontuações declaradas                                     |
| Pendente     | Galerias, páginas detalhadas e ferramentas      | Planejadas para etapas posteriores                            |
| Pendente     | Integração com Supabase                         | Depende de definição de ambiente e política de acesso         |

## Etapa 02.1

- Verificado — 25 edições conferidas, quatro destaques, oito jogadores, seis eras, seis momentos e sete categorias de créditos. 47 páginas no build, lint e tipos sem erros, 10 casos Vitest e 20 Playwright. [Evidências e limitações](EDITORIAL-REVIEW.md).
- Implementado — três imagens de sedes, três retratos, dois banners em maior resolução e marca da Astralis de 2016.
- Pendente — seis retratos recentes, maior resolução para ZywOo, fotografia da final de Singapura, autorias antigas incompletas, símbolos históricos e verificação direta da página de Majors da Liquipedia.

## Publicação no GitHub

- Verificado localmente — exportação estática de 47 páginas, robots.txt, sitemap e 404.
- Configurado — publicação do conteúdo de out pelo GitHub Actions na branch test. Ver [procedimento](DEPLOYMENT.md).

## Etapa 03 · 0.2.0

- Verificado em PostgreSQL 17 local — duas migrações, reexecução do seed, 25 edições, integridade de inscrições e placares, continuidade LG/SK, pesquisa, créditos, Home e modo local. [Testes](TESTING.md) e [diagrama](DATABASE.md).
- Preparado — integração Supabase via conexão PostgreSQL, perfil, validação de sessão e proteção de escrita futura.
- Pendente — validar ambiente hospedado, papel de leitura e sessões reais. Completar escalações, períodos e ativos históricos. A galeria permanece na etapa seguinte.

## Etapa 04 · galeria

- Implementado em /majors — banner, 25 edições, busca sem acentos, seis seletores, atalho do Brasil, ordenação, URL compartilhável, linha do tempo e Hall da Fama. A busca global inclui as 25 fichas individuais.
- Dados — migração 003 aplicada ao banco de desenvolvimento existente. Os 125 lugares dos quintetos campeões foram conciliados com as inscrições existentes. Duas importações com as mesmas contagens. Ver [fontes](SOURCES.md) e [validação](TESTING.md).
- Pendências — comparação direta com os três mockups ausentes, variantes históricas das marcas, foto específica de Singapura e revisão de direitos para distribuição.

## Etapa 05 · bloco 0 · proteção e diagnóstico · 21/12/2026

- Preservados os arquivos em cópia local externa ao repositório com SHA-256 de 582 arquivos e cópia lógica de 45 tabelas do acervo. Sem credenciais e perfis.
- `git status --short` inicial registrou 11 modificados e 232 novos. `git status --ignored` confirmou docs, .env, work e artifacts fora do Git.
- `npm run typecheck` e `npm run build` locais passaram. Gerados 90 caminhos, inclusive 25 fichas básicas e 25 respostas de estatísticas. Sem teste visual neste bloco.
- `node --import tsx scripts/audit-majors.mjs <snapshot>` confirmou 25 campeões, 543 participações, 2.717 inscrições, 1.480 jogos e 2.346 mapas. Evidência em coverage.json em `artifacts/audit/editions/block0/coverage.json`.
- PostgreSQL coincide nos placares. Faltam 180 registros individuais das primeiras sete finais e o campo award nas 25 fichas. Divergem 16 prêmios de Austin e campos de mídia. Sem reimportação.
- Pendências locais incluem 301 mapas sem números individuais, 4 fotos de evento e 24 funções dos campeões. Jönköping 2014 tem uma série com desistência na repetição. Conferir LICENSE dos escudos na validação de Pages.
- Fechamento em 3da0224 após correção de finais de linha mistos e aprovação de `git diff --cached --check`. O piloto veio a seguir.

## Etapa 05 · bloco 1 · piloto em avaliação · 21/12/2026

- Commit local `a0e3a58` restrito a [Cologne 2016](http://127.0.0.1:3000/majors/cologne-2016). Servidor local de produção na porta 3000. Sem reimportação ou publicação.
- Campanha da SK, quinteto, MVP, momentos, chave interativa, estatísticas por série e mapa, filtros, fontes e navegação fixa. FalleN e TACO têm retratos de época. Iniciais nos outros três lugares.
- `npm run typecheck` e `npm run build` aprovados em modo local (90 caminhos). ESLint e Prettier aprovados nos arquivos do piloto. `git diff --cached --check` limpo.
- `vitest run tests/unit/records.test.ts tests/unit/majors.test.ts` aprovou 58 casos. `npm run test:e2e -- tests/e2e/cologne.spec.ts` aprovou 3 casos em Edge, com foco, Esc, movimento reduzido, filtros e link direto.
- Inspeção e refinamento em 1366×768 e 360×800 sem rolagem horizontal da página ou erros de console. Capturas e logs em `artifacts/audit/editions/pilot/`. A tabela mantém rolagem interna.
- Falta aprovação visual. Permanecem abertas as diferenças entre PostgreSQL e o catálogo local. A suíte completa e a exportação Pages ficam para o bloco 3.
- Próximo passo somente após “siga” — aplicar o componente às demais edições no bloco 2, começando por Jönköping 2014 e a exceção LDLC × fnatic.

## Etapa 05 · bloco 2 · 25 edições · commit 60f45b9

- Piloto aprovado. A rota compartilhada usa o template de Cologne 2016 nas 25 edições. Tema brasileiro em Columbus 2016, Cologne 2016 e Singapura 2026. Rio 2022 mantém as cores do torneio.
- Modo local verificado com npm run build (90 caminhos, 25 fichas e 25 respostas de estatísticas), npm run typecheck e lint direcionado. Sem reimportação.
- Vitest em records e majors aprovou 58 casos de integridade, incluindo finalistas, campeões, partidas, mapas e inscrições. Playwright em cologne e editions aprovou seis casos, com 25 rotas em 360 e 1366 px. Repetição das capturas aprovada após aguardar os escudos.
- Jönköping 2014 mostrou a desistência e os dois mapas válidos no diálogo. Capturas e logs em `artifacts/audit/editions/block2/`.
- Continuam pendentes a paridade com PostgreSQL e lacunas do bloco 0. Singapura usa a foto da cidade. O bloco 3 ainda não foi executado.
- Próximo passo após “siga” — executar as validações de fechamento, conferir LICENSE na exportação Pages e atualizar a documentação e o changelog. Sem publicação.

## Etapa 05 · bloco 3 · 0.4.0 · commit local f047ae5

- Feito — 25 fichas, auditoria de imagens, 16 fotos de campanha e três retratos novos, créditos, [matriz e lacunas](MAJORS-COVERAGE.md).
- Evidência — npm run db:validate, typecheck, lint, format:check, npm test (73), build (90 caminhos), test:e2e (35) e build:pages com GITHUB_PAGES=true aprovados em modo local.
- scripts/audit-major-images.mjs verificou 308 caminhos. scripts/check-major-images.mjs confirmou 3.650 imagens em 56 vistas de 360 e 1366 px sem erro. Evidências em `artifacts/audit/editions/block3/`.
- Faltam 105 retratos, quatro fotos de abertura e sete alternativas de campanha. Permanecem 301 mapas sem estatísticas individuais, marcas de época e divergências de PostgreSQL. Sem reimportação.
- Próximo passo — revisar [Katowice 2019](http://127.0.0.1:3000/majors/katowice-2019#campeoes) e as lacunas da matriz com o diretor. Aguardar nova autorização. Sem publicação ou Etapa 06.

## Revisão dos retratos · bloco 3

- Feito — 105 vagas resolvidas, 125 de 125 retratos nas 25 fichas. Há 59 WebP novos e 28 reutilizações de fotos do acervo anterior. Zero iniciais nas formações campeãs.
- Documentação — retiradas as quatro regras gerais para Markdown, MDX, README e docs. Revisados 19 documentos. Removidos um caminho pessoal e um exemplo de conexão. git check-ignore e git status confirmaram a elegibilidade das fontes e a proteção das áreas privadas.
- Evidência — db:validate, typecheck, lint, 73 testes unitários, build local, build:pages e 35 testes de navegador aprovados. A conferência visual registrou 4.004 carregamentos em 56 vistas sem erro. Ver [testes](TESTING.md).
- Faltam autorizações para publicar 57 imagens de perfil e as lacunas não relacionadas aos retratos da [matriz](MAJORS-COVERAGE.md). Nenhuma alteração no banco.
- Próximo passo — conferir as autorizações antes de qualquer publicação. Aguardar orientação do diretor. Etapa 06 não iniciada.
