# Verificação da versão 0.1.0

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

No ambiente original, consulte o estado com `git --git-dir=work/repository --work-tree=. status`. Em um clone do bundle use Git normalmente.
