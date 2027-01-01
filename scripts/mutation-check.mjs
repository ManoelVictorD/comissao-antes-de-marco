// Mutação dirigida real (A83): aplica cada mutante declarado em
// scripts/mutation.json numa cópia temporária do núcleo e roda a
// suíte contra ela. Mutante que sobrevive reprova: a suíte não
// protege a regra da virada. Break de 100% em mutation.json.
import { readFileSync, writeFileSync, mkdtempSync, cpSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const cfg = JSON.parse(readFileSync("scripts/mutation.json", "utf8"));
const original = readFileSync("src/core.js", "utf8");
let mortos = 0;
for (const mutante of cfg.mutantes) {
  if (!original.includes(mutante.de)) {
    console.error("ponto de mutação não encontrado: " + mutante.nome);
    process.exit(1);
  }
  const destino = mkdtempSync(join(tmpdir(), "mutacao-comissao-"));
  cpSync("src", join(destino, "src"), { recursive: true });
  cpSync("tests", join(destino, "tests"), { recursive: true });
  writeFileSync(join(destino, "src/core.js"),
    original.replace(mutante.de, mutante.para));
  const r = spawnSync(process.execPath,
    ["--test", "tests/core.test.mjs", "tests/antecipatorios.test.mjs"],
    { cwd: destino, encoding: "utf8", timeout: 120000 });
  if (r.status === 0) {
    console.error("mutante sobreviveu: " + mutante.nome);
    process.exit(1);
  }
  mortos++;
  console.log("mutante morto: " + mutante.nome);
}
const score = Math.round(100 * mortos / cfg.mutantes.length);
console.log("mutação OK: score " + score + "% com break " + cfg.thresholds.break + "%");
if (score < cfg.thresholds.break) process.exit(1);
