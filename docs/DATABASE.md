# Modelo de dados

PostgreSQL é o destino planejado, com opção de hospedagem no Supabase. A aplicação usa o acervo local. `npm run db:validate` injeta URLs descartáveis somente no processo de validação. O seed é uma prévia de contagens sem cliente ou gravações.

| Entidade                       | Responsabilidade                                                                   |
| ------------------------------ | ---------------------------------------------------------------------------------- |
| Player                         | Pessoa, apelido, aliases e país                                                    |
| Team e TeamIdentity            | Organização, país de origem e intervalos de nome, escudo e cor                     |
| Roster e RosterMember          | Elenco por jogo e intervalos de vínculo individual com uma ou mais funções         |
| Tournament e TournamentEdition | Série e realização concreta com organizador, datas, jogo, cidade e elenco vencedor |
| Major                          | Extensão 1 para 1 de uma edição, com a mesma chave e ordinal único                 |
| Match e MatchMap               | Dois elencos, fase, melhor de N e resultado por mapa em ordem                      |
| PlayerStat                     | Valores por mapa e vínculo de elenco, com versão do rating                         |
| Achievement                    | Distinções pessoais ou coletivas associadas opcionalmente a uma edição             |
| HistoricalEvent e Article      | Registro datado e narrativa editorial, com relação muitos para muitos              |
| MediaAsset e Source            | Caminho, crédito, autorização e fontes consultadas em cada registro                |

## Invariantes

Use datas de início inclusivas e término exclusivo. Término ausente significa período aberto. Para mudança de clube, encerre o vínculo anterior e crie outro. Uma transferência do grupo inteiro preserva pessoas e gera um novo elenco. Mudanças de marca na mesma organização criam outra TeamIdentity. Os títulos são derivados das edições com Major, agrupados pela equipe do elenco vencedor. A Home local usa uma contagem editorial com corte em Austin 2025 enquanto a base é parcial.

Antes de migrar, preparar validações de sobreposição temporal, ordem das datas, consistência entre jogadores e lados do confronto, e titular de conquista. As chaves e índices já estão no esquema. Essas regras adicionais ainda não foram testadas no PostgreSQL. Definir políticas de acesso, segredos, backups e revisão em ambiente descartável. Não usar o seed de prévia para popular produção.

## Revisão 0.1.1

O catálogo JSON documenta a procedência local antes de qualquer importação para MediaAsset e Source. A data da foto é distinta da data da edição e da data de obtenção. O recorte exibido segue em memória. Nenhuma migração ou conexão de produção foi executada.
