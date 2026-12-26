"use client";

import Link from "next/link";
import { useState } from "react";

const previews = {
  smooth: [
    { question: "Já almoçaste?", answers: ["Are you hungry?", "Have you had lunch yet?", "What would you like to eat?"], correct: 1 },
    { question: "Pode dizer-me onde fica a estação?", answers: ["Can you tell me where the station is?", "Can I buy a ticket here?", "When does the train leave?"], correct: 0 },
    { question: "Costumo ir a pé para o trabalho.", answers: ["I am waiting for work.", "I drive home from work.", "I usually walk to work."], correct: 2 }
  ],
  sturdy: [
    { question: "Se tivesse tempo, iria ao mercado.", answers: ["I went to the market earlier.", "If I had time, I would go to the market.", "I need more time at the market."], correct: 1 },
    { question: "Embora esteja a chover, vamos sair.", answers: ["We will stay in until the rain stops.", "It will rain after we go out.", "Although it is raining, we are going out."], correct: 2 },
    { question: "Não sabia que já tinhas chegado.", answers: ["I didn't know you had already arrived.", "I knew you were leaving.", "I didn't know when you would arrive."], correct: 0 }
  ]
};

function Sample({ level }: { level: keyof typeof previews }) {
  const questions = previews[level];
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const question = questions[index];
  if (!question) return <div className="mt-3 rounded-2xl bg-white p-4 text-ink" aria-live="polite">
    <h4 className="text-lg font-extrabold">Preview complete!</h4>
    <p className="mt-2">{score} of {questions.length} correct. Subscribe and complete START to unlock the full arcade.</p>
    <button type="button" onClick={() => { setIndex(0); setAnswer(null); setScore(0); }} className="mt-3 rounded-full bg-ocean px-4 py-2 font-bold text-white">Try again</button>
  </div>;
  return <div className="mt-3 rounded-2xl bg-white p-4 text-ink">
    <p className="text-xs font-bold text-ocean">Question {index + 1} of {questions.length} · Choose the English meaning</p>
    <p lang="pt-PT" className="mt-3 text-xl font-extrabold">{question.question}</p>
    <div className="mt-3 grid gap-2">
      {question.answers.map((option, i) => <button type="button" key={option} disabled={answer !== null} onClick={() => { setAnswer(i); if (i === question.correct) setScore(s => s+1); }} className={`min-h-12 rounded-xl border px-3 py-2 text-left text-sm font-semibold ${answer === null ? "border-ocean/25 hover:bg-sand/30" : i === question.correct ? "border-portugalGreen bg-portugalGreen/10 text-portugalGreen" : i===answer ? "border-portugalRed bg-portugalRed/10 text-portugalRed" : "border-ocean/15"}`}>{option}</button>)}
    </div>
    {answer !== null && <div className="mt-3" aria-live="polite"><p className="text-sm font-semibold">{answer === question.correct ? "Correct — muito bem!" : "Not quite. The correct answer is highlighted."}</p><button type="button" onClick={() => { setIndex(i => i+1); setAnswer(null); }} className="mt-2 rounded-full bg-ocean px-4 py-2 font-bold text-white">{index === questions.length-1 ? "See result" : "Next question"}</button></div>}
  </div>;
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
        <h2 id="arcade-heading">Portuguese Arcade</h2>
        <p>Seven interactive games. Choose Portuguese or English as your question language.</p>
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
      <p className="learning-choice-note">START is free for 14 days. Try free SMOOTH and STURDY tasters. Full games unlock after START and subscribing; preview scores don’t count.</p>
      <div id="smooth-preview">{!smooth && sample==="smooth" && <Sample key="smooth" level="smooth"/>}</div>
      <div id="sturdy-preview">{!sturdy && sample==="sturdy" && <Sample key="sturdy" level="sturdy"/>}</div>
    </section>
  );
}
