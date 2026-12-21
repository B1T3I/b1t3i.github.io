# Decisões da primeira etapa

- O projeto usa a raiz solicitada. O site acadêmico anterior é somente fonte de cópias de mídia.
- Os Majors ficam imediatamente sob o destaque, como na sequência recuperada do conceito. Os atalhos vêm em seguida. A chamada do especial brasileiro permanece laranja.
- “O Brasil voltou ao topo” refere-se ao ranking HLTV de novembro de 2025. Não foi atribuída à FURIA uma vitória de Major. A comparação histórica de dinastias termina em Austin 2025. A Fnatic aparece pelo Reino Unido, independentemente da formação sueca.
- As referências disponíveis forneceram texto e estrutura. A transferência das imagens originais falhou por DNS. A comparação visual exata continua pendente.
- Os cartões indicam recortes editoriais por ano. Fotos do arquivo podem pertencer a temporadas diferentes e há aviso na interface. As marcas vetoriais provisórias constam do inventário.
- Preferir fontes locais via next/font para evitar dependência de rede na renderização. Usar Tailwind e componentes próprios. Adiar shadcn/ui, bibliotecas de gráficos, cliente Prisma e SDK do Supabase até existir demanda de execução.
- Manter o acesso aos dados no servidor e adiar migrações. O esquema usa Prisma 6 com PostgreSQL e conexão direta opcional para uso futuro.
- A pasta indicada no [README](../README.md) é a raiz de trabalho. O histórico foi recuperado do bundle local a partir de ad79803, sem trocar a árvore de trabalho nem criar remoto. Os arquivos TASK.md, TASKS.md e ROADMAP.md na raiz apontam para os documentos mantidos em `docs/`.

## Etapa 02

- As fotos de cidades representam locais. As datas de cada captura constam nos créditos. Para Copenhague escolhemos uma vista do palco, pois a imagem antiga não comprovava a cerimônia de 2024.
- A licença CC BY-SA da fotografia de Paris também rege a versão adaptada. Os créditos são acessíveis pelo rodapé. Os arquivos de pesquisa permanecem fora da árvore publicada.
- O menu era o único consumidor direto de Motion. A entrada em CSS e o fechamento imediato dispensam o pacote e respeitam movimento reduzido. O carrossel mantém Embla.
- O protótipo continua local. Não remover o bloqueio de indexação para elevar a pontuação SEO.

## Etapa 02.1 · decisões vigentes

- O resultado confirmado em Singapura substitui o destaque de ranking. A liderança na HLTV mantém artigo próprio. A contagem abrange as 25 edições até 13/12/2026.
- Os quatro marcos de 2013, 2016, 2024 e 2026 coexistem com o índice preparatório. Preservar os slugs anteriores, inclusive device para dev1ce.
- Vínculo atual e equipe do recorte histórico são campos distintos. Reservar as fotos de arquivo para ilustrar as trajetórias, sempre identificadas. A seleção não tem ordem de mérito.
- Manter os créditos centralizados em Sobre. A permissão comunicada pelo diretor aplica-se ao acervo anterior no contexto educacional informado.

## Etapa 03 · 0.2.0

- Major é uma propriedade da edição. A classificação da participação define o campeão. A contagem local permanece como referência de paridade. Os MVPs são conquistas separadas.
- Uma formação tem organização e jogo fixos. O núcleo une formações históricas. Inscrições por edição preservam os atletas mesmo depois de uma transferência. A data de observação não substitui a de contrato.
- Prisma 6.19.3 acompanha a CLI. tsx executa seed e testes em TypeScript. A API de usuário do Supabase é consumida com fetch no servidor. Os assets permanecem locais.
- O servidor dinâmico atende as quatro páginas com leitura atualizada. Restringir a renderização dinâmica a essas páginas preservou o status HTTP 404 das prévias. O GitHub Pages usa o adaptador local.

## Etapa 04 · representação competitiva

A bandeira que a HLTV apresenta para a campeã na classificação daquela edição define a representação. Guardamos o código em TournamentParticipant.representation, junto da inscrição. O domínio em src/services/major-domain.ts aplica a variante brasileira quando a participação campeã tem BR. Assim a sede no Rio não torna a conquista dos Outsiders brasileira. O país da organização, a nacionalidade de um atleta isolado e o elenco atual não decidem a classificação. O código EU representa times internacionais nas fichas consultadas e fica fora do quadro de países.

Os títulos individuais contam os cinco titulares campeões de cada edição. O agrupamento de quintetos usa os mesmos cinco apelidos normalizados e ordenados no recorte atual, mesmo quando muda a organização. Antes de incluir novos aliases, reconciliar a identidade dos jogadores. Empates compartilham a posição. Os MVPs vêm de Achievement, separadamente dos títulos. A premiação só admite ordenação conjunta com moeda única. Os endereços históricos foram preservados, inclusive /majors/columbus-2016.

A arte usa fotos independentes das sedes. O banner da FURIA é uma fotografia de arquivo identificada. Os três PNG de referência não foram encontrados na pasta de referências. Foram usados os componentes, tokens e a direção artística da Home.

## Etapa 05 · fichas individuais

O piloto de Cologne 2016 é o modelo das 25 fichas. O destaque brasileiro segue a representação do campeão. A seção da formação aceita uma segunda foto da campanha. Quando não há retrato da edição, a ficha pode reutilizar uma foto identificada do jogador e exibe uma nota sobre os uniformes. O Hall pode usar retratos de outras conquistas do mesmo jogador. As marcas compartilhadas identificam a série e permanecem até que se confirme uma versão própria. A exportação admite a licença apenas no diretório dos escudos e descarta somente marcadores .gitkeep vazios da saída gerada.

## Revisão dos retratos · bloco 3

Uma fonte confiável que identifique o jogador é suficiente. A ordem de preferência considera a foto no campeonato, o uniforme da organização, o período próximo, outro retrato profissional e por fim uma foto pública identificada. A imagem pode se repetir em torneios diferentes. A data desconhecida fica vazia. A inscrição define a equipe representada.

O Git volta a aceitar documentação Markdown e MDX, incluindo docs, os relatórios e os atalhos históricos da raiz. O arquivo de instruções locais AGENTS.md, as evidências brutas em artifacts, ambientes, chaves, caches, dependências, dumps e arquivos de trabalho continuam fora do versionamento. Os arquivos de documentação descrevem a execução. Capturas e logs mencionados por esses registros permanecem locais.
