"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { speakEuropeanPortuguese, stopPortugueseVoice } from "@/components/speech-button";
import { VoiceControls } from "@/components/voice-controls";
import { isVoiceEnabled } from "@/lib/voice-preference";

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

function shufflePreviewCards(level: keyof typeof previews): PreviewCard[] {
  const cards: PreviewCard[] = previews[level].flatMap((pair, i) => [
    { id: i + "-pt", pair: i, lang: "pt" as const, text: pair.pt },
    { id: i + "-en", pair: i, lang: "en" as const, text: pair.en }
  ]);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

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

function WordMatchSample({ level, onPlaying }: { level: keyof typeof previews; onPlaying: (playing: boolean) => void }) {
  const [direction, setDirection] = useState<PreviewLanguage | null>(null);
  const [phase, setPhase] = useState<"ready" | "playing" | "complete">("ready");
  const [cards, setCards] = useState<PreviewCard[]>([]);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState("");
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);
  const comparing = useRef(false);

  useEffect(() => () => {
    if (pending.current !== null) clearTimeout(pending.current);
    stopPortugueseVoice();
  }, []);

  const reset = () => {
    if (pending.current !== null) clearTimeout(pending.current);
    pending.current = null;
    comparing.current = false;
    stopPortugueseVoice();
    onPlaying(false); setDirection(null); setPhase("ready"); setCards([]); setFlipped([]); setMatched([]); setAttempts(0); setMessage("");
  };
  const startGame = () => {
    if (!direction || phase !== "ready") return;
    setCards(shufflePreviewCards(level)); setFlipped([]); setMatched([]); setAttempts(0); setPhase("playing"); onPlaying(true);
    setMessage(direction === "pt" ? "Flip an EU Portuguese card first, then find its English translation." : "Flip an English card first, then find its EU Portuguese translation.");
  };
  const flip = (card: PreviewCard) => {
    if (phase !== "playing" || comparing.current || matched.includes(card.pair) || flipped.includes(card.id)) return;
    if (!flipped.length) {
      if (card.lang !== direction) { setMessage(direction === "pt" ? "Choose an EU Portuguese card first." : "Choose an English card first."); return; }
      setFlipped([card.id]); speakPreviewCard(card);
      setMessage("Now find the matching translation."); return;
    }
    const first = cards.find(item => item.id === flipped[0]);
    if (!first || first.lang === card.lang) { setMessage("Choose a card in the other language."); return; }
    speakPreviewCard(card); setAttempts(n => n + 1);
    if (first.pair === card.pair) {
      const next = [...matched, card.pair];
      setMatched(next); setFlipped([]);
      if (next.length === previews[level].length) {
        setPhase("complete"); onPlaying(false); setMessage("Muito bem! You matched all three pairs.");
      } else {
        setMessage("Muito bem! Match found. Choose another pair.");
      }
    } else {
      comparing.current = true; setFlipped([first.id, card.id]); setMessage("Not a match — remember the cards and try another pair.");
      pending.current = setTimeout(() => { setFlipped([]); comparing.current = false; pending.current = null; }, 1200);
    }
  };

  const title = level.toUpperCase() + " · Word Match";
  return (
    <div className="arcade-taster" aria-label={title + " game preview"} data-portuguese-voice-managed="true">
      <div className="arcade-taster-heading"><h3>{title}</h3><span>Free game preview</span></div>
      {phase === "ready" ? <>
        <p className="arcade-taster-description">Flip six cards and find three matching EU Portuguese and English pairs.</p>
        <p className="arcade-taster-label">Choose before you play</p>
        <div className="arcade-taster-directions" role="group" aria-label="Language direction">
          <button type="button" className="pg-decision" aria-pressed={direction==="pt"} onClick={() => setDirection("pt")}>EU Portuguese → English</button>
          <button type="button" className="pg-decision" aria-pressed={direction==="en"} onClick={() => setDirection("en")}>English → EU Portuguese</button>
        </div>
        <button type="button" className="arcade-taster-primary pg-start-action" disabled={!direction} onClick={startGame}>Start Word Match</button>
      </> : <>
        <div className="arcade-taster-hud"><span>Pairs <strong>{matched.length}/3</strong></span><span>Attempts <strong>{attempts}</strong></span></div>
        <p className="arcade-taster-description">{direction==="pt" ? "EU Portuguese → English" : "English → EU Portuguese"} · locked for this game</p>
        <div className="arcade-taster-grid" role="group" aria-label="Six flip cards">
          {cards.map(card => {
            const solved = matched.includes(card.pair);
            const open = solved || flipped.includes(card.id);
            const language = card.lang==="pt" ? "EU Portuguese" : "English";
            return (
              <button type="button" key={card.id} className="arcade-taster-card" data-state={solved ? "matched" : open ? "flipped" : "covered"}
                disabled={solved || open || phase!=="playing" || flipped.length===2}
                aria-label={open ? language + ": " + card.text + (solved ? ", matched" : "") : language + " card, face down"}
                onClick={() => flip(card)}>
                <span>{language}</span>
                <strong lang={card.lang==="pt" ? "pt-PT" : "en-GB"}>{open ? card.text : "?"}</strong>
                {solved && <small>✓ Matched</small>}
              </button>
            );
          })}
        </div>
        <p className="arcade-taster-status" role="status">{message}</p>
        {phase === "complete" ? <>
          <p className="arcade-taster-description">Preview complete. This practice score is not saved.</p>
          <button type="button" className="arcade-taster-primary pg-start-action" onClick={reset}>Do again</button>
        </> : <button type="button" className="arcade-taster-forfeit" onClick={reset}>Forfeit preview</button>}
      </>}
    </div>
  );
}

