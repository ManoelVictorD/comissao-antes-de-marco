// Injeção de falha de rede (A132): simula latência acima do limite,
// corte de conexão e erro HTTP na leitura da fonte, provando retry
// com limite e degradação visível sem travar a calculadora.
import { test } from "node:test";
import assert from "node:assert/strict";
import { buscarFonte } from "../src/rede.js";

test("simula corte: fetch rejeitando degrada com aviso e retry limitado", async () => {
  let chamadas = 0;
  const r = await buscarFonte(async () => { chamadas++; throw new Error("corte"); },
    "data/fonte.json", { tentativas: 2, limiteMs: 50 });
  assert.equal(r.ok, false);
  assert.equal(chamadas, 2);
  assert.match(r.aviso, /regra local/);
});

test("simula latência: resposta lenta estoura o limite e degrada", async () => {
  const lento = (url, opcoes) => new Promise((resolve, reject) => {
    const t = setTimeout(() => resolve({ ok: true, json: async () => ({}) }), 500);
    opcoes.signal.addEventListener("abort", () => {
      clearTimeout(t);
      const e = new Error("abortado"); e.name = "AbortError"; reject(e);
    });
  });
  const r = await buscarFonte(lento, "data/fonte.json", { tentativas: 1, limiteMs: 30 });
  assert.equal(r.ok, false);
  assert.match(r.aviso, /AbortError/);
});

test("erro HTTP na primeira tentativa e sucesso na segunda", async () => {
  let chamadas = 0;
  const instavel = async () => {
    chamadas++;
    if (chamadas === 1) return { ok: false, status: 503, json: async () => ({}) };
    return { ok: true, status: 200, json: async () => ({ valido_ate: "2027-01-30" }) };
  };
  const r = await buscarFonte(instavel, "data/fonte.json", { tentativas: 2, limiteMs: 100 });
  assert.equal(r.ok, true);
  assert.equal(r.tentativas, 2);
  assert.equal(r.dados.valido_ate, "2027-01-30");
});

test("sucesso de primeira com opções padrão", async () => {
  const r = await buscarFonte(async () => (
    { ok: true, status: 200, json: async () => ({ projeto: "comissao-antes-de-marco" }) }));
  assert.equal(r.ok, true);
  assert.equal(r.tentativas, 1);
});
