"use client";

import { useEffect, useState } from "react";
import { speakEuropeanPortuguese } from "@/components/speech-button";
import { TRANSPORT_QUESTIONS } from "@/lib/quest-content";

type Level = keyof typeof TRANSPORT_QUESTIONS;
const levels = ["start", "smooth", "sturdy"] as const;

export default function TransportStudy() {
  const [level, setLevel] = useState<Level>("start");
  useEffect(() => {
    const l = new URLSearchParams(window.location.search).get("level");
    if (l === "smooth" || l === "sturdy") setLevel(l);
  }, []);

  return (
    <main className="page-shell py-5 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <section className="rounded-3xl border border-[#92bfc9] bg-[#d9f6ec] p-5 sm:p-7">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#164b65]">Learn the vehicles</h1>
          <p className="mt-2">Tap a picture to hear its European Portuguese pronunciation.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {levels.map(l => (
              <button type="button" key={l} aria-pressed={l === level} onClick={() => setLevel(l)}
                className={"min-h-11 rounded-xl px-4 font-bold " + (l === level ? "bg-[#167667] text-white ring-2 ring-[#e4be48]" : "bg-white text-[#164b65]")}>
                {l.toUpperCase()}
              </button>
            ))}
            <button type="button" onClick={() => window.location.assign("/arcade/" + level + "?game=transport")}
              className="ml-auto rounded-xl bg-[#174c64] px-4 py-3 font-bold text-white">
              Play Transport Quest →
            </button>
          </div>
        </section>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {TRANSPORT_QUESTIONS[level].map(q => {
            const cols = q.scene.cols ?? 3;
            const tile = q.scene.tile ?? 0;
            return (
              <button type="button" key={q.pt} onClick={() => speakEuropeanPortuguese(q.pt)}
                className="overflow-hidden rounded-2xl border border-[#95bcc8] bg-white text-left shadow-sm focus-visible:ring-2 focus-visible:ring-[#167667]">
                <span role="img" aria-label={q.scene.description} className="block aspect-square bg-[#fff8eb]"
                  style={{
                    backgroundImage: "url(" + q.scene.image + ")",
                    backgroundSize: cols * 100 + "% " + cols * 100 + "%",
                    backgroundPosition: (tile % cols) / (cols - 1) * 100 + "% " + Math.floor(tile / cols) / (cols - 1) * 100 + "%"
                  }} />
                <span className="block p-3">
                  <strong className="block text-[#164b65]" lang="pt-PT">{q.pt} 🔊</strong>
                  <span className="block text-sm mt-1 text-[#354b50]">{q.answer}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}
