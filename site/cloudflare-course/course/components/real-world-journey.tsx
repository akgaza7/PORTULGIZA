"use client";

import Link from 'next/link';
import { StudyView } from './portugal';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { speakEuropeanPortuguese, stopPortugueseVoice } from '@/components/speech-button';
import { VoiceControls } from '@/components/voice-controls';
import { JourneyPronunciation, SoundOutHelp } from '@/components/journey-pronunciation';
import { isVoiceEnabled, subscribeVoicePreference } from '@/lib/voice-preference';
import { canOpen, courseStatus, levels } from '@/lib/course-status';
import { markAnswerAttempt, markLessonActivity, markPracticeActivity, markScenarioLevelComplete, useProgressState, type AppProgress, type JourneyLessonProgress, type JourneyStageStats } from '@/lib/storage';
import { PASS_PERCENT, journeyFinalResult, journeyUnitPassed } from '@/lib/progression-rules';
import { JOURNEY, STAGES, canonical, discoverExample, finalItems, progressKey, shuffle, type JourneyLevel, type JourneyUnit, type Pair } from '@/lib/journey-content';

type RecordState=JourneyLessonProgress;
const emptyRecord:RecordState={stage:0,missed:[],passed:false};
const levelNames={start:'START',smooth:'SMOOTH',sturdy:'STURDY'};
const instructions=['Listen to the Portuguese word or phrase, then choose its English meaning.','Listen, then select the meaning. Replay as often as you need.','Read the English and choose the Portuguese without a model.','Use the model to put the Portuguese sentence in the correct order.','Build the Portuguese sentence without a model.','Imagine the real-life situation and choose what to say in Portuguese.','Practise anything you found difficult, without a model.'];
const themeCss=`.rw-pron-launch{display:flex;justify-content:flex-end;margin:10px 0 16px}.rw-sound-help{margin:6px 0 9px}.rw-sound-toggle{background:transparent;color:#ffe173;font-weight:750;font-size:.95rem;text-decoration:underline;text-underline-offset:3px;padding:5px}.rw-sound-toggle:disabled{opacity:.45;cursor:not-allowed}.rw-sound-note{margin:8px auto;max-width:620px;padding:12px 16px;border:1px solid #bbd8d3;border-radius:12px;background:#e1f3ea;color:#123745;text-align:center}.rw-model .rw-sound-note strong{font-size:1.2rem;color:#0a6656}.rw-model .rw-sound-note p{font-size:1rem;line-height:1.5;margin:8px auto 12px;color:#123745;max-width:38ch;text-wrap:pretty}
.rw-model .rw-sound-note strong{font-size:1.45rem;line-height:1.3;overflow-wrap:anywhere}
.rw-model .rw-sound-note small{display:block;font-size:.93rem;line-height:1.45;color:#22485a;margin:9px 0 0}
.rw-model .rw-sound-toggle{min-height:46px;padding:9px;line-height:1.35;cursor:pointer}
.rw-model .rw-sound-toggle:focus-visible{outline:3px solid #ffe173;outline-offset:3px}
.rw-model .guide-replay{background:#075e53;color:white;font-weight:800;border-radius:12px;min-height:46px;padding:10px 16px;line-height:1.35;cursor:pointer;max-width:100%}
.rw-model .guide-replay:focus-visible{outline:3px solid #15384c;outline-offset:3px}
.rw-model .guide-replay:disabled{cursor:default;opacity:.75}
.rw-body>.dashboard-voice{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:12px 0 20px}
.rw-stage-list .hf-short-step{display:none}@media(max-width:540px),(min-width:901px) and (max-width:1040px){.rw-stage-list .hf-short-step{display:inline}.rw-stage-list .hf-long-step{display:none}}
.rw-journey .rw-stage-list span{min-width:0;max-width:100%;overflow-wrap:anywhere}
.rw-journey .rw-model{overflow-wrap:anywhere}
.rw-journey .rw-choice,.rw-journey .rw-btn,.rw-journey .rw-tile {overflow-wrap:anywhere;white-space:normal;max-width:100%}
.rw-journey .rw-stage-label{margin-bottom:10px}
.rw-journey .rw-small{font-size:.93rem;line-height:1.5;color:#354e59}
.rw-journey .rw-back-slide{min-height:44px}
.rw-journey .rw-toolbar{margin-bottom:10px}
.rw-journey .rw-toolbar a,.rw-journey .rw-link{min-height:44px;display:inline-flex;align-items:center}
@media(max-width:900px){
 .rw-journey .rw-stage-list{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
 .rw-journey .rw-stage-list li{font-size:13px;line-height:1.28}
}
@media(max-width:540px){
 .rw-journey .rw-toolbar{gap:2px 8px}
 .rw-journey .rw-toolbar a,.rw-journey .rw-toolbar .rw-link{font-size:.89rem}
 .rw-journey .rw-stage-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
 .rw-journey .rw-stage-list li{flex-direction:row;justify-content:flex-start;text-align:left;gap:6px;min-height:44px;padding:6px 7px;font-size:13px;font-weight:650}
 .rw-journey .rw-stage-list strong{width:24px;height:24px;flex:0 0 24px;font-size:12px}
 .rw-body>.dashboard-voice{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin:6px 0 20px}
 .rw-body>.dashboard-voice p{grid-column:1/-1}
 .rw-body>.dashboard-voice .pg-audio-control{min-width:0!important;width:100%!important;min-height:46px!important;padding:6px!important;font-size:13px!important;justify-content:center}
 .rw-journey .rw-stage-label{gap:5px}
 .rw-journey .rw-slide-heading{gap:8px}
 .rw-journey .rw-stage-label h2{margin:0;font-size:1.24rem}
 .rw-journey .rw-model .rw-actions{margin-top:12px}
 .rw-journey .rw-model .rw-sound-note{margin-top:4px;padding:15px 12px}
 .rw-journey .rw-review article{flex-wrap:wrap;gap:6px}
 .rw-journey .rw-pronunciation{margin-top:0}
 .rw-journey .rw-pronunciation h2{margin-top:10px}
 .rw-journey .rw-pronunciation .rw-pron-search input{min-width:0}
}
@media(max-width:375px){
 .rw-journey .rw-stage-list li{font-size:12px;gap:4px;padding:5px}
 .rw-journey .rw-stage-list strong{flex:0 0 20px;width:20px;height:20px}
 .rw-journey .rw-task{padding:11px}
 .rw-journey .rw-model{padding:12px}
 .rw-journey .rw-toolbar .rw-link,.rw-journey .rw-toolbar a{font-size:13px}
}
@media(max-width:355px){
 .rw-body>.dashboard-voice .pg-audio-control{font-size:12px!important}
}


.rw-journey{--rw-ink:#142b3d;--rw-gold:#ffdb43;--rw-red:#d9342b;--rw-teal:#21b9b9;--rw-green:#40bc76;color:var(--rw-ink);max-width:1100px;margin:0 auto;padding:18px 14px 56px;font-size:16px}.rw-journey *{box-sizing:border-box}.rw-frame{border:1px solid #23465d;border-radius:22px;background:#fff9e8;box-shadow:0 9px 0 #162d3e12;overflow:hidden}.rw-header{background:#122638;color:#fff;padding:22px 24px 20px;position:relative;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}.rw-dots{height:12px;background-color:#142638;background-image:radial-gradient(circle,#ffd843 2.5px,transparent 3px),radial-gradient(circle,#f04b35 2.5px,transparent 3px),radial-gradient(circle,#42c9c2 2.5px,transparent 3px),radial-gradient(circle,#6bd279 2.5px,transparent 3px);background-size:48px 12px;background-position:0 0,12px 0,24px 0,36px 0}.rw-header h1{margin:0;font-size:clamp(23px,4vw,35px);font-weight:900;line-height:1.1;letter-spacing:-.035em}.rw-header p{margin:7px 0 0;color:#d5f9f2}.rw-level{display:inline-flex;align-items:center;gap:8px;background:var(--rw-gold);color:#192c3c;padding:9px 15px;font-weight:900;border-radius:99px;box-shadow:0 0 0 3px #ffdb4340}.rw-body{padding:clamp(14px,3vw,30px)}.rw-toolbar{display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between;align-items:center;margin-bottom:20px}.rw-toolbar a,.rw-back{color:#15546c;font-weight:800;text-decoration:underline;text-underline-offset:3px}.rw-unitgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.rw-unit{border:1px solid #c2ae8b;background:#fffefa;border-radius:19px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 4px 0 #e6c994}.rw-unit-top{padding:18px 20px;background:var(--unit-color);color:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px}.rw-unit-top h2{font-size:21px;font-weight:900;margin:0;line-height:1.15}.rw-unit-body{padding:18px;display:flex;flex-direction:column;gap:14px;flex:1}.rw-unit-body p{margin:0;color:#334956}.rw-badge{background:#fff9e8;color:#1b3f4a;border-radius:12px;padding:5px 9px;white-space:nowrap;font-size:13px;font-weight:850}.rw-btn{border:1px solid #173241;border-radius:12px;background:#ffdb43;color:#172b3b;font-weight:900;padding:12px 18px;min-height:46px;cursor:pointer;box-shadow:0 3px 0 #bd921f;transition:transform .16s,box-shadow .16s}.rw-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 5px 0 #bd921f}.rw-btn:focus-visible,.rw-choice:focus-visible,.rw-tile:focus-visible,.rw-link:focus-visible{outline:3px solid #c42331;outline-offset:3px}.rw-btn:disabled,.rw-choice:disabled,.rw-tile:disabled{opacity:.55;cursor:default}.rw-btn.rw-secondary{background:#e4f6f0;box-shadow:none;color:#124c43;border-color:#739c91}.rw-btn.rw-submit{background:#077959;color:white;box-shadow:0 3px 0 #074e3d}.rw-link{background:none;border:0;padding:3px;color:#17516b;text-decoration:underline;cursor:pointer;font-weight:800}.rw-stage-list{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px;margin:0 0 20px;padding:0;list-style:none}.rw-stage-list li{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;text-align:center;border:1px solid #d0c6ac;background:#fffdf6;padding:9px 3px;border-radius:10px;font-size:11px;line-height:1.1;font-weight:700;min-height:66px}.rw-stage-list strong{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#e4dfd3;color:#354b57;font-size:13px}.rw-stage-list .rw-past strong{background:#007758;color:white}.rw-stage-list .rw-active{border:2px solid #087c70;box-shadow:0 0 0 3px #ffd84390}.rw-stage-list .rw-active strong{background:#132d3e;color:#ffdf4c}.rw-stage-list .rw-active span{font-weight:900;color:#0b5550}.rw-task{padding:clamp(15px,3vw,30px);border:1px solid #c7aa63;border-radius:20px;background:#fffefa;min-height:360px}.rw-task,.rw-feedback-group,.rw-answer-group{scroll-margin-top:12px;scroll-margin-bottom:12px}.rw-model .rw-example-heading{font-size:15px;font-weight:850;color:#ffdf53}.rw-example-action{background:var(--rw-gold);color:#172b3b;box-shadow:0 0 0 4px #ffdb4340,0 3px 0 #bd921f}.rw-example-action:disabled{opacity:1;cursor:wait}.rw-model .rw-example-progress p{font-size:14px;color:#e5f8f5;margin:12px 0 4px}.rw-example-skip{color:white;background:transparent;border:0;text-decoration:underline;text-underline-offset:3px;padding:6px;cursor:pointer;font-size:13px}.rw-task h2{font-size:clamp(22px,3vw,30px);font-weight:900;margin:0 0 4px}.rw-task p{margin:0}.rw-count{font-weight:900;color:#075b61}.rw-meter{height:9px;background:#e4e1d8;border-radius:99px;overflow:hidden;margin:15px 0 18px}.rw-meter span{display:block;height:100%;background:linear-gradient(90deg,#07866b,#28bdbc,#ffcf38);transition:width .2s}.rw-model{padding:18px;border-radius:16px;background:#14384e;color:#fff;margin:12px 0 18px;text-align:center;border-bottom:6px solid #ffd843}.rw-model strong{display:block;font-size:clamp(22px,4vw,36px);line-height:1.25;color:#ffdf53;font-weight:900}.rw-model p{margin-top:8px;color:#fff}.rw-prompt{font-weight:850;font-size:clamp(19px,3vw,27px);text-align:center;margin:14px 0!important}.rw-target-word{color:#086a60}.rw-answers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:16px 0}.rw-choice,.rw-tile{cursor:pointer;border:1px solid #508c98;background:#e9f7f4;color:#102f3d;font-weight:800;border-radius:12px;min-height:52px;padding:12px;font-size:clamp(16px,2.5vw,19px);box-shadow:0 3px 0 #8cc0c4}.rw-choice:hover:not(:disabled),.rw-tile:hover:not(:disabled){background:#fff1b5}.rw-choice[data-result='correct'],.rw-tile[data-result='correct']{background:#0a7758;color:white;box-shadow:0 3px 0 #084a3a}.rw-choice[data-result='wrong']{background:#fbe4dc;box-shadow:0 3px 0 #d39081;border-color:#bd4438;color:#95281e}.rw-answerbox{min-height:86px;border:2px dashed #629e9d;border-radius:14px;background:#e7f5f2;padding:10px;display:flex;align-content:center;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;margin:12px 0}.rw-tilebank{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;margin:16px 0}.rw-answerbox .rw-tile{background:#14455e;color:white;box-shadow:0 3px 0 #092a37}.rw-feedback{padding:12px 15px;border-radius:12px;margin:18px 0 8px;font-weight:750;background:#e3f7ed;color:#075a43;border-left:5px solid #168a64}.rw-feedback.rw-wrong{color:#8a231a;background:#fae5dd;border-color:#d13c2a}.rw-actions{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:18px 0 0}.rw-summary{text-align:center;padding:26px 12px}.rw-summary h2{font-size:clamp(24px,4vw,35px);font-weight:900}.rw-stat{display:inline-block;background:#14384e;color:white;border-radius:14px;font-size:36px;font-weight:900;padding:16px 24px;margin:18px}.rw-review{border-top:1px solid #d9cfb7;text-align:left;margin:18px 0;padding:12px 0}.rw-review article{display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid #e0d7c2;padding:10px}.rw-foot{margin-top:22px;text-align:center}.rw-end{border:1px solid #0b6d68;background:#def4ee;padding:18px;border-radius:16px;margin-top:22px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}.rw-end h2{font-size:22px;font-weight:900}.rw-end p{margin:5px 0;color:#385b61}.rw-slide-heading,.rw-slide-nav{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.rw-slide-nav{justify-content:space-between;margin:12px 0}.rw-back-slide{padding:7px 12px;min-height:38px;font-size:14px}.rw-auto-next{font-size:13px;margin-top:6px!important;font-weight:650}.rw-stage-label{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.rw-unit-meter{height:7px;background:#e6dfce;border-radius:10px;overflow:hidden}.rw-unit-meter span{height:100%;display:block;background:#168b6f}.rw-small{font-size:13px;color:#52646a}.rw-voice{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}.rw-choice[data-result]:disabled{opacity:1}.rw-listen{font-size:28px;color:#ffda43;background:#132d3e;border:0;border-radius:50%;width:72px;height:72px;cursor:pointer;display:inline-grid;place-items:center}.rw-reveal{color:#1e5668;font-weight:700;}@media(max-width:680px){.rw-unitgrid,.rw-answers{grid-template-columns:1fr}.rw-stage-list{grid-template-columns:repeat(4,minmax(0,1fr))}.rw-header{padding:18px}.rw-body{padding:12px}.rw-task{min-height:0;padding:15px}.rw-model{padding:13px}.rw-answerbox{min-height:70px}.rw-unit-top{padding:14px}.rw-unit-body{padding:14px}}@media(prefers-reduced-motion:reduce){.rw-journey *{transition:none!important;animation:none!important}}`;

