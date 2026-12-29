"use client";

import Link from "next/link";
import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { speakEuropeanPortuguese, stopPortugueseVoice } from "@/components/speech-button";
import { VoiceControls } from "@/components/voice-controls";
import { isVoiceEnabled, subscribeVoicePreference } from "@/lib/voice-preference";
import { ITEM_MATCH_QUESTIONS, itemOptions, shuffleItems, type ItemQuestion, type ItemScene } from "@/lib/item-match-content";

const previews = {
  smooth: [
    { pt: "Já almoçaste?", en: "Have you had lunch yet?" },
    { pt: "Onde fica a estação?", en: "Where is the station?" },
    { pt: "Costumo ir a pé.", en: "I usually walk." }
  ],
  sturdy: [
    { pt: "Se tivesse tempo", en: "If I had time" },
    { pt: "Embora esteja a chover", en: "Although it is raining" },
    { pt: "Não sabia que já tinhas chegado.", en: "I didn't know you had already arrived." }
  ]
};

type PreviewLanguage = "pt" | "en";
type PreviewCard = { id: string; pair: number; lang: PreviewLanguage; text: string };

function speakPreviewCard(card: PreviewCard) {
  if (!isVoiceEnabled()) return;
  if (card.lang === "pt") { speakEuropeanPortuguese(card.text); return; }
  stopPortugueseVoice();
  if (typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window) {
    const utterance = new SpeechSynthesisUtterance(card.text);
    utterance.lang = "en-GB";
    utterance.rate = .9;
    const britishVoice = window.speechSynthesis.getVoices().find(voice => voice.lang.toLowerCase().replace("_","-") === "en-gb");
    if (britishVoice) utterance.voice = britishVoice;
    try { window.speechSynthesis.speak(utterance); } catch {}
  }
}

function ItemPicture({scene,level}:{scene:ItemScene;level:keyof typeof ITEM_MATCH_QUESTIONS}) {
  if(scene.kind==="count")return <span className="pg-item-picture pg-item-count" aria-hidden="true">{Array.from({length:scene.count??0},(_,i)=><i key={i}/>)}</span>;
  if(scene.kind==="direction")return <span className="pg-item-picture pg-item-arrow" aria-hidden="true">{scene.direction}</span>;
  const tile=scene.tile??0;
  return <span aria-hidden="true" className="pg-item-picture" style={{backgroundImage:'url("/item-match-'+level+'.webp")',backgroundSize:"400% 400%",backgroundPosition:((tile%4)/3*100)+"% "+(Math.floor(tile/4)/3*100)+"%"}}/>;
}

