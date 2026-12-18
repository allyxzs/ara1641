# ARA 1641 — Cuaderno de Seguridad de Laboratorio

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="ARA 1641 logo">

**Ningún experimento empieza con un peligro sin revisar.**

## Qué hace

Un agente local, privado y sin dependencias para laboratory safety checklist and hazard symbols notebook. Funciona solo en tu máquina, explica sus números y nunca envía datos a ningún lugar. Lista de verificación, EPP y clasificaciones del rombo de peligro antes de tocar un reactivo.

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Demostración determinista

Entrada de ejemplo (`exemplo/exemplo.json`):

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

Salida de la demostración (real, capturada de la CLI):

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

## Cómo ejecutarlo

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

## Pruebas

```sh
make check
```

Tests cover the core logic, the three interface languages (same dictionary keys in EN/PT/ES, selector, saved preference) and that the three READMEs exist and link to each other. `make check` also diffs `assets/grafico.svg` against a fresh chart from the code.

## Privacidad

Binds only to `127.0.0.1:16410`. No external network, no CDN, no telemetry, no accounts. Your input stays in memory for the request.

## Límites honestos

Solo una ayuda de seguridad: no reemplaza las normas institucionales, las SDS ni al responsable de seguridad. Scores are transparent heuristics documented in the code, not certified measurements. Demo data is fictional and fixed (reference date 2026-12-18).

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