function tiles(text:string,level:JourneyLevel){const words=text.trim().split(/\s+/);if(level==='start'||words.length<=6)return words;const chunks:string[]=[];for(let i=0;i<words.length;i+=2)chunks.push(words.slice(i,i+2).join(' '));return chunks;}
function selectTest(unit:JourneyUnit){const a=shuffle(unit.words).slice(0,5),b=shuffle(unit.sentences).slice(0,5);return shuffle([...a,...b]);}
function stageItems(unit:JourneyUnit,stage:number,missed:string[]){if(stage===0)return unit.words;if(stage<=2)return shuffle(unit.words);if(stage<=5)return shuffle(unit.sentences);if(stage===6){const all=[...unit.words,...unit.sentences],weak=all.filter(p=>missed.includes(p.id));return shuffle(weak.length?weak:all);}return selectTest(unit);}
function ProgressSteps({stage}:{stage:number}){return <ol className="rw-stage-list" aria-label="Learning stages">{[...STAGES,'Unit test'].map((name,i)=><li key={name} className={i===stage?'rw-active':i<stage?'rw-past':''} aria-current={i===stage?'step':undefined}><strong>{i<stage?'✓':i+1}</strong><span>{name==='Practise independently'?<><span className="hf-long-step">Practise independently</span><span className="hf-short-step">Solo practice</span></>:name}</span></li>)}</ol>}