type TasterGame = "match" | "hangman" | "maze";
type SpellingPrompt = { prompt: string; answer: string; word: string; context: string; decoy: string };
type TasterMaze = { tiles: string[]; solution: number[] };

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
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

function makeTasterMaze(word: string): TasterMaze {
  const snake: number[] = [];
  for (let row=0;row<4;row++) for(let col=0;col<6;col++) snake.push(row*6+(row%2?5-col:col));
  if(Math.random()<.5) snake.reverse();
  const offset=Math.floor(Math.random()*(snake.length-word.length+1));
  const solution=snake.slice(offset,offset+word.length);
  const tiles=Array.from({length:24},()=>alphabet[Math.floor(Math.random()*alphabet.length)]);
  solution.forEach((tile,i)=>{tiles[tile]=word[i];});
  return {tiles,solution};
}

function SpellingSample({ level, game, onPlaying }: { level: keyof typeof previews; game: "hangman" | "maze"; onPlaying: (playing: boolean)=>void }) {
  const [direction,setDirection]=useState<PreviewLanguage|null>(null);
  const [phase,setPhase]=useState<"ready"|"playing"|"feedback"|"complete">("ready");
  const [index,setIndex]=useState(0);
  const [score,setScore]=useState(0);
  const [question,setQuestion]=useState<SpellingPrompt|null>(null);
  const [guessed,setGuessed]=useState<string[]>([]);
  const [maze,setMaze]=useState<TasterMaze|null>(null);
  const [selected,setSelected]=useState<number[]>([]);
  const [hint,setHint]=useState<number|null>(null);
  const [won,setWon]=useState<boolean|null>(null);
  const [message,setMessage]=useState("");
  const [optionOrder,setOptionOrder]=useState(false);

  useEffect(()=>()=>stopPortugueseVoice(),[]);
  const name=game==="hangman"?"Hangman":"Word Maze";
  const total=previews[level].length;
  const misses=question?guessed.filter(g=>![...question.word].map(baseLetter).includes(g)).length:0;
  const playVoice=(text:string,lang:PreviewLanguage)=>speakPreviewCard({id:"spoken",pair:0,text,lang});
  const prepare=(nextIndex:number,chosen:PreviewLanguage)=>{
    const q=makeSpellingPrompt(level,nextIndex,chosen);
    setIndex(nextIndex);setQuestion(q);setGuessed([]);setMaze(game==="maze"?makeTasterMaze(q.word):null);setSelected([]);setHint(null);setWon(null);setOptionOrder(Math.random()<.5);setPhase("playing");onPlaying(true);
    setMessage(game==="hangman"?"Use the letter keyboard and the two spellings for help.":"Tap the glowing start tile, then touching letters to spell the word.");
    playVoice(q.prompt,chosen);
  };
  const reset=()=>{
    stopPortugueseVoice();onPlaying(false);setPhase("ready");setDirection(null);setIndex(0);setScore(0);setQuestion(null);setGuessed([]);setMaze(null);setSelected([]);setHint(null);setWon(null);setMessage("");
  };
  const resolve=(correct:boolean)=>{
    if(!question||!direction||phase!=="playing")return;
    setWon(correct);if(correct)setScore(n=>n+1);setPhase("feedback");
    setMessage((correct?"Muito bem! ":"Correct spelling: ")+question.word+". "+question.answer);
    playVoice(question.answer,direction==="pt"?"en":"pt");
  };
  const guess=(letter:string)=>{
    if(!question||phase!=="playing"||guessed.includes(letter))return;
    const next=[...guessed,letter];setGuessed(next);
    const needed=[...question.word].map(baseLetter);
    if(needed.every(char=>next.includes(char)))resolve(true);
    else if(next.filter(char=>!needed.includes(char)).length>=6)resolve(false);
    else setMessage(needed.includes(letter)?"Great — keep spelling!":"Choose another letter.");
  };
  const canSelect=(tile:number)=>{
    if(!maze||!question||phase!=="playing"||selected.includes(tile)||selected.length>=question.word.length)return false;
    if(!selected.length)return tile===maze.solution[0];
    const prev=selected[selected.length-1];
    return Math.abs(Math.floor(prev/6)-Math.floor(tile/6))+Math.abs(prev%6-tile%6)===1;
  };
  const chooseHint=()=>{
    if(!maze||phase!=="playing")return;
    let n=0;while(n<selected.length&&selected[n]===maze.solution[n])n++;
    setSelected(selected.slice(0,n));setHint(maze.solution[n]??null);setMessage("Follow the highlighted letter.");
  };
  const next=()=>{
    if(phase!=="feedback"||!direction)return;
    if(index+1===total){setPhase("complete");onPlaying(false);setMessage("Muito bem — free game complete!");}
    else prepare(index+1,direction);
  };

  return <div className="arcade-taster" aria-label={level.toUpperCase()+" "+name+" game preview"} data-portuguese-voice-managed="true">
    <div className="arcade-taster-heading"><h3>{level.toUpperCase()} · {name}</h3><span>Free game preview</span></div>
    {phase==="ready"?<>
      <p className="arcade-taster-description">{game==="hangman"?"Spell the missing translation with the letter keyboard. Two spellings help you.":"Follow a letter trail to spell the missing translation."}</p>
      <p className="arcade-taster-label">Choose before you play</p>
      <div className="arcade-taster-directions" role="group" aria-label="Language direction">
        <button type="button" className="pg-decision" aria-pressed={direction==="pt"} onClick={()=>setDirection("pt")}>EU Portuguese → English</button>
        <button type="button" className="pg-decision" aria-pressed={direction==="en"} onClick={()=>setDirection("en")}>English → EU Portuguese</button>
      </div>
      <button type="button" className="arcade-taster-primary pg-start-action" disabled={!direction} onClick={()=>{if(direction){setScore(0);prepare(0,direction);}}}>Start {name}</button>
    </>:phase==="complete"?<>
      <p className="arcade-taster-status" role="status">Muito bem! {score}/{total} words correct. This practice score is not saved.</p>
      <button type="button" className="arcade-taster-primary pg-start-action" onClick={reset}>Do again</button>
    </>:question&&<>
      <div className="arcade-taster-hud"><span>Score <strong>{score}/{total}</strong></span><span>Word {index+1}/{total}</span></div>
      <p className="arcade-taster-description">{direction==="pt"?"EU Portuguese → English":"English → EU Portuguese"} · locked for this game</p>
      <div className="arcade-spelling-prompt">
        <strong lang={direction==="pt"?"pt-PT":"en-GB"}>{question.prompt}</strong>
        <button type="button" className="arcade-taster-forfeit" onClick={()=>{if(direction)playVoice(question.prompt,direction);}}>🔊 Replay</button>
      </div>
      <p className="arcade-taster-description">{phase==="feedback"?question.answer:question.context}</p>
      <div className="arcade-spelling-word" aria-label="Current spelling" aria-live="polite">{phase==="feedback"?question.word:game==="hangman"?[...question.word].map(c=>guessed.includes(baseLetter(c))?c:"_").join(" "):[...selected.map(tile=>maze?.tiles[tile]??""),...Array(question.word.length-selected.length).fill("_")].join(" ")}</div>
      {game==="hangman"?<>
        <div className="arcade-preview-stick" aria-label={misses+" incorrect letters"}>
          <div className="arcade-preview-gallows" aria-hidden="true"><span className="arcade-preview-base"/>{Array.from({length:misses},(_,part)=><span key={part} className={"arcade-preview-part arcade-preview-part-"+part}/>)}</div>
          {won===true?<span className="arcade-preview-celebration" aria-label="Well done">🐷 ✨</span>:null}
        </div>
        <div className="arcade-preview-keyboard" role="group" aria-label="Letter keyboard">
          {[...alphabet].map(letter=><button type="button" key={letter} disabled={phase!=="playing"||guessed.includes(letter)} onClick={()=>guess(letter)}>{letter}</button>)}
        </div>
        <div className="arcade-preview-spellings" aria-label="Possible spellings"><span>{optionOrder?question.word:question.decoy}</span><span>{optionOrder?question.decoy:question.word}</span></div>
      </>:maze&&<>
        <div className="arcade-preview-maze" role="group" aria-label="Letter maze">
          {maze.tiles.map((letter,tile)=><button type="button" key={tile} disabled={!canSelect(tile)} data-state={phase==="feedback"&&maze.solution.includes(tile)?"solution":selected.includes(tile)?"selected":hint===tile?"hint":tile===maze.solution[0]?"start":"letter"} aria-label={(tile===maze.solution[0]?"Start tile, ":"")+letter} onClick={()=>{if(canSelect(tile)){setSelected([...selected,tile]);setHint(null);}}}>{letter}</button>)}
        </div>
        {phase==="playing"&&<div className="arcade-preview-maze-actions">
          <button type="button" disabled={selected.length>=question.word.length} onClick={chooseHint}>Hint</button>
          <button type="button" disabled={!selected.length} onClick={()=>{setSelected(selected.slice(0,-1));setHint(null);}}>Undo</button>
          <button type="button" disabled={!selected.length} onClick={()=>{setSelected([]);setHint(null);}}>Clear</button>
          <button type="button" disabled={selected.length!==question.word.length} onClick={()=>resolve(selected.map(tile=>maze.tiles[tile]).join("")===question.word)}>Check word</button>
        </div>}
      </>}
      <p className="arcade-taster-status" role="status">{message}</p>
      {phase==="feedback"?<button type="button" className="arcade-taster-primary pg-start-action" onClick={next}>{index+1===total?"See result":"Next word"}</button>:null}
      <button type="button" className="arcade-taster-forfeit" onClick={reset}>Forfeit preview</button>
    </>}
  </div>;
}

