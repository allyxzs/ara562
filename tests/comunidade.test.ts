import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, brl } from "../src/comunidade.ts";
import { comunidadeDemo, rodarDemo } from "../src/demo.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo determinística e conferida", () => {
  assert.equal(rodarDemo(), rodarDemo());
  const r = analisar(comunidadeDemo());
  assert.equal(r.proximosEventos.length, 4);
  assert.equal(r.proximosEventos[0].titulo, "Culto de quarta");
  assert.equal(r.escala.length, 8);
  assert.equal(r.voluntariosUnicos, 7);
  assert.equal(r.totalDoacoes, 5690);
  assert.equal(r.campanhas[0].campanha, "campanha do telhado");
  assert.equal(r.campanhas[0].total, 3250);
  assert.equal(r.campanhas[0].percentual, 57.1);
  assert.match(rodarDemo(), /R\$ 5\.690,00/);
});

test("por função ordenado", () => {
  const r = analisar(comunidadeDemo());
  const recepcao = r.porFuncao.find((f) => f.funcao === "recepção");
  assert.equal(recepcao?.total, 2);
  assert.ok(r.porFuncao[0].total >= r.porFuncao[r.porFuncao.length - 1].total);
});

test("erros de data e valor", () => {
  const c = comunidadeDemo();
  c.doacoes[0].valor = -10;
  assert.throws(() => analisar(c), /negativo/);
  const c2 = comunidadeDemo();
  c2.eventos[0].data = "domingo";
  assert.throws(() => analisar(c2), /data inválida/);
});

test("brl e gráfico determinístico", () => {
  assert.equal(brl(3250), "R$ 3.250,00");
  assert.equal(graficoSVG(), graficoSVG());
  assert.match(graficoSVG(), /campanha do telhado/);
});
