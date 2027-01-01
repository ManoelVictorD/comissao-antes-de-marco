// Leitura da fonte versionada com limite de tempo, tentativas limitadas
// e degradação visível: se a rede falhar, a calculadora continua com a
// regra local e avisa, nunca trava nem inventa dado.
export async function buscarFonte(fetchImpl, url = "data/fonte.json", opcoes = {}) {
  const tentativas = opcoes.tentativas ?? 2;
  const limiteMs = opcoes.limiteMs ?? 4000;
  let ultimoErro = null;
  for (let i = 0; i < tentativas; i++) {
    try {
      const controle = new AbortController();
      const relogio = setTimeout(() => controle.abort(), limiteMs);
      try {
        const resposta = await fetchImpl(url, { signal: controle.signal });
        if (!resposta.ok) throw new Error("HTTP " + resposta.status);
        return { ok: true, dados: await resposta.json(), tentativas: i + 1 };
      } finally {
        clearTimeout(relogio);
      }
    } catch (erro) {
      ultimoErro = erro;
    }
  }
  return {
    ok: false,
    dados: null,
    tentativas,
    aviso: "Fonte não carregada agora (" + (ultimoErro ? ultimoErro.name : "erro") +
      "). A calculadora segue com a regra local da virada de 01/03/2027.",
  };
}
