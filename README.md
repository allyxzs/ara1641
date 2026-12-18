# ARA 1641 — Lab Safety Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="ARA 1641 logo">

**No experiment starts with an unchecked hazard.**

## What it does

A local, private, zero-dependency agent for laboratory safety checklist and hazard symbols notebook. It runs only on your machine, explains its numbers, and never sends data anywhere. Checklist, PPE and hazard-diamond ratings before you touch a reagent.

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Deterministic demo

Example input (`exemplo/exemplo.json`):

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

Demo output (real, captured from the CLI):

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

## Run it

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

## Tests

```sh
make check
```

Tests cover the core logic, the three interface languages (same dictionary keys in EN/PT/ES, selector, saved preference) and that the three READMEs exist and link to each other. `make check` also diffs `assets/grafico.svg` against a fresh chart from the code.

## Privacy

Binds only to `127.0.0.1:16410`. No external network, no CDN, no telemetry, no accounts. Your input stays in memory for the request.

## Honest limits

Safety aid only: it does not replace institutional safety rules, SDS documents or a safety officer. Scores are transparent heuristics documented in the code, not certified measurements. Demo data is fictional and fixed (reference date 2026-12-18).

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
