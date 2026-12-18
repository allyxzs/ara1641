
import { test } from "node:test"; import assert from "node:assert";
import { analyze, DEMO_INPUT, graficoSvg } from "../src/core.ts";
test("demo: one critical missing, one PPE gap",()=>{const r=analyze(DEMO_INPUT);
  assert.equal(r.metrics[0].value,"75"); assert.equal(r.metrics[1].value,"1"); assert.equal(r.metrics[3].value,"1");
  assert.equal(r.score,75-18-8); assert.ok(r.details.some(d=>d.includes("CRITICAL")));});
test("all done scores high",()=>{const r=analyze({items:[{name:"goggles",critical:true,done:true}],hazard:{health:1,fire:0,reactivity:0},ppeRequired:["goggles"],ppeWorn:["goggles"]});
  assert.equal(r.score,100); assert.equal(r.verdictKey,"strong");});
test("empty checklist rejected",()=>assert.throws(()=>analyze({items:[]})));
test("hazard index sums diamond",()=>{const r=analyze({items:[{name:"x",done:true}],hazard:{health:4,fire:3,reactivity:2}});
  assert.equal(r.metrics[2].value,"9");});
test("grafico deterministic svg",()=>{assert.equal(graficoSvg(),graficoSvg()); assert.ok(graficoSvg().startsWith("<svg"));});
