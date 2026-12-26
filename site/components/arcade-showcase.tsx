"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { speakEuropeanPortuguese, stopPortugueseVoice } from "@/components/speech-button";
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

function Sample({ level }: { level: keyof typeof previews }) {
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
    setDirection(null); setPhase("ready"); setCards([]); setFlipped([]); setMatched([]); setAttempts(0); setMessage("");
  };
  const startGame = () => {
    if (!direction || phase !== "ready") return;
    setCards(shufflePreviewCards(level)); setFlipped([]); setMatched([]); setAttempts(0); setPhase("playing");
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
        setPhase("complete"); setMessage("Muito bem! You matched all three pairs.");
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
          <button type="button" aria-pressed={direction==="pt"} onClick={() => setDirection("pt")}>EU Portuguese → English</button>
          <button type="button" aria-pressed={direction==="en"} onClick={() => setDirection("en")}>English → EU Portuguese</button>
        </div>
        <button type="button" className="arcade-taster-primary" disabled={!direction} onClick={startGame}>Start Word Match</button>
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
          <button type="button" className="arcade-taster-primary" onClick={reset}>Do again</button>
        </> : <button type="button" className="arcade-taster-forfeit" onClick={reset}>Forfeit preview</button>}
      </>}
    </div>
  );
}

// Arcade routes serve standalone HTML games, so use full-document navigation.
function ArcadePlayLink({ level, className, children }: { level: "start" | "smooth" | "sturdy"; className: string; children: string }) {
  return <a href={`/arcade/${level}`} aria-label={`Play ${level.toUpperCase()} games`} className={className}>{children}</a>;
}

export function ArcadeShowcase({ start, smooth, sturdy }: { start: boolean; smooth: boolean; sturdy: boolean }) {
  const [sample, setSample] = useState<keyof typeof previews | null>(null);
  return (
    <section aria-labelledby="arcade-heading" className="learning-choice-panel learning-choice-panel--arcade">
      <div className="learning-choice-header">
        <h2 id="arcade-heading">EU Portuguese Arcade</h2>
        <p>Seven interactive games. Choose EU Portuguese or English as your question language.</p>
      </div>
      <div className="learning-choice-levels" aria-label="Arcade levels">
        <article className="learning-choice-level learning-choice-level--start">
          <div><h3>START</h3><p>Beginner</p></div>
          {start ? <ArcadePlayLink level="start" className="learning-choice-action">Play games</ArcadePlayLink> : <Link href="/sign-up" aria-label="Start the 14-day free START games trial" className="learning-choice-action">Start free trial</Link>}
        </article>
        <article className="learning-choice-level learning-choice-level--smooth">
          <div><h3>SMOOTH</h3><p>Intermediate</p></div>
          {smooth ? <ArcadePlayLink level="smooth" className="learning-choice-action">Play games</ArcadePlayLink> : <button type="button" aria-expanded={sample==="smooth"} aria-controls="smooth-preview" aria-label={sample==="smooth" ? "Close SMOOTH preview" : "Try SMOOTH preview"} onClick={() => setSample(s => s==="smooth" ? null : "smooth")} className="learning-choice-action">{sample==="smooth" ? "Close preview" : "Try preview"}</button>}
        </article>
        <article className="learning-choice-level learning-choice-level--sturdy">
          <div><h3>STURDY</h3><p>Advanced</p></div>
          {sturdy ? <ArcadePlayLink level="sturdy" className="learning-choice-action">Play games</ArcadePlayLink> : <button type="button" aria-expanded={sample==="sturdy"} aria-controls="sturdy-preview" aria-label={sample==="sturdy" ? "Close STURDY preview" : "Try STURDY preview"} onClick={() => setSample(s => s==="sturdy" ? null : "sturdy")} className="learning-choice-action">{sample==="sturdy" ? "Close preview" : "Try preview"}</button>}
        </article>
      </div>
      <p className="learning-choice-note">START is free for 14 days. Try free SMOOTH and STURDY Word Match games. Full games unlock after START and subscribing; preview scores don’t count.</p>
      <div id="smooth-preview">{!smooth && sample==="smooth" && <Sample key="smooth" level="smooth"/>}</div>
      <div id="sturdy-preview">{!sturdy && sample==="sturdy" && <Sample key="sturdy" level="sturdy"/>}</div>
    </section>
  );
}
