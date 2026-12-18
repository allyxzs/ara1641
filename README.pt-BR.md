# ARA 1641 — Caderno de Segurança de Laboratório

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="ARA 1641 logo">

**Nenhum experimento começa com um perigo não conferido.**

## O que faz

Um agente local, privado e sem dependências para laboratory safety checklist and hazard symbols notebook. Roda só na sua máquina, explica seus números e nunca envia dados para lugar nenhum. Checklist, EPI e avaliações do diamante de perigo antes de tocar num reagente.

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Demonstração determinística

Entrada de exemplo (`exemplo/exemplo.json`):

```json
{
  "experiment": "Acid titration practice",
  "items": [
    {
      "name": "Safety goggles worn",
      "category": "ppe",
      "critical": true,
      "done": true
    },
    {
      "name": "Lab coat buttoned",
      "category": "ppe",
      "critical": true,
      "done": true
    },
    {
      "name": "Fume hood airflow checked",
      "category": "ventilation",
      "critical": true,
      "done": true
    },
    {
      "name": "Waste container labeled",
      "category": "waste",
      "critical": true,
      "done": false
    },
    {
      "name": "Eyewash station located",
      "category": "emergency",
      "critical": true,
      "done": true
    },
    {
      "name": "Bench cleared",
      "category": "housekeeping",
      "critical": false,
      "done": true
    },
    {
      "name": "Reagent SDS read",
      "category": "documentation",
      "critical": false,
      "done": false
    },
    {
      "name": "Gloves matched to reagent",
      "category": "ppe",
      "critical": true,
      "done": true
    }
  ],
  "hazard": {
    "health": 2,
    "fire": 1,
    "reactivity": 1,
    "special": "OX"
  },
  "ppeRequired": [
    "goggles",
    "coat",
    "gloves"
  ],
  "ppeWorn": [
    "goggles",
    "coat"
  ]
}
```

Saída da demonstração (real, capturada do CLI):

```text
ARA 1641 Lab Safety Notebook — score 49/100 (weak)
  completion: 75
  criticalMissing: 1
  hazardIndex: 4
  ppeGaps: 1
  Experiment: Acid titration practice
  Checklist: 6/8 done (75%)
  CRITICAL missing: Waste container labeled [waste]
  PPE gap: gloves required but not worn
  Hazard diamond H2 F1 R1 special OX (index 4/12)
  Do not start: critical items are missing.
```

## Como rodar

```sh
./bin/ara1641 demo
./bin/ara1641 check exemplo/exemplo.json
./bin/ara1641 grafico assets/grafico.svg
./bin/ara1641 serve   # http://127.0.0.1:16410
```

The web interface is complete in English, Portuguese and Spanish (EN/PT/ES selector, saved preference, English by default). TypeScript standard library only.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1641","porta":16410}`
- `GET /api/demo` → demo input + result
- `POST /api/check` → JSON input, JSON result (score, verdict, metrics)

## Testes

```sh
make check
```

Tests cover the core logic, the three interface languages (same dictionary keys in EN/PT/ES, selector, saved preference) and that the three READMEs exist and link to each other. `make check` also diffs `assets/grafico.svg` against a fresh chart from the code.

## Privacidade

Binds only to `127.0.0.1:16410`. No external network, no CDN, no telemetry, no accounts. Your input stays in memory for the request.

## Limites honestos

Auxílio de segurança apenas: não substitui regras institucionais, FISPQ/SDS nem o responsável de segurança. Scores are transparent heuristics documented in the code, not certified measurements. Demo data is fictional and fixed (reference date 2026-12-18).

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
