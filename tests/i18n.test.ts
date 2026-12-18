
import { test } from "node:test"; import assert from "node:assert"; import { readFileSync } from "node:fs";
import { I18N, paginaHtml } from "../src/pagina.ts";
test("three languages, same keys",()=>{const en=Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(),en); assert.deepEqual(Object.keys(I18N.es).sort(),en);
  for(const lg of ["en","pt","es"] as const) for(const v of Object.values(I18N[lg])) assert.ok(String(v).length>0);});
test("page has selector, saved preference, English default",()=>{const h=paginaHtml();
  for(const s of ['data-lang="en"','data-lang="pt"','data-lang="es"',"localStorage",'lang="en"']) assert.ok(h.includes(s),s);});
test("three READMEs exist and link each other",()=>{for(const f of ["README.md","README.pt-BR.md","README.es.md"]){
  const t=readFileSync(new URL("../"+f,import.meta.url),"utf8");
  for(const l of ["README.md","README.pt-BR.md","README.es.md"]) assert.ok(t.includes(l),f+" -> "+l);}});
