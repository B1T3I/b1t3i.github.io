# Execução em produção local

Instale com `npm ci`, rode `npm run build` e inicie com `npm start`. A origem padrão do servidor local é [localhost:3000](http://localhost:3000). O ambiente local não exige banco. Para desenvolvimento use `npm run dev`.

A variável SITE_URL deve estar ausente em desenvolvimento. Com a origem pública confirmada, defini-la no ambiente de build e reconstruir. Sem ela o robots bloqueia rastreamento e o sitemap não lista rotas. Telas temporárias continuam com noindex.

Antes de liberar, revisar autorizações no inventário, conferir o fluxo de 404 e otimização de imagens no servidor real, executar o CI e medir Lighthouse em produção local. Não há publicação, domínio cadastrado, integração externa ativa ou banco conectado.
