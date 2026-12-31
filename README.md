# Comissão antes de março

Calculadora PWA que mostra o que muda quando a comissão e fechada antes de março de 2027 e recebida depois, com clausulas para combinar por escrito.

![CI](https://github.com/ManoelVictorD/comissão-antes-de-março/actions/workflows/ci.yml/badge.svg)

## Dor que resolve

Cobranca de CBS e IBS adiada para 01/03/2027, com acordo homologado no STF em 21/12/2026 e orientação RFB e CGIBS de 24/12/2026 mantendo destaque de teste; comissão fechada em janeiro e fevereiro e recebida depois de março fica sem regra combinada (nota do painel).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/comissão-antes-de-março/ ou rode localmente:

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
