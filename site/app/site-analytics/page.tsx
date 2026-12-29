import Link from "next/link";
import { redirect } from "next/navigation";
import { getTrialAccess } from "@/lib/trial-access";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
type Entry = { kind:string; level:string; item:string; total:number };
const gameNames:Record<string,string>={hangman:"Hangman",match:"Match the Item",neon:"Word Fishing",piglet:"Cat Dash",bubble:"Bubble Match",cafe:"Café Rush",maze:"Word Builder",food:"Match the Food",drop:"Token Drop"};
function label(item:string){return gameNames[item]??item.replaceAll("-"," ").replace(/\b\w/g,c=>c.toUpperCase())}
export default async function SiteAnalyticsPage(){
  const access=await getTrialAccess();
  if(access.state==="signed_out")redirect("/sign-in");
  if(!access.ownerAccess)redirect("/dashboard");
  let rows:Entry[]=[];let unavailable=false;
  try{
    const {data,error}=await createAdminClient().rpc("pg_usage_summary");
    if(error)unavailable=true;else rows=(data??[]) as Entry[];
  }catch{unavailable=true}
  const total=(kind:string)=>rows.filter(x=>x.kind===kind).reduce((sum,x)=>sum+Number(x.total),0);
  const activity=(kind:string)=>rows.filter(x=>x.kind===kind);
  return <main className="page-shell py-6">
    <h1 className="font-display text-3xl font-bold">SITE ANALYTICS</h1>
    <p className="mt-2">Last 30 days · Visitors who allowed analytics only. Visits are browser sessions, not unique people.</p>
    <Link href="/dashboard" className="pg-start-action inline-flex my-4 px-4 py-2">BACK TO DASHBOARD</Link>
    {unavailable?<p role="status">Analytics storage is not available in this environment yet.</p>:<>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[["Visits","visit"],["Game starts","game"],["Free previews","preview"],["Study lessons opened","study"]].map(([title,kind])=><section key={kind} className="card-surface p-4"><h2 className="font-bold">{title}</h2><p className="text-3xl font-bold tabular-nums">{total(kind)}</p></section>)}
      </div>
      {[["GAME STARTS","game"],["FREE GAME PREVIEWS","preview"],["STUDY LESSONS OPENED","study"]].map(([title,kind])=><section key={kind} className="card-surface mt-4 p-4">
        <h2 className="font-bold text-xl">{title}</h2>
        {activity(kind).length?<div className="overflow-x-auto"><table className="w-full mt-3 text-left"><thead><tr><th scope="col" className="p-2">Activity</th><th scope="col" className="p-2">Level</th><th scope="col" className="p-2 text-right">Total</th></tr></thead><tbody>{activity(kind).map(row=><tr key={row.level+":"+row.item} className="border-t"><td className="p-2">{label(row.item)}</td><td className="p-2 uppercase">{row.level}</td><td className="p-2 text-right tabular-nums">{row.total}</td></tr>)}</tbody></table></div>:<p className="mt-2">No activity recorded yet.</p>}
      </section>)}
    </>}
  </main>
}
