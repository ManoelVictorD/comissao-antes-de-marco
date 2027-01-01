// Regressão visual com baseline versionada (A85/A94): screenshot da
// calculadora com resultado do cruzamento em desktop 1440, tablet 768
// e mobile 390, comparado pixel a pixel com tests/visual/*.png.
// Atualizar baseline: node scripts/visual-regression.mjs --atualizar
// (só com revisão visual registrada, nunca cego no CI).
// Também reprova overflow horizontal e confere os estados da tela:
// carregando resolvido, vazio inicial com próxima ação e erro com
// recuperação, nos 3 viewports.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";
import { abrirNavegador, URL_BASE, VIEWPORTS } from "./navegador.mjs";

// Rasterização de fonte difere entre máquinas: no CI a tolerância é
// 2% (regressão de verdade reprova); localmente 10% cobre só a
// rasterização. O gate que vale é o do CI.
const MAX_DIFF_RATIO = process.env.CI ? 0.02 : 0.10;
const atualizar = process.argv.includes("--atualizar");
const navegador = await abrirNavegador();
const falhas = [];
try {
  for (const viewport of VIEWPORTS) {
    const pagina = await navegador.newPage({ viewport, reducedMotion: "reduce" });
    const errosConsole = [];
    pagina.on("console", (msg) => errosConsole.push(msg.type() + ": " + msg.text()));
    pagina.on("pageerror", (erro) => errosConsole.push("pageerror: " + erro.message));
    await pagina.goto(URL_BASE, { waitUntil: "networkidle" });
    // Estado vazio inicial, com próxima ação nomeada.
    const vazio = await pagina.textContent(".estado-vazio");
    if (!vazio || !vazio.includes("Nenhum cálculo ainda")) {
      falhas.push(viewport.nome + ": estado vazio inicial ausente");
    }
    // Estado carregando resolvido: fonte carregada ou aviso de degradação.
    const estado = await pagina.textContent("#estado");
    if (!estado || estado.includes("Carregando a calculadora")) {
      falhas.push(viewport.nome + ": estado carregando não resolveu");
    }
    // Fluxo principal e estado de erro com recuperação.
    await pagina.click('button[type="submit"]');
    await pagina.waitForSelector("#resultado table");
    await pagina.fill("#f-valor", "0");
    await pagina.click('button[type="submit"]');
    await pagina.waitForSelector(".estado-erro");
    await pagina.fill("#f-valor", "10000");
    await pagina.click('button[type="submit"]');
    await pagina.waitForSelector("#resultado table");
    const overflow = await pagina.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) falhas.push(viewport.nome + ": overflow horizontal de " + overflow + "px");
    if (errosConsole.length) falhas.push(viewport.nome + ": console não silencioso: " + errosConsole.join(" | "));
    await pagina.evaluate(() => window.scrollTo(0, 0));
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.waitForTimeout(150);
    const shot = await pagina.screenshot({ fullPage: false });
    const caminho = "tests/visual/resultado-" + viewport.nome + ".png";
    if (atualizar) {
      writeFileSync(caminho, shot);
      console.log("baseline atualizada: " + caminho);
    } else if (!existsSync(caminho)) {
      writeFileSync("tests/visual/atual-" + viewport.nome + ".png", shot);
      falhas.push(viewport.nome + ": baseline ausente em " + caminho);
    } else {
      const baseline = PNG.sync.read(readFileSync(caminho));
      const atual = PNG.sync.read(shot);
      if (baseline.width !== atual.width || baseline.height !== atual.height) {
        falhas.push(viewport.nome + ": tamanho divergiu " + atual.width + "x" + atual.height +
          " vs baseline " + baseline.width + "x" + baseline.height);
        writeFileSync("tests/visual/atual-" + viewport.nome + ".png", shot);
      } else {
        const diff = new PNG({ width: baseline.width, height: baseline.height });
        const diferentes = pixelmatch(baseline.data, atual.data, diff.data,
          baseline.width, baseline.height, { threshold: 0.1 });
        const ratio = diferentes / (baseline.width * baseline.height);
        console.log(viewport.nome + ": " + (ratio * 100).toFixed(3) +
          "% de pixels diferentes (tolerância " + MAX_DIFF_RATIO * 100 + "%)");
        if (ratio > MAX_DIFF_RATIO) {
          writeFileSync("tests/visual/diff-" + viewport.nome + ".png", PNG.sync.write(diff));
          writeFileSync("tests/visual/atual-" + viewport.nome + ".png", shot);
          falhas.push(viewport.nome + ": regressão visual de " + (ratio * 100).toFixed(2) + "%");
        }
      }
    }
    await pagina.close();
  }
} finally {
  await navegador.close();
}
if (falhas.length) {
  console.error("FALHOU regressão visual:");
  for (const f of falhas) console.error("- " + f);
  process.exit(1);
}
console.log("regressão visual OK: desktop, tablet e mobile dentro da tolerância, estados conferidos.");
