# Verificação

## Histórico da versão 0.1.0

## Reprodução convencional

Em um checkout limpo, execute `npm ci`, `npx playwright install chromium` e `npm run check`. O Playwright inicia o Next em 127.0.0.1 na porta 3217. Encerre outros servidores nessa porta. O CI inclui bibliotecas do Chromium com --with-deps. Não há dependência de banco.

## Execução na estação de trabalho

O terminal gerenciado não conseguiu abrir o registro do npm. A instalação local concluiu por outro terminal. Três pacotes adicionais instalados por engano com `npm install npm audit fix` foram removidos offline. Os manifestos anteriores foram preservados temporariamente fora do Git. Não foi executada uma auditoria de vulnerabilidades online.

O servidor Next anunciou que estava pronto, mas a conexão TCP local expirou. Os testes de navegador usaram o Chromium headless disponível e `CS_STATIC_TEST=1`. Nesse modo `tests/e2e/static.ts` fornece ao navegador o HTML, os segmentos RSC, o JavaScript, o CSS e as fontes do build, com WebPs locais no lugar da otimização HTTP. O conteúdo React real é hidratado e operado no navegador. Para reproduzir no PowerShell após o build, configure `$env:CS_STATIC_TEST='1'` e execute `npm run test:e2e`. A variável é desnecessária no fluxo normal.

Os códigos de resposta foram conferidos separadamente com o manipulador de requisições do Next de produção, em memória, para evitar depender dos códigos produzidos pelo adaptador estático. Todas as 33 páginas de conteúdo retornaram 200. Os slugs inexistentes nas quatro famílias retornaram 404. O transporte HTTP e a otimização dinâmica de imagens ainda precisam da execução normal do CI.

## Evidências

- Vitest executou oito casos em dois arquivos. Cobertura de acentos, limite de busca, ordenação das campeãs, IDs ausentes, rotas, mídias, fontes, foco por teclado e estado vazio.
- Playwright executou 14 casos, incluindo oito tamanhos, menu, pesquisa, carrossel, pausa, gesto horizontal, links e 404. A suíte coleta erros do navegador e ignora no console apenas o aviso da requisição 404 intencional.
- Capturas completas em `outputs/home-{largura}.png` para 360 × 800, 390 × 844, 768 × 1024, 1024 × 768, 1366 × 768, 1536 × 864, 1920 × 1080 e 2560 × 1440. Primeira dobra em `outputs/dobra-1366.png` e `outputs/dobra-390.png`.
- Inspeção visual considerou o conceito textual disponível, proporções do cabeçalho, hierarquia, recortes, espaçamento, visibilidade das legendas e contraste. Corrigidos hidratação com movimento reduzido, ESC no campo preenchido, quebra do especial Brasil e rolagem lateral em 360 px. As métricas de altura distinguem elementos que recortam de títulos com overflow visível.
- Não houve medição Lighthouse, conferência pixel a pixel das referências originais ou aparelho físico. Os testes em Chromium emulado não substituem Safari e Android reais.

Na cópia extraída do ZIP, execute os comandos na [raiz do projeto](../README.md). As evidências acima são do ambiente original. O histórico foi recuperado na etapa 02. Use `git status` na raiz.

## Auditoria 0.1.1 no Windows

Na raiz indicada pelo README, após instalar dependências, execute no PowerShell:

```powershell
$env:PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$env:CS_AUDIT = 'after'
npm.cmd run check
```

Usamos o Edge com Playwright e o Next em HTTP sem CS_STATIC_TEST. As capturas anteriores foram copiadas de outputs para `artifacts/audit/before/`. Com CS_AUDIT=after, a suíte grava diretamente em `artifacts/audit/after/` e captura também os outros três destaques em 390 e 1366 px. Sem essa variável continua gravando em outputs. Os diretórios de evidência local são ignorados pelo Git.

Lighthouse 13.9.1 foi executado separadamente com o perfil móvel padrão sobre o build local em 127.0.0.1:3221, em uma instância headless de Edge iniciada pelo Playwright. Relatórios JSON e capturas ficam nas respectivas pastas. Ver [resultados e limites](AUDIT-0.1.1.md).

## Etapa 03 · evidências de 20/12/2026

A base inicial f902cbe usava a versão 0.1.2, sem migrações. O seed antigo apenas contava itens. Antes das mudanças, npm run check passou com 10 testes unitários e 20 de navegador. A etapa editorial estava registrada com pendências de imagens e aparelhos físicos.

