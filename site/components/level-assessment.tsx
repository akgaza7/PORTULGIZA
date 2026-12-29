"use client";
import type { Route } from "next";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { ArcadeLevel } from "@/lib/arcade-content";
import type { AssessmentItem } from "@/lib/assessment-content";
import { PASS_PERCENT } from "@/lib/progression-rules";
import { useProgressState } from "@/lib/storage";
import { getLearningAccess } from "@/lib/learning-access";
import { speakEuropeanPortuguese, stopPortugueseVoice, preloadPortugueseVoice } from "@/components/speech-button";
import { VoiceControls } from "@/components/voice-controls";

const secondsFor = (q:AssessmentItem,level:ArcadeLevel)=>Math.min(45,Math.max(level==="start"?18:level==="smooth"?22:25,Math.ceil(q.pt.length/4)+12));

export function LevelAssessment({level,questions,testOnly}:{level:ArcadeLevel;questions:AssessmentItem[];testOnly:boolean}){
 const {ready,setProgress,progress,subscriptionStatus,trialEndsAt,higherAccess,ownerAccess}=useProgressState();
 const [phase,setPhase]=useState<"ready"|"playing"|"done">("ready");
 const [index,setIndex]=useState(0),[secs,setSecs]=useState(0),[answers,setAnswers]=useState<(string|null)[]>([]);
 const [paused,setPaused]=useState(false);
 const [elapsed,setElapsed]=useState(0);
 const [reviewVoice,setReviewVoice]=useState<string|null>(null);
 const indexRef=useRef(0),phaseRef=useRef("ready"),answersRef=useRef<(string|null)[]>([]),deadline=useRef(0),duration=useRef(0);
 const q=questions[index];
 const score=answers.filter((a,i)=>a===questions[i]?.answer).length;
 const percent=questions.length?Math.floor(score*100/questions.length):0;
 const passed=percent>=PASS_PERCENT;
 const nextLevel=level==="start"?"smooth":level==="smooth"?"sturdy":null;
 const access=getLearningAccess(progress,subscriptionStatus,trialEndsAt,new Date(),higherAccess,ownerAccess);
 const nextAvailable=nextLevel==="smooth"?access.canAccessSmooth:nextLevel==="sturdy"?access.canAccessSturdy:false;
 const missed=questions.filter((item,i)=>answers[i]!==item.answer);
 function replayMissed(text:string){
  setReviewVoice(text);
  if(!speakEuropeanPortuguese(text,{onEnd:()=>setReviewVoice(current=>current===text?null:current),onError:()=>setReviewVoice(current=>current===text?null:current)}))setReviewVoice(null);
 }
 function showQuestion(i:number){
  const item=questions[i];if(!item)return;
  indexRef.current=i;setIndex(i);setElapsed(0);duration.current=secondsFor(item,level)*1000;deadline.current=Date.now()+duration.current;setSecs(Math.ceil(duration.current/1000));
  speakEuropeanPortuguese(item.pt);
  preloadPortugueseVoice(questions.slice(i+1,i+4).map(next=>next.pt));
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
   {paused?<p>Test paused.</p>:<><button className="pg-assessment-prompt" data-portuguese-voice-managed="true" lang="pt-PT" onClick={()=>speakEuropeanPortuguese(q.pt)}>{q.pt} <small aria-label="Replay">🔊</small></button><div className="pg-assessment-choices">{q.choices.map(choice=><button key={choice} onClick={()=>submit(choice)}>{choice}</button>)}</div></>}
  </section>:<section className="pg-assessment-card">
   <h2>{passed?"Muito bem! You passed":"Keep practising"}</h2>
   <p className="pg-assessment-result">{percent}%</p><p>{score}/{questions.length} correct · Pass mark {PASS_PERCENT}%</p>
   {passed && nextLevel ? <div className="pg-test-next">
     <strong>Next level: {nextLevel.toUpperCase()}</strong>
     <p>{nextAvailable?"You’re ready to move on to "+nextLevel.toUpperCase()+".":"You passed this test. Complete the remaining "+level.toUpperCase()+" games and real world lessons"+(access.isPaidSubscriber?"":" and subscribe")+" to unlock "+nextLevel.toUpperCase()+"."}</p>
     {nextAvailable?<Link className="pg-test-continue" href={("/?level="+nextLevel+"#learn") as Route} onClick={stopPortugueseVoice}>Continue to {nextLevel.toUpperCase()} →</Link>:<Link className="pg-test-continue" href="/dashboard" onClick={stopPortugueseVoice}>Check what’s left →</Link>}
   </div>:passed?<p className="pg-test-next">Parabéns! You passed the final level test.</p>:<p className="pg-test-next">Review the words you missed, practise this level and try the test again.</p>}
   <div className="pg-assessment-tools"><Link href="/dashboard" onClick={stopPortugueseVoice}>My dashboard</Link><Link href={("/assessment/"+level) as Route} onClick={event=>{event.preventDefault();stopPortugueseVoice();location.reload()}}>Try another test</Link></div>
   {missed.length>0&&<details><summary>Review your missed questions ({missed.length})</summary><ul className="pg-assessment-review">{missed.map(item=><li key={item.pt}><button type="button" data-portuguese-voice-managed="true" lang="pt-PT" aria-label={"Hear "+item.pt} data-playing={reviewVoice===item.pt} onClick={()=>replayMissed(item.pt)}>{item.pt} <span aria-hidden="true">{reviewVoice===item.pt?"◖))":"🔊"}</span></button><span>{item.answer}</span></li>)}</ul></details>}
   {testOnly&&<p>Owner practice — results will not be saved.</p>}
  </section>}
 </main>
}