function MatchItemSample({level,onPlaying}:{level:keyof typeof previews;onPlaying:(playing:boolean)=>void}){
  const total=3; // Existing unauthenticated/locked-level sample; full game has 25.
  const [phase,setPhase]=useState<"ready"|"playing"|"complete">("ready");
  const [deck,setDeck]=useState<ItemQuestion[]>([]);
  const [index,setIndex]=useState(0);
  const [score,setScore]=useState(0);
  const [options,setOptions]=useState<ItemScene[]>([]);
  const [wrong,setWrong]=useState<string[]>([]);
  const [correct,setCorrect]=useState<string|null>(null);
  const [message,setMessage]=useState("");
  const pending=useRef<ReturnType<typeof setTimeout>|null>(null);
  const audioTimeout=useRef<ReturnType<typeof setTimeout>|null>(null);
  const audioDone=useRef<(()=>void)|null>(null);
  const generation=useRef(0);
  const locked=useRef(false);
  const speaking=useRef(false);
  const cancel=()=>{
    generation.current++;
    if(pending.current!==null)clearTimeout(pending.current);
    if(audioTimeout.current!==null)clearTimeout(audioTimeout.current);
    pending.current=null;audioTimeout.current=null;audioDone.current=null;speaking.current=false;stopPortugueseVoice();
  };
  useEffect(()=>{
    const unsubscribe=subscribeVoicePreference(()=>{if(!isVoiceEnabled())audioDone.current?.()});
    return ()=>{unsubscribe();cancel()};
  },[]);
  const say=(text:string,then?:()=>void)=>{
    const token=++generation.current;
    if(audioTimeout.current!==null)clearTimeout(audioTimeout.current);
    speaking.current=true;
    const finish=()=>{
      if(generation.current!==token)return;
      generation.current++;speaking.current=false;audioDone.current=null;
      if(audioTimeout.current!==null)clearTimeout(audioTimeout.current);
      audioTimeout.current=null;then?.();
    };
    audioDone.current=finish;
    audioTimeout.current=setTimeout(()=>{stopPortugueseVoice();finish()},Math.min(20000,Math.max(6500,text.length*115+2200)));
    if(!speakEuropeanPortuguese(text,{onEnd:finish,onError:finish}))finish();
  };
  const prepare=(q:ItemQuestion)=>{
    locked.current=false;setOptions(itemOptions(level,q));setWrong([]);setCorrect(null);setMessage("CHOOSE THE MATCHING PICTURE.");say(q.pt);
  };
  const start=()=>{
    cancel();
    const items=shuffleItems(ITEM_MATCH_QUESTIONS[level]).slice(0,total);
    setDeck(items);setIndex(0);setScore(0);setPhase("playing");onPlaying(true);prepare(items[0]);
  };
  const choose=(scene:ItemScene)=>{
    if(phase!=="playing"||locked.current||wrong.includes(scene.id))return;
    const q=deck[index];
    if(q.scene.id!==scene.id){setWrong(old=>[...old,scene.id]);setMessage("TENTE OUTRA VEZ — TRY ANOTHER PICTURE.");say("Tente outra vez.");return}
    locked.current=true;setCorrect(scene.id);setScore(n=>n+1);setMessage("✓ MUITO BEM!");
    say(q.pt,()=>{pending.current=setTimeout(()=>{pending.current=null;if(index+1===total){setPhase("complete");onPlaying(false);setMessage("MUITO BEM! PREVIEW COMPLETE.");}else{setIndex(index+1);prepare(deck[index+1])}},1400)});
  };
  const reset=()=>{cancel();locked.current=false;setPhase("ready");setScore(0);onPlaying(false)};
  const ready=[...new Map(ITEM_MATCH_QUESTIONS[level].map(q=>[q.scene.id,q.scene])).values()].slice(0,6);
  const q=deck[index];
  return <div className="arcade-taster pg-item-preview" aria-label="Match the Item free preview" data-portuguese-voice-managed="true">
    <div className="arcade-taster-heading"><h3>MATCH THE ITEM</h3><span>FREE PREVIEW</span></div>
    <div className="arcade-taster-hud"><span>SCORE <strong>{score}/{total}</strong></span></div>
    {phase==="ready"?<>
      <p className="pg-item-preview-prompt">READY TO LEARN?</p>
      <button type="button" className="arcade-taster-primary pg-start-action" onClick={start}>START GAME</button>
      <div className="arcade-taster-grid pg-item-preview-grid" aria-hidden="true">{ready.map(scene=><div key={scene.id} className="pg-item-preview-card"><ItemPicture scene={scene} level={level}/></div>)}</div>
    </>:phase==="complete"?<>
      <p className="arcade-taster-status" role="status">{message} THIS PRACTICE SCORE IS NOT SAVED.</p>
      <button type="button" className="arcade-taster-primary pg-start-action" onClick={reset}>PLAY AGAIN</button>
    </>:q&&<>
      <button type="button" className="pg-item-preview-prompt" data-source-language="pt" lang="pt-PT" title="Hear the Portuguese word again" style={{width:"100%",cursor:"pointer",border:"1px solid transparent"}} disabled={!!correct} onClick={()=>say(q.pt)}>{q.pt} <span aria-hidden="true" style={{fontSize:".7em"}}>🔊</span></button>
      <button type="button" className="arcade-taster-forfeit" disabled={!!correct} onClick={()=>say(q.pt)}>🔊 REPLAY</button>
      <div className="arcade-taster-grid pg-item-preview-grid" role="group" aria-label="Six pictures">{options.map((scene,i)=><button key={scene.id} type="button" className="pg-item-preview-card" data-state={correct===scene.id?"correct":wrong.includes(scene.id)?"wrong":"available"} disabled={!!correct||wrong.includes(scene.id)} aria-label={"Picture "+(i+1)+": "+scene.description} onClick={()=>choose(scene)}><ItemPicture scene={scene} level={level}/><span className="pg-item-index" aria-hidden="true">{i+1}</span>{(correct===scene.id||wrong.includes(scene.id))&&<span className="pg-item-mark" aria-hidden="true">{correct===scene.id?"✓":"✕"}</span>}</button>)}</div>
      <p className="arcade-taster-status" role="status">{message}</p>
      <button type="button" className="arcade-taster-forfeit" onClick={reset}>FORFEIT PREVIEW</button>
    </>}
  </div>;
}

