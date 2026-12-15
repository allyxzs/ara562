// ARA 562 — Igrejas & Comunidades: núcleo local de agenda, escala e doações.
// Só organiza o que a comunidade registra; não emite recibo fiscal nem
// substitui a contabilidade/tesouraria da igreja.

export const DATA_DEMO = "2026-12-15";

export interface Evento {
  tipo: string; // culto, grupo, ensaio, ação social...
  titulo: string;
  data: string; // AAAA-MM-DD
  horario: string;
  local: string;
}

export interface Voluntario {
  nome: string;
  funcao: string; // recepção, som, louvor, crianças...
  data: string;
  horario: string;
}

export interface Doacao {
  campanha: string;
  valor: number;
  data: string;
  doador: string;
}

export interface Comunidade {
  eventos: Evento[];
  voluntarios: Voluntario[];
  doacoes: Doacao[];
}

export interface CampanhaResumo {
  campanha: string;
  total: number;
  doacoes: number;
  percentual: number;
}

export interface Resumo {
  referencia: string;
  proximosEventos: Evento[];
  escala: Voluntario[];
  voluntariosUnicos: number;
  porFuncao: { funcao: string; total: number }[];
  campanhas: CampanhaResumo[];
  totalDoacoes: number;
}

export function brl(v: number): string {
  return "R$ " + v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ".").replace(/\.(\d{2})$/, ",$1");
}

function validarData(s: string, contexto: string): void {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || Number.isNaN(Date.parse(s))) {
    throw new Error(`${contexto} com data inválida "${s}" (use AAAA-MM-DD)`);
  }
}

export function analisar(c: Comunidade, referencia: string = DATA_DEMO): Resumo {
  validarData(referencia, "referência");
  const eventos = c.eventos ?? [];
  const voluntarios = c.voluntarios ?? [];
  const doacoes = c.doacoes ?? [];
  for (const e of eventos) validarData(e.data, `evento "${e.titulo}"`);
  for (const v of voluntarios) validarData(v.data, `escala de ${v.nome}`);
  for (const d of doacoes) {
    validarData(d.data, `doação para "${d.campanha}"`);
    if (d.valor < 0) throw new Error(`doação para "${d.campanha}" com valor negativo`);
  }
  const proximosEventos = eventos
    .filter((e) => e.data >= referencia)
    .sort((a, b) => a.data.localeCompare(b.data) || a.horario.localeCompare(b.horario));
  const escala = voluntarios
    .filter((v) => v.data >= referencia)
    .sort((a, b) => a.data.localeCompare(b.data) || a.horario.localeCompare(b.horario)
      || a.funcao.localeCompare(b.funcao));
  const porFuncaoMap = new Map<string, number>();
  for (const v of escala) porFuncaoMap.set(v.funcao, (porFuncaoMap.get(v.funcao) ?? 0) + 1);
  const porFuncao = [...porFuncaoMap.entries()]
    .map(([funcao, total]) => ({ funcao, total }))
    .sort((a, b) => b.total - a.total || a.funcao.localeCompare(b.funcao));
  const totalDoacoes = doacoes.reduce((s, d) => s + d.valor, 0);
  const campMap = new Map<string, CampanhaResumo>();
  for (const d of doacoes) {
    const atual = campMap.get(d.campanha) ?? { campanha: d.campanha, total: 0, doacoes: 0, percentual: 0 };
    atual.total += d.valor;
    atual.doacoes += 1;
    campMap.set(d.campanha, atual);
  }
  const campanhas = [...campMap.values()]
    .map((x) => ({ ...x, percentual: totalDoacoes > 0
      ? Math.round((x.total / totalDoacoes) * 1000) / 10 : 0 }))
    .sort((a, b) => b.total - a.total || a.campanha.localeCompare(b.campanha));
  return {
    referencia,
    proximosEventos,
    escala,
    voluntariosUnicos: new Set(escala.map((v) => v.nome)).size,
    porFuncao,
    campanhas,
    totalDoacoes,
  };
}
