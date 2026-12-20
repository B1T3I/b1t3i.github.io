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