type TasterGame = "match" | "hangman" | "maze";
type SpellingPrompt = { prompt: string; answer: string; word: string; context: string; decoy: string };



const baseLetter = (letter: string) => letter.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

function makeSpellingPrompt(level: keyof typeof previews, index: number, direction: PreviewLanguage): SpellingPrompt {
  const pair = previews[level][index];
  const prompt = direction === "pt" ? pair.pt : pair.en;
  const answer = direction === "pt" ? pair.en : pair.pt;
  const wordMatch = [...answer.matchAll(/[A-Za-zÀ-ÖØ-öø-ÿ]+/g)].sort((a,b)=>b[0].length-a[0].length)[0];
  const word = wordMatch[0].toUpperCase();
  const letters = [...word];
  const swap = letters.findIndex((letter, i) => i > 0 && letter !== letters[i-1]);
  if (swap > 0) [letters[swap-1], letters[swap]] = [letters[swap], letters[swap-1]];
  else letters[0] = letters[0] === "A" ? "B" : "A";
  const offset = wordMatch.index ?? 0;
  return {prompt,answer,word,context:answer.slice(0, offset)+"___"+answer.slice(offset+wordMatch[0].length),decoy:letters.join("")};
}

function SpellingSample({ level, onPlaying }: { level: keyof typeof previews; onPlaying: (playing: boolean)=>void }) {
  const game = "hangman";
  const [direction,setDirection]=useState<PreviewLanguage|null>(null);
  const [phase,setPhase]=useState<"ready"|"playing"|"feedback"|"complete">("ready");
  const [index,setIndex]=useState(0);
  const [score,setScore]=useState(0);
  const [question,setQuestion]=useState<SpellingPrompt|null>(null);
  const [guessed,setGuessed]=useState<string[]>([]);



  const [won,setWon]=useState<boolean|null>(null);
  const [message,setMessage]=useState("");
  const [optionOrder,setOptionOrder]=useState(false);
  const inputRef=useRef<HTMLInputElement>(null);
  useEffect(()=>{if(phase==="playing")inputRef.current?.focus({preventScroll:true})},[game,phase,index]);

  useEffect(()=>()=>stopPortugueseVoice(),[]);
  const name="Hangman";
  const total=previews[level].length;
  const misses=question?guessed.filter(g=>![...question.word].map(baseLetter).includes(g)).length:0;
  const playVoice=(text:string,lang:PreviewLanguage)=>speakPreviewCard({id:"spoken",pair:0,text,lang});
  const prepare=(nextIndex:number,chosen:PreviewLanguage)=>{
    const q=makeSpellingPrompt(level,nextIndex,chosen);
    setIndex(nextIndex);setQuestion(q);setGuessed([]);setWon(null);setOptionOrder(Math.random()<.5);setPhase("playing");onPlaying(true);
    setMessage("Type the missing word using your keyboard.");
    playVoice(q.answer,"pt");
  };
  const reset=()=>{
    stopPortugueseVoice();onPlaying(false);setPhase("ready");setDirection(null);setIndex(0);setScore(0);setQuestion(null);setGuessed([]);setWon(null);setMessage("");
  };
  const resolve=(correct:boolean)=>{
    if(!question||!direction||phase!=="playing")return;
    setWon(correct);if(correct)setScore(n=>n+1);setPhase("feedback");
    setMessage((correct?"Muito bem! ":"Correct spelling: ")+question.word+". "+question.answer);
    playVoice(question.answer,direction==="pt"?"en":"pt");
  };
  const guess=(letters:string)=>{
    if(!question||phase!=="playing")return;
    const next=[...guessed],needed=[...question.word].map(baseLetter);
    for(const char of letters){
      const letter=baseLetter(char);
      if(!/^[A-Z]$/.test(letter)||next.includes(letter))continue;
      next.push(letter);
      if(needed.every(c=>next.includes(c))||next.filter(c=>!needed.includes(c)).length>=6)break;
    }
    setGuessed(next);
    if(needed.every(char=>next.includes(char)))resolve(true);
    else if(next.filter(char=>!needed.includes(char)).length>=6)resolve(false);
    else setMessage("KEEP TYPING THE MISSING WORD.");
  };
  const next=()=>{
    if(phase!=="feedback"||!direction)return;
    if(index+1===total){setPhase("complete");onPlaying(false);setMessage("Muito bem — free game complete!");}
    else prepare(index+1,direction);
  };

  return <div className="arcade-taster" data-preview-game={game} aria-label={level.toUpperCase()+" "+name+" game preview"} data-portuguese-voice-managed="true">
    <div className="arcade-taster-heading"><h3>{name}</h3><span>Free game preview</span></div>
    {phase==="ready"?<>
      <button type="button" className="arcade-taster-primary pg-start-action" onClick={()=>{setDirection("en");setScore(0);prepare(0,"en")}}>START GAME</button>
      <div className="pg-preview-ready-board" aria-hidden="true"><div className="arcade-preview-stick"><div className="arcade-preview-gallows"><span className="arcade-preview-base"/></div></div></div><p className="arcade-taster-description">Listen in European Portuguese, read the English clue and type the missing Portuguese word.</p>
    </>:phase==="complete"?<>
      <p className="arcade-taster-status" role="status">Muito bem! {score}/{total} words correct. This practice score is not saved.</p>
      <button type="button" className="arcade-taster-primary pg-start-action" onClick={reset}>Do again</button>
    </>:question&&<>
      <div className="arcade-taster-hud"><span>Score <strong>{score}/{total}</strong></span><span>Word {index+1}/{total}</span></div>
      <p className="arcade-taster-description">{"EUROPEAN PORTUGUESE SPELLING"}</p>
      <div className="arcade-spelling-prompt">
        <strong lang={direction==="pt"?"pt-PT":"en-GB"}>{question.prompt}</strong>
        <button type="button" className="arcade-taster-forfeit" onClick={()=>{if(direction)playVoice(question.answer,"pt");if(phase==="playing")inputRef.current?.focus({preventScroll:true});}}>🔊 Replay</button>
      </div>
      <p className="arcade-taster-description">{phase==="feedback"?question.answer:question.context}</p>
      <div className="arcade-spelling-word" aria-label="Current spelling" aria-live="polite">{phase==="feedback"?question.word:[...question.word].map(c=>guessed.includes(baseLetter(c))?c:"_").join(" ")}</div>
      <>
        <label className="pg-preview-type-label">TYPE YOUR ANSWER
          <input ref={inputRef} className="pg-preview-type-input" type="text" lang="pt-PT" autoCapitalize="characters" autoComplete="off" spellCheck={false} placeholder="TYPE LETTERS HERE" disabled={phase!=="playing"} onChange={e=>{guess(e.currentTarget.value);e.currentTarget.value=""}}/>
        </label>
        <p className="arcade-taster-status">{guessed.filter(g=>![...question.word].map(baseLetter).includes(g)).join(" · ")}</p>
        <div className="arcade-preview-spellings" aria-label="Possible spellings"><span>{optionOrder?question.word:question.decoy}</span><span>{optionOrder?question.decoy:question.word}</span></div>
        <div className="arcade-preview-stick" aria-label={misses+" incorrect letters"}>
          <div className="arcade-preview-gallows" aria-hidden="true"><span className="arcade-preview-base"/>{Array.from({length:misses},(_,part)=><span key={part} className={"arcade-preview-part arcade-preview-part-"+part}/>)}</div>
          {won===true?<span className="arcade-preview-celebration" aria-label="Well done">🐷 ✨</span>:null}
        </div>
      </>
      <p className="arcade-taster-status" role="status">{message}</p>
      {phase==="feedback"?<button type="button" className="arcade-taster-primary pg-start-action" onClick={next}>{index+1===total?"See result":"Next word"}</button>:null}
      <button type="button" className="arcade-taster-forfeit" onClick={reset}>Forfeit preview</button>
    </>}
  </div>;
}