| Verificação                  | Evidência local                                                                                                                                    |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| PostgreSQL 17.12 em loopback | Prisma 6.19.3 validou o schema. Duas migrações aplicadas. migrate status atualizado                                                                |
| Seed                         | Duas execuções finais, contagens idênticas nas 21 entidades                                                                                        |
| Integração                   | 7 de 7 em cada execução. RLS ativo, conexão inválida, proteção de escrita, inscrições e transferências, campeões, busca, restrições SQL e paridade |
| Vitest                       | 15 de 15, incluindo cinco casos com Auth simulado                                                                                                  |
| Build 0.2.0                  | local com 47 páginas, database com Home, Busca, Brasil e Sobre dinâmicos e prévias geradas no build                                                |
| Playwright com Edge          | 20 de 20 em cada modo. Oito larguras de 360 a 2560, teclado, toque, movimento reduzido, console, links, 404, fotos, busca e créditos               |
| Indisponibilidade            | Servidor isolado com URL local sem serviço exibiu “Falha ao abrir o acervo” e “Tentar novamente”                                                   |

O primeiro ensaio dinâmico retornou 200 para slugs inexistentes. Mover a chamada connection do layout para as quatro páginas corrigiu a regressão. A comparação de dados usa igualdade profunda de Home, busca e créditos. A comparação visual usa as capturas em artifacts/db/local e artifacts/db/sql, ignoradas no Git. Repetir com o mesmo navegador. A renderização de página inteira pode apresentar variações de rasterização. O teste de Sobre exige visibilidade dos créditos antes de fotografar, pois os elementos podiam existir ainda ocultos durante o carregamento.

Para reproduzir use `npm run check` em modo local. Em desenvolvimento siga [DATABASE](DATABASE.md), rode o seed e `npm run test:db` duas vezes. Com CS_DATA_SOURCE=database no ambiente, execute `npm run build` e `npm run test:e2e`. Os testes de escrita usam transações revertidas. O browser da estação foi selecionado via PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH. Sem verificação remota de Supabase, CI ou aparelhos físicos.

### Contagens do seed

| Entidade              | Registros | Entidade             | Registros |
| --------------------- | --------: | -------------------- | --------: |
| GameVersion           |         4 | Player               |        30 |
| Organization          |        31 | OrganizationIdentity |        12 |
| Roster                |         9 | RosterMember         |        21 |
| TournamentSeries      |        11 | TournamentEdition    |        25 |
| TournamentParticipant |        65 | Registration         |        17 |
| Match                 |         7 | GameMap              |         1 |
| MatchMap              |         1 | PlayerStat           |         3 |
| Achievement           |        25 | HistoricalEvent      |         7 |
| Article               |         7 | MediaAsset           |        32 |
| Source                |        78 | FeaturedContent      |        43 |
| Profile               |         0 |                      |           |

Os 30 jogadores incluem fichas mínimas de MVPs e participantes. O catálogo mantém oito perfis públicos, 11 equipes, sete prévias de Majors e sete artigos. Os 65 participantes são registros por edição. Há três formações campeãs completas no recorte e seis observações de equipe atual. Não extrapolar os 17 registros de jogadores inscritos para todos os Majors.

### Conferência final da versão 0.2.0

O SQL final foi reaplicado em banco vazio cslegacy_dev, com duas execuções do seed e 7/7 testes de integração por rodada. Nenhuma diferença nas 21 contagens. Prisma migrate status atualizado. Lint, typecheck e Prettier passaram. O servidor local em modo database retornou HTTP 200 com quatro cards de Majors na Home e sete seções de créditos em Sobre.

As capturas completas da Home coincidiram byte a byte em sete das oito larguras, inclusive 390 e 1366. Em 2560 houve variação de pixels com dimensões e distribuição das seções preservadas. A captura de Sobre a 390 registrou inicialmente o estado de carregamento. Depois da verificação de visibilidade, os três casos repetidos passaram e os dois arquivos de Sobre coincidiram com as versões locais. Evidências em artifacts/db, sem incluir credenciais ou o cluster no repositório.

## Etapa 04 · galeria

Em desenvolvimento, aplicar as migrações, executar o seed e comparar duas rodadas de `npm run test:db`. A migração 003 foi aplicada ao PostgreSQL 17 existente. Foram contados 25 campeonatos, 31 formações incluindo as observações de equipe atual, 81 jogadores, 127 inscrições individuais incluindo 125 campeãs, 92 assets e 96 fontes. Os dois adaptadores produziram as mesmas edições, identidades visuais, titulares, placares disponíveis e fontes. A ordem dos nomes dentro do quinteto não influencia o teste.

Os testes de domínio cobrem arquivos físicos, classificação por participação, consulta parcial, datas, moeda, desempate por posição compartilhada e continuidade. O Playwright testa a galeria nas larguras 360, 390, 768, 1024, 1366, 1536, 1920 e 2560. Os testes de interação validam URLs, restauração, limpeza, resultado vazio, ordenação por prêmio, 25 endereços e marcadores brasileiros.

Na inspeção adicional em 390 e 1366, o teclado abriu os filtros. Ano 2016, Alemanha, Europa, SK Gaming, ESL, CS:GO, busca Cologne e atalho brasileiro juntos deram um resultado, sem overflow nem erros de console. Capturas locais ficam em artifacts/audit/gallery. Os mockups de referência estavam ausentes. A comparação visual foi feita com a Home e as diretrizes fornecidas.

