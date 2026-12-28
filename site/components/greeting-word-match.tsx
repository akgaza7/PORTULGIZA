"use client";

import { GenderVocabularyHeader, vocabularyGroups, vocabularyGroup } from "@/components/gender-vocabulary-groups";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { speakEuropeanPortuguese } from "@/components/speech-button";
import { avatarDetails, useAvatarPreference } from "@/lib/avatar-preference";
import type { LessonPhrase } from "@/lib/lesson-data";

type CoreWordMatchProps = {
  phrases: LessonPhrase[];
  lessonSlug: string;
  title: string;
  coreLabel: string;
  itemLabel: string;
  onAttempt: (phrase: LessonPhrase, learnerAnswer: string, correct: boolean) => void;
  onComplete: () => void;
  showLessonHeading?: boolean;
};

const englishOrder = [4, 0, 7, 2, 9, 1, 6, 3, 8, 5];

export function CoreWordMatch({ phrases, lessonSlug, title, coreLabel, itemLabel, onAttempt, onComplete, showLessonHeading = true }: CoreWordMatchProps) {
  const corePhrases = phrases.slice(0, 10);
  const { avatar, details: selectedAvatar } = useAvatarPreference();
  const [selectedPortuguese, setSelectedPortuguese] = useState<number | null>(null);
  const [selectedEnglish, setSelectedEnglish] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [attemptedPhrases, setAttemptedPhrases] = useState<number[]>([]);
  const [firstTryCorrect, setFirstTryCorrect] = useState<number[]>([]);
  const [feedback, setFeedback] = useState("Choose one Portuguese phrase and its English meaning.");
  const [showReview, setShowReview] = useState(false);
  const [incorrectPair, setIncorrectPair] = useState<{ portugueseIndex: number; englishIndex: number } | null>(null);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const complete = matched.length === corePhrases.length;
  const groups = vocabularyGroups.map(group => ({ group, indices: corePhrases.map((_, index) => index).filter(index => vocabularyGroup(corePhrases[index].genderCue?.gender) === group) })).filter(x => x.indices.length);
  const order = [...englishOrder.filter(index => index < corePhrases.length), ...corePhrases.map((_, index) => index).filter(index => !englishOrder.includes(index))];
  useEffect(() => () => {
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
  }, []);

  const checkMatch = (portugueseIndex: number, englishIndex: number) => {
    const phrase = corePhrases[portugueseIndex];
    const learnerAnswer = corePhrases[englishIndex].english;
    const correct = portugueseIndex === englishIndex;
    const firstAttempt = !attemptedPhrases.includes(portugueseIndex);
    const nextAttemptedPhrases = firstAttempt ? [...attemptedPhrases, portugueseIndex] : attemptedPhrases;
    const nextFirstTryCorrect = firstAttempt && correct
      ? [...firstTryCorrect, portugueseIndex]
      : firstTryCorrect;

    if (firstAttempt) {
      setAttemptedPhrases(nextAttemptedPhrases);
      setFirstTryCorrect(nextFirstTryCorrect);
      onAttempt(phrase, learnerAnswer, correct);
    }

    if (correct) {
      const nextMatched = [...matched, portugueseIndex];
      setMatched(nextMatched);
      setFeedback(
        nextMatched.length === corePhrases.length
          ? `Completed. Your first-attempt score is ${nextFirstTryCorrect.length}/${corePhrases.length}.`
          : `Correct — that pair has disappeared. First-attempt score: ${nextFirstTryCorrect.length}/${nextAttemptedPhrases.length}.`
      );
      if (nextMatched.length === corePhrases.length) onComplete();
      setSelectedPortuguese(null);
      setSelectedEnglish(null);
    } else {
      setIncorrectPair({ portugueseIndex, englishIndex });
      setFeedback("Those words do not match…");

      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      const feedbackDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420;
      feedbackTimerRef.current = setTimeout(() => {
        setFeedback(`Try again. “${learnerAnswer}” does not match “${phrase.portuguese}”. This phrase will stay in your dashboard practice list.`);
        setIncorrectPair(null);
        setSelectedPortuguese(null);
        setSelectedEnglish(null);
      }, feedbackDelay);
    }
  };

  const choosePortuguese = (index: number) => {
    speakEuropeanPortuguese(corePhrases[index].portuguese, {
      voiceGender: corePhrases[index].genderCue?.gender ?? (avatar === "female" ? "feminine" : "masculine")
    });

    if (selectedEnglish !== null) {
      checkMatch(index, selectedEnglish);
      return;
    }
    setSelectedPortuguese(index);
    setFeedback("Now choose its English meaning.");
  };

  const chooseEnglish = (index: number) => {
    if (selectedPortuguese !== null) {
      checkMatch(selectedPortuguese, index);
      return;
    }
    setSelectedEnglish(index);
    setFeedback("Now choose the matching Portuguese phrase.");
  };

  const handleReview = () => {
    if (showReview && complete) {
      setMatched([]);
      setAttemptedPhrases([]);
      setFirstTryCorrect([]);
      setFeedback("Choose one Portuguese phrase and its English meaning.");
    }
    setShowReview((current) => !current);
  };

  return (
    <article className="pg-word-match rounded-[2rem] border border-portugalGreen/20 bg-white/90 p-4 shadow-soft sm:p-5 md:col-span-2 xl:col-span-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          {showLessonHeading ? (
            <>
              <Link href={`/lesson/${lessonSlug}`} className="font-display text-3xl font-bold tracking-tight text-ink transition hover:text-portugalGreen">
                {title}
              </Link>
              {lessonSlug === "greetings" ? (
                <p className="mt-1 font-display text-lg font-semibold text-ink">Click and match the correct word</p>
              ) : null}
            </>
          ) : null}
          {lessonSlug === "greetings" ? null : <p className="mt-1 text-sm font-semibold text-portugalGreen">{coreLabel}</p>}
        </div>
        <button
          type="button"
          onClick={handleReview}
          className={`${showReview && complete ? "pg-start-action" : "pg-decision"} pg-study-control min-h-11 rounded-full bg-[#F8E7D4] px-5 py-2 text-sm font-bold text-black transition hover:bg-[#F1D7BB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black`}
        >
          {showReview ? (complete ? "Start again" : "Continue matching") : "Words Translated"}
        </button>
      </div>

      {groups.some(({ group }) => group !== "other") && (
        <p className="pg-vocab-help">The characters show grammatical forms, not who is allowed to use a word. {lessonSlug === "greetings" ? "Anyone can say bom dia, boa tarde or boa noite. Obrigado or obrigada changes with the speaker." : "A noun has its own grammatical gender."}</p>
      )}
      {showReview ? (
        <div className="pg-vocab-groups" data-group-count={groups.length} aria-label={itemLabel}>
          {groups.map(({ group, indices }) => <section key={group} className="pg-vocab-group">
            <GenderVocabularyHeader group={group} />
            <div className="pg-vocab-word-list">{indices.map(index => <div key={index} className="pg-vocab-review">
              <strong lang="pt-PT">{corePhrases[index].portuguese}</strong>
              <span>{corePhrases[index].english}</span>
            </div>)}</div>
          </section>)}
        </div>
      ) : complete ? (
        <div className="mt-4 rounded-2xl bg-portugalGreen/10 p-5 text-center">
          <p className="text-base font-bold text-portugalGreen">✓ All matched</p>
          <p className="mt-2 font-display text-4xl font-bold text-portugalGreen">{firstTryCorrect.length}/{corePhrases.length}</p>
          <p className="pg-vocab-help">First-attempt score. Words missed on the first attempt remain in your dashboard practice list.</p>
        </div>
      ) : (
        <>
          <p className="pg-vocab-feedback" aria-live="polite">{feedback}</p>
          <p className="pg-vocab-help">Choose a Portuguese phrase, then its English meaning.</p>
          <div className="pg-vocab-groups" data-group-count={groups.length}>
            {groups.map(({ group, indices }) => {
              const remaining = indices.filter(index => !matched.includes(index));
              return <section key={group} className="pg-vocab-group">
                <GenderVocabularyHeader group={group} />
                {remaining.length === 0 ? <p className="pg-vocab-done">✓ ALL MATCHED</p> : <div className="pg-vocab-match-columns">
                  <div data-vocab-language="pt"><h4>Portuguese</h4><div className="pg-vocab-word-list">
                    {remaining.map(index => {
                      const phrase = corePhrases[index];
                      const selected = selectedPortuguese === index;
                      const wrong = incorrectPair?.portugueseIndex === index;
                      const genderAvatar = group === "masculine" ? avatarDetails.male : group === "feminine" ? avatarDetails.female : null;
                      return <button key={index} type="button" onClick={() => choosePortuguese(index)} disabled={incorrectPair !== null}
                        aria-pressed={selected} lang="pt-PT" aria-label={`${phrase.portuguese}. Hear ${genderAvatar?.name ?? selectedAvatar.name} say it and select this Portuguese word.`}
                        data-portuguese-voice-managed="true" className={`pg-vocab-choice ${incorrectPair === null ? "pg-decision" : ""} ${wrong ? "pg-vocab-wrong" : ""}`}>
                        <span>{phrase.portuguese}</span>{wrong ? <span aria-hidden="true">×</span> : selected ? <span aria-hidden="true">✓</span> : null}
                      </button>;
                    })}
                  </div></div>
                  <div data-vocab-language="en"><h4>English</h4><div className="pg-vocab-word-list">
                    {order.filter(index => remaining.includes(index)).map(index => {
                      const phrase = corePhrases[index];
                      const selected = selectedEnglish === index;
                      const wrong = incorrectPair?.englishIndex === index;
                      const label = phrase.english.replace(/\s*\((?:female|male) speaker\)\s*$/i, "");
                      return <button key={index} type="button" onClick={() => chooseEnglish(index)} disabled={incorrectPair !== null}
                        aria-pressed={selected} className={`pg-vocab-choice ${incorrectPair === null ? "pg-decision" : ""} ${wrong ? "pg-vocab-wrong" : ""}`}>
                        <span>{label}</span>{wrong ? <span aria-hidden="true">×</span> : selected ? <span aria-hidden="true">✓</span> : null}
                      </button>;
                    })}
                  </div></div>
                </div>}
              </section>;
            })}
          </div>
        </>
      )}
    </article>
  );
}
