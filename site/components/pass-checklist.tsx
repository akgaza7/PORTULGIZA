import Link from "next/link";
import type { Route } from "next";
import type { PassChecklistItem } from "@/lib/pass-checklist";

export function PassChecklist({items,label,example=false}:{items:PassChecklistItem[];label:string;example?:boolean}){
  return <ul className="dashboard-pass-checklist" aria-label={label}>
    {[...items].sort((a,b)=>Number(a.passed)-Number(b.passed)).map(item=><li key={item.id} className="dashboard-pass-item" data-passed={item.passed}>
      <div className="dashboard-pass-item-heading"><strong>{item.name}</strong><span className="dashboard-pass-status">{item.passed?"✓ Passed":"To pass"}</span></div>
      <p className="dashboard-pass-score">{item.score}</p>
      <div className="dashboard-pass-next"><p>{item.next}</p>{!example&&!item.passed&&<Link href={item.href as Route} aria-label={"Practise "+item.name}>Practise →</Link>}</div>
    </li>)}
  </ul>;
}
