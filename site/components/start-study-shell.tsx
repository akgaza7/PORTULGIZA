"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import { VoiceControls } from "@/components/voice-controls";
import { CoreWordMatch } from "@/components/greeting-word-match";
import { FoodConversationGuide } from "@/components/food-conversation-guide";
import { GreetingResponseGuide } from "@/components/greeting-response-guide";
import { GreetingVocabularyGuide } from "@/components/greeting-vocabulary-guide";
import { NumbersInSentences } from "@/components/numbers-in-sentences";
import { getLearningAccess } from "@/lib/learning-access";
import { lessons, type CategoryLesson } from "@/lib/lesson-data";
import { markAnswerAttempt, markPracticeActivity, useProgressState } from "@/lib/storage";

const coreMatchLabels: Record<
  CategoryLesson["slug"],
  { coreLabel: string; itemLabel: string; objective: string }
> = {
  greetings: {
    coreLabel: "10 Core greeting words",
    itemLabel: "greeting phrases",
    objective: "Match the words"
  },
  numbers: {
    coreLabel: "10 Core number words",
    itemLabel: "number words",
    objective: "Match the number words"
  },
  food: {
    coreLabel: "10 Core food words",
    itemLabel: "food words and phrases",
    objective: "Match food words and phrases"
  },
  travel: {
    coreLabel: "10 Core travel phrases",
    itemLabel: "travel phrases",
    objective: "Match travel words and phrases"
  }
};

