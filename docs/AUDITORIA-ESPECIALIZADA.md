# Auditoria especializada: comissao-antes-de-marco

Auditoria de 31/12/2026 sobre a calculadora que mostra o que muda
quando a comissão é fechada antes de 01/03/2027 e recebida depois.
Artefato na árvore do HEAD, com CI verde no mesmo HEAD como prova
conjunta. Cada auditor registra veredito e evidência da disciplina.

- AUD-01 design e personalidade: PASSA. Direção de arte própria de trilha de papel quente, paleta #fdf6ec, #b3541e e #2f5d3a com 6 tokens em src/styles.css, tipografia Verdana e assinatura de layout de formulário em coluna única com faixa diagonal no topo, comparada com os vizinhos do lote sem gêmeo de arquétipo; folha de contato são os screenshots tests/visual/resultado-desktop.png, resultado-tablet.png e resultado-mobile.png olhados nesta passada.
- AUD-02 layout visual: PASSA. Screenshots desktop 1440x900, tablet 768x1024 e mobile 390x844 olhados com rubrica: zero overflow horizontal medido, zero sobreposição, nenhum corte de texto, campos e botões dentro do card; baselines versionadas em tests/visual e regressão visual reprovando acima de 2% no CI.
- AUD-03 UX e navegação: PASSA. Percurso exercido nos 3 viewports: estado vazio com próxima ação, analisar o cruzamento, erro de valor zero com recuperação e novo cálculo; foco visível, alvos de toque de 48px e fluxo sem depender só de rolagem genérica.
- AUD-04 acessibilidade e performance: PASSA. Axe-core com 0 violações em desktop, tablet e mobile na tela de resultado, contraste conferido nos tokens, bloco forced-colors para cores do sistema e budget gzip medido de 5073 de 120000 bytes.
- AUD-05 front-end e código: PASSA. Console silencioso provado por scripts/console-check.mjs escutando console e pageerror no fluxo, sem HTML montado com dado externo, módulos curtos sem monolito, estados e dados extremos cobertos por fuzz de 3000 entradas e lint mais typecheck no CI.
- AUD-06 back-end, dados e segurança: PASSA. Sem servidor nem conta; a superfície de dados é data/fonte.json com contrato executável, frescor até 2027-01-30, injeção de falha de rede com retry limitado e degradação visível, CSP restrita, CodeQL, gitleaks, TruffleHog e canário A49 plantado sem acesso.
- AUD-07 full-stack e contratos: N/A por superfície inexistente, sem integração front-back neste produto estático local; o contrato que existe, o de dados da fonte, está no AUD-06.
- AUD-08 arsenal aplicado: PASSA. Cadeia referência, decisão e evidência em docs/ARSENAL-APLICADO.md: workbox sustentou o service worker da casca, lobe-ui os componentes legíveis com foco visível e playwright o gate visual em navegador real.
- AUD-09 cético independente: PASSA. Tentativas de refutação registradas nesta passada: screenshot inicial saiu com acentuação errada e media query quebrada com acento no CSS, ambos corrigidos e re-screenshotados; fixture de link quebrado provou o detector de links; 3 mutantes do núcleo morreram na suíte; segunda verificação de overflow e console nos 3 viewports sem mensagem alguma.
