"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { LearningSummary } from "@/lib/dashboard-summary";
import { speakEuropeanPortuguese } from "@/components/speech-button";
import { VoiceControls } from "@/components/voice-controls";
import { sentenceBanks } from "@/components/translate-crisis-game";
import { useAvatarPreference } from "@/lib/avatar-preference";
import { lessons } from "@/lib/lesson-data";
import {
  calculateCourseMastery,
  getAnswerReview,
  getMasteryStage,
  type AppProgress,
  type LearningAnswer,
  useProgressState
} from "@/lib/storage";

type StudentProgressDashboardProps = {
  progress: AppProgress;
  subscriptionStatus?: string | null;
  accountDashboard?: boolean;
  ready?: boolean;
};

const activityLabels: Record<LearningAnswer["activity"], string> = {
  quiz: "Quiz",
  sentenceBuilder: "Sentence",
  listening: "Hearing",
  crisisGame: "Tourist challenge",
  flashcard: "Flashcard",
  roleplay: "Character role-play"
};

function findAnswerPhrase(answer: LearningAnswer) {
  const correctAnswer = answer.correctAnswer.trim().toLocaleLowerCase("pt-PT");
  const lesson = lessons.find((candidate) => candidate.slug === answer.lessonSlug);
  const prompt = answer.prompt.toLocaleLowerCase("pt-PT");
  const lessonPhrase = lesson?.phrases.find((phrase) => {
    const portuguese = phrase.portuguese.trim().toLocaleLowerCase("pt-PT");
    const english = phrase.english.trim().toLocaleLowerCase("pt-PT");

    return correctAnswer === portuguese || correctAnswer === english || prompt.includes(portuguese);
  });

  if (lessonPhrase) return lessonPhrase;

  const curriculumSentence = Object.values(sentenceBanks)
    .flat()
    .find((sentence) => sentence.portuguese.trim().toLocaleLowerCase("pt-PT") === correctAnswer);

  if (curriculumSentence) {
    return {
      portuguese: curriculumSentence.portuguese,
      english: curriculumSentence.meaning,
      genderCue: undefined
    };
  }

  return null;
}

