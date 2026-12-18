
import { createServer } from "node:http";
import { analyze, DEMO_INPUT } from "./core.ts";
import { paginaHtml } from "./pagina.ts";
export function servidor(port: number) {
  return createServer((req,res)=>{
    const send=(code:number,type:string,body:string)=>{res.writeHead(code,{"Content-Type":type});res.end(body);};
    if (req.url==="/"&&req.method==="GET") return send(200,"text/html; charset=utf-8",paginaHtml());
    if (req.url==="/api/health") return send(200,"application/json",JSON.stringify({ok:true,agente:"ara1641",porta:port}));
    if (req.url==="/api/demo") return send(200,"application/json",JSON.stringify({input:DEMO_INPUT,result:analyze(DEMO_INPUT)}));
    if (req.url==="/api/check"&&req.method==="POST"){let b="";req.on("data",c=>b+=c);req.on("end",()=>{
      try{send(200,"application/json",JSON.stringify(analyze(JSON.parse(b))));}
      catch(e:any){send(400,"application/json",JSON.stringify({error:String(e.message||e)}));}});return;}
    send(404,"application/json",JSON.stringify({error:"not found"}));
  });
}
