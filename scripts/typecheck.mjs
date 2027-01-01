// Typecheck da calculadora sem TypeScript: sintaxe de todo JS/MJS
// conferida pelo próprio Node e todo JSON do repo parseado. Arquivo
// quebrado reprova aqui, não na mão de quem usa.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

let erros = 0;
function anda(dir) {
  for (const nome of readdirSync(dir)) {
    if (["node_modules", "dist", ".git", "reports"].includes(nome)) continue;
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) { anda(caminho); continue; }
    if (/\.(js|mjs)$/.test(nome)) {
      const r = spawnSync(process.execPath, ["--check", caminho], { encoding: "utf8" });
      if (r.status !== 0) { console.error("sintaxe quebrada em " + caminho + "\n" + r.stderr); erros++; }
    } else if (/\.json$/.test(nome) && nome !== "package-lock.json") {
      try { JSON.parse(readFileSync(caminho, "utf8")); }
      catch (e) { console.error("JSON inválido em " + caminho + ": " + e.message); erros++; }
    }
  }
}
anda(".");
if (erros) process.exit(1);
console.log("typecheck OK: sintaxe JS e JSON do repo íntegros.");
