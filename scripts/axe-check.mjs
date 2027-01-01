// Acessibilidade com axe-core no Chromium real (A84): tela inicial e
// resultado do cruzamento, nos 3 viewports. Reprova violação
// critical/serious, nenhuma regra desligada.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { abrirNavegador, URL_BASE, VIEWPORTS } from "./navegador.mjs";

const require = createRequire(import.meta.url);
const fonteAxe = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const navegador = await abrirNavegador();
const graves = [];
try {
  for (const viewport of VIEWPORTS) {
    for (const rotulo of ["inicial", "resultado"]) {
      const contexto = await navegador.newContext({ viewport, bypassCSP: true });
      const pagina = await contexto.newPage();
      await pagina.goto(URL_BASE, { waitUntil: "networkidle" });
      if (rotulo === "resultado") {
        await pagina.click('button[type="submit"]');
        await pagina.waitForSelector("#resultado table");
      }
      await pagina.addScriptTag({ content: fonteAxe });
      const resultado = await pagina.evaluate(async () =>
        window.axe.run(document, { resultTypes: ["violations"] }));
      for (const v of resultado.violations) {
        if (["critical", "serious"].includes(v.impact)) {
          graves.push(viewport.nome + "/" + rotulo + ": " + v.id + " (" + v.impact + ") " + v.help);
        }
      }
      await contexto.close();
    }
  }
} finally {
  await navegador.close();
}
if (graves.length) {
  console.error("FALHOU axe: " + graves.length + " violação(ões) critical/serious:");
  for (const g of graves) console.error("- " + g);
  process.exit(1);
}
console.log("axe OK: 0 violações critical/serious em desktop, tablet e mobile.");
