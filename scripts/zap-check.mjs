// Gate do ZAP baseline (A43): reprova se o relatório tiver alerta
// HIGH, mesmo que o action-baseline já tenha falhado. Uso:
// node scripts/zap-check.mjs report_json.json
import { readFileSync } from "node:fs";

const caminho = process.argv[2] ?? "report_json.json";
const relatorio = JSON.parse(readFileSync(caminho, "utf8"));
const altos = [];
for (const site of relatorio.site ?? []) {
  for (const alerta of site.alerts ?? []) {
    if (String(alerta.riskcode) === "3" || /high/i.test(alerta.riskdesc ?? "")) {
      altos.push(alerta.alert ?? alerta.name ?? "alerta sem nome");
    }
  }
}
if (altos.length) {
  console.error("ZAP reprovou com " + altos.length + " alerta(s) HIGH: " + altos.join("; "));
  process.exit(1);
}
console.log("zap-check OK: nenhum alerta HIGH no baseline.");
