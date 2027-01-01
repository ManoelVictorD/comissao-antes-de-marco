# Matriz de testes da calculadora de comissão (A65)

| Camada | Evidência executável |
|---|---|
| Unidade do núcleo | `npm test`, tests/core.test.mjs, virada 2027-03-01 |
| Antecipatórios | tests/antecipatorios.test.mjs: metamórfico, golden e combinatorial pairwise |
| Cobertura | `npm run test:coverage`, thresholds linhas 95, branches 90, funções 95 sobre src/core.js e src/rede.js, medido 100/97/100 em 31/12/2026 |
| Mutação | `npm run mutation`, 3 mutantes dirigidos em scripts/mutation.json, break 100, também agendado em mutacao.yml |
| Fuzz | `npm run fuzz`, 3000 entradas hostis sem quebrar o contrato |
| Falha de rede | tests/falha-rede.test.mjs: latência, corte e erro HTTP com retry limitado e degradação visível |
| Contrato de dados | `npm run contrato-dados` sobre data/fonte.json, relatório em reports/contrato-dados.json |
| Lint e tipos | `npm run lint` e `npm run typecheck` |
| Frescor | `npm run check:frescor`, validade 2027-01-30 |
| Performance | `npm run perf-budget`, teto gzip declarado |
| Links | `npm run links`, scripts/check-links.mjs com fixture de link quebrado |
| Design | `npm run design-lint`, tokens e paleta conferidos |
| Console zero | `npm run console-check`, escuta console e pageerror no fluxo |
| Acessibilidade | `npm run axe-check`, axe-core sem critical/serious em 3 viewports |
| Regressão visual | `npm run visual-regression`, baselines em tests/visual, desktop 1440, tablet 768, mobile 390 |
| Estados de UI | vazio, carregando e erro conferidos no gate visual |
| SAST e segredos | CodeQL, gitleaks e TruffleHog nos workflows |
| Dependências e SBOM | npm audit, Socket Firewall, Dependabot e SBOM CycloneDX |
| DAST | ZAP baseline agendado contra o Pages, fail_action true |
| Uptime | uptime.yml de hora em hora sobre página, núcleo e security.txt |
| Carga de servidor próprio | N/A por superfície inexistente: produto estático local, sem servidor |
| Hardware físico e HIL | N/A por superfície inexistente: sem aparelho nem firmware |
| Conta, sessão e banco | N/A por superfície inexistente: sem login e sem dado pessoal |
