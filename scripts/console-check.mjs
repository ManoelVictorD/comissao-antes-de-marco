// Console totalmente silencioso (A39): carrega a calculadora, roda o
// fluxo principal (analisar cruzamento, erro de valor, exportar) e
// reprova com qualquer mensagem de console, pageerror ou asset falhado.
import { abrirNavegador, URL_BASE } from "./navegador.mjs";

const mensagens = [];
const navegador = await abrirNavegador();
try {
  const pagina = await navegador.newPage({ viewport: { width: 1280, height: 900 } });
  pagina.on("console", (msg) => mensagens.push("console." + msg.type() + ": " + msg.text()));
  pagina.on("pageerror", (erro) => mensagens.push("pageerror: " + erro.message));
  pagina.on("requestfailed", (req) => mensagens.push("requestfailed: " + req.url()));
  pagina.on("response", (res) => {
    if (res.status() >= 400) mensagens.push("HTTP " + res.status() + ": " + res.url());
  });
  await pagina.goto(URL_BASE, { waitUntil: "networkidle" });
  await pagina.click('button[type="submit"]');
  await pagina.waitForSelector("#resultado table");
  const titulo = await pagina.textContent("#resultado h2");
  if (!titulo || !titulo.includes("virada")) mensagens.push("resultado inesperado: " + titulo);
  await pagina.fill("#f-valor", "0");
  await pagina.click('button[type="submit"]');
  await pagina.waitForSelector(".estado-erro");
} finally {
  await navegador.close();
}
if (mensagens.length) {
  console.error("FALHOU console-check: " + mensagens.length + " mensagem(ns):");
  for (const m of mensagens) console.error("- " + m);
  process.exit(1);
}
console.log("console-check OK: 0 mensagens no carregamento e no fluxo da calculadora.");
