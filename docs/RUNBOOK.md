# Runbook de operação: comissao-antes-de-marco

Calculadora PWA estática da virada de CBS e IBS em 01/03/2027,
publicada no GitHub Pages a partir da branch main. Quem opera é o dono
do repositório; não há servidor próprio, banco nem conta de usuário.

## Subida e publicação

A subida é o push para a main: o workflow Deploy Pages roda
`npm run build`, que monta `dist/` com index, `src/`, `data/`, `sw.js`
e `.well-known/security.txt`, e publica com include-hidden-files para
o security.txt não sumir do artefato. Antes de subir, rode localmente
`npm test`, `npm run test:coverage`, `npm run lint`,
`npm run typecheck` e `npm run links`. Publicação manual de emergência:
Actions, Deploy Pages, Run workflow na main.

## Saúde e sinais

Saúde é o uptime.yml de hora em hora conferindo a página, o núcleo
`src/core.js` com a data 2027-03-01 e o security.txt ao vivo, mais o
CI verde no HEAD e o frescor de `data/fonte.json` válido até
2027-01-30. Sinal de alerta: issue automática de monitoramento, CI
vermelho em qualidade ou gate-visual, e o workflow de frescor
reprovando quando a validade vencer. Disponibilidade esperada é a do
GitHub Pages; não há SLO próprio além do monitoramento horário.

## Diagnóstico de incidente

Página fora do ar: confira o último run do Deploy Pages e o status do
GitHub Pages antes de mexer no código. Calculadora abre mas não
analisa: abra o console do navegador, a tela foi feita para console
silencioso, qualquer mensagem é defeito e o console-check reproduz.
Fonte não carrega: o aviso de degradação aparece na tela e a regra
local continua; confira `data/fonte.json` no Pages e o contrato com
`npm run contrato-dados`. Resultado errado: reproduza com
`node --test tests/core.test.mjs` e confira a virada em `src/core.js`.

## Rollback

Rollback é republicar o commit anterior bom: identifique o último HEAD
com CI verde, reverta o commit defeituoso com um novo commit de
reversão na main e deixe o Deploy Pages republicar. Nunca force push
na main protegida. Depois do rollback, confirme no ar o título, o
núcleo e o security.txt, e rode o uptime manualmente por
workflow_dispatch. O drill é esse mesmo caminho exercitado em
incidente real ou em revisão trimestral do runbook.

## Escalação e contatos

Escalação é o dono do repositório, Manoel Victor Duarte, pelo canal do
SECURITY.md e do security.txt publicado. Falha de segurança relatada
por pesquisador entra pelo reporte privado do GitHub. Se o problema
for da plataforma, a escalação é o status do GitHub e a espera da
recuperação, sem contorno que quebre a CSP ou a regra local.
