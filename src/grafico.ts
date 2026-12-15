import { analisar, brl } from "./comunidade.ts";
import { comunidadeDemo } from "./demo.ts";

// Gráfico determinístico gerado pelo próprio código: doações por campanha
// e turnos de voluntários por função, da demo.
export function graficoSVG(): string {
  const r = analisar(comunidadeDemo());
  const maiorCamp = Math.max(...r.campanhas.map((c) => c.total), 1);
  const maiorFuncao = Math.max(...r.porFuncao.map((f) => f.total), 1);
  const partes: string[] = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="820" height="460" viewBox="0 0 820 460" role="img" aria-label="Doações e escala da demo do ARA 562">',
    '<rect width="820" height="460" fill="#fcf8ee"/>',
    '<text x="40" y="48" font-family="Georgia,serif" font-size="26" fill="#3e2c1e">ARA 562 — Igrejas &amp; Comunidades</text>',
    '<text x="40" y="74" font-family="Georgia,serif" font-size="14" fill="#8c7054">Doações registradas por campanha · dados fictícios da demo</text>',
  ];
  let y = 104;
  for (const c of r.campanhas) {
    const largura = Math.round((c.total / maiorCamp) * 380);
    partes.push(`<text x="40" y="${y + 14}" font-family="Georgia,serif" font-size="15" fill="#3e2c1e">${c.campanha}</text>`);
    partes.push(`<rect x="260" y="${y}" width="380" height="16" rx="4" fill="#e9dbc0"/>`);
    partes.push(`<rect x="260" y="${y}" width="${largura}" height="16" rx="4" fill="#963c5a"/>`);
    partes.push(`<text x="655" y="${y + 14}" font-family="Georgia,serif" font-size="13" fill="#3e2c1e">${brl(c.total)}</text>`);
    y += 36;
  }
  y += 14;
  partes.push(`<text x="40" y="${y}" font-family="Georgia,serif" font-size="17" fill="#3e2c1e">Turnos de voluntários por função</text>`);
  y += 14;
  for (const f of r.porFuncao) {
    const largura = Math.round((f.total / maiorFuncao) * 380);
    partes.push(`<text x="40" y="${y + 14}" font-family="Georgia,serif" font-size="15" fill="#3e2c1e">${f.funcao}</text>`);
    partes.push(`<rect x="260" y="${y}" width="380" height="16" rx="8" fill="#e9dbc0"/>`);
    partes.push(`<rect x="260" y="${y}" width="${largura}" height="16" rx="8" fill="#b07d2b"/>`);
    partes.push(`<text x="655" y="${y + 14}" font-family="Georgia,serif" font-size="13" fill="#3e2c1e">${f.total}</text>`);
    y += 36;
  }
  partes.push('<text x="40" y="440" font-family="Georgia,serif" font-size="12" fill="#8c7054">Gráfico gerado pelo próprio ARA 562 (comando grafico).</text>');
  partes.push("</svg>");
  return partes.join("\n") + "\n";
}
