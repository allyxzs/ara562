import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

test("CLI demo, --version e analisar no exemplo", () => {
  const demo = execFileSync("node", ["src/main.ts", "demo"], { encoding: "utf-8" });
  assert.match(demo, /ARA 562/);
  const versao = execFileSync("node", ["src/main.ts", "--version"], { encoding: "utf-8" });
  assert.match(versao, /ara562 1\.0\.0/);
  const analise = execFileSync("node",
    ["src/main.ts", "analisar", "exemplo/comunidade.json"], { encoding: "utf-8" });
  assert.equal(JSON.parse(analise).totalDoacoes, 700);
});
