// ARA 562 — Igrejas & Comunidades: mural local de cultos, grupos,
// voluntários e doações.
import { readFileSync } from "node:fs";
import { analisar, type Comunidade } from "./comunidade.ts";
import { rodarDemo } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { servir } from "./servidor.ts";

export const VERSAO = "1.0.0";

const USO = `ARA 562 — Igrejas & Comunidades (local e privado)
Uso:
  ara562 demo                                   demonstração determinística offline
  ara562 analisar arquivo.json [AAAA-MM-DD]     resume uma comunidade JSON (exemplo/comunidade.json)
  ara562 grafico                                gráfico SVG no stdout
  ara562 serve                                  interface web em http://127.0.0.1:5620
  ara562 --version | --help
Só organiza o que a comunidade registra; não substitui a tesouraria.
`;

export function executar(args: string[]): void {
  const [comando, ...resto] = args;
  switch (comando) {
    case undefined:
    case "--help":
    case "-h":
    case "help":
      process.stdout.write(USO);
      break;
    case "--version":
    case "version":
      console.log("ara562", VERSAO);
      break;
    case "demo":
      process.stdout.write(rodarDemo());
      break;
    case "grafico":
      process.stdout.write(graficoSVG());
      break;
    case "analisar": {
      if (!resto[0]) throw new Error("uso: ara562 analisar arquivo.json [AAAA-MM-DD]");
      const comunidade = JSON.parse(readFileSync(resto[0], "utf-8")) as Comunidade;
      console.log(JSON.stringify(analisar(comunidade, resto[1]), null, 2));
      break;
    }
    case "serve":
      servir();
      break;
    default:
      process.stdout.write(USO);
      process.exitCode = 2;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    executar(process.argv.slice(2));
  } catch (e) {
    console.error("erro:", e instanceof Error ? e.message : e);
    process.exit(1);
  }
}
