// Secure flexible AI proxy. Node.js 18+ required. Keep API keys on this server.
const http=require("node:http"),fs=require("node:fs"),path=require("node:path");
const PORT=Number(process.env.PORT||3000);
const OKEY=process.env.OPENAI_API_KEY||"", OBASE=(process.env.OPENAI_BASE_URL||"https://api.openai.com/v1").replace(/\/+$/,""), OMODEL=process.env.OPENAI_MODEL||"gpt-4.1-mini";
const AKEY=process.env.ANTHROPIC_API_KEY||"", ABASE=(process.env.ANTHROPIC_BASE_URL||"https://api.anthropic.com").replace(/\/+$/,""), AMODEL=process.env.ANTHROPIC_MODEL||"claude-sonnet-4-5";
const server=http.createServer(async(req,res)=>{
 const headers={"Access-Control-Allow-Origin":"http://localhost:"+PORT,"Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type","Content-Type":"application/json; charset=utf-8"};
 if(req.method==="OPTIONS"){res.writeHead(204,headers);return res.end()}
 if(req.method==="GET"&&(req.url==="/"||req.url==="/total-football-manager-ai.html")){
  try{const file=fs.readFileSync(path.join(__dirname,"total-football-manager-ai.html"));res.writeHead(200,{...headers,"Content-Type":"text/html; charset=utf-8"});return res.end(file)}
  catch(e){res.writeHead(500,headers);return res.end(JSON.stringify({error:"HTML file missing beside server.js"}))}
 }
 if(req.method==="GET"&&req.url==="/api/health"){res.writeHead(200,headers);return res.end(JSON.stringify({ok:true,configured:!!(OKEY||AKEY)}))}
 if(req.method!=="POST"||req.url!=="/api/chat"){res.writeHead(404,headers);return res.end(JSON.stringify({error:"Not found"}))}
 let raw="";req.on("data",c=>{raw+=c;if(raw.length>1000000)req.destroy()});
 req.on("end",async()=>{
  try{
   const b=JSON.parse(raw||"{}");if(typeof b.message!=="string"||!b.message.trim())throw Error("Message is required.");
   const provider=String(b.provider||"openai").toLowerCase(),snapshot=JSON.stringify(b.career||{},null,2);
   const system=String(b.systemContext||"Helpful football game assistant.")+"\n\nLIVE SAVE SNAPSHOT:\n"+snapshot+"\n\nPermission boundary: CHAT ONLY. Do not execute or claim game actions.";
   const history=Array.isArray(b.history)?b.history.slice(-12).filter(m=>["user","assistant"].includes(m.role)).map(m=>({role:m.role,content:String(m.content||"")})):[];
   let reply="";
   if(provider==="anthropic"){
    if(!AKEY)throw Error("Set ANTHROPIC_API_KEY on the server.");
    const r=await fetch((b.baseUrl||ABASE).replace(/\/+$/,"")+"/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":AKEY,"anthropic-version":"2023-06-01"},body:JSON.stringify({model:b.model||AMODEL,max_tokens:1400,system,messages:[...history,{role:"user",content:b.message}]})});
    const d=await r.json();if(!r.ok)throw Error(d.error?.message||"Anthropic request failed.");reply=(d.content||[]).filter(x=>x.type==="text").map(x=>x.text).join("\n");
   }else{
    if(!OKEY)throw Error("Set OPENAI_API_KEY on the server.");
    const r=await fetch((b.baseUrl||OBASE).replace(/\/+$/,"")+"/chat/completions",{method:"POST",headers:{"content-type":"application/json","authorization":"Bearer "+OKEY},body:JSON.stringify({model:b.model||OMODEL,messages:[{role:"system",content:system},...history,{role:"user",content:b.message}],temperature:.8})});
    const d=await r.json();if(!r.ok)throw Error(d.error?.message||"OpenAI-compatible request failed.");reply=d.choices?.[0]?.message?.content||"";
   }
   res.writeHead(200,headers);res.end(JSON.stringify({reply}));
  }catch(e){res.writeHead(400,headers);res.end(JSON.stringify({error:e.message||"AI request failed"}))}
 });
});
server.listen(PORT,()=>console.log("Total Football Manager AI: http://localhost:"+PORT));
