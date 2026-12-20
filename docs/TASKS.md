# Controle da etapa 02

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
