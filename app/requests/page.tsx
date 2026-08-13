import { env } from "cloudflare:workers";
import { requireChatGPTUser } from "../chatgpt-auth";

export const dynamic = "force-dynamic";
type Lead = { id:number; name:string; email:string; company:string; need:string; budget:string; timeline:string; status:string; created_at:string };

export default async function Requests(){
  const user=await requireChatGPTUser("/requests");
  const owner="vantelostudio@gmail.com";
  if(user.email.trim().toLowerCase()!==owner) return <main className="requests-page"><h1>Access denied</h1><p>This private area is restricted to the Vantelo Studio owner.</p><a href="/signout-with-chatgpt?return_to=/requests">Use another account</a></main>;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL, company TEXT NOT NULL DEFAULT '', need TEXT NOT NULL, budget TEXT NOT NULL, timeline TEXT NOT NULL, language TEXT NOT NULL DEFAULT 'en', status TEXT NOT NULL DEFAULT 'new', created_at TEXT NOT NULL)").run();
  const result=await env.DB.prepare("SELECT * FROM leads ORDER BY created_at DESC LIMIT 200").all<Lead>();
  return <main className="requests-page"><header><div><p>VANTELO · PRIVATE</p><h1>Project requests</h1></div><a href="/signout-with-chatgpt?return_to=/">Sign out</a></header><section className="request-stats"><div><b>{result.results.length}</b><span>Total requests</span></div><div><b>{result.results.filter(x=>x.status==="new").length}</b><span>New</span></div></section><section className="request-list">{result.results.length===0?<p>No request yet.</p>:result.results.map(x=><article key={x.id}><div><small>{new Date(x.created_at).toLocaleString("fr-FR")}</small><h2>{x.name}{x.company?` · ${x.company}`:""}</h2><a href={`mailto:${x.email}`}>{x.email}</a></div><div><span>{x.budget}</span><span>{x.timeline}</span></div><p>{x.need}</p></article>)}</section></main>;
}