// Wait for React's new content to be laid out, then reveal the relevant learning area.
function scheduleLearningScroll(target: HTMLElement | null, block: ScrollLogicalPosition = 'start') {
  const frame=window.requestAnimationFrame(()=>{
    if(target?.isConnected){
      const align=block==='nearest'&&target.getBoundingClientRect().height>window.innerHeight-24?'end':block;
      target.scrollIntoView({block:align,inline:'nearest',behavior:'instant'});
    }
  });
  return ()=>window.cancelAnimationFrame(frame);
}

function schedulePageTop() {
  const frame=window.requestAnimationFrame(()=>window.scrollTo({top:0,left:0,behavior:"instant"}));
  return ()=>window.cancelAnimationFrame(frame);
}

function Activity({level,items,pool,stage,final=false,onAttempt,onFinish}:{level:JourneyLevel;items:Pair[];pool:Pair[];stage:number;final?:boolean;onAttempt:(item:Pair,answer:string,correct:boolean,kind:'sentenceBuilder'|'listening'|'flashcard'|'roleplay'|'quiz',prompt:string,expected:string,stats:JourneyStageStats)=>void;onFinish:(correct:number,total:number,missed:Pair[])=>void}){
 const [index,setIndex]=useState(0),[chosen,setChosen]=useState<string|null>(null),[result,setResult]=useState<'correct'|'wrong'|null>(null),[selection,setSelection]=useState<number[]>([]),[showTranscript,setShowTranscript]=useState(false),[right,setRight]=useState(0),[wrongItems,setWrongItems]=useState<Pair[]>([]);
 const [exampleStatus,setExampleStatus]=useState<'pending'|'playing'|'complete'>('pending');
 const [reviewIndex,setReviewIndex]=useState<number|null>(null),[autoReady,setAutoReady]=useState(false),[autoHeld,setAutoHeld]=useState(false);
 const answeredIndices=useRef(new Set<number>()),completedIndices=useRef(new Set<number>()),firstCorrect=useRef(0),neededRetry=useRef(0),advanced=useRef(-1);
 const taskRef=useRef<HTMLElement>(null); const feedbackRef=useRef<HTMLDivElement>(null); const answerRef=useRef<HTMLDivElement>(null); const examplePlayback=useRef(0);
 const locked=useRef(false); const item=items[index]; const testing=stage===7||final;const builder=stage===3||stage===4;const englishChoices=stage===0||stage===1||(testing&&index%2===0);const expected=builder||!englishChoices?item.pt:item.en;
 const chunks=useMemo(()=>tiles(item.pt,level),[item.pt,level]);const order=useMemo(()=>{const list=shuffle(chunks.map((_,i)=>i));return list.length>1&&list.every((v,i)=>v===i)?[...list.slice(1),list[0]]:list;},[chunks]);
 const options=useMemo(()=>{const field=englishChoices?'en':'pt';const similar=pool.filter(p=>(stage!==0||p.id.startsWith('w'))&&p.id!==item.id&&canonical(p[field])!==canonical(item[field]));const distinct=[...new Map(shuffle(similar).map(p=>[canonical(p[field]),p[field]])).values()].slice(0,3);return shuffle([item[field],...distinct]);},[item,englishChoices,pool,stage]);
 const contextSentence=stage===0?discoverExample(level,item,pool):undefined;
 const questionPrompt=(englishChoices?`What does “${item.pt}” mean?`:`How do you say “${item.en}” in Portuguese?`);
 // New questions reveal the model; the example's end reveals the answer choices.
 useEffect(()=>{if(reviewIndex!==null)return scheduleLearningScroll(taskRef.current);if(result)return scheduleLearningScroll(feedbackRef.current,'nearest');if(contextSentence&&exampleStatus==='complete')return scheduleLearningScroll(answerRef.current,'nearest');if(exampleStatus!=='playing')return scheduleLearningScroll(taskRef.current);},[index,result,exampleStatus,contextSentence,reviewIndex]);
 useEffect(()=>()=>{examplePlayback.current++;},[]);
 useEffect(()=>{if(exampleStatus!=='playing')return;const changed=()=>{if(!isVoiceEnabled()){examplePlayback.current++;setExampleStatus('complete');}};const unsubscribe=subscribeVoicePreference(changed);changed();return unsubscribe;},[exampleStatus]);
 useEffect(()=>{if(stage===0||stage===1||stage===3)speakEuropeanPortuguese(item.pt);return()=>stopPortugueseVoice();},[item.pt,stage]);
 const canAnswer=!contextSentence||exampleStatus==='complete';
 const finishExample=(token:number)=>{if(token===examplePlayback.current)setExampleStatus('complete');};
 const listenExample=()=>{if(!contextSentence)return;if(result){speakEuropeanPortuguese(contextSentence.pt);return;}if(exampleStatus==='complete'){const reveal=()=>scheduleLearningScroll(answerRef.current,'nearest');if(!speakEuropeanPortuguese(contextSentence.pt,{onEnd:reveal,onError:reveal}))reveal();return;}const token=++examplePlayback.current;setExampleStatus('playing');const done=()=>finishExample(token);if(!speakEuropeanPortuguese(contextSentence.pt,{onEnd:done,onError:done}))done();};
 const continueFromText=()=>{examplePlayback.current++;stopPortugueseVoice();setExampleStatus('complete');};
 const complete=(answer:string)=>{
  if(reviewIndex!==null||!canAnswer||locked.current||result==='correct'||(testing&&result))return;
  locked.current=true;const correct=canonical(answer)===canonical(expected);setChosen(answer);setResult(correct?'correct':'wrong');setAutoReady(false);setAutoHeld(false);
  if(!answeredIndices.current.has(index)){answeredIndices.current.add(index);if(correct)firstCorrect.current++;else neededRetry.current++;}
  if(correct||testing)completedIndices.current.add(index);
  const stats:JourneyStageStats={total:items.length,completed:completedIndices.current.size,firstCorrect:firstCorrect.current,neededRetry:neededRetry.current,finished:completedIndices.current.size===items.length,updatedAt:new Date().toISOString()};
  const kind=testing?'quiz':builder?'sentenceBuilder':stage===1?'listening':stage===5?'roleplay':'flashcard';
  onAttempt(item,answer,correct,kind,questionPrompt,expected,stats);
  if(correct)setRight(v=>v+1);else setWrongItems(prev=>prev.some(p=>p.id===item.id)?prev:[...prev,item]);
  if(correct){const done=()=>setAutoReady(true);if(!speakEuropeanPortuguese(item.pt,{onEnd:done,onError:done}))done();}
  else if(testing)speakEuropeanPortuguese(item.pt);else stopPortugueseVoice();
 };
 const retry=()=>{locked.current=false;setChosen(null);setResult(null);setSelection([]);};
 const next=useCallback(()=>{if(reviewIndex!==null||!result||(!testing&&result!=='correct')||advanced.current===index)return;advanced.current=index;stopPortugueseVoice();if(index+1===items.length){onFinish(right,items.length,wrongItems);return;}locked.current=false;setIndex(index+1);setChosen(null);setResult(null);setSelection([]);setShowTranscript(false);examplePlayback.current++;setExampleStatus('pending');setAutoReady(false);setAutoHeld(false);},[reviewIndex,result,testing,index,items.length,onFinish,right,wrongItems]);
 // Wait for the correct-answer recording to finish before advancing; the backup keeps a stalled device voice from blocking learning.
 useEffect(()=>{if(result!=='correct'||autoHeld||reviewIndex!==null)return;const timeout=window.setTimeout(next,autoReady?1100:25000);return()=>window.clearTimeout(timeout);},[result,autoReady,autoHeld,reviewIndex,next]);
 useEffect(()=>{if(result!=='correct'||autoReady)return;const changed=()=>{if(!isVoiceEnabled())setAutoReady(true);};const unsub=subscribeVoicePreference(changed);changed();return unsub;},[result,autoReady]);
 const goBack=()=>{if((reviewIndex??index)<=0)return;stopPortugueseVoice();examplePlayback.current++;if(exampleStatus==='playing')setExampleStatus('pending');if(result==='correct')setAutoHeld(true);setReviewIndex((reviewIndex??index)-1);};
 const returnToQuestion=()=>{stopPortugueseVoice();setReviewIndex(null);if(result==='correct'){setAutoHeld(false);setAutoReady(true);}if(!result&&(stage===0||stage===1||stage===3))speakEuropeanPortuguese(item.pt);};
 const reviewForward=()=>{if(reviewIndex===null)return;if(reviewIndex+1<index){stopPortugueseVoice();setReviewIndex(reviewIndex+1);}else returnToQuestion();};
 const add=(i:number)=>{if(!result&&Number.isInteger(i)&&i>=0&&i<chunks.length)setSelection(prev=>prev.includes(i)?prev:[...prev,i]);};
 if(reviewIndex!==null){const previous=items[reviewIndex];const example=discoverExample(level,previous,pool);return <section ref={taskRef} className="rw-task" aria-label="Review previous slide"><div className="rw-stage-label"><h2>Review previous slide</h2><span className="rw-count">{reviewIndex+1}/{items.length}</span></div><div className="rw-slide-nav"><button type="button" className="rw-btn rw-secondary" onClick={goBack} disabled={reviewIndex===0}>← Back</button><button type="button" className="rw-btn rw-submit" onClick={reviewForward}>{reviewIndex+1<index?'Forward →':'Return to current question →'}</button></div><div className="rw-model"><strong lang="pt-PT">{previous.pt}</strong><p>{previous.en}</p><SoundOutHelp key={previous.id} text={previous.pt}/><div className="rw-actions"><button type="button" className="rw-btn rw-secondary" data-portuguese-voice-managed="true" onClick={()=>speakEuropeanPortuguese(previous.pt)}>🔊 Hear again</button></div>{example&&<div className="mt-4 border-t border-white/30 pt-3"><p className="rw-example-heading">In a sentence</p><p lang="pt-PT" className="font-bold text-lg">{example.pt}</p><p>{example.en}</p><button type="button" className="rw-btn rw-secondary mt-3" data-portuguese-voice-managed="true" onClick={()=>speakEuropeanPortuguese(example.pt)}>🔊 Listen to the sentence</button></div>}</div><p className="rw-small">Review only · your recorded answers and progress stay the same.</p>{reviewIndex+1<index&&<div className="rw-actions"><button type="button" className="rw-btn rw-submit" onClick={returnToQuestion}>Return to current question →</button></div>}</section>;}
 return <section ref={taskRef} className="rw-task" aria-label={final?'Final assessment':stage===7?'Unit test':STAGES[stage] }>
  <div className="rw-stage-label"><div className="rw-slide-heading">{index>0&&<button type="button" className="rw-btn rw-secondary rw-back-slide" onClick={goBack}>← Back</button>}<h2>{final?'Final level test':stage===7?'Check your learning':STAGES[stage]}</h2></div><span className="rw-count">{index+(result==='correct'||(testing&&result)?1:0)}/{items.length}</span></div>
  <p className="rw-small">{testing?'Choose the answer. Your first answer counts.':contextSentence?'Listen and repeat. Then hear the sentence.':instructions[stage]}</p><div className="rw-meter" role="progressbar" aria-label="Questions completed" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={index+(result==='correct'||(testing&&result)?1:0)}><span style={{width:`${100*(index+(result==='correct'||(testing&&result)?1:0))/items.length}%`}}/></div>
  {stage===0&&<div className="rw-model"><strong lang="pt-PT">{item.pt}</strong><p>{item.en}</p><SoundOutHelp key={item.id} text={item.pt} disabled={exampleStatus==='playing'||result==='correct'}/><div className="rw-actions"><button className="rw-btn rw-secondary" data-portuguese-voice-managed="true" disabled={exampleStatus==='playing'||result==='correct'} onClick={()=>speakEuropeanPortuguese(item.pt)}>🔊 Hear the word</button></div>{contextSentence&&<div className="mt-4 border-t border-white/30 pt-3"><p className="rw-example-heading">In a sentence</p><p lang="pt-PT" className="font-bold text-lg">{contextSentence.pt}</p><p>{contextSentence.en}</p><button type="button" className={`rw-btn mt-3 ${exampleStatus==='complete'?'rw-secondary':'rw-example-action'}`} data-portuguese-voice-managed="true" disabled={exampleStatus==='playing'||result==='correct'} aria-busy={exampleStatus==='playing'} onClick={listenExample}>🔊 {exampleStatus==='complete'?'Replay the sentence':exampleStatus==='playing'?'Listening…':'Hear the sentence'}</button>{exampleStatus==='playing'&&<div className="rw-example-progress"><p role="status">The choices will appear after the recording.</p><button type="button" className="rw-example-skip" onClick={continueFromText}>Continue using the written example</button></div>}</div>}</div>}
  {stage===1&&<div className="rw-model"><button className="rw-listen" data-portuguese-voice-managed="true" aria-label="Replay Portuguese word" onClick={()=>speakEuropeanPortuguese(item.pt)}>🔊</button><p>{showTranscript?<strong lang="pt-PT">{item.pt}</strong>:'Listen to the Portuguese'}</p><button className="rw-btn rw-secondary" onClick={()=>setShowTranscript(v=>!v)}>{showTranscript?'Hide text':'Show text if needed'}</button></div>}
  {stage===3&&<div className="rw-model"><strong lang="pt-PT">{item.pt}</strong><p>{item.en}</p><div className="rw-actions"><button className="rw-btn rw-secondary" data-portuguese-voice-managed="true" onClick={()=>speakEuropeanPortuguese(item.pt)}>🔊 Hear sentence</button></div></div>}
  {builder?<><p className="rw-prompt">{item.en}</p><div className="rw-answerbox" aria-label="Your sentence" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const raw=e.dataTransfer.getData('text/plain');if(/^\d+$/.test(raw))add(Number(raw));}}>{selection.length?selection.map(i=><button type="button" key={i} className="rw-tile" lang="pt-PT" disabled={!!result} onClick={()=>setSelection(v=>v.filter(x=>x!==i))}>{chunks[i]}</button>):<span className="rw-small">Tap or drag the tiles here</span>}</div><div className="rw-tilebank">{order.filter(i=>!selection.includes(i)).map(i=><button type="button" key={i} className="rw-tile" lang="pt-PT" disabled={!!result} draggable={!result} onDragStart={e=>e.dataTransfer.setData('text/plain',String(i))} onClick={()=>add(i)}>{chunks[i]}</button>)}</div>{!result&&<div className="rw-actions"><button className="rw-btn rw-secondary" onClick={()=>setSelection([])}>Clear</button><button className="rw-btn rw-submit" disabled={selection.length!==chunks.length} onClick={()=>complete(selection.map(i=>chunks[i]).join(' '))}>Check sentence</button></div>}</>:canAnswer?<div ref={answerRef} className="rw-answer-group"><p className="rw-prompt">{stage===0?<>What does <span lang="pt-PT" className="rw-target-word">“{item.pt}”</span> mean in English?</>:stage===1?'What did you hear?':stage===5?`You need to say: “${item.en}”`:englishChoices?questionPrompt:item.en}</p>{stage===0&&!result&&<div className="rw-voice"><button type="button" className="rw-btn rw-secondary" data-portuguese-voice-managed="true" onClick={()=>speakEuropeanPortuguese(item.pt)}>🔊 Hear “{item.pt}” again</button></div>}{testing&&englishChoices&&<div className="rw-voice"><button className="rw-btn rw-secondary" data-portuguese-voice-managed="true" onClick={()=>speakEuropeanPortuguese(item.pt)}>🔊 Listen</button></div>}<div className="rw-answers">{options.map(option=><button type="button" key={option} className="rw-choice" lang={englishChoices?'en':'pt-PT'} data-result={result&&option===chosen?result:undefined} disabled={!!result} onClick={()=>complete(option)}>{option}</button>)}</div></div>:null}
  {result&&<div ref={feedbackRef} className="rw-feedback-group"><div className={`rw-feedback ${result==='wrong'?'rw-wrong':''}`} role="status">{result==='correct'?'✓ Muito bem!':testing?'Not quite.':'Not quite — try again.'} <strong lang="pt-PT">{item.pt}</strong> — {item.en}{result==='correct'&&!autoHeld&&<p className="rw-auto-next">Next slide opens automatically after the audio.</p>}</div><div className="rw-actions">{(result==='correct'||testing)?<><button className="rw-btn rw-secondary" data-portuguese-voice-managed="true" onClick={()=>{if(result==='correct'){setAutoReady(false);setAutoHeld(false);const done=()=>setAutoReady(true);if(!speakEuropeanPortuguese(item.pt,{onEnd:done,onError:done}))done();}else speakEuropeanPortuguese(item.pt);}}>🔊 Hear answer</button>{result==='wrong'&&testing&&<button className="rw-btn rw-submit" onClick={next}>{index+1===items.length?'Finish this stage':'Next →'}</button>}</>:<><button className="rw-btn rw-secondary" data-portuguese-voice-managed="true" onClick={()=>speakEuropeanPortuguese(item.pt)}>🔊 Hear answer</button><button className="rw-btn" onClick={retry}>Try again</button></>}</div></div>}
 </section>;
}

