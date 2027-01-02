"use client";
import {useProgressState} from "@/lib/storage";
import {JOURNEY,progressKey} from "@/lib/journey-content";
import {canOpen,courseStatus,gameNames,levels} from "@/lib/course-status";
import {journeyUnitPassed} from "@/lib/progression-rules";
import Link from "next/link";
import {DailyLink} from "./daily-practice";
import {useEffect,useState} from "react";

const names=["Everyday essentials","Everyday conversation","More complex ideas"];
const copy=["Say hello, ask for what you need and find your way around.","Share an opinion, ask for help and make plans with someone.","Explain a decision, discuss conditions and handle unexpected changes."];
export function CourseMap({dashboard=false}:{dashboard?:boolean}){
 const {progress,ready}=useProgressState();
 const [,refresh]=useState(0);
 useEffect(()=>{const update=()=>refresh(v=>v+1);window.addEventListener("pageshow",update);window.addEventListener("storage",update);return()=>{window.removeEventListener("pageshow",update);window.removeEventListener("storage",update)}},[]);
 return <main className="hf-map" data-portuguese-voice-managed="true">
 <style>{`
 .hf-map{max-width:1210px;margin:0 auto;padding:clamp(16px,3vw,44px) clamp(13px,3vw,32px) 68px;color:#15344a}
 .hf-intro{max-width:820px;margin:0 0 26px}
 .hf-map h1{font-weight:900;letter-spacing:-.045em;line-height:1.06;font-size:clamp(32px,4vw,52px);margin:8px 0 12px;text-wrap:balance}
 .hf-map p{font-size:1rem;line-height:1.5}
 .hf-map .eyebrow{font-weight:850;color:#00685f;letter-spacing:.13em;font-size:.8rem;text-transform:uppercase}
 .hf-levels{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
 .hf-card{background:white;border-radius:19px;border:1px solid #c7d7d9;overflow:hidden;box-shadow:0 5px 0 #183a490c;display:flex;flex-direction:column}
 .hf-cap{color:#fff;background:#00685f;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:16px 20px}
 .hf-cap h2{font-size:1.38rem;font-weight:950;letter-spacing:.02em}
 .hf-cap b{font-size:.82rem}.hf-card:nth-child(2) .hf-cap{background:#1d527e}.hf-card:nth-child(3) .hf-cap{background:#723f61}
 .hf-inner{padding:20px;display:flex;flex-direction:column;gap:13px;flex:1}
 .hf-inner h3{font-size:1.23rem;font-weight:900;line-height:1.25}
 .hf-inner p{font-size:.96rem}
 .hf-inner .hf-examples{color:#154f83;line-height:1.65;font-size:1.06rem;font-weight:750}
 .hf-actions{display:flex;flex-direction:column;gap:9px;margin-top:auto}
 .hf-actions a,.hf-disabled{display:block;border-radius:11px;font-weight:850;font-size:.89rem;padding:12px;text-align:center;text-transform:uppercase;min-height:44px;background:#dff5ee;color:#105448}
 .hf-actions a:first-child{background:#ffdc50;color:#142b3d}.hf-actions a:nth-child(3){background:#194a73;color:white}.hf-actions a:last-child{background:#8c3853;color:white}
 .hf-disabled{background:#edf1f4;color:#435461;text-transform:none;font-weight:700}
 .hf-actions a:hover{text-decoration:underline;text-underline-offset:4px}
 .hf-map a:focus-visible{outline:3px solid #ba4420;outline-offset:2px}
 .hf-list{list-style:none;margin:6px 0;padding:0}
 .hf-list li{margin-bottom:0;border-bottom:1px solid #dce7e7;padding:8px 0;font-size:.9rem}
 .hf-list a{color:#164d7c;text-decoration:underline;text-underline-offset:3px}
 .hf-list li,.hf-count{display:flex;align-items:center;justify-content:space-between;gap:10px}
 .hf-list b{font-size:.8rem;white-space:nowrap}.hf-map progress{width:100%;accent-color:#00685f;height:12px}
 .hf-map summary{cursor:pointer;font-weight:800}
 .hf-map aside{margin-top:22px;background:#e6f5ed;border-left:4px solid #11806e;padding:16px;border-radius:8px}
 .hf-map .hf-list li{padding:0}
 .hf-map .hf-list a{display:flex;align-items:center;min-height:46px;padding:8px 0;flex:1;line-height:1.4;font-size:.97rem}
 .hf-map summary{min-height:46px;padding:11px 0}
 .hf-map .hf-list b{font-size:.88rem}
 .hf-map .hf-examples{overflow-wrap:anywhere}
 @media(max-width:540px){.hf-map .hf-count{font-size:15px;flex-wrap:wrap}.hf-map .eyebrow{font-size:.78rem;line-height:1.55;letter-spacing:.1em}.hf-map h1{font-size:clamp(27px,7.9vw,32px);line-height:1.14}}
 @media(max-width:910px){.hf-levels{grid-template-columns:1fr}.hf-map{max-width:700px}.hf-inner{gap:10px;padding:17px}.hf-intro{margin-bottom:16px}}
 `}</style>
 <header className="hf-intro"><p className="eyebrow">European Portuguese · {dashboard?"My progress":"Three levels"}</p>
 <h1>{dashboard?"My dashboard":"High-frequency words"}</h1>
 <p>{dashboard?"Choose an unfinished unit or game to continue. A tick means you’ve passed.":"Learn ten words at a time. Hear them in sentences, try them in the arcade and take a test to move up."}</p></header>
 {dashboard&&<div style={{marginBottom:22}}><DailyLink/></div>}
 {ready?<section className="hf-levels" id="arcade-heading" aria-label="Learning levels">{levels.map((l,i)=>{
  const status=courseStatus(progress,l), units=JOURNEY[l], enabled=canOpen(progress,l);
  const gameCount=10-status.remaining.length;
  return <article key={l} className="hf-card">
   <div className="hf-cap"><h2>{l.toUpperCase()}</h2><b>{!enabled?"Locked":status.complete?"✓ Passed":status.canTest?"Test ready":"Level 0"+(i+1)}</b></div>
   <div className="hf-inner"><h3>{names[i]}</h3>
   {!dashboard&&<p>{copy[i]}</p>}
   {enabled?<>{!dashboard&&<p lang="pt-PT" className="hf-examples">{units[0].words.map(w=>w.pt).join(" · ")}</p>}
   <div><div className="hf-count"><strong>Units {status.unitPassed}/4</strong><strong>Games {gameCount}/10</strong></div>
   <progress aria-label={l+" requirements passed"} value={status.unitPassed+gameCount+Number(status.complete)} max={15}/></div>
   {dashboard&&<>
   <ul className="hf-list">{units.map(u=>{const saved=progress.realWorldJourney?.[progressKey(l,u.slug)];return <li key={u.slug}><Link href={"/study/"+l+"?unit="+u.slug}>{u.title}</Link><b>{journeyUnitPassed(progress,l,u.slug)?"✓ "+saved?.score+"%":(saved?.stage??0)+"/7 stages"}</b></li>})}</ul>
   <details open={!status.canTest}><summary>Core games</summary>
    <ul className="hf-list">{Object.entries(gameNames).map(([id,label])=><li key={id}><a href={"/arcade/"+l+"?game="+id}>{label}</a><b>{status.scores[id]===undefined?"Play":(status.remaining.includes(id)?"":"✓ ")+status.scores[id]+"%"}</b></li>)}</ul>
   </details>
   <p>Final test · {status.finalResult?"Best "+status.finalResult.bestScore+"% · Latest "+status.finalResult.latestScore+"%":status.canTest?"Ready":"Locked"}</p></>}
   <div className="hf-actions">
    <Link href={"/study/"+l}>{l} Study →</Link>
    <Link href={"/sounds/"+l}>Sound it out</Link>
    <a href={"/arcade/"+l}>{l} Games</a>
    {status.canTest?<Link href={"/assessment/"+l}>{status.complete?"Retake":"Take"} level test</Link>:<span className="hf-disabled">Final test · Locked</span>}
   </div></>:<><p className="hf-examples">40 words and phrases · 4 units</p><div className="hf-actions"><p className="hf-disabled">Pass the {levels[i-1]?.toUpperCase()} level test with 60% to unlock {l.toUpperCase()}.</p></div></>}
   </div>
  </article>
 })}</section>:<p role="status">Checking your progress…</p>}
 {!dashboard&&<DailyLink/>}
 <aside><strong>How to move up</strong><p>Pass the four unit tests and ten core games with 60% or more. For games, complete at least five questions in a round. Transport Quest is extra practice. Then get 12 out of 20 on the final test. You can revisit mistakes and try again.</p></aside>
 </main>;
}
