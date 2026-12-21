# Execução em produção local

Instale com `npm ci`, rode `npm run build` e inicie com `npm start`. A origem padrão do servidor local é [localhost:3000](http://localhost:3000). O ambiente local não exige banco. Para desenvolvimento use `npm run dev`.

A variável SITE_URL deve estar ausente em desenvolvimento. Com a origem pública confirmada, defini-la no ambiente de build e reconstruir. Sem ela o robots bloqueia rastreamento e o sitemap não lista rotas. Telas temporárias continuam com noindex.

Antes de liberar, revisar autorizações no inventário, conferir o fluxo de 404 e otimização de imagens no servidor real, executar o CI e medir Lighthouse em produção local. O acervo funciona sem banco ou credenciais externas.

## GitHub Pages

A branch de publicação do repositório B1T3I/b1t3i.github.io é `test`. O fluxo [pages.yml](../.github/workflows/pages.yml) gera o conteúdo de `out/` em Node 24 e publica pelo ambiente github-pages. O endereço é [b1t3i.github.io](https://b1t3i.github.io/). O código-fonte, relatórios locais e credenciais não entram no artefato do site.

Só o build com GITHUB_PAGES=true usa exportação estática, barras finais e imagens locais sem o otimizador de servidor. Para reproduzir no PowerShell:

```powershell
$env:GITHUB_PAGES='true'
$env:SITE_URL='https://b1t3i.github.io'
npm.cmd run build:pages
Remove-Item Env:GITHUB_PAGES,Env:SITE_URL
```

O script pages.mjs cria os nomes de segmentos esperados pelo navegador quando o Windows exporta subpastas. Para testar a exportação, sirva out por HTTP. Para usar npm start, faça um novo build sem GITHUB_PAGES. A versão acadêmica permanece no histórico em 18bc417.

## Etapa 03 · servidor com PostgreSQL

O fluxo Pages permanece em CS_DATA_SOURCE=local. Nunca enviar .env, cluster, credenciais ou artefatos de auditoria. A origem database requer servidor Node e acesso privado ao banco durante o build e a execução. Seguir [DATABASE](DATABASE.md), separar pool da aplicação e conexão de migração, conferir o destino e validar o papel de aplicação. Não executar o seed de desenvolvimento em produção. Antes de qualquer mudança de ambiente, testar backup e restauração. Esta etapa não publicou uma nova versão.
