# CS Legacy

Acervo em português sobre a história competitiva do Counter-Strike. A versão 0.1.2 abre com o primeiro Major da FURIA e reúne Majors, perfis, dinastias e a memória do cenário brasileiro. A Home é o foco da primeira etapa.

[Tarefas](docs/TASKS.md) · [Roadmap](docs/ROADMAP.md) · [Decisões](docs/DECISIONS.md)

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

A Home usa dados locais, sem credenciais. `.env.example` lista as variáveis opcionais. `SITE_URL` recebe a origem confirmada para SEO. Sem ela a indexação fica bloqueada. `DATABASE_URL` e `DIRECT_URL` ficam reservadas para PostgreSQL. `SUPABASE_URL` e `SUPABASE_SECRET_KEY` são exclusivas do servidor e ainda não são consumidas. Nunca versione `.env.local`.

| Diretório                                               | Conteúdo                                       |
| ------------------------------------------------------- | ---------------------------------------------- |
| `src/app`                                               | App Router, rotas, metadados e estados globais |
| `src/components`, `src/styles`, `src/config`            | Componentes, sistema visual e navegação        |
| `src/data/fixtures`, `src/repositories`, `src/services` | Acervo, contratos e composição por ID          |
| `src/types`, `src/validations`, `src/lib`               | Tipos, Zod, SEO e funções compartilhadas       |
| `public`, `references`                                  | Mídia local e espaços para conceitos aprovados |
| `prisma`, `scripts`                                     | Esquema e verificação sem escrita no banco     |
| `tests`, `.github/workflows`                            | Testes, CI e geração de capturas em `outputs/` |
| `docs`                                                  | Evidências, decisões, fontes e pendências      |

Stack principal em 0.1.2: Next.js 16.5.3, React e React DOM 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.5, Embla 8.6.0, Lucide React 0.562.0, clsx 2.1.1, tailwind-merge 3.7.3 e Zod 4.6.7. Ferramentas: Prisma CLI 6.19.3, ESLint 9.39.5, Prettier 3.10.3, Vitest 4.1.12, React Testing Library 16.3.3 e Playwright 1.66.1. Consulte o lockfile para o grafo completo.

## Revisão editorial

A [revisão 02.1](docs/EDITORIAL-REVIEW.md) cobre as 25 edições de Majors até Singapura, os oito jogadores e as seis eras. O índice de sete edições é preparatório. Os créditos e fontes estão em `/sobre#fontes`.

## Auditoria da Home

A [auditoria 0.1.1](docs/AUDIT-0.1.1.md) registra a revisão da Home, os testes HTTP e as limitações de publicação. Consulte o [catálogo de fotos](src/data/media.json) e os [direitos pendentes](docs/ASSETS.md). Os créditos aparecem em `/sobre#fontes`. A cópia local recuperou o histórico de `CS-Legacy.bundle` na própria raiz. Use `git status` normalmente.

## Continuidade

Leia [tarefas](docs/TASKS.md) e [decisões](docs/DECISIONS.md). A próxima entrega recomendada é a galeria de Majors. As páginas de destino estão em desenvolvimento e as seis ferramentas indicam “Em breve”. O projeto permanece local até a revisão dos [direitos de imagem](docs/ASSETS.md).
