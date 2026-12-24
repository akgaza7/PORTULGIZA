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
  return <a href={`/arcade/${level}`} className={className}>{children}</a>;
}

export function ArcadeShowcase({ start, smooth, sturdy }: { start: boolean; smooth: boolean; sturdy: boolean }) {
  const [sample, setSample] = useState<keyof typeof previews | null>(null);
  return (
    <section aria-labelledby="arcade-heading" className="mb-6 overflow-hidden rounded-[2.25rem] bg-[#10253d] p-5 text-white shadow-soft sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="arcade-heading" className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Portuguese Arcade</h2>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">Play your way to European Portuguese. Seven interactive games, with Portuguese questions and English answers.</p>
        </div>
        <span aria-hidden="true" className="rounded-2xl bg-white/10 px-4 py-2 text-3xl">🎮</span>
      </div>
      <div className="mt-5 grid items-start gap-3 lg:grid-cols-3">
        <article className="rounded-2xl bg-[#09643b] p-4 sm:p-5">
          <p className="text-xl font-extrabold text-white">START · Beginner</p>
          <p className="mt-1 text-sm leading-6 text-white/90">All seven games in your 14-day free trial.</p>
          {start ? <ArcadePlayLink level="start" className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-white px-4 py-2 text-center font-bold text-[#09643b]">Play START games</ArcadePlayLink> : <Link href="/sign-up" className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-white px-4 py-2 text-center font-bold text-[#09643b]">Start 14-day free trial</Link>}
        </article>
        <article className="rounded-2xl bg-[#174782] p-4 sm:p-5">
          <p className="text-xl font-extrabold text-white">SMOOTH · Intermediate</p>
          <p className="mt-1 text-sm leading-6 text-white/90">{smooth ? "Build confidence with more challenging games." : "Try three everyday conversation questions."}</p>
          {smooth ? <ArcadePlayLink level="smooth" className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-white px-4 py-2 text-center font-bold text-[#174782]">Play SMOOTH games</ArcadePlayLink> : <button type="button" aria-expanded={sample==="smooth"} aria-controls="smooth-preview" onClick={() => setSample(s => s==="smooth" ? null : "smooth")} className="mt-4 min-h-12 w-full rounded-full bg-white px-4 py-2 font-bold text-[#174782]">{sample==="smooth" ? "Close preview" : "Try SMOOTH preview"}</button>}
          <div id="smooth-preview">{!smooth && sample==="smooth" && <Sample key="smooth" level="smooth"/>}</div>
        </article>
        <article className="rounded-2xl bg-[#f6d55c] p-4 text-[#10253d] sm:p-5">
          <p className="text-xl font-extrabold">STURDY · Advanced</p>
          <p className="mt-1 text-sm leading-6">{sturdy ? "Put your advanced Portuguese to the test." : "Try three more advanced language questions."}</p>
          {sturdy ? <ArcadePlayLink level="sturdy" className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-[#10253d] px-4 py-2 text-center font-bold text-white">Play STURDY games</ArcadePlayLink> : <button type="button" aria-expanded={sample==="sturdy"} aria-controls="sturdy-preview" onClick={() => setSample(s => s==="sturdy" ? null : "sturdy")} className="mt-4 min-h-12 w-full rounded-full bg-[#10253d] px-4 py-2 font-bold text-white">{sample==="sturdy" ? "Close preview" : "Try STURDY preview"}</button>}
          <div id="sturdy-preview">{!sturdy && sample==="sturdy" && <Sample key="sturdy" level="sturdy"/>}</div>
        </article>
      </div>
      <p className="mt-4 text-sm text-white/85">SMOOTH and STURDY previews are free tasters. Full higher-level games unlock after you complete START and subscribe. Preview scores are not added to learning progress.</p>
    </section>
  );
}
