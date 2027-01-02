"use client";

import { useMemo, useState, useEffect, useId } from "react";
import { speakEuropeanPortuguese } from "@/components/speech-button";
import { isVoiceEnabled, subscribeVoicePreference } from "@/lib/voice-preference";
import { JOURNEY, canonical, discoverExample, type JourneyLevel, type JourneyUnit, type Pair } from "@/lib/journey-content";
import {soundUnits} from "@/lib/frequency-games";
import cueData from "@/lib/pronunciation-cues.json";

const cues:Record<string,string>=cueData;
const tokens=(text:string)=>text.normalize("NFC").toLocaleLowerCase("pt-PT").match(/[\p{L}]+(?:-[\p{L}]+)*/gu)??[];
export function soundCue(text:string){return tokens(text).map(word=>cues[word]??word).join("  ·  ");}
const notes:Record<string,string>={
 "um":"Round your lips for “oo”. Let some air flow through your nose. Keep it to one sound, with no separate m at the end.",
 "olá":"Start softly with “oh”, then put the stress on “LAH”. Say both parts together.",
 "água":"Start with a strong “AH”. Glide straight into the softer “gwuh”.",
 "chá":"The ch sounds like sh in “shop”. Make one long “ah” sound after it.",
 "dois":"Glide from “oy” into a soft sh at the end.",
 "três":"Use one syllable. Listen for the soft sh at the end.",
 "quatro":"Start with “kw” as in “quick”. Stress the first part and keep the last part soft.",
 "cinco":"Start with an s sound. Let the first vowel resonate through your nose before the k sound.",
 "sete":"Stress the first part and keep the final vowel very light.",
 "oito":"Glide through “oy” and end with a soft “too”.",
 "nove":"Stress the first part. The final e is very faint.",
 "dez":"Start with a d and finish with a soft sh.",
 "casa":"The s between the vowels sounds like z. Stress the first part.",
 "aqui":"Keep the first sound short. Stress the final “kee”.",
 "hoje":"The h is silent. The j sounds like the s in “measure”.",
 "café":"Keep the first syllable light and stress the final é.",
 "desculpe":"The initial d is very light and the unstressed e can almost disappear. The s sounds like sh; do not pronounce the word as ‘des-CUL-pay’.",
 "queijo":"The letters ei form a single gliding vowel (often close to uh-y around Lisbon). The j sounds like the s in ‘measure’. The final o sounds like oo.",
 "dia":"Keep the d as a d, not the Brazilian-style j sound. Stress the ee.",
 "não":"Nasalise the whole vowel and glide; do not add a separate n or g.",
 "sim":"Nasal ee, without a separate final m or g.",
 "pão":"Nasal vowel and glide, without a separate n or g.",
 "muito":"The first vowel and glide are nasal; the final o is a light oo.",
 "leite":"The final e is very weak and may disappear; t is not ch.",
 "bom dia":"Nasalise bom; keep d in dia, not a j sound.",
 "obrigado":"Keep the d, but it can be softer than a strong English d between vowels.",
 "obrigada":"Keep the d, but it can be softer than a strong English d between vowels."
};
function guideTip(text:string,cue:string){
 const note=notes[canonical(text)];
 if(note)return note;
 if(cue.includes("~"))return "Let some air flow through your nose on the vowel marked ~. Then say the whole word.";
 if(cue.includes("(uh)"))return "Keep the sound marked (uh) very light. It can be almost silent.";
 if(cue.includes("zh"))return "Say zh like the s in “measure”. Join the sounds together.";
 return cue.includes("-")?"Say each part slowly. Put the stress on the part in capitals, then say it all together.":"Listen to the sound, then say it aloud. Repeat until it feels familiar.";
}
export function SoundOutHelp({text,disabled=false}:{text:string;disabled?:boolean}){
 const [open,setOpen]=useState(false);
 const [muted,setMuted]=useState(false);
 const panel=useId();
 const cue=soundCue(text);
 useEffect(()=>{
   if(!open)return;
   const update=()=>setMuted(!isVoiceEnabled());
   update();
   return subscribeVoicePreference(update);
 },[open]);
 function toggle(){
   if(disabled)return;
   if(!open){
     const enabled=isVoiceEnabled();
     setMuted(!enabled);
     // Keep playback in the tap handler so phone browsers allow it.
     if(enabled)speakEuropeanPortuguese(text,{guide:true});
   }
   setOpen(!open);
 }
 return <div className="rw-sound-help" data-portuguese-voice-managed="true">
  <button type="button" className="rw-sound-toggle" aria-controls={open?panel:undefined} aria-expanded={open} disabled={disabled} onClick={toggle}>{open?"Hide sound-out guide":"Sound it out"} {open?"−":"＋"}</button>
  {open&&<div id={panel} className="rw-sound-note">
   <strong>{cue}</strong>
   <p>{guideTip(text,cue)}</p>
   {muted?<small>Voice is off. Turn it on above to listen.</small>:<>
    <button type="button" className="guide-replay" disabled={disabled} onClick={()=>speakEuropeanPortuguese(text,{guide:true})}><span aria-hidden="true">🔊</span> Hear it slowly</button>
    <small>Now say it aloud.</small>
   </>}
  </div>}
 </div>;
}
function Listen({text}:{text:string}){
 return <button type="button" className="rw-sound-listen" data-portuguese-voice-managed="true" aria-label={"Listen to "+text} onClick={()=>speakEuropeanPortuguese(text)}>🔊 Listen</button>;
}
function lessonWords(level:JourneyLevel,unit:JourneyUnit){
 const pool=[...unit.words,...unit.sentences],examples=unit.words.map(word=>discoverExample(level,word,pool)).filter((p):p is Pair=>Boolean(p));
 const core=new Set(unit.words.map(word=>canonical(word.pt)));
 const seen=new Map<string,Pair>();
 for(const sentence of [...unit.sentences,...examples])for(const token of tokens(sentence.pt)){if(!core.has(token)&&!seen.has(token))seen.set(token,sentence);}
 // Include individual parts of every target phrase even when the phrase is taught together.
 for(const word of unit.words)for(const token of tokens(word.pt))if(!core.has(token)&&!seen.has(token))seen.set(token,word);
 return [...seen.entries()].sort(([a],[b])=>a.localeCompare(b,"pt-PT"));
}
export function JourneyPronunciation({level,onBack}:{level:JourneyLevel;onBack:()=>void}){
 const [selected,setSelected]=useState(0),[search,setSearch]=useState("");
 const units=useMemo(()=>soundUnits(level),[level]),unit=units[selected]??units[0];
 useEffect(()=>{const value=new URLSearchParams(window.location.search).get("unit");const n=units.findIndex(u=>u.slug===value);setSelected(Math.max(n,0));},[units]);
 const extra=useMemo(()=>lessonWords(level,unit),[level,unit]);
 const match=(...values:string[])=>!search.trim()||values.some(v=>v.toLocaleLowerCase("pt-PT").normalize("NFD").replace(/\p{M}/gu,"").includes(search.trim().toLocaleLowerCase("pt-PT").normalize("NFD").replace(/\p{M}/gu,"")));
 const core=unit.words.filter(word=>match(word.pt,word.en,soundCue(word.pt)));
 const extras=extra.filter(([word,example])=>match(word,example.pt,example.en,soundCue(word)));
 return <section className="rw-pronunciation" aria-labelledby="rw-pronunciation-title">
  <style>{`
   .rw-pronunciation{border:1px solid #ccbd84;border-radius:18px;padding:clamp(14px,3vw,28px);background:#fffdf5;color:#122e40}
   .rw-pronunciation h2{font-size:clamp(1.6rem,3vw,2.1rem);font-weight:900;margin-bottom:8px}
   .rw-pronunciation h3{font-size:1.25rem;font-weight:850;margin:20px 0 9px}
   .rw-pronunciation p{margin:5px 0;line-height:1.5}.rw-pronunciation nav{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}
   .rw-pronunciation nav button{border:1px solid #b5c9c5;border-radius:12px;padding:12px;background:#e8f4ec;font-weight:750;text-align:left;color:#123745;flex:1 1 160px}
   .rw-pronunciation nav button[aria-pressed="true"]{border:2px solid #087c68;box-shadow:0 0 0 3px #ffe16f;background:#d6f0e1}
   .rw-pron-search{display:flex;flex-direction:column;gap:6px;font-weight:700;margin:18px 0}.rw-pron-search input{background:white;border:1px solid #9eb5b9;border-radius:10px;padding:10px 12px;width:100%}
   .rw-pron-table-scroll{overflow-x:auto;border:1px solid #a9c0be;border-radius:13px}.rw-pron-table{border-collapse:collapse;width:100%;min-width:510px;text-align:left;font-size:.96rem}
   .rw-pron-table th,.rw-pron-table td{padding:12px 10px;vertical-align:middle;border-bottom:1px solid #d9e1d9}
   .rw-pron-table thead th{background:#15384c;color:#fff;font-weight:800}.rw-pron-table tr:nth-child(even){background:#f3f8f5}
   .rw-pron-table td:first-child{font-weight:850;color:#14384a}.rw-pron-table td:nth-child(2){font-weight:750;color:#08735e}.rw-pron-table small{display:block;font-weight:400;color:#53636a;line-height:1.4;margin-top:4px}
   .rw-sound-listen{color:#0c5e5d;border:1px solid #6ca7a3;background:#dff1ee;border-radius:10px;padding:9px 12px;white-space:nowrap;font-weight:800}
   .rw-sound-listen:focus-visible,.rw-pronunciation button:focus-visible{outline:3px solid #d69d17;outline-offset:2px}
   .rw-pron-tip{border-left:4px solid #efc537;background:#fff5d3;border-radius:8px;padding:10px 15px;margin-top:14px;font-size:.92rem}
   .rw-pronunciation .rw-pron-table td:first-child{color:#12518b}
   .rw-pronunciation .rw-pron-table td:nth-child(3){color:#506112}
   .rw-pronunciation nav button{flex:1 1 180px;line-height:1.22}
   .rw-pronunciation .rw-pron-table td{overflow-wrap:anywhere}
   @media(max-width:760px){
    .rw-pronunciation{border:0;padding:0;background:none}
    .rw-pronunciation nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    .rw-pronunciation nav button{padding:10px;font-size:14px;min-height:46px;overflow-wrap:anywhere}
    .rw-pronunciation summary{min-height:44px;line-height:1.5;padding:10px 0}
    .rw-pronunciation .rw-pron-tip{padding:4px 14px}
    .rw-pronunciation .rw-sound-listen{min-height:46px}
    .rw-pronunciation .rw-pron-table small{font-size:.92rem;color:#304955}
    .rw-pron-table-scroll{border:0;overflow:visible}
    .rw-pronunciation .rw-pron-table,.rw-pron-table tbody{display:block;min-width:0;width:100%}
    .rw-pron-table thead{position:absolute;width:1px;height:1px;clip-path:inset(100%);overflow:hidden}
    .rw-pron-table tbody tr{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:5px;padding:14px;border:1px solid #c6d9d8;border-radius:14px;background:white;margin:10px 0}
    .rw-pron-table tbody tr td{display:block;border:0;padding:0;grid-column:1/-1}
    .rw-pron-table tbody td:nth-child(1){grid-column:1;grid-row:1;align-self:center;font-size:1.15rem}
    .rw-pron-table tbody td:nth-child(4){grid-column:2;grid-row:1}
    .rw-pron-table tbody td:nth-child(2)::before{content:"Sound it out  ·  ";font-size:.8rem;color:#36566b}
    .rw-pron-table tbody td:nth-child(3){font-size:.96rem}
    .rw-pron-table tbody td[colspan]{grid-column:1/-1}
   }
  `}</style>
  <button type="button" className="rw-link" onClick={onBack}>← All {level.toUpperCase()} lessons</button>
  <h2 id="rw-pronunciation-title">Sound it out · {level.toUpperCase()}</h2><p>Choose a set. Listen to the European Portuguese, then say it aloud.</p>
  <details className="rw-pron-tip"><summary style={{cursor:"pointer",fontWeight:800}}>How to read the guides</summary><p>CAPITALS = stress; ~ = nasal vowel (no separate m, n or g); (uh) = very light vowel, sometimes barely heard; zh = s in “measure”; sh = sh in “shop”; ny = nh; ly = lh; r = a light tap, rr = a stronger throat sound. Vowels written ay or oh are closer to pure vowels than the English glides.</p><p>These are approximate reading aids for English speakers, not exact phonetic transcriptions. Regional accents and connected speech vary — follow the European Portuguese audio first.</p></details>
  <nav aria-label="Choose pronunciation lesson">{units.map((u,i)=><button type="button" key={u.slug} aria-pressed={selected===i} onClick={()=>{setSelected(i);setSearch("");}}>{i===0?'High-frequency words':u.title}</button>)}</nav>
  <label className="rw-pron-search">Find a word in this lesson<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Portuguese or English"/></label>
  <h3>{unit.title}</h3><p>CAPITALS show the stress. A tilde (~) marks a nasal sound.</p>
  <div className="rw-pron-table-scroll" tabIndex={0}><table className="rw-pron-table"><thead><tr><th scope="col">Portuguese</th><th scope="col">Sound it out</th><th scope="col">English</th><th scope="col">Voice</th></tr></thead><tbody>
  {core.map(word=><tr key={word.id}><td lang="pt-PT">{word.pt}</td><td>{soundCue(word.pt)}{notes[canonical(word.pt)]&&<small>{notes[canonical(word.pt)]}</small>}</td><td>{word.en}</td><td><Listen text={word.pt}/></td></tr>)}
  {!core.length&&<tr><td colSpan={4}>No matching core vocabulary.</td></tr>}</tbody></table></div>
  {extra.length>0&&<><h3>Every other word in the lesson’s sentences</h3><p>Practise each individual word, including the little words between the main ones.</p>
  <div className="rw-pron-table-scroll" tabIndex={0}><table className="rw-pron-table"><thead><tr><th scope="col">Word</th><th scope="col">Sound it out</th><th scope="col">In a sentence</th><th scope="col">Voice</th></tr></thead><tbody>
  {extras.map(([word,example])=><tr key={word}><td lang="pt-PT">{word}</td><td>{cues[word]}</td><td><span lang="pt-PT">{example.pt}</span><small>{example.en}</small></td><td><Listen text={word}/></td></tr>)}
  {!extras.length&&<tr><td colSpan={4}>No matching sentence words.</td></tr>}</tbody></table></div></>}
 </section>;
}
