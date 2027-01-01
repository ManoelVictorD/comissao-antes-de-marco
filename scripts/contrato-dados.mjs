// Contrato de dados executável (A132): forma, volume e domínio de
// data/fonte.json. Se a fonte mudar de forma, o CI reprova alto em vez
// de a calculadora apresentar número sem lastro. Relatório em
// reports/contrato-dados.json.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const fonte = JSON.parse(readFileSync("data/fonte.json", "utf8"));
const problemas = [];
const camposTexto = ["projeto", "tipo", "dor", "atualizado_em", "valido_ate", "recorte"];
for (const campo of camposTexto) {
  if (typeof fonte[campo] !== "string" || fonte[campo].length < 3) {
    problemas.push("campo " + campo + " ausente ou curto demais");
  }
}
if (fonte.projeto !== "comissao-antes-de-marco") problemas.push("projeto divergente do repo");
if (!/^\d{4}-\d{2}-\d{2}$/.test(fonte.atualizado_em ?? "")) problemas.push("atualizado_em fora do formato AAAA-MM-DD");
if (!/^\d{4}-\d{2}-\d{2}$/.test(fonte.valido_ate ?? "")) problemas.push("valido_ate fora do formato AAAA-MM-DD");
if (fonte.valido_ate <= fonte.atualizado_em) problemas.push("validade não é posterior à atualização");
if (!fonte.dor.includes("01/03/2027")) problemas.push("dor sem a data da virada declarada");
if (typeof fonte.linha_panel !== "number") problemas.push("linha_panel precisa ser número");
const relatorio = { arquivo: "data/fonte.json", campos: Object.keys(fonte).length,
  atualizado_em: fonte.atualizado_em, valido_ate: fonte.valido_ate,
  problemas, conferido_em: new Date().toISOString() };
mkdirSync("reports", { recursive: true });
writeFileSync("reports/contrato-dados.json", JSON.stringify(relatorio, null, 2));
if (problemas.length) {
  console.error("contrato de dados reprovado:\n" + problemas.join("\n"));
  process.exit(1);
}
console.log("contrato de dados OK: forma, domínio e datas de data/fonte.json conferidos.");
