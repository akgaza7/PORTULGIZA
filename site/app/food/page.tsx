"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {speakEuropeanPortuguese,stopPortugueseVoice} from "@/components/speech-button";
import {isVoiceEnabled,subscribeVoicePreference} from "@/lib/voice-preference";
import {FOOD_ENTRIES,FOOD_QUESTIONS} from "@/lib/food-content";
type Level=keyof typeof FOOD_QUESTIONS;
export default function FoodPage(){
 const [level,setLevel]=useState<Level>("start");
 const [playing,setPlaying]=useState<string|null>(null);
 useEffect(()=>{const unsub=subscribeVoicePreference(()=>{if(!isVoiceEnabled())setPlaying(null)});return()=>{unsub();stopPortugueseVoice()}},[]);
 function play(text:string){setPlaying(null);speakEuropeanPortuguese(text,{onStart:()=>setPlaying(text),onEnd:()=>setPlaying(current=>current===text?null:current),onError:()=>setPlaying(current=>current===text?null:current)})}
 return <main className="page-shell py-5 sm:py-8">
  <div className="mx-auto max-w-6xl">
   <div className="rounded-3xl bg-[#fff1d6] p-5 sm:p-7 shadow-sm border border-[#eed1a3]">
    <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl sm:text-3xl font-bold text-[#643b1f]">Portuguese food & culture</h1></div>
    <p className="mt-2 text-sm sm:text-base">Discover the flavours of Portugal. Tap a dish to hear the European Portuguese pronunciation.</p>
    <div className="mt-4 flex flex-wrap gap-2">{(["start","smooth","sturdy"] as const).map(l=><button type="button" key={l} aria-pressed={level===l} onClick={()=>{stopPortugueseVoice();setPlaying(null);setLevel(l)}} className={"min-h-11 rounded-xl px-4 text-sm font-bold "+(level===l?"bg-[#a94d22] text-white":"bg-white text-[#63381e] border border-[#cfa36d]")}>{l.toUpperCase()}</button>)}
    <Link href="/#game-library" className="ml-auto inline-flex items-center rounded-xl bg-[#167667] px-4 py-2 font-bold text-white">Games →</Link></div>
   </div>
   <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
     {FOOD_ENTRIES.map((e,i)=>{const q=FOOD_QUESTIONS[level][i];return <article key={e.id} className="overflow-hidden rounded-2xl bg-white border border-[#efd1aa] shadow-sm">
       <button type="button" data-portuguese-voice-managed="true" data-audio-playing={playing===q.pt} aria-label={"Hear "+q.pt+" — "+q.answer} title="Hear the Portuguese" onClick={()=>play(q.pt)} className="w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#167667]">
       <span role="img" aria-label={e.en} className="block aspect-square bg-[#fff8eb]" style={{backgroundImage:"url('/arcade-art/"+e.atlas+".webp')",backgroundSize:e.cols*100+"% "+e.cols*100+"%",backgroundPosition:(e.tile%e.cols)/(e.cols-1)*100+"% "+Math.floor(e.tile/e.cols)/(e.cols-1)*100+"%"}}/>
       <span className="block px-3 py-3"><span className="block font-bold text-sm text-[#63381e]" lang="pt-PT">{q.pt} <span aria-hidden="true">🔊</span></span><span className="block text-xs mt-1 text-[#55463a]">{q.answer}</span></span></button>
       {e.note&&<p className="px-3 pb-3 text-xs leading-relaxed text-[#55463a]">{e.note}</p>}
     </article>})}
   </div>
   <section className="mt-5 rounded-2xl border border-[#f0d3ae] bg-[#fff8e9] p-4">
    <h2 className="font-bold text-lg">At the Portuguese table</h2>
    <p className="mt-2 text-sm">In Portugal, breakfast is <span lang="pt-PT">pequeno-almoço</span>, lunch is <span lang="pt-PT">almoço</span>, a snack is <span lang="pt-PT">lanche</span>, and dinner is <span lang="pt-PT">jantar</span>. Say <span lang="pt-PT">sumo</span> for juice and <span lang="pt-PT">gelado</span> for ice cream.</p>
    <p className="mt-2 text-sm">Explore regional food traditions with <a href="https://www.visitportugal.com/" className="underline text-[#167667]" target="_blank" rel="noreferrer">Visit Portugal</a>.</p>
   </section>
  </div>
 </main>
}
