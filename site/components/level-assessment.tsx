"use client";
import type { Route } from "next";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { ArcadeLevel } from "@/lib/arcade-content";
import type { AssessmentItem } from "@/lib/assessment-content";
import { PASS_PERCENT } from "@/lib/progression-rules";
import { useProgressState } from "@/lib/storage";
import { speakEuropeanPortuguese, stopPortugueseVoice } from "@/components/speech-button";
import { VoiceControls } from "@/components/voice-controls";

const secondsFor = (q:AssessmentItem,level:ArcadeLevel)=>Math.min(45,Math.max(level==="start"?18:level==="smooth"?22:25,Math.ceil(q.pt.length/4)+12));

export function LevelAssessment({level,questions,testOnly}:{level:ArcadeLevel;questions:AssessmentItem[];testOnly:boolean}){
 const {ready,setProgress}=useProgressState();
 const [phase,setPhase]=useState<"ready"|"playing"|"done">("ready");
 const [index,setIndex]=useState(0),[secs,setSecs]=useState(0),[answers,setAnswers]=useState<(string|null)[]>([]);
 const [paused,setPaused]=useState(false);
 const [elapsed,setElapsed]=useState(0);
 const indexRef=useRef(0),phaseRef=useRef("ready"),answersRef=useRef<(string|null)[]>([]),deadline=useRef(0),duration=useRef(0);
 const q=questions[index];
 const score=answers.filter((a,i)=>a===questions[i]?.answer).length;
 const percent=questions.length?Math.floor(score*100/questions.length):0;
 function showQuestion(i:number){
  const item=questions[i];if(!item)return;
  indexRef.current=i;setIndex(i);setElapsed(0);duration.current=secondsFor(item,level)*1000;deadline.current=Date.now()+duration.current;setSecs(Math.ceil(duration.current/1000));
  speakEuropeanPortuguese(item.pt);
 }
 function start(){if(!ready||questions.length<25)return;phaseRef.current="playing";answersRef.current=[];setAnswers([]);setPaused(false);setPhase("playing");setElapsed(0);showQuestion(0)}
 function submit(answer:string|null){
  if(phaseRef.current!=="playing"||paused||indexRef.current!==index)return;
  const i=indexRef.current;
  if(answersRef.current.length!==i)return;
  const next=[...answersRef.current,answer];answersRef.current=next;setAnswers(next);
  if(next.length===questions.length){
   phaseRef.current="done";setPhase("done");stopPortugueseVoice();
   const result=Math.floor(next.filter((a,j)=>a===questions[j].answer).length*100/questions.length);
   if(!testOnly)setProgress(current=>({...current,levelTestResults:{...(current.levelTestResults??{}),[level]:{bestScore:Math.max(current.levelTestResults?.[level]?.bestScore??0,result),latestScore:result,completedAt:new Date().toISOString()}}}));
   return
  }
  showQuestion(i+1)
 }
 useEffect(()=>{
  if(phase!=="playing"||paused)return;
  const tick=()=>{const ms=Math.max(0,deadline.current-Date.now());setSecs(Math.ceil(ms/1000));setElapsed(Math.max(0,100*(1-ms/duration.current)));if(ms===0)submit(null)};
  const timer=window.setInterval(tick,100);return ()=>window.clearInterval(timer);
 },[phase,paused,index]);
 useEffect(()=>()=>stopPortugueseVoice(),[]);
 function togglePause(){
  if(!paused){setPaused(true);stopPortugueseVoice()}
  else{deadline.current=Date.now()+Math.max(1,secs)*1000;setPaused(false);speakEuropeanPortuguese(q.pt)}
 }
 return <main className="page-shell pg-assessment" data-learning-level={level}>
  <div className="pg-assessment-head"><Link href="/dashboard">← Dashboard</Link><h1>{level.toUpperCase()} TEST</h1><VoiceControls compact/></div>
  {phase==="ready"?<section className="pg-assessment-card">
   <h2>Ready for your level test?</h2><p>25 questions covering the vocabulary and sentences you have practised. Pass at {PASS_PERCENT}% (15/25).</p>
   <p>Each question has its own timer. No hints until the test is complete.</p>
   <button type="button" disabled={!ready||questions.length<25} className="pg-assessment-start" onClick={start}>Start test</button>
   {testOnly&&<p>Owner practice — results will not be saved.</p>}
  </section>:phase==="playing"?<section className="pg-assessment-card">
   <div className="pg-assessment-tools"><strong>Question {index+1}/{questions.length}</strong><button onClick={togglePause}>{paused?"Carry on":"Pause"}</button><Link href="/dashboard" onClick={stopPortugueseVoice}>Leave test</Link></div>
   <div className="pg-assessment-tempo" role="progressbar" aria-label="Tempo" aria-valuenow={Math.round(elapsed)} aria-valuemin={0} aria-valuemax={100}><span>TEMPO</span><div><i style={{width:elapsed+"%"}}/></div><strong>{secs}s</strong></div>
   {paused?<p>Test paused.</p>:<><button className="pg-assessment-prompt" lang="pt-PT" onClick={()=>speakEuropeanPortuguese(q.pt)}>{q.pt} <small aria-label="Replay">🔊</small></button><div className="pg-assessment-choices">{q.choices.map(choice=><button key={choice} onClick={()=>submit(choice)}>{choice}</button>)}</div></>}
  </section>:<section className="pg-assessment-card">
   <h2>{percent>=PASS_PERCENT?"Muito bem! You passed":"Keep practising"}</h2>
   <p className="pg-assessment-result">{percent}%</p><p>{score}/{questions.length} correct · Pass mark {PASS_PERCENT}%</p>
   <div className="pg-assessment-tools"><Link href="/dashboard">My dashboard</Link><Link href={("/assessment/"+level) as Route} onClick={event=>{event.preventDefault();location.reload()}}>Try another test</Link></div>
   <details><summary>Review your missed questions</summary>{questions.filter((item,i)=>answers[i]!==item.answer).map(item=><p key={item.pt}><button lang="pt-PT" onClick={()=>speakEuropeanPortuguese(item.pt)}>{item.pt} 🔊</button> — {item.answer}</p>)}</details>
  </section>}
 </main>
}
