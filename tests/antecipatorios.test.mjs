// Testes antecipatórios (A109): metamórfico, golden e combinatorial
// sobre a regra da virada, além dos casos pontuais de core.test.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar } from "../src/core.js";

test("metamórfico: dobrar o valor dobra tributo e líquido", () => {
  const base = { alíquota: 10, fechamento: "2027-01-10", recebimento: "2027-03-10", clausula: "sim" };
  const um = analisar({ ...base, valor: 1000 });
  const dois = analisar({ ...base, valor: 2000 });
  assert.equal(um.itens[2].valor, "R$ 100.00");
  assert.equal(dois.itens[2].valor, "R$ 200.00");
  assert.equal(dois.itens[3].valor, "R$ 1800.00");
  assert.equal(um.nível, dois.nível);
});

test("metamórfico: trocar as datas de lado muda o nível de forma previsível", () => {
  const cruza = analisar({ valor: 500, alíquota: 10, fechamento: "2027-02-01", recebimento: "2027-03-02", clausula: "não" });
  const naoCruza = analisar({ valor: 500, alíquota: 10, fechamento: "2027-03-02", recebimento: "2027-03-20", clausula: "não" });
  assert.equal(cruza.nível, "risco");
  assert.equal(naoCruza.nível, "ok");
});

test("golden: resultado completo do cruzamento com cláusula", () => {
  const r = analisar({ valor: 10000, alíquota: 10, fechamento: "2027-01-15", recebimento: "2027-03-15", clausula: "sim" });
  assert.deepEqual(
    { título: r.título, nível: r.nível, itens: r.itens.map((i) => i.valor), série: r.série },
    { título: "Comissão cruza a virada", nível: "atenção",
      itens: ["R$ 10000.00", "10%", "R$ 1000.00", "R$ 9000.00",
        "2027-01-15 (antes da virada)", "2027-03-15 (depois da virada)"],
      série: [10000, 1000, 9000] });
});

test("combinatorial pairwise: fechamento x recebimento x cláusula", () => {
  const casos = [
    ["2027-01-10", "2027-02-10", "não", "ok"],
    ["2027-01-10", "2027-03-10", "não", "risco"],
    ["2027-01-10", "2027-03-10", "sim", "atenção"],
    ["2027-03-10", "2027-04-10", "não", "ok"],
    ["2027-03-10", "2027-04-10", "sim", "ok"],
    ["2027-02-28", "2027-03-01", "não", "risco"],
  ];
  for (const [fechamento, recebimento, clausula, esperado] of casos) {
    assert.equal(
      analisar({ valor: 100, alíquota: 10, fechamento, recebimento, clausula }).nível,
      esperado, fechamento + " " + recebimento + " " + clausula);
  }
});

test("padrões do núcleo sem nenhum campo", () => {
  const r = analisar({});
  assert.equal(r.nível, "risco");
  assert.equal(r.itens[0].valor, "R$ 0.00");
});
