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
- Pendências — comparação direta com os três mockups ausentes, variantes históricas das marcas, foto específica de Singapura e revisão de direitos para distribuição. A etapa 05 não foi iniciada.
