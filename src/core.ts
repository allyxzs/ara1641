
export interface Metric { key: string; value: string }
export interface Result { agent: string; score: number; verdictKey: string; metrics: Metric[]; details: string[] }
type Item = { name?: string; category?: string; critical?: boolean; done?: boolean };
export function analyze(input: any): Result {
  const items: Item[] = Array.isArray(input?.items) ? input.items : [];
  if (!items.length) throw new Error("items must be a non-empty array");
  const done = items.filter(i => i.done).length;
  const completion = Math.round(100 * done / items.length);
  const criticalMissing = items.filter(i => i.critical && !i.done);
  const hz = input.hazard ?? {};
  const hazardIndex = ["health","fire","reactivity"].reduce((s,k)=>s+Math.max(0,Math.min(4,Number(hz[k]||0))),0);
  const required: string[] = input.ppeRequired ?? [], worn: string[] = input.ppeWorn ?? [];
  const ppeGaps = required.filter(p => !worn.includes(p));
  let score = completion - criticalMissing.length * 18 - ppeGaps.length * 8 - Math.max(0, hazardIndex - 6) * 3;
  score = Math.max(0, Math.min(100, Math.round(score)));
  const details = [
    `Experiment: ${input.experiment ?? "(unnamed)"}`,
    `Checklist: ${done}/${items.length} done (${completion}%)`,
    ...criticalMissing.map(i => `CRITICAL missing: ${i.name} [${i.category}]`),
    ...ppeGaps.map(p => `PPE gap: ${p} required but not worn`),
    `Hazard diamond H${hz.health??0} F${hz.fire??0} R${hz.reactivity??0}${hz.special ? " special "+hz.special : ""} (index ${hazardIndex}/12)`,
    criticalMissing.length ? "Do not start: critical items are missing." : "No critical item missing.",
  ];
  return { agent:"ara1641", score, verdictKey: score>=85?"strong":score>=55?"ok":"weak",
    metrics:[{key:"completion",value:String(completion)},{key:"criticalMissing",value:String(criticalMissing.length)},
             {key:"hazardIndex",value:String(hazardIndex)},{key:"ppeGaps",value:String(ppeGaps.length)}], details };
}
export const DEMO_INPUT = {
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
};
export function graficoSvg(): string { return chart(analyze(DEMO_INPUT), "Lab Safety Notebook", "#34d399"); }
export function chart(r: Result, title: string, accent: string): string {
  const vals = r.metrics.map(m => Math.abs(parseFloat(m.value)) || 0);
  const max = Math.max(...vals, 1);
  const bars = r.metrics.map((m,i)=>{ const w=(vals[i]/max*420).toFixed(2); const y=70+i*56;
    return `<text x="24" y="${y+18}" fill="#cbd5e1" font-size="14">${m.key}</text><rect x="210" y="${y}" width="${w}" height="26" rx="8" fill="${accent}"/><text x="${(222+Number(w)).toFixed(2)}" y="${y+18}" fill="#eef4ff" font-size="14">${m.value}</text>`;}).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="${110+r.metrics.length*56}" viewBox="0 0 760 ${110+r.metrics.length*56}"><rect width="100%" height="100%" fill="#070b12"/><text x="24" y="40" fill="#eef4ff" font-size="22" font-weight="bold">${title} — score ${r.score}</text>\n${bars}\n</svg>\n`;
}
