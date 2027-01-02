"use client";
import {useProgressState} from "@/lib/storage";
import {JOURNEY,progressKey} from "@/lib/journey-content";
import {canOpen,courseStatus,gameNames,levels} from "@/lib/course-status";
import {journeyUnitPassed} from "@/lib/progression-rules";
import Link from "next/link";
import {DailyLink} from "./daily-practice";
import {Place} from "./portugal";
import {useEffect,useState} from "react";
const names=["Everyday essentials","Everyday conversation","More complex ideas"];
export function CourseMap({dashboard=false}:{dashboard?:boolean}){
 const {progress,ready}=useProgressState();
 const [,refresh]=useState(0);
 useEffect(()=>{const update=()=>refresh(v=>v+1);window.addEventListener("pageshow",update);window.addEventListener("storage",update);return()=>{window.removeEventListener("pageshow",update);window.removeEventListener("storage",update)}},[]);
 const current=ready?[...levels].reverse().find(l=>canOpen(progress,l))||"start":"start";
 const status=courseStatus(progress,current);
 const next=JOURNEY[current].find(u=>!journeyUnitPassed(progress,current,u.slug));
 const begun=next&&progress.realWorldJourney?.[progressKey(current,next.slug)];
 const href=next?"/study/"+current+"?unit="+next.slug:status.remaining.length?"/arcade/"+current:status.complete?"/study/"+current:"/assessment/"+current;
 const action=next?(begun?"Continue lesson":"Start lesson"):status.remaining.length?"Practise in Games":status.complete?"Review lessons":"Take level test";
 const intro=next?next.title:status.remaining.length?"Practise in the arcade":status.complete?"All three levels passed":"Ready for your level test";
 const now=<div className="pt-today"><p className="pt-kicker">{current} · {next?"High-frequency words":"Your progress"}</p>
 <h2>{intro}</h2><p>{next?next.description:status.remaining.length?status.remaining.length+" core games left to pass.":status.complete?"Keep your Portuguese fresh with a little practice.":"Answer 12 out of 20 correctly to pass."}</p>
 <div className="pt-pair"><a className="pt-primary" href={href}>{action} →</a>
 <Link className="pt-text" href={dashboard?"/study/"+current:"/arcade/"+current}>{dashboard?"All lessons":"Games"}</Link></div></div>;
 return <main className="pt-map" data-portuguese-voice-managed="true">
 {!dashboard?<><div className="pt-welcome">
 <div><h1>Speak Portuguese in everyday life</h1>{ready?now:<p role="status">Finding your next lesson…</p>}</div>
 <Place/></div></>:<><h1>My dashboard</h1>{ready&&now}</>}
 {ready&&<>
 <section className="pt-levels" id="arcade-heading" aria-label="Learning levels"><h2>{dashboard?"Your progress":"Learning levels"}</h2>
 {levels.map((l,i)=>{
  const s=courseStatus(progress,l),enabled=canOpen(progress,l);
  return <details key={l} open={dashboard&&current===l} className="pt-level">
   <summary><span className="pt-level-name">{l.toUpperCase()}</span><span>{names[i]}</span><b>{s.complete?"Passed":enabled?current===l?"Current":"Review":"Locked"}</b></summary>
   {!enabled?<p>Pass the {levels[i-1]?.toUpperCase()} level test with 60% to unlock {l.toUpperCase()}.</p>:<>
    <div className="pt-shortcuts"><Link href={"/study/"+l}>Study</Link><Link href={"/sounds/"+l}>Sound it out</Link><a href={"/arcade/"+l}>Games</a></div>
    <details className="pt-list" open={dashboard&&current===l&&s.unitPassed<4}><summary>Units passed · {s.unitPassed}/4</summary>
     <ul>{JOURNEY[l].map(u=>{const saved=progress.realWorldJourney?.[progressKey(l,u.slug)];return <li key={u.slug}><a href={"/study/"+l+"?unit="+u.slug}>{u.title}</a><b>{journeyUnitPassed(progress,l,u.slug)?"✓ "+saved?.score+"%":(saved?.stage??0)+"/7 stages"}</b></li>})}</ul>
    </details>
    <details className="pt-list"><summary>Core games passed · {10-s.remaining.length}/10</summary>
     <ul>{Object.entries(gameNames).map(([id,label])=><li key={id}><a href={"/arcade/"+l+"?game="+id}>{label}</a><b>{s.scores[id]===undefined?"Play":(s.remaining.includes(id)?"":"✓ ")+s.scores[id]+"%"}</b></li>)}</ul>
    </details>
    <p>Final test · {s.finalResult?"Best "+s.finalResult.bestScore+"% · Latest "+s.finalResult.latestScore+"%":s.canTest?"Ready":"Locked"}</p>
    {s.canTest&&<Link className="pt-text" href={"/assessment/"+l}>{s.finalResult?"Retake":"Take"} level test →</Link>}
   </>}
  </details>
 })}</section>
 <details className="pt-rules"><summary>How to move up</summary><p>Score 60% or more in each of the four unit tests and ten core games. Answer at least five questions per game round. Then get 12 out of 20 on the final test. Word Trail and Transport Quest are optional practice.</p></details>
 <DailyLink/>
 </>}
 </main>;
}