function Sample({ level }: { level: keyof typeof previews }) {
  const [game,setGame]=useState<TasterGame|null>(null);
  const [playing,setPlaying]=useState(false);
  const options: {id:TasterGame; name:string}[]=[{id:"match",name:"Word Match"},{id:"hangman",name:"Hangman"},{id:"maze",name:"Word Maze"}];
  return <div className="arcade-free-games" data-learning-level={level}>
    <VoiceControls inline />
    <p className="arcade-taster-label">{level.toUpperCase()} · Choose a free game</p>
    <div className="arcade-taster-games" role="group" aria-label="Free arcade games">
      {options.map(item=><button type="button" className="pg-decision" key={item.id} aria-pressed={game===item.id} onClick={()=>{if(game===item.id)return;if(playing&&!window.confirm("Forfeit this round and choose another free game?"))return;setPlaying(false);setGame(item.id);}}>{item.name}</button>)}
    </div>
    {game==="match"?<WordMatchSample key={game} level={level} onPlaying={setPlaying}/>:game?<SpellingSample key={game} level={level} game={game} onPlaying={setPlaying}/>:null}
  </div>;
}

// Arcade routes serve standalone HTML games, so use full-document navigation.
function ArcadePlayLink({ level, className, children }: { level: "start" | "smooth" | "sturdy"; className: string; children: string }) {
  return <a href={`/arcade/${level}`} aria-label={`Play ${level.toUpperCase()} games`} className={className}>{children}</a>;
}

