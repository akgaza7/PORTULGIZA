"use client";

import { useMemo, useState } from "react";
import { speakEuropeanPortuguese } from "@/components/speech-button";
import { JOURNEY, canonical, discoverExample, type JourneyLevel, type JourneyUnit, type Pair } from "@/lib/journey-content";
import cueData from "@/lib/pronunciation-cues.json";

const cues:Record<string,string>=cueData;
const tokens=(text:string)=>text.normalize("NFC").toLocaleLowerCase("pt-PT").match(/[\p{L}]+(?:-[\p{L}]+)*/gu)??[];
export function soundCue(text:string){return tokens(text).map(word=>cues[word]??word).join("  ·  ");}
const notes:Record<string,string>={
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
export function SoundOutHelp({text,disabled=false}:{text:string;disabled?:boolean}){
 const [open,setOpen]=useState(false);
 const key=canonical(text);
 return <div className="rw-sound-help" key={key}>
  <button type="button" className="rw-sound-toggle" aria-expanded={open} disabled={disabled} onClick={()=>setOpen(v=>!v)}>{open?"Hide sound-out guide":"Sound it out"} {open?"−":"＋"}</button>
  {open&&<div className="rw-sound-note"><strong>{soundCue(text)}</strong><p>{notes[key]??"Capital letters mark the stressed syllable. Listen to the Portuguese voice, then say it aloud."}</p><small>~ = nasal sound · (uh) = very light vowel · zh = s in measure</small></div>}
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
 const units=JOURNEY[level],unit=units[selected];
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
  `}</style>
  <button type="button" className="rw-link" onClick={onBack}>← All {level.toUpperCase()} lessons</button>
  <h2 id="rw-pronunciation-title">Pronunciation tables</h2><p>Listen, repeat out loud and see how the Portuguese words sound. Choose any lesson.</p>
  <div className="rw-pron-tip"><strong>How to read the sound-out guides</strong><p>CAPITALS = stress; ~ = nasal vowel (no separate m, n or g); (uh) = very light vowel, sometimes barely heard; zh = s in “measure”; sh = sh in “shop”; ny = nh; ly = lh; r = a light tap, rr = a stronger throat sound. Vowels written ay or oh are closer to pure vowels than the English glides.</p><p>These are approximate reading aids for English speakers, not exact phonetic transcriptions. Regional accents and connected speech vary — follow the European Portuguese audio first.</p></div>
  <nav aria-label="Choose pronunciation lesson">{units.map((u,i)=><button type="button" key={u.slug} aria-pressed={selected===i} onClick={()=>{setSelected(i);setSearch("");}}>{u.title}</button>)}</nav>
  <label className="rw-pron-search">Find a word in this lesson<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Portuguese or English"/></label>
  <h3>Words and phrases to learn</h3>
  <div className="rw-pron-table-scroll" tabIndex={0}><table className="rw-pron-table"><thead><tr><th scope="col">Portuguese</th><th scope="col">Sound it out</th><th scope="col">English</th><th scope="col">Voice</th></tr></thead><tbody>
  {core.map(word=><tr key={word.id}><td lang="pt-PT">{word.pt}</td><td>{soundCue(word.pt)}{notes[canonical(word.pt)]&&<small>{notes[canonical(word.pt)]}</small>}</td><td>{word.en}</td><td><Listen text={word.pt}/></td></tr>)}
  {!core.length&&<tr><td colSpan={4}>No matching core vocabulary.</td></tr>}</tbody></table></div>
  <h3>Every other word in the lesson’s sentences</h3><p>Practise each individual word, including the little words between the main ones.</p>
  <div className="rw-pron-table-scroll" tabIndex={0}><table className="rw-pron-table"><thead><tr><th scope="col">Word</th><th scope="col">Sound it out</th><th scope="col">In a sentence</th><th scope="col">Voice</th></tr></thead><tbody>
  {extras.map(([word,example])=><tr key={word}><td lang="pt-PT">{word}</td><td>{cues[word]}</td><td><span lang="pt-PT">{example.pt}</span><small>{example.en}</small></td><td><Listen text={word}/></td></tr>)}
  {!extras.length&&<tr><td colSpan={4}>No matching sentence words.</td></tr>}</tbody></table></div>
 </section>;
}