export function StartStudyShell() {
  const { progress, setProgress, ready, subscriptionStatus, trialEndsAt } = useProgressState();
  const [openLesson, setOpenLesson] = useState<CategoryLesson["slug"] | "greeting-responses" | "food-conversations" | "numbers-in-sentences" | null>(null);
  const access = getLearningAccess(progress, subscriptionStatus, trialEndsAt);

  const closeLesson = (panelId: string) => {
    setOpenLesson(null);
    requestAnimationFrame(() => {
      const toggle = document.getElementById(`${panelId}-toggle`);
      toggle?.scrollIntoView({ block: "start", behavior: "auto" });
      toggle?.focus({ preventScroll: true });
    });
  };

  if (!ready) return <main className="page-shell py-6"><p role="status" className="card-surface p-6">Loading your START study lessons…</p></main>;
  if (!access.canAccessStart) return <main className="page-shell py-6"><section className="card-surface p-6"><h1 className="font-display text-3xl font-bold">STUDY level START</h1><p className="mt-3">Your learning access could not be confirmed. Sign in to continue your trial or subscription.</p><Link href="/sign-in" className="mt-4 inline-flex rounded-full bg-portugalGreen px-5 py-3 font-bold text-white">Log in</Link></section></main>;

  return <main className="page-shell start-study-page">
    <header className="start-study-header">
      <div>
        <h1>STUDY <span>level</span> START</h1>
        <p>Study European Portuguese through vocabulary, listening, matching and quizzes.</p>
      </div>
      <nav aria-label="Learning navigation">
        <Link href="/">Home</Link>
        <Link href="/arcade/start">Games</Link>
        <Link href="/dashboard">My progress</Link>
      </nav>
    </header>
      <section id="learn" className="mt-5 scroll-mt-6 pb-6" aria-label="START Study lessons">
        <VoiceControls inline />
        <div className="grid gap-3">
          {lessons.map((lesson) => {
            const labels = coreMatchLabels[lesson.slug];
            const expanded = openLesson === lesson.slug;
            const panelId = `start-here-${lesson.slug}-lesson`;
            return (
              <Fragment key={lesson.slug}>
              <div className="w-full overflow-hidden rounded-[1.75rem] border border-portugalGreen/20 bg-white/90 shadow-soft">
                <button
                  type="button"
                  id={`${panelId}-toggle`}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpenLesson((current) => current === lesson.slug ? null : lesson.slug)}
                  className="flex min-h-20 w-full scroll-mt-2 items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-portugalGreen/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-portugalGreen sm:px-6"
                >
                  <span>
                    <span className="block font-display text-2xl font-bold text-ink sm:text-3xl">
                      {lesson.title}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-sm font-bold text-portugalGreen">
                    {expanded ? "Hide" : "Show"}
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-portugalGreen/20 bg-portugalGreen/10 text-xl font-bold transition-transform ${expanded ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    >↓</span>
                  </span>
                </button>

                  <div id={panelId} hidden={!expanded} className="border-t border-portugalGreen/15 bg-sand/20 p-2 sm:p-3">
                    <CoreWordMatch
                      phrases={lesson.phrases}
                      lessonSlug={lesson.slug}
                      title={lesson.title}
                      coreLabel={labels.coreLabel}
                      itemLabel={labels.itemLabel}
                      showLessonHeading={false}
                      onAttempt={(phrase, learnerAnswer, correct) => setProgress((current) => markAnswerAttempt(current, {
                        lessonSlug: lesson.slug,
                        activity: "flashcard",
                        prompt: `Match “${phrase.portuguese}” to its English meaning.`,
                        correctAnswer: phrase.english,
                        learnerAnswer,
                        correct
                      }))}
                      onComplete={() => setProgress((current) => markPracticeActivity(current, lesson.slug, "flashcards"))}
                    />
                    {lesson.slug === "greetings" ? <div className="mt-4"><GreetingVocabularyGuide /></div> : null}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <Link href={`/lesson/${lesson.slug}`} className="inline-flex min-h-11 items-center rounded-full bg-portugalGreen px-5 py-2 text-sm font-bold text-white hover:bg-ink">Open full lesson &amp; quiz →</Link>
                      <button type="button" onClick={() => closeLesson(panelId)} className="min-h-11 rounded-full border border-portugalGreen/25 bg-white px-4 py-2 text-sm font-bold text-portugalGreen hover:bg-portugalGreen/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-portugalGreen">
                        Hide {lesson.title} ↑
                      </button>
                    </div>
                  </div>
              </div>
              {lesson.slug === "greetings" ? (
                <div className="w-full overflow-hidden rounded-[1.75rem] border border-portugalGreen/20 bg-white/90 shadow-soft">
                  <button
                    type="button"
                    id="start-here-greeting-responses-toggle"
                    aria-expanded={openLesson === "greeting-responses"}
                    aria-controls="start-here-greeting-responses"
                    onClick={() => setOpenLesson((current) => current === "greeting-responses" ? null : "greeting-responses")}
                    className="flex min-h-20 w-full scroll-mt-2 items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-portugalGreen/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-portugalGreen sm:px-6"
                  >
                    <span className="font-display text-2xl font-bold text-portugalGreen sm:text-3xl">Reply to Greetings</span>
                    <span className="flex shrink-0 items-center gap-2 text-sm font-bold text-portugalGreen">
                      {openLesson === "greeting-responses" ? "Hide" : "Show"}
                      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-portugalGreen/20 bg-portugalGreen/10 text-xl font-bold transition-transform ${openLesson === "greeting-responses" ? "rotate-180" : ""}`} aria-hidden="true">↓</span>
                    </span>
                  </button>
                    <div id="start-here-greeting-responses" hidden={openLesson !== "greeting-responses"} className="border-t border-portugalGreen/15 bg-sand/20 p-2 sm:p-3">
                      <GreetingResponseGuide />
                      <div className="mt-4 flex justify-end">
                        <button type="button" onClick={() => closeLesson("start-here-greeting-responses")} className="min-h-11 rounded-full border border-portugalGreen/25 bg-white px-4 py-2 text-sm font-bold text-portugalGreen hover:bg-portugalGreen/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-portugalGreen">Hide Reply to Greetings ↑</button>
                      </div>
                    </div>
                </div>
              ) : null}
              {lesson.slug === "food" ? (
                <div className="w-full overflow-hidden rounded-[1.75rem] border border-portugalGreen/20 bg-white/90 shadow-soft">
                  <button
                    type="button"
                    id="start-here-food-conversations-toggle"
                    aria-expanded={openLesson === "food-conversations"}
                    aria-controls="start-here-food-conversations"
                    onClick={() => setOpenLesson((current) => current === "food-conversations" ? null : "food-conversations")}
                    className="flex min-h-20 w-full scroll-mt-2 items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-portugalGreen/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-portugalGreen sm:px-6"
                  >
                    <span className="font-display text-2xl font-bold text-portugalGreen sm:text-3xl">Food Conversations</span>
                    <span className="flex shrink-0 items-center gap-2 text-sm font-bold text-portugalGreen">
                      {openLesson === "food-conversations" ? "Hide" : "Show"}
                      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-portugalGreen/20 bg-portugalGreen/10 text-xl font-bold transition-transform ${openLesson === "food-conversations" ? "rotate-180" : ""}`} aria-hidden="true">↓</span>
                    </span>
                  </button>
                    <div id="start-here-food-conversations" hidden={openLesson !== "food-conversations"} className="border-t border-portugalGreen/15 bg-sand/20 p-2 sm:p-3">
                      <FoodConversationGuide />
                      <div className="mt-4 flex justify-end">
                        <button type="button" onClick={() => closeLesson("start-here-food-conversations")} className="min-h-11 rounded-full border border-portugalGreen/25 bg-white px-4 py-2 text-sm font-bold text-portugalGreen hover:bg-portugalGreen/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-portugalGreen">Hide Food Conversations ↑</button>
                      </div>
                    </div>
                </div>
              ) : null}
              {lesson.slug === "numbers" ? (
                <div className="w-full overflow-hidden rounded-[1.75rem] border border-portugalGreen/20 bg-white/90 shadow-soft">
                  <button
                    type="button"
                    id="start-here-numbers-in-sentences-toggle"
                    aria-expanded={openLesson === "numbers-in-sentences"}
                    aria-controls="start-here-numbers-in-sentences"
                    onClick={() => setOpenLesson((current) => current === "numbers-in-sentences" ? null : "numbers-in-sentences")}
                    className="flex min-h-20 w-full scroll-mt-2 items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-portugalGreen/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-portugalGreen sm:px-6"
                  >
                    <span className="font-display text-2xl font-bold text-portugalGreen sm:text-3xl">Numbers in sentences</span>
                    <span className="flex shrink-0 items-center gap-2 text-sm font-bold text-portugalGreen">
                      {openLesson === "numbers-in-sentences" ? "Hide" : "Show"}
                      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-portugalGreen/20 bg-portugalGreen/10 text-xl font-bold transition-transform ${openLesson === "numbers-in-sentences" ? "rotate-180" : ""}`} aria-hidden="true">↓</span>
                    </span>
                  </button>
                    <div id="start-here-numbers-in-sentences" hidden={openLesson !== "numbers-in-sentences"} className="border-t border-portugalGreen/15 bg-sand/20 p-2 sm:p-3">
                      <NumbersInSentences
                        onAttempt={(question, learnerAnswer, correct) => setProgress((current) => markAnswerAttempt(current, {
                          lessonSlug: "numbers",
                          activity: "sentenceBuilder",
                          prompt: question.prompt,
                          correctAnswer: question.answer,
                          learnerAnswer,
                          correct
                        }))}
                        onComplete={() => setProgress((current) => markPracticeActivity(current, "numbers", "phraseBuilder"))}
                      />
                      <div className="mt-4 flex justify-end">
                        <button type="button" onClick={() => closeLesson("start-here-numbers-in-sentences")} className="min-h-11 rounded-full border border-portugalGreen/25 bg-white px-4 py-2 text-sm font-bold text-portugalGreen hover:bg-portugalGreen/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-portugalGreen">Hide Numbers in sentences ↑</button>
                      </div>
                    </div>
                </div>
              ) : null}
              </Fragment>
            );
          })}
        </div>
      </section>

  </main>;
}
