import { env } from "cloudflare:workers";

const schema=`CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL, company TEXT NOT NULL DEFAULT '', need TEXT NOT NULL, budget TEXT NOT NULL, timeline TEXT NOT NULL, language TEXT NOT NULL DEFAULT 'en', status TEXT NOT NULL DEFAULT 'new', created_at TEXT NOT NULL)`;
export async function POST(request:Request){
  try{
    const body=await request.json() as Record<string,string>;
    if(!body.name?.trim()||!/^\S+@\S+\.\S+$/.test(body.email||"")||!body.need?.trim()) return Response.json({error:"Missing required information"},{status:400});
    await env.DB.prepare(schema).run();
    await env.DB.prepare("INSERT INTO leads (name,email,company,need,budget,timeline,language,status,created_at) VALUES (?,?,?,?,?,?,?,?,?)").bind(body.name.trim().slice(0,100),body.email.trim().slice(0,160),body.company?.trim().slice(0,160)||"",body.need.trim().slice(0,3000),body.budget?.slice(0,80)||"Not specified",body.timeline?.slice(0,80)||"Not specified",body.language==="fr"?"fr":"en","new",new Date().toISOString()).run();
    return Response.json({ok:true});
  }catch{return Response.json({error:"Unable to save the request"},{status:500})}
}