export function ArcadeShowcase({ start, smooth, sturdy }: { start: boolean; smooth: boolean; sturdy: boolean }) {
  const [sample, setSample] = useState<keyof typeof previews | null>(null);
  return (
    <>
    <section aria-labelledby="arcade-heading" className="learning-choice-panel learning-choice-panel--arcade">
      <div className="learning-choice-header">
        <h2 id="arcade-heading">GAMES</h2>
      </div>
      <div className="learning-choice-levels" aria-label="Arcade levels">
        <article className="learning-choice-level learning-choice-level--start">
              <div className="learning-choice-frame">
          {start ? <ArcadePlayLink level="start" className="learning-choice-action">START</ArcadePlayLink> : <Link href="/sign-up" aria-label="Start the 14-day free START games trial" className="learning-choice-action">START</Link>}
              </div>
              <p className="learning-choice-difficulty">Beginner</p>
        </article>
        <article className="learning-choice-level learning-choice-level--smooth">
              <div className="learning-choice-frame">
          {smooth ? <ArcadePlayLink level="smooth" className="learning-choice-action">SMOOTH</ArcadePlayLink> : <button type="button" aria-expanded={sample==="smooth"} aria-controls="smooth-preview" aria-label={sample==="smooth" ? "Close SMOOTH games" : "Play free SMOOTH games"} onClick={() => setSample(s => s==="smooth" ? null : "smooth")} className="learning-choice-action">{sample==="smooth" ? "Close SMOOTH" : "SMOOTH"}</button>}
              </div>
              <p className="learning-choice-difficulty">Intermediate</p>
        </article>
        <article className="learning-choice-level learning-choice-level--sturdy">
              <div className="learning-choice-frame">
          {sturdy ? <ArcadePlayLink level="sturdy" className="learning-choice-action">STURDY</ArcadePlayLink> : <button type="button" aria-expanded={sample==="sturdy"} aria-controls="sturdy-preview" aria-label={sample==="sturdy" ? "Close STURDY games" : "Play free STURDY games"} onClick={() => setSample(s => s==="sturdy" ? null : "sturdy")} className="learning-choice-action">{sample==="sturdy" ? "Close STURDY" : "STURDY"}</button>}
              </div>
              <p className="learning-choice-difficulty">Advanced</p>
        </article>
      </div>
      <div id="smooth-preview">{!smooth && sample==="smooth" && <Sample key="smooth" level="smooth"/>}</div>
      <div id="sturdy-preview">{!sturdy && sample==="sturdy" && <Sample key="sturdy" level="sturdy"/>}</div>
    </section>
    </>
  );
}
