# <img src="assets/logo.svg" width="44" align="left" alt="logo"> ARA 562 · Igrejas & Comunidades

![demo](assets/demo.gif)

**O mural da comunidade, com o sino chamando para o culto.**

Agente local para igrejas e comunidades organizarem a agenda de cultos e grupos, a escala de voluntários e as doações registradas por campanha.

> **Ressalva honesta:** este agente só organiza o que a comunidade registra; não emite recibo fiscal nem substitui a tesouraria/contabilidade da igreja.

## O que faz

- Próximos cultos, grupos e ações sociais ordenados por data e horário
- Escala de voluntários com turnos, pessoas únicas e contagem por função
- Doações registradas com total e percentual por campanha
- CLI (`demo`, `analisar`, `grafico`, `serve`), API JSON local e interface web

Tudo roda **na sua máquina**: o servidor escuta só em `127.0.0.1:5620`,
não há rede externa, CDN, telemetria nem dependências — só a biblioteca
padrão de TypeScript. Seus dados ficam nos seus arquivos JSON.

## Demonstração (saída real, determinística e offline)

```console
$ ./bin/ara562 demo
ARA 562 — Igrejas & Comunidades · demo (referência 2026-12-15, dados fictícios)
próximos cultos e grupos:
  2026-12-16 19:30 · Culto de quarta (culto, templo)
  2026-12-19 19:30 · Grupo de jovens (grupo, salão)
  2026-12-20 18:00 · Culto de domingo (culto, templo)
  2026-12-21 09:00 · Entrega de cestas (ação social, pátio)
escala de voluntários: 8 turnos · 7 pessoas
  louvor: 2
  recepção: 2
  som: 2
  cozinha: 1
  crianças: 1
doações registradas: R$ 5.690,00
  campanha do telhado: R$ 3.250,00 (57,1% · 3 doações)
  cesta básica: R$ 1.480,00 (26% · 2 doações)
  missões: R$ 960,00 (16,9% · 1 doações)
```

## A interface — o mural de avisos da comunidade

![print da interface](assets/print.png)

Tábuas de madeira, faixa de vitral colorido no topo, sino dourado balançando e avisos de papel pregados com tachinha — cada seção é um papel no mural.

## Gráfico gerado pelo próprio código

![gráfico](assets/grafico.svg)

Gerado pelo comando `grafico`, byte a byte determinístico (o `make check`
confere com `diff`).

## Como rodar

```console
./bin/ara562 demo
./bin/ara562 analisar exemplo/comunidade.json
./bin/ara562 serve   # http://127.0.0.1:5620
```

Requer Node 22+ (type stripping nativo, zero dependências). Sem instalar nada além disso.

## API local (JSON)

- `GET /api/health` → `{"ok":true,"agente":"ara562","porta":5620}`
- `GET /api/demo` → resumo da demo (eventos, escala, campanhas)
- `POST /api/analisar` com `{"dados": {...}, "referencia": "AAAA-MM-DD"}` → mesmo resumo para os seus dados

## Testes

```console
make check   # node --test + gráfico byte a byte + demo + exemplo
```

Cobrem o núcleo de cálculo/organização, a demo e o gráfico determinísticos
e o servidor (health, demo, POST principal e a página).

## Privacidade

Nada sai da máquina: sem contas, sem nuvem, sem rastreamento. Os dados de
exemplo são fictícios.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE). Família ARA 5xx ·
Agentes de Domínio.
