"use client";
import {useEffect,useRef,useState,type PointerEvent as Touch} from "react";
import Link from "next/link";
import {VoiceControls} from "@/components/voice-controls";
import {speakEuropeanPortuguese,stopPortugueseVoice} from "@/components/speech-button";
import {soundCue} from "@/components/journey-pronunciation";
import {Reminder} from "@/components/daily-practice";
import {useProgressState} from "@/lib/storage";
import {canOpen,levels} from "@/lib/course-status";
import {canonical,type JourneyLevel,type Pair} from "@/lib/journey-content";
import {dayKey,collect,encouragement,extend,hitTile,type TrailPoint,readStars,tiles,todayStars,trailKey,trailWords} from "@/lib/word-trail";

const upper=(s:string)=>s.normalize("NFC").toLocaleUpperCase("pt-PT");
function Trail({level}:{level:JourneyLevel}){
 const [day,setDay]=useState("");
 const [words,setWords]=useState<Pair[]>([]);
 // Count rounds rather than wrapping the counter so Back works across the end of the list.
 const [round,setRound]=useState(0);
 const idx=round%words.length;
 const [praise,setPraise]=useState<ReturnType<typeof encouragement>>(null);
 const lastPraise=useRef("");
 const previousCheer=useRef(false);
 const previousPoint=useRef<TrailPoint|undefined>(undefined);
 const [stars,setStars]=useState<string[]>([]);
 const [storageWarning,setStorageWarning]=useState(false);
 const [letters,setLetters]=useState<ReturnType<typeof tiles>>([]);
 const [path,setPath]=useState<number[]>([]);
 const [help,setHelp]=useState(false);
 const [solved,setSolved]=useState(false);
 const [note,setNote]=useState("");
 const [finger,setFinger]=useState<{x:number;y:number}|null>(null);
 const [preview,setPreview]=useState(true);
 const drag=useRef<number|null>(null);
 const current=useRef<number[]>([]);
 const refs=useRef<(HTMLButtonElement|null)[]>([]);
 const wheel=useRef<HTMLDivElement>(null);
 const won=useRef(false);
 const item=words[idx];
 const reset=(word:Pair)=>{
  drag.current=null;previousPoint.current=undefined;current.current=[];won.current=false;
  setPreview(true);setPraise(null);
  setNote("");setSolved(false);setHelp(false);setPath([]);setFinger(null);setLetters(tiles(word.pt));
 };
 useEffect(()=>{
  const update=()=>{
   const today=dayKey();
   if(today===day)return;
   const pool=trailWords(level,today);
   const earned=todayStars(readStars(),today);
   const next=pool.findIndex(w=>!earned.includes(level+":"+canonical(w.pt)));
   setDay(today);setStars(earned);setWords(pool);setRound(next<0?pool.length:next);
   stopPortugueseVoice();reset(pool[Math.max(0,next)]);
  };
  update();const timer=window.setInterval(update,30000);window.addEventListener("focus",update);
  return()=>{window.clearInterval(timer);window.removeEventListener("focus",update);stopPortugueseVoice()};
 },[level,day]);
 function goTo(n:number){
  const word=words[n%words.length];
  reset(word);setRound(n);speakEuropeanPortuguese(word.pt);
 }
 useEffect(()=>{
  if(!solved||!item)return;
  // Give the learner time to see the trace. Wait for any praise to finish,
  // with a deadline so unavailable audio can never block the next word.
  let active=true;
  const earliest=Date.now()+1450;
  const advance=()=>{
   if(!active||!won.current)return;
   active=false;goTo(round+1);
  };
  let timer=window.setTimeout(advance,3200);
  const finish=()=>{
   if(!active)return;
   window.clearTimeout(timer);
   timer=window.setTimeout(advance,Math.max(150,earliest-Date.now()));
  };
  if(!praise||!speakEuropeanPortuguese(praise.pt,{onEnd:finish,onError:finish}))finish();
  return()=>{active=false;window.clearTimeout(timer)};
 },[solved,item,round,praise,words]);
 if(!item)return <p>Getting your word ready…</p>;
 const answer=upper(item.pt);
 const chosen=path.map(n=>letters[n].letter).join("");
 const show=help||preview||solved;
 function clear(){
  if(won.current)return;
  // Ignore the rest of this drag, including the release on the final tile.
  drag.current=null;previousPoint.current=undefined;
  current.current=[];setPath([]);setNote("");setFinger(null);setPreview(true);
 }
 function visit(i:number){
  if(won.current||i<0||i>=letters.length)return;
  const prev=current.current;
  const next=extend(prev,i);
  if(prev===next)return;
  current.current=next;setPreview(false);setPath(next);setNote("");
  if(next.length!==letters.length)return;
  const guess=next.map(n=>letters[n].letter).join("");
  if(guess!==answer){
   clear();setHelp(true);setNote("Try again. Start with "+answer[0]+".");
   // Wait for the prompt to finish before playing the separate slow recording.
   const repeatWord=()=>{if(!won.current)speakEuropeanPortuguese(item.pt,{guide:true})};
   speakEuropeanPortuguese("Tenta outra vez!",{onEnd:repeatWord,onError:repeatWord});
   return;
  }
  won.current=true;setSolved(true);setFinger(null);
  const cheer=encouragement(lastPraise.current,previousCheer.current);
  previousCheer.current=!!cheer;
  if(cheer)lastPraise.current=cheer.pt;
  setPraise(cheer);
  const id=level+":"+canonical(item.pt);
  const saved=readStars(),prior=Array.from(new Set([...todayStars(saved,day),...stars]));
  const results=collect({...saved,[day]:prior},day,id);
  const earned=todayStars(results,day);
  setStars(earned);try{localStorage.setItem(trailKey,JSON.stringify(results))}catch{setStorageWarning(true)}
  setNote(prior.includes(id)?"Correct again!":earned.length===5?"Five stars! Daily goal reached.":"You earned a star!");
 }
 function move(e:Touch<HTMLDivElement>){
  if(drag.current!==e.pointerId||won.current||!wheel.current||current.current.length===letters.length)return;
  const rect=wheel.current.getBoundingClientRect();
  const x=e.clientX-rect.left,y=e.clientY-rect.top;
  const index=hitTile(letters,current.current,rect.width,refs.current[0]?.offsetWidth||44,{x,y},previousPoint.current);
  previousPoint.current={x,y};
  if(index!==-1)visit(index);
  if(drag.current===e.pointerId&&!won.current&&current.current.length<letters.length)setFinger({x:100*x/rect.width,y:100*y/rect.height});
  else setFinger(null);
 }
 function release(e:Touch<HTMLDivElement>){
  if(drag.current===e.pointerId){drag.current=null;previousPoint.current=undefined;setFinger(null)}
 }
 const points=path.map(i=>letters[i]).concat(finger?[{...finger,letter:""}]:[]);
 return <div className="trail-round">
  <div className="trail-status"><button className="trail-back" disabled={round===0&&!solved} onClick={()=>goTo(solved?round:round-1)}>← Back</button>
  <span className="trail-stars" aria-label={stars.length+(stars.length===1?" star today":" stars today")}>{"★".repeat(Math.min(5,stars.length))}{"☆".repeat(Math.max(0,5-stars.length))} <b>{stars.length} today</b></span></div>
  <div className="trail-model" aria-live="polite" aria-atomic="true"><span>{item.en}</span>
   <strong lang="pt-PT">{show?answer:Array.from(answer,(_,i)=>chosen[i]||"_").join("")}</strong>
   <span className="trail-cue">{show?soundCue(item.pt):"Trace or tap each letter."}</span>
  </div>
  <div className="trail-actions">
   <button disabled={solved} onClick={()=>speakEuropeanPortuguese(item.pt)}>🔊 Listen</button>
   <button disabled={solved} aria-pressed={show} onClick={()=>{
    setPreview(false);setHelp(!show);if(!show)speakEuropeanPortuguese(item.pt,{guide:true})
   }}>{show?"Hide":"Show"} spelling</button>
   <button disabled={solved||!path.length} onClick={clear}>Clear</button>
  </div>
  <div className="trail-space">
  <div ref={wheel} role="group" aria-label="Letter wheel" className="trail-wheel" data-count={letters.length}
   onPointerDown={e=>{
    if(won.current||drag.current!==null||e.button!==0||!e.isPrimary)return;
    e.preventDefault();drag.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);
    previousPoint.current=undefined;
    move(e);
   }}
   onPointerMove={move}
   onPointerUp={e=>{move(e);release(e)}}
   onLostPointerCapture={release}
   onPointerCancel={release}>
   <svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="36.5" fill="none" stroke="#9fcdc7" strokeDasharray="1.3 3" strokeWidth="0.65"/>
    <polyline fill="none" points={points.map(p=>p.x+","+p.y).join(" ")} stroke={solved?"#ffd554":"#80e6d0"} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/>
   </svg>
   {letters.map((l,i)=><button type="button" key={i} ref={el=>{refs.current[i]=el}} lang="pt-PT" aria-label={l.letter+" · "+(i+1)}
    className="trail-letter" style={{left:l.x+"%",top:l.y+"%"}} aria-pressed={path.includes(i)}
    disabled={solved} onClick={e=>{if(e.detail===0)visit(i)}}>{l.letter}</button>)}
  </div>
  </div>
  <div role="status" className="trail-note">
   {praise&&<div><span lang="pt-PT">{praise.pt}</span> · {praise.en}</div>}
   <div>{note||chosen||"Drag, click or tap each letter in order."}</div>
   {storageWarning&&<small>Stars only saved for this session.</small>}
  </div>
 </div>;
}
export default function WordTrail(){
 const {ready,progress}=useProgressState();
 const menu=useRef<HTMLDialogElement>(null);
 const [level,setLevel]=useState<JourneyLevel>("start");
 useEffect(()=>{const l=new URLSearchParams(location.search).get("level");if(l==="smooth"||l==="sturdy")setLevel(l)},[]);
 const selected=ready&&canOpen(progress,level)?level:"start";
 return <main className="pg-trail" data-portuguese-voice-managed="true">
  <div className="trail-head">
   <Link href={"/arcade/"+selected}>Games</Link>
   <h1>Word Trail</h1>
   <button aria-haspopup="dialog" onClick={()=>menu.current?.showModal()}>Menu ☰</button>
  </div>
  {ready?<Trail key={selected} level={selected}/>:<p>Checking your level…</p>}
  <dialog ref={menu} className="trail-menu" aria-label="Word Trail menu">
   <div className="trail-status"><h2>Word Trail · {selected}</h2><button onClick={()=>menu.current?.close()}>Close ×</button></div>
   <nav aria-label="Main navigation">
    <Link href="/">Home</Link><Link href={"/study/"+selected}>Study</Link>
    <Link href={"/sounds/"+selected}>Sound it out</Link><Link href="/dashboard">Dashboard</Link>
   </nav>
  {ready&&levels.some(l=>l!=="start"&&canOpen(progress,l))&&<label>Word level <select value={selected} onChange={e=>setLevel(e.target.value as JourneyLevel)}>{levels.filter(l=>canOpen(progress,l)).map(l=><option value={l} key={l}>{l.toUpperCase()}</option>)}</select></label>}
   <VoiceControls compact/>
   <p>Drag from letter to letter or tap them one at a time. Back lets you practise a word again.</p>
   <p>Earn one star per word each day. Aim for five. Stars are saved in this browser and don’t affect your tests.</p>
   <Reminder/>
  </dialog>
 </main>
}