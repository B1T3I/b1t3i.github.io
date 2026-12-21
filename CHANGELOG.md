# Histórico de versões

## 0.4.0 · Acervo de Majors · 21/12/2026

- Fichas interativas para as 25 edições. Campanha, formação, momentos com links para vídeo, playoffs, final por mapa, filtros e estatísticas com cobertura explícita. Destaque brasileiro nas três conquistas.
- Adicionadas 16 fotos de campanha e três retratos de Katowice 2019. O Hall aproveita os retratos das edições. Fontes e licenças em Sobre.
- As 125 inscrições campeãs têm foto. A revisão preencheu 105 vagas e documentou os direitos de uso dos 59 retratos acrescentados.
- Restaurado o versionamento da documentação técnica e dos relatórios em Markdown. Segredos, artefatos de teste e dados privados continuam excluídos.
- Auditoria de arquivos e teste de carregamento da exportação em dois tamanhos de tela. A distribuição inclui a licença dos escudos e exclui os marcadores vazios de diretório.
- Preservados os dados locais. [Matriz de cobertura](docs/MAJORS-COVERAGE.md) e divergências de PostgreSQL documentadas. Sem publicação.

## 0.3.0 · Galeria de Majors

- 25 pôsteres com navegação individual, linha do tempo e Hall da Fama. Busca global ampliada e filtros compartilháveis na URL.
- Destaque verde e dourado por representação competitiva da formação campeã.
- Migração aditiva, importação dos titulares e créditos para 18 novas fotografias e 42 marcas identificativas.

## 0.2.0 · 20/12/2026

- PostgreSQL e Prisma 6 com duas migrações, validação Zod, seed transacional e consultas históricas. O catálogo inclui 25 Majors, finalistas e MVPs.
- A Home, a pesquisa, o especial Brasil e os créditos usam a origem selecionada. A exportação local continua independente de credenciais.
- Perfis, validação de sessão Supabase Auth, proteção de futuros handlers e RLS. Integração externa pendente.
- Testes de integridade, permissões e paridade entre os adaptadores. [Resultados](docs/TESTING.md).

## Publicação da versão 0.1.2

- Apresentação do CS Legacy 2.0 no README e integração do histórico acadêmico com o acervo atual.
- Exportação estática pelo GitHub Actions com caminhos de diretório, imagens locais, sitemap e página 404.

## 0.1.2 — 20 de dezembro de 2026

- Seleção histórica de Majors de 2013 a 2026 e cobertura do primeiro Major da FURIA, com ranking de 2025 preservado em artigo próprio.
- Oito jogadores, seis eras e seis momentos contextualizados. Créditos organizados em sete categorias em Sobre.
- Três imagens de cidades, três retratos, marca de época da Astralis e duas fotos de Katowice reprocessadas em 2048 px.
- Índice de edições disponíveis e testes de navegação, vínculos e fontes. Ver [revisão editorial](docs/EDITORIAL-REVIEW.md).

## 0.1.1 — 20 de dezembro de 2026

- Dez fotografias com licença e créditos, incluindo as quatro cidades, dois registros de Katowice, dois de Copenhague e dois de Paris.
- Priorização da foto inicial, navegação móvel em paisagem, foco do carrossel e fallback dos cards. Removida a dependência Motion.
- Novos testes de mídia, foco, menu e falha de imagem. Ver [auditoria](docs/AUDIT-0.1.1.md).

- Adicionados links para tarefas e roadmap na raiz. Corrigidos os caminhos do README e as orientações sobre o Git na cópia extraída.

## 0.1.0 — 20 de dezembro de 2026

- Fundação em Next.js App Router, React, TypeScript estrito e Tailwind CSS.
- Home editorial com quatro destaques, quatro Majors, cinco categorias, seis lendas, seis dinastias, especial Brasil, três momentos históricos e seis prévias de ferramentas.
- Navegação responsiva, busca local acessível, rotas temporárias e 404.
- Contratos de repositório, esquema PostgreSQL, testes e CI. Nenhuma publicação ou migração.
- Uso de cópias otimizadas de imagens do projeto anterior. Direitos e escudos pendentes descritos no inventário.
