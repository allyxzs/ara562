import { analisar, brl, DATA_DEMO, type Comunidade } from "./comunidade.ts";

// Comunidade fictícia, referência fixa — demo determinística offline.
export function comunidadeDemo(): Comunidade {
  return {
    eventos: [
      { tipo: "culto", titulo: "Culto de domingo", data: "2026-12-20", horario: "18:00", local: "templo" },
      { tipo: "grupo", titulo: "Grupo de jovens", data: "2026-12-19", horario: "19:30", local: "salão" },
      { tipo: "culto", titulo: "Culto de quarta", data: "2026-12-16", horario: "19:30", local: "templo" },
      { tipo: "ação social", titulo: "Entrega de cestas", data: "2026-12-21", horario: "09:00", local: "pátio" },
      { tipo: "culto", titulo: "Culto passado", data: "2026-12-13", horario: "18:00", local: "templo" },
    ],
    voluntarios: [
      { nome: "Ana", funcao: "recepção", data: "2026-12-20", horario: "17:30" },
      { nome: "Pedro", funcao: "som", data: "2026-12-20", horario: "17:00" },
      { nome: "Lúcia", funcao: "louvor", data: "2026-12-20", horario: "17:00" },
      { nome: "Marcos", funcao: "recepção", data: "2026-12-16", horario: "19:00" },
      { nome: "Ana", funcao: "crianças", data: "2026-12-21", horario: "08:30" },
      { nome: "Rute", funcao: "cozinha", data: "2026-12-21", horario: "08:00" },
      { nome: "João", funcao: "som", data: "2026-12-16", horario: "19:00" },
      { nome: "Sara", funcao: "louvor", data: "2026-12-20", horario: "17:00" },
    ],
    doacoes: [
      { campanha: "campanha do telhado", valor: 1500, data: "2026-12-05", doador: "família Lima" },
      { campanha: "campanha do telhado", valor: 1000, data: "2026-12-10", doador: "anônimo" },
      { campanha: "campanha do telhado", valor: 750, data: "2026-12-12", doador: "grupo de jovens" },
      { campanha: "cesta básica", valor: 880, data: "2026-12-08", doador: "família Souza" },
      { campanha: "cesta básica", valor: 600, data: "2026-12-13", doador: "anônimo" },
      { campanha: "missões", valor: 960, data: "2026-12-11", doador: "célula central" },
    ],
  };
}

export function rodarDemo(): string {
  const r = analisar(comunidadeDemo(), DATA_DEMO);
  const linhas: string[] = [
    `ARA 562 — Igrejas & Comunidades · demo (referência ${r.referencia}, dados fictícios)`,
    "próximos cultos e grupos:",
    ...r.proximosEventos.map((e) => `  ${e.data} ${e.horario} · ${e.titulo} (${e.tipo}, ${e.local})`),
    `escala de voluntários: ${r.escala.length} turnos · ${r.voluntariosUnicos} pessoas`,
    ...r.porFuncao.map((f) => `  ${f.funcao}: ${f.total}`),
    `doações registradas: ${brl(r.totalDoacoes)}`,
    ...r.campanhas.map((c) =>
      `  ${c.campanha}: ${brl(c.total)} (${String(c.percentual).replace(".", ",")}% · ${c.doacoes} doações)`),
  ];
  return linhas.join("\n") + "\n";
}