Na primeira passagem houve uma diferença de cor na Home, corrigida no catálogo. A atualização dos créditos exigiu reconstruir o servidor para eliminar duplicação entre a projeção antiga e a nova. Sob carga simultânea uma transação negativa expirou em cinco segundos. O teste agora permite 20 segundos e mantém as verificações de rejeição e rollback.

### Resultados da entrega

- Vitest aprovou 19 testes. A integração com PostgreSQL aprovou 8 testes incluindo paridade das 25 fichas. Lint, TypeScript strict e Prisma validate passaram.
- O build de produção gerou 65 páginas. O Playwright com Edge aprovou 29 testes com PostgreSQL, incluindo os 20 casos anteriores. Os nove casos específicos da galeria passaram também com o adaptador local.
- As imagens de validação ficam em artifacts/audit/gallery. majors-1366.png e majors-390.png mostram a página completa. br-1366.png e br-390.png mostram o recorte brasileiro. As outras vistas são hall.png, timeline.png e edition.png. A captura do Hall passou a aguardar as tabelas visíveis, evitando registrar apenas o skeleton.

## Etapa 05 · validação local em 21/12/2026

- Prisma validate (npm run db:validate), npm run typecheck, npm run lint, npm test (73 casos), npm run format:check e npm run build passaram. O build gerou 90 caminhos. Validação de esquema sem conexão e sem reimportação. A equivalência do PostgreSQL não foi testada neste fechamento.
- npm run test:e2e passou em 35 casos com Edge e movimento reduzido. Cobriu as 25 páginas, as 25 respostas de estatísticas, interações, foco, navegação, cores, exceção de Jönköping 2014 e créditos. Servidor local em 127.0.0.1. Não houve teste em aparelho físico.
- npm run build:pages passou com GITHUB_PAGES=true, CS_DATA_SOURCE=local e SITE_URL=https://b1t3i.github.io. A primeira tentativa encontrou marcadores vazios de diretório. O empacotamento agora descarta apenas .gitkeep vazios na saída e mantém a licença em logos/participants. Corrigidas também quebras de linha no teste de formatação.
- Com CS_DATA_SOURCE=local, node --import tsx scripts/audit-major-images.mjs gera o inventário em JSON. Conferidos 308 caminhos, dimensões, leitura, transparência e grupos de hashes idênticos. O inventário abrange uma alternativa de arquivo para ZywOo que não aparece no Hall quando o retrato histórico está presente.
- Após o build estático, executar node scripts/check-major-images.mjs com PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH apontando ao navegador instalado. Em cada largura, 25 edições e três abas da galeria, 1.825 elementos e 307 caminhos distintos. Foram 3.650 decodificações em 360 e 1366 px, sem falhas, substituições por erro, estouro horizontal ou erro de console. Os 19 novos WebP e respectivas referências em Sobre também responderam no servidor local.
- Evidências do bloco 3 em `artifacts/audit/editions/block3/` · Comparação em `artifacts/audit/editions/block3/comparison.jpg` · Registro de carregamento em `artifacts/audit/editions/block3/browser.json`. As capturas finais usam a janela real após a navegação ao capítulo, evitando deslocar cabeçalhos fixos ao capturar elementos mais altos que a tela.

## Revisão dos retratos · bloco 3

Validado com CS_DATA_SOURCE=local. A exportação foi gerada com GITHUB_PAGES=true. Os builds local e estático passaram. O Prisma validou o esquema. TypeScript e lint passaram, assim como 73 testes unitários e 35 testes de navegador. As verificações de retratos comparam os apelidos dos cinco titulares com o índice de imagens de cada edição e exigem cinco caminhos distintos. A contagem de links Creative Commons considera apenas itens autorizados e o teste de Sobre verifica todas as páginas de origem.

O inventário agora contém 368 caminhos legíveis. A conferência com Edge em 360 e 1366 px abrangeu 25 fichas e três abas da galeria em cada largura. Foram 2.002 elementos por largura, 367 caminhos efetivamente usados e os 59 novos arquivos em ambas as larguras. Zero falhas ao decodificar, substituições por erro, estouro horizontal ou erros de console. As 59 fotos novas e seus créditos também foram verificados em 127.0.0.1. As capturas e relatórios brutos permanecem em artifacts/audit/editions/block3/portraits, fora do Git.

A revisão de versionamento conferiu 22 exemplos elegíveis e 27 caminhos protegidos com git check-ignore --no-index. A seleção em git status inclui os documentos técnicos e preserva as exclusões para variáveis sensíveis, credenciais, dumps, dependências, saídas e arquivos de trabalho. Os 19 documentos foram revisados em busca de segredos, chaves, caminhos pessoais, endereços privados e URLs autenticadas. O inventário exclui evidências brutas e os arquivos de configuração locais.