function WordBuilderSample({level,onPlaying}:{level:keyof typeof previews;onPlaying:(playing:boolean)=>void}){
  // Only three taught questions for a locked-level preview, without altering seven-game access.
  const samples = (level==="smooth"?[0,2,10]:[0,6,16]).map(i=>ITEM_MATCH_QUESTIONS[level][i]);
  const [phase,setPhase]=useState<"ready"|"playing"|"complete">("ready");
  const [index,setIndex]=useState(0),[score,setScore]=useState(0);
  const [tiles,setTiles]=useState<string[]>([]),[selected,setSelected]=useState<number[]>([]);
  const [hint,setHint]=useState<number|null>(null),[message,setMessage]=useState("");
  const [correct,setCorrect]=useState(false);
  const locked=useRef(false),generation=useRef(0);
  const pending=useRef<ReturnType<typeof setTimeout>|null>(null),timeout=useRef<ReturnType<typeof setTimeout>|null>(null);
  const audioDone=useRef<(()=>void)|null>(null);
  const cancel=()=>{generation.current++;if(pending.current!==null)clearTimeout(pending.current);if(timeout.current!==null)clearTimeout(timeout.current);pending.current=null;timeout.current=null;audioDone.current=null;stopPortugueseVoice()};
  useEffect(()=>{const unsubscribe=subscribeVoicePreference(()=>{if(!isVoiceEnabled())audioDone.current?.()});return ()=>{unsubscribe();cancel()}},[]);
  const say=(text:string,then?:()=>void)=>{
    const token=++generation.current;if(timeout.current!==null)clearTimeout(timeout.current);
    const finish=()=>{if(generation.current!==token)return;generation.current++;if(timeout.current!==null)clearTimeout(timeout.current);timeout.current=null;audioDone.current=null;then?.()};
    audioDone.current=finish;
    timeout.current=setTimeout(()=>{stopPortugueseVoice();finish()},Math.min(20000,Math.max(6500,text.length*115+2200)));
    if(!speakEuropeanPortuguese(text,{onEnd:finish,onError:finish}))finish();
  };
  const tokens=(pt:string)=>pt.normalize("NFC").toLocaleUpperCase("pt-PT").trim().split(/\s+/);
  const prepare=(i:number)=>{
    const source=samples[i],ordered=tokens(source.pt),shuffled=shuffleItems(ordered);
    if(shuffled.every((t,j)=>t===ordered[j])){const j=shuffled.findIndex(t=>t!==shuffled[0]);if(j>0)[shuffled[0],shuffled[j]]=[shuffled[j],shuffled[0]];}
    locked.current=false;setIndex(i);setTiles(shuffled);setSelected([]);setHint(null);setCorrect(false);setMessage("LISTEN, THEN ARRANGE THE PORTUGUESE WORDS.");say(source.pt);
  };
  const start=()=>{cancel();setScore(0);setPhase("playing");onPlaying(true);prepare(0)};
  const reset=()=>{cancel();locked.current=false;setPhase("ready");setScore(0);onPlaying(false)};
  const q=samples[index],ordered=tokens(q.pt);
  const choose=(i:number)=>{
    if(phase!=="playing"||locked.current||selected.includes(i)||selected.length>=ordered.length)return;
    const next=[...selected,i];setSelected(next);setHint(null);
    if(next.length!==ordered.length){setMessage("CHOOSE THE NEXT WORD.");return}
    if(!next.every((tile,j)=>tiles[tile]===ordered[j])){setMessage("TENTE OUTRA VEZ — TRY AGAIN. USE UNDO, CLEAR OR HINT.");say("Tente outra vez.");return}
    locked.current=true;setCorrect(true);setScore(n=>n+1);setMessage("✓ MUITO BEM!");
    say(q.pt,()=>{pending.current=setTimeout(()=>{pending.current=null;if(index+1===samples.length){setPhase("complete");onPlaying(false);setMessage("MUITO BEM! PREVIEW COMPLETE. THIS SCORE IS NOT SAVED.")}else prepare(index+1)},1200)});
  };
  const showHint=()=>{if(locked.current)return;let n=0;while(n<selected.length&&tiles[selected[n]]===ordered[n])n++;const prefix=selected.slice(0,n);setSelected(prefix);setHint(tiles.findIndex((t,i)=>t===ordered[n]&&!prefix.includes(i)));setMessage("HINT: CHOOSE "+ordered[n]+".")};
  const row:React.CSSProperties={display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",margin:"14px 0"};
  const tileStyle:React.CSSProperties={minHeight:46,padding:"10px 13px",background:"var(--pg-language-pt,#83d3ff)",color:"#10182a",fontWeight:850,borderRadius:8,border:"2px solid #bce2f3",fontSize:16};
  return <div className="arcade-taster" aria-label="Word Builder free preview" data-portuguese-voice-managed="true">
    <div className="arcade-taster-heading"><h3>WORD BUILDER</h3><span>FREE PREVIEW</span></div>
    <div className="arcade-taster-hud"><span>SCORE <strong>{score}/{samples.length}</strong></span></div>
    {phase==="ready"?<>
      <p className="pg-item-preview-prompt">READY TO LEARN?</p><button className="arcade-taster-primary pg-start-action" onClick={start}>START GAME</button>
      <div style={row} aria-hidden="true">{["PORTUGUÊS","APRENDER"].map(t=><span style={tileStyle} key={t}>{t}</span>)}</div>
      <p>LISTEN AND PUT THE PORTUGUESE WORDS IN ORDER.</p>
    </>:phase==="complete"?<>
      <p className="arcade-taster-status" role="status">{message}</p><button className="arcade-taster-primary pg-start-action" onClick={reset}>PLAY AGAIN</button>
    </>:<>
      <p style={{background:"var(--pg-language-en,#ffd7a8)",borderRadius:10,color:"#10182a",padding:12,fontSize:20,fontWeight:850,textAlign:"center"}} lang="en-GB">{q.answer.toUpperCase()}</p>
      <button type="button" className="arcade-taster-forfeit" disabled={correct} onClick={()=>say(q.pt)}>🔊 REPLAY</button>
      <div style={{...row,border:"2px dashed #7895ad",borderRadius:10,padding:12}} aria-live="polite" lang="pt-PT" aria-label="Your Portuguese sentence">{ordered.map((_,i)=><span key={i} style={{...tileStyle,background:i<selected.length?tileStyle.background:"#26394e",color:i<selected.length?"#10182a":"white",minWidth:40}}>{i<selected.length?tiles[selected[i]]:"—"}</span>)}</div>
      <div style={row} role="group" aria-label="Portuguese word tiles">{tiles.map((t,i)=><button key={i} type="button" style={{...tileStyle,visibility:selected.includes(i)?"hidden":"visible",outline:hint===i?"3px dashed #ffe1a0":undefined}} lang="pt-PT" disabled={correct||selected.includes(i)||selected.length===ordered.length} onClick={()=>choose(i)}>{t}</button>)}</div>
      <p role="status" className="arcade-taster-status">{message}</p>
      <div style={row}><button type="button" className="arcade-taster-forfeit" disabled={correct} onClick={showHint}>HINT</button><button type="button" className="arcade-taster-forfeit" disabled={correct||!selected.length} onClick={()=>{setSelected(selected.slice(0,-1));setHint(null);setMessage("CHOOSE ANOTHER WORD.")}}>UNDO</button><button type="button" className="arcade-taster-forfeit" disabled={correct||!selected.length} onClick={()=>{setSelected([]);setHint(null);setMessage("TRY THE WORDS AGAIN.")}}>CLEAR</button></div>
      <button type="button" className="arcade-taster-forfeit" onClick={reset}>FORFEIT PREVIEW</button>
    </>}
  </div>;
}

const games = [
  {id:"hangman",name:"Hangman"},{id:"match",name:"Match the Item"},{id:"neon",name:"Neon Surge"},
  {id:"piglet",name:"Piglet Dash"},{id:"bubble",name:"Bubble Match"},{id:"cafe",name:"Café Rush"},{id:"maze",name:"Word Builder"}
] as const;
const levels = [{id:"start",difficulty:"Beginner"},{id:"smooth",difficulty:"Intermediate"},{id:"sturdy",difficulty:"Advance"}] as const;
type GameLevel = typeof levels[number]["id"];
type Game = typeof games[number];
function isTaster(id: Game["id"]): id is TasterGame { return id==="match"||id==="hangman"||id==="maze"; }

function PreviewDialog({level,game,close}:{level:keyof typeof previews;game:TasterGame;close:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null);
  const [playing,setPlaying]=useState(false);
  const previewRecorded=useRef(false);
  const onPreviewPlaying=(active:boolean)=>{setPlaying(active);if(active&&!previewRecorded.current){previewRecorded.current=true;(window as Window & {pgAnalytics?:{record:(kind:string,level:string,item:string)=>void}}).pgAnalytics?.record("preview",level,game)}};
  const [confirmClose,setConfirmClose]=useState(false);
  const requestClose=()=>{ if(!playing)close();else setConfirmClose(true); };
  useEffect(()=>{
    const dialog=ref.current;
    if(dialog&&!dialog.open)dialog.showModal();
    return()=>{if(dialog?.open)dialog.close();};
  },[]);
  return <dialog ref={ref} className="pg-preview-dialog" data-learning-level={level}
    aria-label={level.toUpperCase()+" "+games.find(g=>g.id===game)?.name+" free preview"}
    onCancel={e=>{e.preventDefault();if(confirmClose)setConfirmClose(false);else requestClose();}}>
    {confirmClose&&<div role="alertdialog" aria-modal="true" aria-labelledby="preview-leave-title" style={{position:"sticky",top:8,zIndex:10,padding:"20px",border:"2px solid var(--pg-games-surface)",borderRadius:16,background:"var(--pg-study,#ffecae)",color:"#10182a",textAlign:"center",boxShadow:"0 10px 30px #0005"}}>
      <h3 id="preview-leave-title" style={{margin:"0 0 10px"}}>LEAVE THIS ROUND?</h3><p>You&apos;re free to keep learning. Your unfinished preview will not be recorded.</p>
      <div style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:10}}><button type="button" autoFocus style={{background:"var(--pg-decision,#bce6fc)",color:"#10182a",borderRadius:9,padding:"12px 18px",fontWeight:850}} onClick={()=>setConfirmClose(false)}>KEEP LEARNING</button><button type="button" style={{background:"var(--pg-home,#f0f5fa)",color:"#10182a",borderRadius:9,padding:"12px 18px",fontWeight:850}} onClick={close}>LEAVE ROUND</button></div>
    </div>}
    <div ref={node=>{if(node)node.inert=confirmClose;}}><div className="pg-preview-toolbar"><p className="pg-preview-level">LEVEL: <span className="pg-level-badge">{level.toUpperCase()}</span></p><VoiceControls inline/><button type="button" className="pg-preview-close" onClick={requestClose}>CLOSE</button></div>
    {game==="match"?<MatchItemSample level={level} onPlaying={onPreviewPlaying}/>:game==="maze"?<WordBuilderSample level={level} onPlaying={onPreviewPlaying}/>:<SpellingSample level={level} onPlaying={onPreviewPlaying}/>}
  </div></dialog>;
}

