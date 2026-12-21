# Banco histórico · Etapa 03

O ID textual é o slug nas entidades navegáveis. [Schema completo](../prisma/schema.prisma) · [Migrações](../prisma/migrations) · [Consultas](../src/repositories/history.ts).

## Diagrama de relações principais

```mermaid
erDiagram
 GameVersion ||--o{ Roster : jogo
 Organization ||--o{ OrganizationIdentity : identidade
 Organization ||--o{ Roster : representa
 Roster ||--o{ RosterMember : inclui
 Player ||--o{ RosterMember : integra
 TournamentSeries ||--o{ TournamentEdition : edicoes
 GameVersion ||--o{ TournamentEdition : jogo
 TournamentEdition ||--o{ TournamentParticipant : recebe
 Organization ||--o{ TournamentParticipant : representa
 Roster o|--o{ TournamentParticipant : base
 TournamentParticipant ||--o{ Registration : inscreve
 Player ||--o{ Registration : disputa
 TournamentEdition ||--o{ Match : agenda
 TournamentParticipant }|--o{ Match : lados_A_B
 GameVersion ||--o{ GameMap : versao
 Match ||--o{ MatchMap : ordem
 GameMap ||--o{ MatchMap : mapa
 Registration ||--o{ PlayerStat : desempenho
 Match o|--o{ PlayerStat : partida
 MatchMap o|--o{ PlayerStat : por_mapa
 Source ||--o{ PlayerStat : metodologia
 Player o|--o{ Achievement : recebe
 Organization o|--o{ Achievement : recebe
 TournamentEdition o|--o{ Achievement : premio
 HistoricalEvent }o--o{ Match : documenta
 HistoricalEvent }o--o{ Player : cita
 Article o|--o{ HistoricalEvent : narra
 Article }o--o{ Source : fundamenta
 MediaAsset }o--o{ Source : origem
 MediaAsset o|--o{ FeaturedContent : ilustra
 Article o|--o{ FeaturedContent : promove
 Player o|--o{ FeaturedContent : promove
 Organization o|--o{ FeaturedContent : promove
 TournamentEdition o|--o{ FeaturedContent : promove
 HistoricalEvent o|--o{ FeaturedContent : promove
```

Profile é isolado do acervo. O UUID vem do Supabase Auth. O schema detalha as junções adicionais de evidências, retratos, escudos e referências editoriais.

## Inicialização em desenvolvimento

1. Com Node 22.14 ou superior, use `npm ci`. O postinstall gera o cliente Prisma 6.19.3. Se necessário execute `npm run db:generate`.
2. Use PostgreSQL 17 vazio ou projeto Supabase de desenvolvimento autorizado. Copie .env.example para .env somente se ainda não existir. Use o mesmo banco e o esquema privado cs_legacy nas duas URLs. Não exponha esse esquema pela Data API.
3. Localmente, defina as duas variáveis no arquivo .env com a conexão do ambiente de desenvolvimento. Codifique caracteres especiais e mantenha os valores fora do Git. No Supabase use as strings de Connect. DIRECT_URL aponta para conexão direta na porta 5432 ou Supavisor em modo sessão em redes somente IPv4. DATABASE_URL pode usar o pool transacional na 6543 com pgbouncer=true e limite ajustado ao número de processos. Para seed remoto configure CS_DEV_HOST com o hostname de desenvolvimento e confira também o identificador do projeto, pois o pooler pode ser compartilhado.
4. Confira o destino. O validador usa URLs de teste. A migração usa DIRECT_URL. O seed e os testes de integração usam DATABASE_URL com escrita em desenvolvimento.
5. Defina CS_DATA_SOURCE=database antes de iniciar ou construir. Sem banco use CS_DATA_SOURCE=local ou omita a variável. Reinicie e reconstrua ao trocar de modo.

```sh
npm run db:validate
npm run db:migrate
npm run db:seed
npm run test:db
npm run dev
```

Na estação de validação, o cluster fica em work/pgdata, porta 55439, com SCRAM em loopback. O .env está fora do Git. O servidor é um processo sem inicialização automática. Se estiver parado, execute na raiz em PowerShell.

```powershell
Start-Process -WindowStyle Hidden -FilePath 'work/pg17/package/native/bin/postgres.exe' -ArgumentList '-D work/pgdata -h 127.0.0.1 -p 55439' -RedirectStandardError "$PWD/work/pg.log"
```

## Escrita, revisão e migrações

A migração 001 cria tabelas, chaves compostas, índices, verificações e RLS. A 002 protege lados e inscrições já usados por estatísticas e restringe papéis, destaques e moeda. SQL adicional valida placares, percentuais, datas, valores não negativos e campeão único. Para evoluir o schema, crie uma migração com `npx prisma migrate dev --create-only` em ambiente descartável com shadow database própria. Revise o SQL e as dependências manuais. Teste em base vazia e cópia com dados, faça backup e aplique com `npm run db:migrate`. Recuse resets. Bancos legados preenchidos exigem reconciliação e baseline antes de adotar o histórico.

