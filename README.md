# CS Legacy

Acervo em português sobre a história competitiva do Counter-Strike. A versão 0.3.0 abre com o primeiro Major da FURIA e reúne Majors, perfis, dinastias e a memória do cenário brasileiro. A Home é o foco da primeira etapa.

[Tarefas](docs/TASKS.md) · [Roadmap](docs/ROADMAP.md) · [Decisões](docs/DECISIONS.md)

## A proposta do CS Legacy 2.0

[Visite o CS Legacy](https://b1t3i.github.io/) · [Créditos e fontes](https://b1t3i.github.io/sobre/#fontes)

O CS Legacy nasceu na disciplina de Introdução à Tecnologia Web do curso de Sistemas de Informação da UniRios. A [versão acadêmica](https://github.com/B1T3I/b1t3i.github.io/tree/18bc417dfa5a8c3c518f9c78767231fc2ee08700) reunia equipes, jogadores e ferramentas de CS2. A nova fase acompanha a história competitiva do jogo desde as lan houses do 1.6 até as arenas de CS2.

Uma pergunta orienta a seleção da Home. Como o mesmo quinteto brasileiro venceu dois Majors em 2016 por organizações diferentes? A resposta passa pelas trajetórias dos jogadores, pelas mudanças de equipe e pelas partidas que marcaram cada época. O acervo conecta essas histórias e identifica a edição de cada campeonato, o contexto das fotografias e as fontes dos resultados.

Na versão 0.3.0, a Home reúne quatro Majors históricos, oito perfis de jogadores, seis eras competitivas, seis momentos e um especial brasileiro. A busca funciona pelo teclado e o carrossel aceita toque e redução de movimento. As fichas são prévias. A [galeria local](http://localhost:3000/majors) reúne as 25 edições até Singapura 2026. Acesse [conquistas brasileiras](http://localhost:3000/majors?br=1), [linha do tempo](http://localhost:3000/majors?aba=tempo) ou [Hall da Fama](http://localhost:3000/majors?aba=hall). As fichas completas continuam no [roadmap](docs/ROADMAP.md).

O projeto é independente, educacional e sem fins comerciais. A interface usa Next.js e TypeScript, com dados locais e exportação estática para [GitHub Pages](docs/DEPLOYMENT.md).

## Rodar no computador

No PowerShell, abra a raiz que contém `package.json`, `src` e `public`. Execute todos os comandos do projeto nessa pasta.

```powershell
Set-Location -LiteralPath 'C:\Users\migue\Desktop\faculdade\Projetos\Projeto 2 Rank teams'
```

Use Node.js 22.14+ e npm. O CI usa Node 24. No Windows, se a política do PowerShell bloquear o script do npm, use `npm.cmd` no lugar de `npm`.

```sh
npm ci
npm run dev
```

Acesse [localhost:3000](http://localhost:3000). Com as dependências já instaladas basta o segundo comando. A busca abre com Ctrl+K ou Cmd+K. Use as setas, Enter e Esc. Para testar a versão otimizada execute `npm run build` seguido de `npm start`.

## Comandos

| Comando                                   | Efeito                                             |
| ----------------------------------------- | -------------------------------------------------- |
| `npm run lint`                            | ESLint, sem avisos                                 |
| `npm run typecheck`                       | Tipos das rotas e TypeScript estrito               |
| `npm test`                                | Vitest, jsdom e Testing Library                    |
| `npm run db:validate`                     | Validação do esquema sem conexão                   |
| `npm run format` / `npm run format:check` | Formatação e verificação com Prettier              |
| `npm run test:e2e`                        | Playwright sobre o último build, porta 3217        |
| `npm run check`                           | Sequência completa de validação, build e navegador |

Antes do primeiro teste de navegador, instale o Chromium com `npx playwright install chromium` ou informe o executável em `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`. Consulte [os detalhes dos testes](docs/TESTING.md).

## Configuração e estrutura

A Home inicia em modo local, sem credenciais. Para PostgreSQL 17 ou Supabase de desenvolvimento, consulte o [diagrama e o guia de configuração](docs/DATABASE.md). Configure o .env privado, execute `npm run db:migrate`, `npm run db:seed` e `npm run test:db`. Use `CS_DATA_SOURCE=database` no build e no servidor. SITE_URL controla a origem para SEO. Sem ela a indexação fica bloqueada.

| Diretório                                               | Conteúdo                                       |
| ------------------------------------------------------- | ---------------------------------------------- |
| `src/app`                                               | App Router, rotas, metadados e estados globais |
| `src/components`, `src/styles`, `src/config`            | Componentes, sistema visual e navegação        |
| `src/data/fixtures`, `src/repositories`, `src/services` | Acervo, contratos e composição por ID          |
| `src/types`, `src/validations`, `src/lib`               | Tipos, Zod, SEO e funções compartilhadas       |
| `public`, `references`                                  | Mídia local e espaços para conceitos aprovados |
| `prisma`, `scripts`                                     | Schema, migrações, seed e validação            |
| `tests`, `.github/workflows`                            | Testes, CI e geração de capturas em `outputs/` |
| `docs`                                                  | Evidências, decisões, fontes e pendências      |

Stack principal em 0.3.0: Next.js 16.5.3, React e React DOM 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.5, Embla 8.6.0, Lucide React 0.562.0, clsx 2.1.1, tailwind-merge 3.7.3 e Zod 4.6.7. Ferramentas: Prisma CLI 6.19.3, ESLint 9.39.5, Prettier 3.10.3, Vitest 4.1.12, React Testing Library 16.3.3 e Playwright 1.66.1. Consulte o lockfile para o grafo completo.

## Revisão editorial

A [revisão 02.1](docs/EDITORIAL-REVIEW.md) cobre as 25 edições de Majors até Singapura, os oito jogadores e as seis eras. O índice de sete edições é preparatório. Os créditos e fontes estão em `/sobre#fontes`.

## Auditoria da Home

A [auditoria 0.1.1](docs/AUDIT-0.1.1.md) registra a revisão da Home, os testes HTTP e as limitações de publicação. Consulte o [catálogo de fotos](src/data/media.json) e os [direitos pendentes](docs/ASSETS.md). Os créditos aparecem em `/sobre#fontes`. A cópia local recuperou o histórico de `CS-Legacy.bundle` na própria raiz. Use `git status` normalmente.

## Continuidade

Leia [tarefas](docs/TASKS.md) e [decisões](docs/DECISIONS.md). A próxima entrega recomendada é a galeria de Majors. As páginas de destino estão em desenvolvimento e as seis ferramentas indicam “Em breve”. O projeto permanece local até a revisão dos [direitos de imagem](docs/ASSETS.md).
