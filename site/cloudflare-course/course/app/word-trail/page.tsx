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
import {dayKey,collect,extend,readStars,tiles,todayStars,trailKey,trailWords} from "@/lib/word-trail";

const upper=(s:string)=>s.normalize("NFC").toLocaleUpperCase("pt-PT");
function Trail({level}:{level:JourneyLevel}){
 const [day,setDay]=useState("");
 const [words,setWords]=useState<Pair[]>([]);
 const [idx,setIdx]=useState(0);
 const [stars,setStars]=useState<string[]>([]);
 const [storageWarning,setStorageWarning]=useState(false);
 const [letters,setLetters]=useState<ReturnType<typeof tiles>>([]);
 const [path,setPath]=useState<number[]>([]);
 const [help,setHelp]=useState(false);
 const [solved,setSolved]=useState(false);
 const [note,setNote]=useState("");
 const [finger,setFinger]=useState<{x:number;y:number}|null>(null);
 const [learn,setLearn]=useState(true);
 const drag=useRef<number|null>(null);
 const current=useRef<number[]>([]);
 const refs=useRef<(HTMLButtonElement|null)[]>([]);
 const wheel=useRef<HTMLDivElement>(null);
 const won=useRef(false);
 const item=words[idx];
 const reset=(word:Pair)=>{
  drag.current=null;current.current=[];won.current=false;
  setNote("");setSolved(false);setHelp(false);setPath([]);setFinger(null);setLetters(tiles(word.pt));
 };
 useEffect(()=>{
  const update=()=>{
   const today=dayKey();
   if(today===day)return;
   const pool=trailWords(level,today);
   const earned=todayStars(readStars(),today);
   const next=Math.max(0,pool.findIndex(w=>!earned.includes(level+":"+canonical(w.pt))));
   setDay(today);setStars(earned);setWords(pool);setIdx(next);reset(pool[next]);setLearn(true);
  };
  update();const timer=window.setInterval(update,30000);window.addEventListener("focus",update);
  return()=>{window.clearInterval(timer);window.removeEventListener("focus",update);stopPortugueseVoice()};
 },[level,day]);
 if(!item)return <p>Getting your word ready…</p>;
 const answer=upper(item.pt);
 const chosen=path.map(n=>letters[n].letter).join("");
 const show=help||learn||solved;
 function start(){setLearn(false);speakEuropeanPortuguese(item.pt);}
 function clear(){
  if(won.current)return;
  current.current=[];setPath([]);setNote("");setFinger(null);
 }
 function visit(i:number){
  if(won.current||learn||i<0||i>=letters.length)return;
  let prev=current.current;
  if(prev.length===letters.length)prev=[];
  const next=extend(prev,i);
  if(prev===next)return;
  current.current=next;setPath(next);setNote("");
  if(next.length!==letters.length)return;
  const guess=next.map(n=>letters[n].letter).join("");
  if(guess!==answer){
   setHelp(true);setNote("Follow the spelling above. Start again with "+answer[0]+".");
   speakEuropeanPortuguese(item.pt,{guide:true});return;
  }
  won.current=true;setSolved(true);setFinger(null);speakEuropeanPortuguese(item.pt);
  const id=level+":"+canonical(item.pt);
  const saved=readStars(),prior=Array.from(new Set([...todayStars(saved,day),...stars]));
  const results=collect({...saved,[day]:prior},day,id);
  const earned=todayStars(results,day);
  setStars(earned);try{localStorage.setItem(trailKey,JSON.stringify(results))}catch{setStorageWarning(true)}
  setNote(prior.includes(id)?"Muito bem! You’ve practised this word again.":earned.length===5?"Five stars! You reached today’s goal.":"Muito bem! You earned a star.");
 }
 function move(e:Touch<HTMLDivElement>){
  if(drag.current!==e.pointerId||won.current||learn||!wheel.current)return;
  const rect=wheel.current.getBoundingClientRect();
  const x=e.clientX-rect.left,y=e.clientY-rect.top;
  for(let i=0;i<letters.length;i++){
   const letter=letters[i];const size=refs.current[i]?.offsetWidth||44;
   if(Math.hypot(x-letter.x*rect.width/100,y-letter.y*rect.height/100)<=size*.52){
    visit(i);break;
   }
  }
  if(!won.current&&current.current.length<letters.length)setFinger({x:100*x/rect.width,y:100*y/rect.height});
  else setFinger(null);
 }
 function next(){
  const n=(idx+1)%words.length;
  reset(words[n]);setIdx(n);setLearn(true);stopPortugueseVoice();
 }
 const points=path.map(i=>letters[i]).concat(finger?[{...finger,letter:""}]:[]);
 return <div className="trail-round">
  <div className="trail-status"><span>{level.toUpperCase()} · Bonus</span>
  <span className="trail-stars" aria-label={stars.length+" stars today"}>{"★".repeat(Math.min(5,stars.length))}{"☆".repeat(Math.max(0,5-stars.length))} <b>{stars.length} today</b></span></div>
  <div className="trail-model"><span>{item.en}</span>
   <strong lang="pt-PT">{show?answer:Array.from(answer,(_,i)=>chosen[i]||"＿").join(" ")}</strong>
   <span className="trail-cue">{show?soundCue(item.pt):"Trace or tap the letters in order."}</span>
  </div>
  {learn?<div className="trail-learn">
   <p>Listen and say the word. Then join the letters with your finger or mouse. You can also tap each one.</p>
   <button className="trail-primary" onClick={start}>Hear it &amp; play →</button>
  </div>:<div className="trail-actions">
    <button onClick={()=>speakEuropeanPortuguese(item.pt)}>🔊 Listen</button>
    {!solved&&<button aria-pressed={help} onClick={()=>{setHelp(!help);if(!help)speakEuropeanPortuguese(item.pt,{guide:true})}}>{help?"Hide spelling":"Show spelling"}</button>}
  </div>}
  <div ref={wheel} role="group" aria-label="Letter wheel" className="trail-wheel" data-ready={!learn} data-count={letters.length}
   onPointerDown={e=>{
    if(learn||won.current||drag.current!==null||e.button!==0||!e.isPrimary)return;
    if(!(e.target instanceof Element)||!e.target.closest("button"))return;
    e.preventDefault();drag.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);
    if(current.current.length===letters.length)clear();
    const index=refs.current.findIndex(el=>el===e.target);
    if(index!==-1)visit(index);else move(e);
   }}
   onPointerMove={move}
   onPointerUp={e=>{if(drag.current===e.pointerId){if(current.current.length!==letters.length)move(e);drag.current=null;setFinger(null)}}}
   onLostPointerCapture={e=>{if(drag.current===e.pointerId){drag.current=null;setFinger(null)}}}
   onPointerCancel={e=>{if(drag.current===e.pointerId){drag.current=null;clear()}}}>
   <svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="36.5" fill="none" stroke="#9fcdc7" strokeDasharray="1.3 3" strokeWidth="0.65"/>
    <polyline fill="none" points={points.map(p=>p.x+","+p.y).join(" ")} stroke={solved?"#ffd554":"#80e6d0"} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/>
   </svg>
   {letters.map((l,i)=><button type="button" key={i} ref={el=>{refs.current[i]=el}} lang="pt-PT" aria-label={l.letter+" · "+(i+1)}
    className="trail-letter" style={{left:l.x+"%",top:l.y+"%"}} aria-pressed={path.includes(i)}
    disabled={learn||solved} onClick={e=>{if(e.detail===0)visit(i)}}>{l.letter}</button>)}
  </div>
  <div role="status" className="trail-note">{note||(learn?"Aim for five different words today.":chosen||"Start with the first letter.")}</div>
  {solved?<button type="button" className="trail-primary" onClick={next}>Next word →</button>:!learn&&<button type="button" onClick={clear}>Clear letters</button>}
  {storageWarning&&<p>Stars will only last for this session. Browser storage is unavailable.</p>}
  <p className="trail-caption">One star per word each day. Stars are saved in this browser. Bonus practice does not affect your tests.</p>
 </div>;
}
export default function WordTrail(){
 const {ready,progress}=useProgressState();
 const [level,setLevel]=useState<JourneyLevel>("start");
 useEffect(()=>{const l=new URLSearchParams(location.search).get("level");if(l==="smooth"||l==="sturdy")setLevel(l)},[]);
 const selected=ready&&canOpen(progress,level)?level:"start";
 return <main className="pg-trail" data-portuguese-voice-managed="true">
  <div className="trail-head"><h1>Word Trail</h1><Link href={"/arcade/"+selected}>Games →</Link></div>
  {ready&&levels.some(l=>l!=="start"&&canOpen(progress,l))&&<label>Word level <select value={selected} onChange={e=>setLevel(e.target.value as JourneyLevel)}>{levels.filter(l=>canOpen(progress,l)).map(l=><option value={l} key={l}>{l.toUpperCase()}</option>)}</select></label>}
  <VoiceControls compact/>
  {ready?<Trail key={selected} level={selected}/>:<p>Checking your level…</p>}
  <Reminder/>
 </main>
}