O seed é transacional. O upsert cria o que falta por ID e preserva registros existentes. Correções de conteúdo já importado exigem atualização explícita e revisada. Antes de importar, conferir fontes, slugs, período e créditos. Incluir a edição em [majors.json](../prisma/majors.json), com país ISO, datas ISO e premiação integral em USD. Registrar organizações, inscrições e partidas verificadas em [catalog.ts](../prisma/catalog.ts). Para prévias navegáveis, acrescentar dados ao recorte local com imagens e fontes. Validar novamente os dois modos. As posições públicas determinam a ordem do catálogo. FeaturedContent controla ativação, posição e janela de exibição com fim exclusivo. Os banners aceitam três linhas de título separadas por quebra de linha. Manter ao menos um banner ativo.

## Leitura histórica

- `history().career('fallen')` retorna vínculos documentados. CURRENT aponta para a equipe observada na última checagem. Player.teamId identifica o recorte visual. Datas ausentes ficam nulas. O campo observed é uma observação pontual. A consulta por período considera observações e intervalos conhecidos.
- `rosters('sk', de, ate)` em julho de 2016 preserva os cinco integrantes. `titles('br-2016')` agrupa as duas conquistas do núcleo. Uma transferência cria outra formação com o mesmo core. Uma substituição usa Registration, independente da formação de base. Mudanças de função podem ser documentadas em novos recortes.
- `participants('columbus-2016')` dá 16 equipes e inscrições conhecidas. `matches('columbus-2016','Final')` identifica lados e placar. `nationality('Brasil')` inclui segunda nacionalidade. `leaders()` conta apenas place igual a 1 em Major. A marca Outsiders é mantida conforme a participação no Rio.
- `identity('astralis', data)` distingue observação editorial de período oficial. As cores são as da interface. O escudo de arquivo de 2016 não prova o intervalo de uso. As datas desconhecidas não são extrapoladas.
- Resultados por mapa usam scoreA + scoreB para rounds e winner para o vencedor. PlayerStat pode ser agregado da edição, partida ou mapa. Selecionar explicitamente período, nível e ratingVersion antes de comparar. A cobertura parcial impede calcular rankings de carreira confiáveis.

## Segurança

As credenciais são exclusivas do servidor. Proprietários e papéis BYPASSRLS podem ignorar RLS. A migração habilita RLS inclusive nas junções, sem políticas para visitantes. Não conceder acesso ao esquema para anon ou authenticated. Separar a conta de migração da aplicação em hospedagem. Provisionar papel de leitura específico com USAGE no esquema, SELECT nas tabelas necessárias e políticas SELECT limitadas ao papel para as linhas permitidas. Testar com o usuário real antes de liberar. A validação local foi feita pelo proprietário.

Em futuras rotas, envolver o manipulador com `protect('edit', handler)` ou `protect('manage', handler)`. A função usa SUPABASE_URL e SUPABASE_PUBLISHABLE_KEY para validar o token Bearer em /auth/v1/user. Consulta o perfil habilitado pelo UUID no servidor. READER não escreve, EDITOR edita e ADMIN pode administrar. O perfil nasce desabilitado. Não usar metadados enviados pelo visitante para conceder função. Nenhuma rota pública de alteração foi criada. Instância remota, sessões reais e políticas do papel hospedado ainda requerem validação.

Referências técnicas incluem [Prisma Migrate 6](https://www.prisma.io/docs/orm/v6/prisma-migrate/getting-started), [Supabase com Prisma](https://supabase.com/docs/guides/database/prisma), [validação de usuário](https://supabase.com/docs/reference/javascript/auth-getuser) e [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

## Etapa 04 · pôsteres e quintetos

A migração [003](../prisma/migrations/202612200003_major_posters/migration.sql) adiciona eventLogo à edição e badge e representation à participação. A identidade da equipe e a bandeira ficam vinculadas à edição. As colunas são opcionais para preservar registros históricos sem evidência. A consulta exige os elementos essenciais dos pôsteres publicados. Os arquivos fotográficos usam artId e MediaAsset. Os caminhos das marcas apontam para a coleção local.

Para atualizar uma instalação 0.2.0 em desenvolvimento execute `npm run db:migrate`, `npm run db:generate`, `npm run db:seed` e `npm run test:db`. O seed atualiza imagens e cores das edições, dados visuais e rosterId das participações campeãs e créditos das novas cidades. As demais relações anteriores permanecem. Ao cadastrar uma edição, confirmar os cinco atletas da final, definir a bandeira competitiva através da classificação do evento, conferir a fonte e preparar as imagens locais. Validar os registros, executar novamente o seed e comparar as duas origens.

A galeria ordena pela data final. As fichas individuais mantêm generateStaticParams com dynamicParams desativado. Atualizações das fichas exigem novo build. A Home continua exibindo os quatro destaques editoriais.

## Etapa 05 · fichas individuais

A migração existente 202612210004_major_records registra a ficha da edição em JSONB, metadados da inscrição histórica, campos de partida e estatísticas. O fechamento não executou migração, seed nem reimportação. O campo opcional teamPhoto faz parte da ficha. A galeria lê o índice fotográfico estático.

O diagnóstico anterior confirmou placares coincidentes e encontrou 180 registros individuais ausentes no PostgreSQL nas primeiras sete finais, 16 premiações de Austin divergentes e ausência do campo award nas 25 fichas, além de diferenças de mídia. As novas fotos e créditos foram validados na origem local. Conferir a sincronização dos créditos e das fichas em ambiente autorizado antes de ativar a origem de banco. A validação do esquema não comprova paridade.