export function RealWorldJourney({level='start',initialSlug,sounds=false,assessment=false}:{level?:JourneyLevel;initialSlug?:string;sounds?:boolean;assessment?:boolean}){
 const {progress,setProgress,ready}=useProgressState();
 const allowed=ready&&canOpen(progress,level);
 const course=courseStatus(progress,level);
 const nextLevel=levels[levels.indexOf(level)+1];
 const [,setRun]=useState(0);
 useEffect(()=>{const refresh=()=>setRun(n=>n+1);window.addEventListener('pageshow',refresh);window.addEventListener('storage',refresh);return()=>{window.removeEventListener('pageshow',refresh);window.removeEventListener('storage',refresh)}},[]);
 const units=JOURNEY[level];const [active,setActive]=useState<string|null>(initialSlug&&units.some(u=>u.slug===initialSlug)?initialSlug:null);const [stage,setStage]=useState(0);const [round,setRound]=useState(0);const [roundItems,setRoundItems]=useState<Pair[]>([]);const [stageResult,setStageResult]=useState<{correct:number;total:number;missed:Pair[]}|null>(null);const [sessionMisses,setSessionMisses]=useState<string[]>([]);const started=useRef(false);
 const summaryRef=useRef<HTMLElement>(null);
 const showPronunciation=sounds;
 function closePronunciation(){stopPortugueseVoice();window.location.assign('/study/'+level);}
 // The activity owns question scrolling. Only the lesson list returns to page top.
 useEffect(()=>{if(!ready||!allowed)return;if(!active)return schedulePageTop();if(stageResult)return scheduleLearningScroll(summaryRef.current);},[active,round,stageResult,ready,allowed]);
 const records=progress.realWorldJourney??{};const lesson=units.find(u=>u.slug===active);const final=active==='final';const pool=useMemo(()=>final?units.flatMap(u=>[...u.words,...u.sentences].map(p=>({...p,id:`${u.slug}:${p.id}`}))):lesson?[...lesson.words,...lesson.sentences]:[],[final,lesson,units]);
 const allPassed=allowed&&course.canTest;
 function launch(u:JourneyUnit,s:number,missed:string[]){stopPortugueseVoice();setActive(u.slug);setStage(s);setRoundItems(stageItems(u,s,missed));setSessionMisses(missed);setStageResult(null);setRound(v=>v+1);}
 function open(u:JourneyUnit){const saved=records[progressKey(level,u.slug)]??emptyRecord;launch(u,saved.passed?0:Math.min(7,Math.max(0,saved.stage)),saved.passed?[]:saved.missed);}
 useEffect(()=>{if(ready&&allowed&&lesson&&!started.current){started.current=true;const saved=records[progressKey(level,lesson.slug)]??emptyRecord;setStage(saved.passed?0:Math.min(7,Math.max(0,saved.stage)));setSessionMisses(saved.passed?[]:saved.missed);setRoundItems(stageItems(lesson,saved.passed?0:Math.min(7,Math.max(0,saved.stage)),saved.passed?[]:saved.missed));}},[ready,allowed,lesson,records,level]);
 useEffect(()=>{
  if(!ready||!allowed||active||assessment||sounds||started.current)return;
  const slug=new URLSearchParams(location.search).get("unit");
  const u=units.find(unit=>unit.slug===slug);
  if(u){started.current=true;open(u);}
 },[ready,allowed]);
 function saveRecord(slug:string,record:RecordState,score?:number){setProgress(p=>{const previous=p.realWorldJourney?.[progressKey(level,slug)];const next={...p,realWorldJourney:{...p.realWorldJourney,[progressKey(level,slug)]:{...previous,...record,stage:Math.max(previous?.stage??0,record.stage),updatedAt:new Date().toISOString(),passed:previous?.passed||record.passed,score:score===undefined?previous?.score:Math.max(previous?.score??0,score)}}};if(level==='start'&&score!==undefined){return markLessonActivity(markPracticeActivity(next,slug,'phraseBuilder'),slug,score);}return next;});}
 function attempt(item:Pair,answer:string,correct:boolean,kind:'sentenceBuilder'|'listening'|'flashcard'|'roleplay'|'quiz',prompt:string,expected:string,stats:JourneyStageStats){const slug=final?item.id.split(':')[0]:lesson!.slug;if(!correct&&!final)setSessionMisses(prev=>prev.includes(item.id)?prev:[...prev,item.id]);setProgress(p=>{let next=markAnswerAttempt(p,{lessonSlug:slug,activity:kind,prompt:`${levelNames[level]} · ${prompt}`,correctAnswer:expected,learnerAnswer:answer,correct});if(kind==='sentenceBuilder'&&level==='start')next=markPracticeActivity(next,slug,correct?'phraseBuilderCorrect':'phraseBuilderIncorrect');if(!final){const key=progressKey(level,slug);const previous=next.realWorldJourney?.[key]??emptyRecord;const old=previous.stages?.[stage];next={...next,realWorldJourney:{...next.realWorldJourney,[key]:{...previous,updatedAt:stats.updatedAt,missed:!correct?[...new Set([...previous.missed,item.id])]:previous.missed,stages:{...previous.stages,[stage]:old?.finished&&!stats.finished?old:stats}}}};}return next;});}
 function finish(correct:number,total:number,missed:Pair[]){setStageResult({correct,total,missed});if(final){if(!allPassed||total!==20)return;const score=Math.round(100*correct/total);setProgress(p=>{let next:AppProgress={...p,realWorldFinalResults:{...p.realWorldFinalResults,[level]:{bestScore:Math.max(p.realWorldFinalResults?.[level]?.bestScore??0,score),latestScore:score,completedAt:new Date().toISOString()}}};if(level!=='start')next=markScenarioLevelComplete(next,level,correct,total);return next;});return;}if(!lesson)return;const previous=records[progressKey(level,lesson.slug)]??emptyRecord;const combined=[...new Set([...sessionMisses,...missed.map(item=>item.id)])];if(stage===7){const score=Math.round(100*correct/total);saveRecord(lesson.slug,{stage:7,missed:combined,passed:score>=PASS_PERCENT},score);}else saveRecord(lesson.slug,{stage:Math.max(previous.stage,stage+1),missed:combined,passed:false});}
 function beginFinal(){if(!allPassed)return;stopPortugueseVoice();setActive('final');setStage(7);setRoundItems(finalItems(level));setStageResult(null);setRound(v=>v+1);}
 function back(){stopPortugueseVoice();setActive(null);setRoundItems([]);setStageResult(null);}
 function nextStage(){if(!lesson)return;const weak=[...new Set([...sessionMisses,...(stageResult?.missed.map(p=>p.id)??[])])];launch(lesson,Math.min(7,stage+1),weak);}
 const score=stageResult?Math.round(100*stageResult.correct/stageResult.total):0;const test=stage===7||final;
 if(!ready)return <main className="rw-journey"><style>{themeCss}</style><p role="status">Loading your learning journey…</p></main>;
 if(!allowed)return <main className="rw-journey"><style>{themeCss}</style><section className="rw-frame"><div className="rw-body"><h1>{levelNames[level]} is locked</h1><p>{level==='start'?'Start your free trial to begin learning.':'Finish the previous level and score at least 60% on its final test.'}</p><Link href="/dashboard" className="rw-btn">Check what’s left →</Link></div></section></main>;
 const focus=Math.max(0,units.findIndex(u=>!journeyUnitPassed(progress,level,u.slug)));
 const suggested=units[focus],begun=records[progressKey(level,suggested.slug)];
 const selectUnit=(u:JourneyUnit)=>{started.current=true;open(u)};
 const testPanel=(<>
 <section className="rw-end" id="level-test">
  <div><h2>Final {levelNames[level]} test · 60% to pass</h2>
  <p>{course.unitPassed}/4 unit tests and {10-course.remaining.length}/10 games passed.</p>
  {!allPassed&&<p>Pass all four units and ten core games to open the test.</p>}
  <p>20 questions · 12 correct {nextLevel?'to unlock '+nextLevel.toUpperCase():'to finish STURDY'}.</p>
  {course.finalResult&&<p>Best {course.finalResult.bestScore}% · Last {course.finalResult.latestScore}%</p>}</div>
  <div className="rw-actions">
   {assessment&&<Link href={'/study/'+level} className="rw-btn rw-secondary">Study</Link>}
   {!allPassed&&<Link href="/dashboard" className="rw-btn rw-secondary">What’s left?</Link>}
   <button className="rw-btn" disabled={!allPassed} onClick={beginFinal}>{course.finalPassed?'Retake final test':'Take final test'} →</button>
   {course.complete&&nextLevel&&<Link className="rw-btn rw-submit" href={'/study/'+nextLevel}>Continue to {nextLevel.toUpperCase()} →</Link>}
  </div>
 </section></>);
 return <main className="rw-journey pt-study" data-learning-level={level} data-portuguese-voice-managed="true">
 <style>{themeCss}</style>
 <section className="rw-frame" aria-label="High-frequency words and sentences">
 <div className="rw-body">
 {active?<><div className="pt-topline">
   <button type="button" onClick={back} className="rw-link">← {final?'Test overview':'All lessons'}</button>
   <p>{(level!=='start'||final)&&`${levelNames[level]} · `}{final?'Final test':lesson?.title}</p></div>
   <VoiceControls compact/>
   {!final&&<details className="pt-steps" key={stage}><summary>{stage===7?"Unit test":"Step "+(stage+1)+" of 7"} · Lesson plan</summary><ProgressSteps stage={stage}/></details>}
  </>:showPronunciation?<VoiceControls compact/>:null}
 {!active?showPronunciation?<JourneyPronunciation level={level} onBack={closePronunciation}/>:assessment?
  <><h1>{levelNames[level]} level test</h1>{testPanel}</>:
  <>
   <div className="pt-study-head"><p className="pt-kicker">{level==='start'?'Study':`${levelNames[level]} · Study`}</p>
    <h1>High-frequency words</h1></div>
   <section className="pt-feature" aria-label="Your next lesson">
    <StudyView level={level} unit={focus}/>
    <div className="pt-invite">
     <p className="pt-kicker">Unit {focus+1} of {units.length}</p>
     <h2>{suggested.title}</h2><p>{suggested.description}</p>
     <button type="button" className="pt-primary" onClick={()=>selectUnit(suggested)}>{begun?.passed?'Practise again':begun?'Continue lesson':'Start lesson'} →</button>
     <details className="pt-words"><summary>Preview the words</summary><p lang="pt-PT">{suggested.words.map(w=>w.pt).join(' · ')}</p></details>
    </div>
   </section>
   <section className="pt-lessons" aria-label="All lessons"><h2>All lessons</h2>
    {units.map((u,i)=>{const saved=records[progressKey(level,u.slug)]??emptyRecord;return <button type="button" key={u.slug} onClick={()=>selectUnit(u)}>
     <span className="pt-num">{i+1}</span><span>{u.title}</span><small>{saved.passed?'✓ Passed':saved.stage===7?'Unit test':saved.stage?'Step '+(saved.stage+1):'→'}</small>
    </button>})}
   </section>
   <div className="pt-shortcuts"><Link href={'/sounds/'+level}>Sound it out</Link><a href={'/arcade/'+level}>Games</a><Link href="/dashboard">Dashboard</Link></div>
   {allPassed?testPanel:<details className="pt-rules"><summary>Level test · 60% to pass</summary>{testPanel}</details>}
  </>:<><div key={round}>{roundItems.length&&!stageResult?<Activity level={level} items={roundItems} pool={pool} stage={stage} final={final} onAttempt={attempt} onFinish={finish}/>:stageResult?<section ref={summaryRef} className="rw-task rw-summary"><h2>{test?(score>=PASS_PERCENT?'Muito bem! You passed.':'Keep practising — you can do it!'):'Muito bem! Stage complete.'}</h2>{test?<><div className="rw-stat">{stageResult.correct}/{stageResult.total} · {score}%</div><p>Pass mark {PASS_PERCENT}% · {stageResult.total-stageResult.correct} incorrect</p></>:<p>You have completed {stageResult.total} activities. {stageResult.missed.length?`${stageResult.missed.length} will return in consolidation.`:'All correct first time!'}</p>}{stageResult.missed.length>0&&<div className="rw-review"><h3 className="font-bold">Words and sentences to revisit</h3>{stageResult.missed.map(item=><article key={item.id}><div><strong lang="pt-PT">{item.pt}</strong><p>{item.en}</p></div><button className="rw-btn rw-secondary" data-portuguese-voice-managed="true" onClick={()=>speakEuropeanPortuguese(item.pt)}>🔊 Listen</button></article>)}</div>}<div className="rw-actions">{!test?<><button className="rw-btn rw-submit" onClick={nextStage}>{stage===6?'Ready for your lesson test?':'Next stage →'}</button>{stage===5&&<a className="rw-btn rw-secondary" href={'/arcade/'+level}>Apply in the arcade →</a>}</>:final?<>{course.complete&&(nextLevel?<Link className="rw-btn" href={'/study/'+nextLevel}>{nextLevel.toUpperCase()} unlocked →</Link>:<strong>STURDY passed. You’ve completed all three levels!</strong>)}<Link href="/dashboard" className="rw-btn rw-submit">Check your learning progress →</Link><button className="rw-btn rw-secondary" onClick={beginFinal}>Try another test</button><Link className="rw-btn rw-secondary" href={'/study/'+level}>Return to lessons</Link></>:score>=PASS_PERCENT?<button className="rw-btn rw-submit" onClick={back}>Continue to lessons →</button>:<><button className="rw-btn rw-submit" onClick={()=>lesson&&launch(lesson,6,[...new Set(stageResult.missed.map(p=>p.id))])}>Practise missed items</button><button className="rw-btn rw-secondary" onClick={()=>lesson&&launch(lesson,7,sessionMisses)}>Try lesson test again</button></>}</div></section>:<p role="status">Preparing your activity…</p>}</div></>}
 </div></section></main>;
}