function AnswerList({ answers, emptyMessage, needsPractice = false }: {
  answers: LearningAnswer[];
  emptyMessage: string;
  needsPractice?: boolean;
}) {
  const { avatar } = useAvatarPreference();

  if (!answers.length) {
    return <p className="rounded-2xl bg-white/70 p-3 text-sm leading-5 text-ink/55">{emptyMessage}</p>;
  }

  return (
    <ul className="grid gap-2">
      {answers.map((answer) => {
        const lessonTitle = lessons.find((lesson) => lesson.slug === answer.lessonSlug)?.title ?? answer.lessonSlug;
        const phrase = findAnswerPhrase(answer);

        return (
          <li
            key={`${answer.lessonSlug}-${answer.activity}-${answer.prompt}`}
            className="rounded-2xl border border-white/80 bg-white p-3 shadow-sm"
          >
            <div className="flex flex-wrap items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-ink/45">
              <span>{lessonTitle}</span>
              <span aria-hidden="true">•</span>
              <span>{activityLabels[answer.activity]}</span>
            </div>
            {phrase ? (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => speakEuropeanPortuguese(phrase.portuguese, {
                    voiceGender: phrase.genderCue?.gender ?? (avatar === "female" ? "feminine" : "masculine"),
                    rate: 0.9
                  })}
                  aria-label={`Hear ${phrase.portuguese} in European Portuguese at medium speed`}
                  data-portuguese-voice-managed="true"
                  className={`rounded-xl border p-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean ${
                    needsPractice
                      ? "border-portugalRed/20 bg-portugalRed/5 hover:border-portugalRed/50"
                      : "border-portugalGreen/20 bg-portugalGreen/5 hover:border-portugalGreen/50"
                  }`}
                >
                  <span className="block text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink/45">
                    Portuguese · Hear at medium speed
                  </span>
                  <span
                    lang="pt-PT"
                    className={`mt-1 block font-display text-base font-bold ${needsPractice ? "text-portugalRed" : "text-portugalGreen"}`}
                  >
                    {phrase.portuguese}
                  </span>
                </button>
                <div className="rounded-xl border border-ocean/10 bg-sand/60 p-3">
                  <span className="block text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink/45">English</span>
                  <span className="mt-1 block font-display text-base font-bold text-ink">{phrase.english}</span>
                </div>
              </div>
            ) : (
              <>
                <p className="mt-1.5 text-sm leading-5 text-ink/60">{answer.prompt}</p>
                <p className={`mt-1.5 font-display text-base font-bold ${needsPractice ? "text-portugalRed" : "text-portugalGreen"}`}>
                  {answer.correctAnswer}
                </p>
              </>
            )}
            {needsPractice ? (
              <p className="mt-1 text-xs text-ink/50">Your answer: {answer.learnerAnswer || "No answer"}</p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

const gameNames: Record<string,string> = {hangman:"Hangman",match:"Word Match",neon:"Neon Surge",piglet:"Piglet Dash",bubble:"Bubble Speak",cafe:"Café Rush",maze:"Word Maze"};
const count = (value: number) => value.toLocaleString("en-GB");
const breakdownLabels = {quiz:"Quiz knowledge",catchUp:"Vocabulary retention",practice:"Listening & guided practice",sentenceBuilding:"Sentence building",completion:"Lesson completion",consistency:"Learning consistency"} as const;

function ScoreBar({ label, value }: {label:string;value:number|null}) {
  return <div className="dashboard-meter" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value??undefined}><span style={{width: `${value??0}%`}} /></div>;
}

function AccountProgressDashboard({ progress, subscriptionStatus, accountDashboard=true, ready=true }: StudentProgressDashboardProps) {
  const [openReview, setOpenReview] = useState<"correct" | "practice" | null>(null);
  const [summary,setSummary] = useState<LearningSummary|null>(null);
  const [state,setState] = useState<"loading"|"ready"|"error">("loading");
  const [revision,setRevision] = useState(0);
  const reviewPanelsRef = useRef<HTMLDivElement>(null);
  const answers = getAnswerReview(progress);
  const mastery = calculateCourseMastery(progress, lessons.map(lesson=>lesson.slug));
  const completed = lessons.filter(lesson=>progress.completedLessons[lesson.slug]?.completed).length;
  const startPassed = completed===lessons.length;
  const higherUnlocked = summary ? summary.levels.some(level=>level.level==="smooth"&&level.unlocked) : subscriptionStatus==="active"&&startPassed;
  const studyScore = accountDashboard ? summary?.study.score??null : mastery.score;

  useEffect(()=>{
    let active=true;
    const controller=new AbortController();
    setState("loading");
    // Account progress is persisted by useProgressState after its short debounce.
    const timer=setTimeout(async()=>{
      try {
        const response=await fetch("/api/learning-summary",{cache:"no-store",credentials:"same-origin",signal:controller.signal});
        if(!response.ok)throw new Error("Unavailable");
        const result:LearningSummary=await response.json();
        if(!result.study||!result.arcade||!Array.isArray(result.levels))throw new Error("Unavailable");
        if(active){setSummary(result);setState("ready")}
      }catch{if(active)setState("error")}
    },accountDashboard&&ready?1200:0);
    return()=>{active=false;clearTimeout(timer);controller.abort()};
  },[revision,accountDashboard,ready,progress.updatedAt]);

  useEffect(() => {
    if (!openReview) return;
    const closeWhenClickingAway = (event: PointerEvent) => {
      if (!reviewPanelsRef.current?.contains(event.target as Node)) setOpenReview(null);
    };
    document.addEventListener("pointerdown", closeWhenClickingAway);
    return () => document.removeEventListener("pointerdown", closeWhenClickingAway);
  }, [openReview]);

  const topics = lessons.map(lesson=>({slug:lesson.slug,title:lesson.title,missed:answers.needsPractice.filter(answer=>answer.lessonSlug===lesson.slug).length})).filter(topic=>topic.missed>0).sort((a,b)=>b.missed-a.missed);
  const quizHistory = lessons.flatMap(lesson=>{
    const attempts=(progress.completedLessons[lesson.slug]?.quizAttempts??[]).filter(attempt=>Number.isFinite(attempt.score)&&Number.isFinite(Date.parse(attempt.completedAt))).slice().sort((a,b)=>Date.parse(a.completedAt)-Date.parse(b.completedAt));
    if(!attempts.length)return [];
    return [{slug:lesson.slug,title:lesson.title,first:attempts[0].score,latest:attempts[attempts.length-1].score,total:attempts.length,date:attempts[attempts.length-1].completedAt}];
  }).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  const gameFocus = summary?.levels.flatMap(level=>level.unlocked?Object.entries(level.games).filter(([,game])=>game.attempted>0&&game.correct<game.attempted).map(([id,game])=>({id,level:level.level,accuracy:Math.round(100*game.correct/game.attempted)})):[]).sort((a,b)=>a.accuracy-b.accuracy).slice(0,3)??[];

  return (
    <section id="learning-dashboard" className="dashboard-overview scroll-mt-6" aria-labelledby="student-progress-heading">
      <header className="dashboard-heading">
        <div>
          <h2 id="student-progress-heading">My learning dashboard</h2>
          <p>{higherUnlocked?"Levels available: START, SMOOTH & STURDY":"Current learning level: START · Beginner"}</p>
        </div>
        <div className="dashboard-nav">
          <Link href="/study/start">Study</Link>
          <Link href="/arcade/start">Games</Link>
          <VoiceControls compact />
        </div>
      </header>
      <div className="dashboard-summary-grid">
        <section className="dashboard-score-panel dashboard-arcade-panel" aria-labelledby="arcade-score-heading">
          <h3 id="arcade-score-heading">Arcade games</h3>
          <p>Saved game results across your unlocked levels.</p>
          <div className="dashboard-metric-line"><span>Answer accuracy</span><strong>{summary?.arcade.accuracy!=null?`${summary.arcade.accuracy}%`:"—"}</strong></div>
          <ScoreBar label="Arcade answer accuracy" value={summary?.arcade.accuracy??null}/>
          <div className="dashboard-stats-grid">
            <div><span>Correct / attempted</span><strong>{summary?`${count(summary.arcade.correct)}/${count(summary.arcade.attempted)}`:"—"}</strong></div>
            <div><span>Rounds played</span><strong>{summary?count(summary.arcade.rounds):"—"}</strong></div>
            <div><span>Best-game points</span><strong>{summary?count(summary.arcade.bestPoints):"—"}</strong></div>
          </div>
          <p className="dashboard-help">Accuracy measures correct answers out of attempts. Points add your personal bests from each game and level; they are not a language mastery score.</p>
          <div className="dashboard-level-list">
            {["start","smooth","sturdy"].map(level=>{
              const item=summary?.levels.find(entry=>entry.level===level);
              return <div key={level} className={`dashboard-level dashboard-level--${level}`}><strong>{level.toUpperCase()}</strong>{item?.unlocked?<Link href={`/arcade/${level}?view=progress`}>{item.attempted?`${item.correct}/${item.attempted} correct · ${item.accuracy}%`:"Not played yet"} →</Link>:<span>{item?"Locked · sample results not saved":"—"}</span>}</div>;
            })}
          </div>
          {gameFocus.length>0&&<div className="dashboard-game-focus"><h4>Games to practise again</h4>{gameFocus.map(game=><Link key={game.level+game.id} href={`/arcade/${game.level}?game=${game.id}`}>{gameNames[game.id]} · {game.level.toUpperCase()} <strong>{game.accuracy}%</strong></Link>)}</div>}
          <Link className="dashboard-action" href="/arcade/start?view=progress">View game progress & revision →</Link>
        </section>
        <section className="dashboard-score-panel dashboard-study-panel" aria-labelledby="study-score-heading">
          <h3 id="study-score-heading">Study</h3>
          <p>Guided lessons, quizzes, vocabulary and sentence practice.</p>
          <div className="dashboard-metric-line"><span>Study mastery</span><strong>{studyScore===null?"—":`${studyScore}/100`}</strong></div>
          <ScoreBar label="Study mastery" value={studyScore}/>
          <p className="dashboard-proficiency-stage">{studyScore!==null?getMasteryStage(studyScore):"Loading proficiency…"}</p>
          <div className="dashboard-stats-grid">
            <div><span>Lessons completed</span><strong>{accountDashboard?summary?`${summary.study.completed}/${summary.study.totalLessons}`:"—":`${completed}/${lessons.length}`}</strong></div>
            <div><span>Correct items</span><strong>{ready?count(answers.correct.length):"—"}</strong></div>
            <div><span>Items to revise</span><strong>{ready?count(answers.needsPractice.length):"—"}</strong></div>
          </div>
          <p className="dashboard-help">A weighted score out of 100 from six Study activities, not the number of words answered. Arcade points do not affect this score.</p>
          {accountDashboard&&ready&&summary&&studyScore!==mastery.score&&<p className="dashboard-help">Your latest Study progress is updating. The score above is the last saved result; refresh to check again.</p>}
          <Link className="dashboard-action" href="/study/start">Continue studying →</Link>
        </section>
      </div>
      <div className="dashboard-sync-row"><p role="status">{state==="loading"?"Loading saved account scores…":state==="error"?(summary?"Could not refresh saved scores. Previous results are shown.":"Saved account scores unavailable. Sign in or refresh to retry."):"Saved account scores · Free sample games are not counted."}</p><button type="button" onClick={()=>setRevision(value=>value+1)} disabled={state==="loading"}>Refresh scores</button></div>

      <div className="dashboard-proficiency-grid">
        <section className="dashboard-detail-panel" aria-labelledby="proficiency-heading">
          <h3 id="proficiency-heading">Building proficiency</h3>
          <p>See how each part of Study contributes to your mastery score.</p>
          {ready?<div className="dashboard-skill-list">{Object.entries(breakdownLabels).map(([key,label])=>{
            const value=mastery.breakdown[key as keyof typeof mastery.breakdown];
            return <div key={key}><div className="dashboard-skill-label"><span>{label}</span><strong>{value}/100</strong></div><ScoreBar label={label} value={value}/></div>;
          })}</div>:<p>Loading your Study activity…</p>}
          <p className="dashboard-help">These are activity-based learning indicators, not a formal language proficiency qualification.</p>
        </section>
        <section className="dashboard-detail-panel" aria-labelledby="learning-curve-heading">
          <h3 id="learning-curve-heading">Your learning curve</h3>
          <p>Compare your first and latest recorded quiz scores on the same lesson.</p>
          {!ready?<p>Loading quiz history…</p>:quizHistory.length?<div className="dashboard-curve-list">{quizHistory.slice(0,6).map(item=><div key={item.slug}><Link href={`/lesson/${item.slug}`}>{item.title}</Link><div className="dashboard-curve-scores"><span>First: {item.first}%</span><span>{item.total>1?`Latest: ${item.latest}%`:"One attempt"}</span>{item.total>1&&<strong className={item.latest<item.first?"curve-decrease":""}>{item.latest-item.first>0?"+":""}{item.latest-item.first} pts</strong>}</div><ScoreBar label={`${item.title} latest quiz score`} value={item.latest}/></div>)}</div>:<p>Complete a quiz to see your first result here. Repeat it to track improvement.</p>}
          <p className="dashboard-help">Recent lesson quizzes only; comparisons are not a combined Study and Games percentage.</p>
        </section>
      </div>
      <section className="dashboard-detail-panel dashboard-revision-panel" aria-labelledby="revision-heading">
        <h3 id="revision-heading">What to practise next</h3>
        <p>Study topics based on your latest recorded answers. Correcting a mistake moves it out of the practice list.</p>
        {ready&&topics.length>0?<div className="dashboard-topic-list">{topics.slice(0,5).map(topic=><Link key={topic.slug} href={`/lesson/${topic.slug}`}>{topic.title}<strong>{topic.missed} to revise →</strong></Link>)}</div>:<p className="dashboard-help">{ready?"No missed Study answers recorded yet.":"Loading your revision items…"}</p>}
        <div ref={reviewPanelsRef} className="grid items-start gap-3 md:grid-cols-2">
          <div className="rounded-[1.5rem] border border-portugalGreen/15 bg-portugalGreen/5 p-3 sm:p-4">
            <h4><button type="button" aria-expanded={openReview==="correct"} aria-controls="correct-answers-list" onClick={()=>setOpenReview(current=>current==="correct"?null:"correct")} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-portugalGreen px-5 py-2 font-display text-lg font-bold text-white">Correct answers ({answers.correct.length}) {openReview==="correct"?"↑":"↓"}</button></h4>
            {openReview==="correct"&&<div id="correct-answers-list" className="mt-3"><AnswerList answers={answers.correct} emptyMessage="Correct answers will appear here as you complete the activities."/></div>}
          </div>
          <div className="rounded-[1.5rem] border border-portugalRed/15 bg-portugalRed/5 p-3 sm:p-4">
            <h4><button type="button" aria-expanded={openReview==="practice"} aria-controls="needs-practice-list" onClick={()=>setOpenReview(current=>current==="practice"?null:"practice")} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F8E7D4] px-5 py-2 font-display text-lg font-bold text-black">Do again ({answers.needsPractice.length}) {openReview==="practice"?"↑":"↓"}</button></h4>
            {openReview==="practice"&&<div id="needs-practice-list" className="mt-3"><AnswerList answers={answers.needsPractice} needsPractice emptyMessage="Any words or sentences you miss will appear here with the correct answer."/></div>}
          </div>
        </div>
      </section>
    </section>
  );
}

function CompactStudyProgress({ progress }: StudentProgressDashboardProps) {
  const [openReview, setOpenReview] = useState<"correct" | "practice" | null>(null);
  const reviewPanelsRef = useRef<HTMLDivElement>(null);
  const answers = getAnswerReview(progress);
  const learningLevel = "START";
  const levelDescription: Record<string, string> = { START: "Beginner", SMOOTH: "Intermediate", STURDY: "Advanced" };
  const masteryScore = calculateCourseMastery(progress, lessons.map((lesson) => lesson.slug)).score;
  useEffect(() => {
    if (!openReview) return;

    const closeWhenClickingAway = (event: PointerEvent) => {
      if (!reviewPanelsRef.current?.contains(event.target as Node)) {
        setOpenReview(null);
      }
    };

    document.addEventListener("pointerdown", closeWhenClickingAway);
    return () => document.removeEventListener("pointerdown", closeWhenClickingAway);
  }, [openReview]);

  return (
    <section
      id="learning-dashboard"
      className="mx-auto w-full max-w-5xl scroll-mt-6 overflow-hidden rounded-[2rem] border border-[#decdb7] bg-[#fcfaf4] p-4 shadow-soft sm:p-5"
      aria-labelledby="student-progress-heading"
    >
      <div>
        <h2 id="student-progress-heading" className="font-display text-2xl font-bold sm:text-3xl">
          Study mastery
        </h2>
        <div className="mt-3" aria-label={`Current learning level: ${learningLevel}, ${levelDescription[learningLevel]}`}>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/65">Current learning level</p>
          <p className="mt-1 font-display text-xl font-bold leading-tight text-portugalGreen sm:text-2xl">
            {learningLevel} <span className="font-semibold text-ink/70">· {levelDescription[learningLevel]}</span>
          </p>
        </div>
      </div>

      <div className="mt-4" aria-label={`Study mastery: ${masteryScore} out of 100`}>
        <div className="mb-2 flex items-center justify-between gap-3 text-sm font-semibold text-ink/70">
          <span>Study mastery</span>
          <span>{masteryScore}/100</span>
        </div>
        <div
          className="h-6 overflow-hidden rounded-full bg-white/80"
          role="progressbar"
          aria-label="Study mastery"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={masteryScore}
        >
          <div
            className="h-full rounded-full bg-portugalGreen transition-[width] duration-500"
            style={{ width: `${masteryScore}%` }}
          />
        </div>
      </div>

      <p className="mt-3 text-sm text-ink/70">Study mastery measures guided learning, not Arcade scores. <Link href="/dashboard" className="font-bold text-ocean underline">View Study and Arcade progress</Link></p>
      <div ref={reviewPanelsRef} className="mt-4 grid items-start gap-3 md:grid-cols-2">
        <div className="rounded-[1.5rem] border border-portugalGreen/15 bg-portugalGreen/5 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h3>
                <button
                  type="button"
                  aria-expanded={openReview === "correct"}
                  aria-controls="correct-answers-list"
                  onClick={() => setOpenReview((current) => current === "correct" ? null : "correct")}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-portugalGreen px-5 py-2 font-display text-lg font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portugalGreen"
                >
                  Correct answers
                  <span aria-hidden="true">{openReview === "correct" ? "↑" : "↓"}</span>
                </button>
              </h3>
            </div>
          </div>
          {openReview === "correct" ? (
            <div id="correct-answers-list" aria-label="Words and sentences answered correctly">
              <AnswerList answers={answers.correct} emptyMessage="Correct answers will appear here as you complete the activities." />
            </div>
          ) : null}
        </div>

        <div className="rounded-[1.5rem] border border-portugalRed/15 bg-portugalRed/5 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h3>
                <button
                  type="button"
                  aria-expanded={openReview === "practice"}
                  aria-controls="needs-practice-list"
                  aria-label="Do again — review words and sentences to practise"
                  onClick={() => setOpenReview((current) => current === "practice" ? null : "practice")}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F8E7D4] px-5 py-2 font-display text-lg font-bold text-black shadow-sm transition hover:-translate-y-0.5 hover:bg-[#F1D7BB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  Do again
                  <span aria-hidden="true">{openReview === "practice" ? "↑" : "↓"}</span>
                </button>
              </h3>
            </div>
          </div>
          {openReview === "practice" ? (
            <div id="needs-practice-list" aria-label="Words and sentences to practise">
              <AnswerList
                answers={answers.needsPractice}
                needsPractice
                emptyMessage="Any words or sentences you miss will appear here with the correct answer."
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function StudentProgressDashboard(props: StudentProgressDashboardProps) {
  return props.accountDashboard ? <AccountProgressDashboard {...props}/> : <CompactStudyProgress {...props}/>;
}

export function ConnectedStudentProgressDashboard() {
  const { progress, subscriptionStatus, ready } = useProgressState();
  return <StudentProgressDashboard progress={progress} subscriptionStatus={subscriptionStatus} ready={ready} accountDashboard />;
}