export function ArcadeShowcase({start,smooth,sturdy,ready,signedIn,paid,ownerAccess,testOnly}:{
  start:boolean;smooth:boolean;sturdy:boolean;ready:boolean;signedIn:boolean;paid:boolean;ownerAccess:boolean;testOnly:boolean
}) {
  const [level,setLevel]=useState<GameLevel>("start");
  const [preview,setPreview]=useState<{level:keyof typeof previews;game:TasterGame}|null>(null);
  const gallery=useRef<HTMLElement>(null);
  const draw=useCallback(()=>{
    const art=(window as Window & {PortulgizaHomeArt?:(root:HTMLElement)=>void}).PortulgizaHomeArt;
    if(gallery.current&&art)art(gallery.current);
  },[]);
  useEffect(draw,[draw,level,start,smooth,sturdy,ready,signedIn]);
  const full={start,smooth,sturdy}[level];
  const previous=level==="smooth"?"START":"SMOOTH";
  return <>
    <section aria-labelledby="arcade-heading" className="learning-choice-panel learning-choice-panel--arcade">
      <div className="learning-choice-header"><h2 id="arcade-heading">GAMES</h2></div>
      <div className="learning-choice-levels" role="group" aria-label="Game level">
        {levels.map(item=><article key={item.id} className={"learning-choice-level learning-choice-level--"+item.id}>
          <div className="learning-choice-frame">
            <button type="button" aria-pressed={level===item.id} aria-controls="game-library" onClick={()=>setLevel(item.id)} className="learning-choice-action">{item.id.toUpperCase()}</button>
          </div><p className="learning-choice-difficulty">{item.difficulty}</p>
        </article>)}
      </div>
    </section>
    <section id="game-library" ref={gallery} className="home-arcade-gallery pg-game-library" data-learning-level={level} aria-labelledby="game-library-heading">
      <div className="pg-game-library-heading">
        <h3 id="game-library-heading">LEVEL: <span>{level.toUpperCase()}</span></h3>
        <p role="status">{full?(testOnly?"7 games · owner test (scores not saved)":ownerAccess?"7 games · owner test access":"7 games available · scores saved"):level!=="start"?"3 free previews · 4 locked":!signedIn?"7 games included in your free trial":!ready?"Checking access…":"Trial ended · subscribe to play"}</p>
      </div>
      {level!=="start"&&!full&&<p className="pg-game-library-note">Preview scores are not saved. Pass {previous} Games and Study and subscribe to unlock all seven.</p>}
      <div className="home-arcade-game-tiles">
      {games.map(game=>{
        const demo=level!=="start"&&!full&&isTaster(game.id);
        const locked=level!=="start"&&!full&&!demo;
        const status=full?(paid?"PLAY":"TRIAL · PLAY"):demo?"FREE PREVIEW":locked?"🔒 LOCKED":!signedIn?"FREE WITH TRIAL":!ready?"CHECKING ACCESS":"🔒 SUBSCRIBE";
        const card=<>{game.id==="match"?<div className="pg-item-cover" aria-hidden="true">{[...new Map(ITEM_MATCH_QUESTIONS[level].map(q=>[q.scene.id,q.scene])).values()].slice(0,6).map(scene=><ItemPicture key={scene.id} scene={scene} level={level}/>)}</div>:<canvas width={450} height={260} data-arcade-art={game.id} aria-hidden="true"/>}<strong>{game.name}</strong><span className="pg-game-tile-status">{status}</span></>;
        const cls="home-arcade-game-tile";
        if(full)return <a key={game.id} href={"/arcade/"+level+"?game="+game.id} className={cls} data-status="play" aria-label={game.name+" — "+status}>{card}</a>;
        if(demo&&isTaster(game.id))return <button type="button" key={game.id} className={cls} data-status="preview" onClick={()=>setPreview({level,game:game.id as TasterGame})} aria-label={game.name+" — free preview"}>{card}</button>;
        if(!locked&&level==="start"&&(!signedIn||ready))return <Link key={game.id} className={cls} data-status={signedIn?"locked":"trial"} href={signedIn?"/subscribe-required":"/sign-up"} aria-label={game.name+" — "+status}>{card}</Link>;
        return <article key={game.id} className={cls} data-status="locked" aria-label={game.name+" — "+status}>{card}</article>;
      })}
      </div>
      <Script src="/arcade-home-art.js" strategy="afterInteractive" onReady={draw}/>
    </section>
    {preview&&<PreviewDialog level={preview.level} game={preview.game} close={()=>setPreview(null)}/>}
  </>;
}

