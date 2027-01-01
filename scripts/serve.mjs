// Servidor estático mínimo para os gates visuais servirem a calculadora
// como o Pages serve: arquivos da raiz, sem reescrita.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const tipos = { ".html": "text/html; charset=utf-8", ".css": "text/css",
  ".js": "text/javascript", ".json": "application/json",
  ".webmanifest": "application/manifest+json", ".txt": "text/plain",
  ".xml": "application/xml", ".png": "image/png" };
const porta = Number(process.env.PORT ?? 4173);
createServer(async (req, res) => {
  try {
    let caminho = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (caminho.endsWith("/")) caminho += "index.html";
    const arquivo = normalize(join(process.cwd(), caminho));
    if (!arquivo.startsWith(process.cwd())) throw new Error("fora da raiz");
    const corpo = await readFile(arquivo);
    res.writeHead(200, { "content-type": tipos[extname(arquivo)] ?? "application/octet-stream" });
    res.end(corpo);
  } catch {
    res.writeHead(404); res.end("nao encontrado");
  }
}).listen(porta, "127.0.0.1", () => console.log("servindo em http://127.0.0.1:" + porta + "/"));
