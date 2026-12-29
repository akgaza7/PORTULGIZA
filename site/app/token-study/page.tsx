"use client";
import Link from "next/link";
import {useState} from "react";
import {VoiceControls} from "@/components/voice-controls";
import {speakEuropeanPortuguese} from "@/components/speech-button";
import {DROP_STAGES} from "@/lib/drop-content";
export default function TokenStudyPage(){
 const [level,setLevel]=useState<keyof typeof DROP_STAGES>("start");
 return <main className="page-shell py-5 sm:py-8"><div className="mx-auto max-w-5xl">
   <section className="rounded-3xl bg-[#ddf7ff] border border-[#aad9f1] p-5">
    <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-bold text-[#17416b]">Learn the tokens</h1><VoiceControls compact/></div>
    <p className="mt-2 text-sm">Tap the words to hear them before playing Token Drop.</p>
    <div className="mt-4 flex flex-wrap gap-2">{(["start","smooth","sturdy"] as const).map(l=><button type="button" key={l} aria-pressed={level===l} onClick={()=>setLevel(l)} className={"min-h-11 rounded-xl px-4 text-sm font-bold "+(level===l?"bg-[#225da2] text-white":"bg-white text-[#17416b]")}>{l.toUpperCase()}</button>)}<Link href="/#game-library" className="ml-auto rounded-xl bg-[#167667] px-4 py-2 font-bold text-white">Games →</Link></div>
   </section>
   {DROP_STAGES[level].map(s=><section key={s.id} className="mt-4 rounded-2xl bg-white border border-[#cae4ec] p-4"><h2 className="font-bold text-lg text-[#17416b]">{s.title}</h2>
    {s.kind==="sentence"?<div className="grid gap-2 mt-3">{s.sentences?.map((sentence,i)=><button type="button" key={sentence} onClick={()=>speakEuropeanPortuguese(sentence)} className="rounded-xl bg-[#eef9ff] p-3 text-left"><strong lang="pt-PT">{sentence} 🔊</strong><span className="block text-sm">{s.tokens.find(t=>t.row===i)?.en}</span></button>)}</div>:<div className="grid gap-3 mt-3 sm:grid-cols-2 lg:grid-cols-3">{s.columns.map(c=><div key={c.id} className="rounded-xl border border-[#d8e9f3] bg-[#f8fcff] p-3"><h3 className="font-bold text-[#17416b]">{c.label}{c.hint&&<span className="text-xs font-normal"> · {c.hint}</span>}</h3><div className="flex flex-wrap gap-2 mt-2">{[...new Map(s.tokens.filter(t=>t.category===c.id).map(t=>[t.pt,t])).values()].map(t=><button key={t.pt} type="button" onClick={()=>speakEuropeanPortuguese(t.pt)} className="rounded-xl border border-[#c2dde8] px-3 py-2 text-sm bg-white text-left" style={c.color?{borderColor:c.color}:undefined}><span lang="pt-PT" className="block font-bold">{t.pt} 🔊</span><span className="block text-xs">{t.en}</span></button>)}</div></div>)}</div>}
   </section>)}
 </div></main>
}
