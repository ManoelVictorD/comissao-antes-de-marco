# Especialistas: comissao-antes-de-marco

Vereditos por departamento (A110) sobre a calculadora da virada de
01/03/2027, amarrados ao HEAD pela árvore do commit e pelo CI verde.
Cadeia referência, decisão e evidência do arsenal em
`docs/ARSENAL-APLICADO.md`. Revisão de 31/12/2026.

| Departamento | Veredito | Evidência neste produto |
|---|---|---|
| ESP-01 Produto e requisitos | PASSA | Dor nomeada da comissão que cruza a virada, critério testável em tests/core.test.mjs e cláusula sugerida como saída |
| ESP-02 Arquitetura | PASSA | Núcleo puro em src/core.js, borda de rede em src/rede.js e tela em src/app.js, sem monolito |
| ESP-03 UX e design | PASSA | Uma ideia por tela, estados vazio, carregando e erro com recuperação, microcopy pt-BR conferida no screenshot |
| ESP-04 Front-end | PASSA | HTML semântico, CSP restrita, manifest PWA, robots e sitemap, zero HTML montado com dado externo |
| ESP-05 Back-end e API | N/A | Superfície inexistente: sem servidor, sem API e sem conta; a única leitura é data/fonte.json estático |
| ESP-06 Dados e BI | PASSA | Fonte versionada com validade, contrato de dados executável e número sem fonte como não publicado |
| ESP-07 Mobile e PWA | PASSA | Mobile 390 conferido no gate visual, manifest standalone e service worker da casca |
| ESP-08 Desktop | N/A | Superfície inexistente: sem aplicativo desktop nem Electron neste produto |
| ESP-09 IoT e embarcado | N/A | Superfície inexistente: sem aparelho, firmware ou sensor |
| ESP-10 Cloud, DevOps e SRE | PASSA | Pages por workflow, uptime horário, runbook de subida, saúde, diagnóstico, rollback e escalação |
| ESP-11 Segurança ofensiva | PASSA | ZAP baseline agendado contra o site ao vivo com fail_action true e gate de alerta HIGH |
| ESP-12 Defensiva e AppSec | PASSA | CodeQL, gitleaks, TruffleHog, pre-commit, secret scanning e push protection |
| ESP-13 Privacidade, LGPD e governança de IA Aplicada | PASSA | Zero coleta, histórico só local apagável, sem IA decidindo pela pessoa, ferramenta educativa declarada |
| ESP-14 QA em todas as camadas | PASSA | Matriz A65 em docs/MATRIZ-TESTES.md com unidade, antecipatórios, mutação, fuzz, axe, visual e console |
| ESP-15 Performance | PASSA | Orçamento gzip medido de 5073 de 120000 bytes em scripts/perf-budget.mjs |
| ESP-16 Acessibilidade | PASSA | Axe sem violações em 3 viewports, foco visível, rótulos ligados e bloco forced-colors no CSS |
| ESP-17 Código limpo | PASSA | Lint e typecheck reprovando no CI, módulos curtos e sem TODO órfão |
| ESP-18 Documentação e DX | PASSA | README com dor, uso, fonte e frescor; metodologia, design e matriz versionados |
| ESP-19 Release e supply chain | PASSA | Actions fixadas por SHA com actions.lock, Dependabot npm e actions, Socket, SBOM CycloneDX |
| ESP-20 Observabilidade e incidente | PASSA | Uptime com issue de alerta, INCIDENT-RESPONSE.md e runbook específico exercitável |
| ESP-21 Dados, ML e IA Aplicada | N/A | Superfície inexistente: sem modelo, sem ML e sem inferência; regra determinística testável |
