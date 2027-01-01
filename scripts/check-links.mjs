// Integridade de links da vitrine (A174): toda referência interna do
// index.html e todo link relativo do README precisam resolver para
// arquivo existente. A fixture de link quebrado no fim prova que o
// detector reprova de verdade, não só aprova.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";

export function linksQuebrados(textoHtml, textoMd, existe) {
  const quebrados = [];
  for (const m of textoHtml.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const alvo = m[1];
    if (/^(https?:|mailto:|data:)/.test(alvo)) continue;
    if (!existe(alvo)) quebrados.push("index.html -> " + alvo);
  }
  for (const m of textoMd.matchAll(/\]\(([^)\s]+)\)/g)) {
    const alvo = m[1].split("#")[0];
    if (!alvo || /^(https?:|mailto:|data:)/.test(alvo)) continue;
    if (!existe(alvo)) quebrados.push("README.md -> " + alvo);
  }
  return quebrados;
}

const existe = (alvo) => existsSync(join(process.cwd(), alvo)) ||
  (!/\.[a-z0-9]+$/i.test(alvo) && existsSync(join(process.cwd(), dirname(alvo))));
const quebrados = linksQuebrados(
  readFileSync("index.html", "utf8"), readFileSync("README.md", "utf8"), existe);
if (quebrados.length) {
  console.error("links quebrados:\n" + quebrados.join("\n"));
  process.exit(1);
}
// Fixture: o detector precisa pegar link quebrado plantado.
const fixture = linksQuebrados('<a href="nao-existe-xyz.html">x</a>',
  "[x](pasta-fantasma/arquivo.md)", existe);
if (fixture.length !== 2) {
  console.error("fixture de link quebrado não foi detectada: " + fixture.length);
  process.exit(1);
}
console.log("check-links OK: referências internas íntegras e fixture quebrada detectada.");
