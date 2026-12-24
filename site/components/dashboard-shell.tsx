"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import { ArcadeShowcase } from "@/components/arcade-showcase";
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

export function DashboardShell() {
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

  return (
    <main className="page-shell">
      <div className="mb-6 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-end" aria-label="Trial and account access">
        {access.canAccessStart ? (
          <Link href="/dashboard" className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-portugalGreen px-5 py-3 text-center text-base font-bold text-white transition hover:brightness-95 sm:w-auto">
            My learning dashboard
          </Link>
        ) : (
          <Link href="/sign-up" className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-portugalGreen px-5 py-3 text-center text-base font-bold text-white transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portugalGreen sm:w-auto">
            Start 14-day free trial
          </Link>
        )}
        <Link href="/sign-in" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-ocean/25 bg-white px-5 py-3 text-center text-base font-semibold text-ocean transition hover:border-ocean/35 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean sm:w-auto">
          Log in to your account
        </Link>
      </div>

      <ArcadeShowcase start={ready && access.canAccessStart} smooth={ready && access.canAccessSmooth} sturdy={ready && access.canAccessSturdy} />

      <div className="mb-6 grid items-start gap-6 lg:grid-cols-2">
        <section className="hero-panel relative aspect-[5/2] w-full overflow-hidden rounded-[2.25rem]">
          <Image
            src="/portulgiza-community-banner-v2.png"
            alt="Inês and Tiago learning with older and younger people from diverse backgrounds in Portugal"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </section>

        <section className="card-surface p-5 sm:p-6" aria-label="Lessons">
        <div className="mb-5">
          <p className="eyebrow text-[1.18rem] font-extrabold">Lessons</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3" aria-label="Course levels">
          <div className="flex flex-col gap-1">
            {access.canAccessStart ? (
              <Link
                href="/#learn"
                aria-label="Open the START lesson plan"
                className="rounded-[1.5rem] border border-portugalGreen bg-portugalGreen p-4 text-white transition hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portugalGreen"
              >
                <span className="text-lg font-extrabold uppercase tracking-[0.14em] text-white">START</span>
                <span className="mt-1 block text-sm font-semibold text-white/90">Beginner level</span>
              </Link>
            ) : (
              <Link
                href="/sign-up"
                className="rounded-[1.5rem] border border-portugalGreen bg-portugalGreen p-4 text-white transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portugalGreen"
              >
                <span className="flex items-center justify-between gap-2 text-lg font-extrabold uppercase tracking-[0.14em] text-white">
                  START <span aria-hidden="true">🔒</span>
                </span>
                <span className="mt-1 block text-sm font-semibold text-white/90">Beginner level</span>
              </Link>
            )}
            <p className="px-2 text-sm font-bold leading-relaxed text-ink/80">
              START is free for 14 days — no card required.
            </p>
          </div>
          {access.canAccessSmooth ? (
            <Link
              href="/lesson/greetings?level=Intermediate#translate-crisis-game"
              aria-label="Open the SMOOTH lesson plan"
              className="rounded-[1.5rem] border border-portugalBlue bg-portugalBlue p-4 text-white transition hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portugalBlue"
            >
              <span className="text-lg font-extrabold uppercase tracking-[0.14em] text-white">SMOOTH</span>
              <span className="mt-1 block text-sm font-semibold text-white/90">Intermediate level</span>
            </Link>
          ) : (
            <div aria-disabled="true" className="cursor-not-allowed rounded-[1.5rem] border border-portugalBlue bg-portugalBlue p-4 text-white">
              <span className="flex items-center justify-between gap-2 text-lg font-extrabold uppercase tracking-[0.14em] text-white">
                SMOOTH <span aria-hidden="true">🔒</span>
              </span>
              <span className="mt-1 block text-sm font-semibold text-white/90">Intermediate level</span>
            </div>
          )}
          {access.canAccessSturdy ? (
            <Link
              href="/lesson/greetings?level=Advanced#translate-crisis-game"
              aria-label="Open the STURDY lesson plan"
              className="rounded-[1.5rem] border border-portugalGold bg-portugalGold p-4 text-black transition hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portugalGold"
            >
              <span className="text-lg font-extrabold uppercase tracking-[0.14em] text-black">STURDY</span>
              <span className="mt-1 block text-sm font-semibold text-black/90">Advanced level</span>
            </Link>
          ) : (
            <div aria-disabled="true" className="cursor-not-allowed rounded-[1.5rem] border border-portugalGold bg-portugalGold p-4 text-black opacity-60">
              <span className="flex items-center justify-between gap-2 text-lg font-extrabold uppercase tracking-[0.14em] text-black">
                STURDY <span aria-hidden="true">🔒</span>
              </span>
              <span className="mt-1 block text-sm font-semibold text-black/90">Advanced level</span>
            </div>
          )}
        </div>
        <p className="mt-3 text-sm text-ink/70">When you subscribe all lessons will be available.</p>
        </section>
      </div>

      <section className="mb-6 rounded-[2.25rem] border border-portugalGold/35 bg-[#F8E7D4] p-6 shadow-soft sm:p-8 lg:p-10" aria-labelledby="start-trial-heading">
        <h1 id="start-trial-heading" className="max-w-5xl text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-5xl">
          Lessons begin with <span className="text-portugalGreen">START</span>—your free 14-day European Portuguese learning time, with no credit card required. Learn essential words for daily life.
        </h1>

        <div className="mt-7 grid gap-5 text-lg font-bold leading-relaxed text-ink/85 sm:text-xl lg:grid-cols-3">
          <p>
            Your learning is tracked by your dashboard. Your progress will show what you know and highlight what needs a quick replay.
          </p>
          <p>
            Choose whether to receive daily learning prompts by email. You can change your preference from your START lessons.
          </p>
          <p>
            Once the trial ends, you can subscribe for £4.99 a month. The lessons will progress to higher, more dynamic levels that build your language skills. Cancel anytime.
          </p>
        </div>
      </section>

      {ready && access.canAccessStart ? (
      <section id="learn" className="mt-6 scroll-mt-6 pb-6">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-portugalGreen sm:text-5xl">START <span className="block text-xl font-semibold tracking-normal text-ink/70 sm:inline sm:text-2xl">· Beginner level</span></h2>
            <p className="mt-2 text-sm text-ink/65 sm:text-base">
              The lessons will involve you matching the correct words or numbers.
            </p>
          </div>
        </div>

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
                    <div className="mt-4 flex justify-end">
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
      ) : null}
    </main>
  );
}
