# Comissão antes de março

Calculadora PWA que mostra o que muda quando a comissão é fechada antes de março de 2027 e recebida depois, com cláusulas para combinar por escrito.

![CI](https://github.com/ManoelVictorD/comissao-antes-de-marco/actions/workflows/ci.yml/badge.svg)

## Dor que resolve

Cobranca de CBS e IBS adiada para 01/03/2027, com acordo homologado no STF em 21/12/2026 e orientação RFB e CGIBS de 24/12/2026 mantendo destaque de teste; comissão fechada em janeiro e fevereiro e recebida depois de março fica sem regra combinada (nota do painel).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/comissao-antes-de-marco/ ou rode localmente:

```bash
npm test
npm run build
```

Tipo do programa diário: Web/PWA. Tudo roda localmente, sem conta e sem enviar dado pessoal para servidor. Ferramenta educativa: não substitui orientação profissional da área.

## Fonte, recorte e frescor

Fatos, fonte e data em `data/fonte.json`, atualizado em 31/12/2026 e válido até 30/01/2027. O script `npm run check:frescor` reprova depois do vencimento. O que a fonte não pública aparece como não publicado ou null, nunca como zero inventado.

## Segurança

Veja `SECURITY.md` e `THREAT-MODEL.md`. Canário de detecção A49 plantado neste repositório: https://canarytokens.com/stuff/about/articles/j1j073r2yg7odfdoood8112ns/contact.php (não acesse; é tripwire de detecção de cópia indevida).

## Licença

MIT.

## Matriz de testes A65

Camadas exercitadas neste repo, com evidência em `docs/MATRIZ-TESTES.md`:
unidade e antecipatórios do núcleo, cobertura com threshold, mutação
dirigida, fuzz, injeção de falha de rede, contrato de dados, links,
console silencioso, axe, regressão visual em três viewports, SAST,
segredos, dependências, SBOM e DAST agendado. Camada sem superfície
neste produto estático local, como carga de servidor próprio, fica
nomeada como N/A por superfície inexistente na matriz.
