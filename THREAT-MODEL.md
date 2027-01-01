# Modelo de ameaças de comissao-antes-de-marco

## Ativos
Código, dados versionados em `data/` e a confiança de quem usa a demonstração.

## Ameaças e controles
- Entrada hostil nos campos: núcleo valida, limita tamanho e nunca monta HTML com dado externo.
- Cópia indevida do repositório: canário A49 https://canarytokens.com/stuff/about/articles/j1j073r2yg7odfdoood8112ns/contact.php plantado aqui e no README, nunca acessado pela equipe.
- Segredo vazado: secret scanning, push protection e gitleaks no CI.
- Dependência comprometida: zero dependência de runtime, Actions fixadas por SHA, Dependabot semanal.
- Dado vencido apresentado como atual: frescor com validade e workflow que reprova ao vencer.
- Cybersecurity do produto: CSP restrita, sem coleta, sem conta, sem rede com dado do usuário.

## Fora do recorte
Bancada física, integração com sistema oficial e aconselhamento profissional ficam fora, declarados no README.

## Catálogo A57 a A64 aplicado a esta calculadora

| Item | Leitura para este produto | Controle ou N/A de superfície |
|---|---|---|
| A57 catálogo autoritativo | Matriz viva acima, revisada a cada mudança de regra | Este documento e o CI |
| A58 ASVS por risco | App estático sem conta: nível básico de entrada e saída | Validação no núcleo, CSP, sem HTML montado com dado externo |
| A59 LLM e agente | Sem IA, sem agente e sem MCP neste produto | N/A por superfície inexistente, declarado |
| A60 KEV e inventário | Dependências só de desenvolvimento, inventariadas no lockfile | Dependabot, npm audit, Socket e SBOM |
| A61 SLSA e proveniência | Release é o Pages a partir da main protegida | Actions fixadas por SHA e actions.lock |
| A62 cloud, K8s, IoT, mobile, desktop | Só PWA no navegador, sem nuvem própria | N/A nas demais superfícies, PWA coberta pelo gate visual |
| A63 humano e social | Risco é cláusula mal combinada, não invasão | Texto educativo com fonte e limite declarado |
| A64 detecção e resposta | Cópia indevida e queda do site precisam aparecer | Canário A49, uptime horário e INCIDENT-RESPONSE.md |

## Matriz de testes A65

A matriz de camadas deste repo vive em `docs/MATRIZ-TESTES.md` e roda
no CI: unidade, antecipatórios, cobertura, mutação, fuzz, falha de
rede, contrato de dados, links, console, axe, visual, SAST, segredos,
dependências, SBOM, Scorecard e ZAP agendado contra o site ao vivo.
