import {test} from "node:test"; import assert from "node:assert/strict";

import {VIRADA,fase,analisar} from "../src/core.js";
test("virada declarada",()=>assert.equal(VIRADA,"2027-03-01"));
test("fases",()=>{assert.equal(fase("2027-02-28"),"antes"); assert.equal(fase("2027-03-01"),"depois");});
test("cruzamento sem clausula e risco",()=>assert.equal(analisar({valor:1000,alíquota:10,fechamento:"2027-01-10",recebimento:"2027-03-10",clausula:"não"}).nível,"risco"));
test("cruzamento com clausula e atenção",()=>assert.equal(analisar({valor:1000,alíquota:10,fechamento:"2027-01-10",recebimento:"2027-03-10",clausula:"sim"}).nível,"atenção"));
test("sem cruzamento ok e conta certa",()=>{const r=analisar({valor:1000,alíquota:10,fechamento:"2027-04-01",recebimento:"2027-04-20",clausula:"não"}); assert.equal(r.nível,"ok"); assert.match(r.itens[3].valor,/900/);});
test("extremo não quebra",()=>assert.ok(analisar({valor:-1,alíquota:999}).título));
