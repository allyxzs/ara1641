
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, DEMO_INPUT, graficoSvg } from "./core.ts";
import { servidor } from "./servidor.ts";
const PORT=16410;
function show(r:any){console.log(`ARA 1641 Lab Safety Notebook — score ${r.score}/100 (${r.verdictKey})`);
  for(const m of r.metrics) console.log(`  ${m.key}: ${m.value}`);
  for(const d of r.details) console.log(`  ${d}`);}
const [cmd,arg]=process.argv.slice(2).filter(x=>!x.startsWith("--lang"));
if(cmd==="--version"||cmd==="version") console.log("ara1641 1.0.0");
else if(cmd==="demo") show(analyze(DEMO_INPUT));
else if(cmd==="check"){ if(!arg){console.error("usage: ara1641 check <file.json>");process.exit(2);} show(analyze(JSON.parse(readFileSync(arg,"utf8")))); }
else if(cmd==="grafico"){ if(arg) writeFileSync(arg,graficoSvg()); else process.stdout.write(graficoSvg()); }
else if(cmd==="serve"){ servidor(PORT).listen(PORT,"127.0.0.1",()=>console.log(`ARA 1641 at http://127.0.0.1:${PORT}`)); }
else { console.log("Usage: ara1641 demo | check <file.json> | grafico [out.svg] | serve | --version  [--lang en|pt|es]"); }
