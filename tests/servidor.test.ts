import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let servidor: Server;
let base = "";

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  if (typeof endereco === "object" && endereco) base = `http://127.0.0.1:${endereco.port}`;
});

after(() => servidor.close());

test("health, demo e página", async () => {
  const health = await (await fetch(`${base}/api/health`)).json() as
    { ok: boolean; agente: string; porta: number };
  assert.deepEqual(health, { ok: true, agente: "ara562", porta: 5620 });
  const demo = await (await fetch(`${base}/api/demo`)).json() as { totalDoacoes: number };
  assert.equal(demo.totalDoacoes, 5690);
  const pagina = await (await fetch(`${base}/`)).text();
  assert.match(pagina, /mural/);
});

test("POST analisar e erro 400", async () => {
  const ok = await fetch(`${base}/api/analisar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dados: {
      eventos: [], voluntarios: [],
      doacoes: [{ campanha: "missões", valor: 100, data: "2026-12-14", doador: "Ana" }],
    } }),
  });
  const resumo = await ok.json() as { totalDoacoes: number };
  assert.equal(resumo.totalDoacoes, 100);
  const ruim = await fetch(`${base}/api/analisar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{quebrado",
  });
  assert.equal(ruim.status, 400);
});
