# Controle da etapa 01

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
