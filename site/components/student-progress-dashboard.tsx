"use client";

import { JOURNEY, canonical, type JourneyLevel } from "@/lib/journey-content";
import type { Route } from "next";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { LearningSummary } from "@/lib/dashboard-summary";
import { studyLessonPassed } from "@/lib/progression-rules";
import { GAME_TITLES, gameChecklistItem, studyChecklistItem } from "@/lib/pass-checklist";
import { DashboardAtAGlance } from "@/components/dashboard-at-a-glance";
import { PassChecklist } from "@/components/pass-checklist";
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
  const journeyLevel=answer.prompt.match(/^(START|SMOOTH|STURDY) · /)?.[1]?.toLowerCase() as JourneyLevel|undefined;
  if(journeyLevel){
    const unit=JOURNEY[journeyLevel]?.find(u=>u.slug===answer.lessonSlug);
    const pair=unit&&[...unit.words,...unit.sentences].find(p=>canonical(p.pt)===canonical(answer.correctAnswer)||canonical(p.en)===canonical(answer.correctAnswer));
    if(pair)return {portuguese:pair.pt,english:pair.en,genderCue:undefined};
  }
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

const gameNames: Record<string,string> = {hangman:"Scramble Words",match:"Match the Item",neon:"Word Fishing",piglet:"Cat Dash",bubble:"Bubble Match",cafe:"Café Rush",maze:"Word Builder",food:"Match the Food",drop:"Token Drop",calendar:"Calendar Quest",transport:"Transport Quest (extra practice)"};
const count = (value: number) => value.toLocaleString("en-GB");
const breakdownLabels = {quiz:"Quiz knowledge",catchUp:"Vocabulary retention",practice:"Listening & guided practice",sentenceBuilding:"Sentence building",completion:"Lesson completion",consistency:"Learning consistency"} as const;

function ScoreBar({ label, value }: {label:string;value:number|null}) {
  return <div className="dashboard-meter" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value??undefined}><span style={{width: `${value??0}%`}} /></div>;
}

function AccountProgressDashboard({ progress, subscriptionStatus, accountDashboard=true, ready=true }: StudentProgressDashboardProps) {
  const [summary,setSummary] = useState<LearningSummary|null>(null);
  const [state,setState] = useState<"loading"|"ready"|"error">("loading");
  const [revision,setRevision] = useState(0);
  const [reviewExpanded,setReviewExpanded] = useState(false);
  const answers = getAnswerReview(progress);
  const mastery = calculateCourseMastery(progress, lessons.map(lesson=>lesson.slug));
  const completed = lessons.filter(lesson=>studyLessonPassed(progress,lesson.slug)).length;
  const progression=summary?.progression;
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
        if(!result.study||!result.arcade||!result.progression||!Array.isArray(result.levels))throw new Error("Unavailable");
        if(active){setSummary(result);setState("ready")}
      }catch{if(active)setState("error")}
    },accountDashboard&&ready?1200:0);
    return()=>{active=false;clearTimeout(timer);controller.abort()};
  },[revision,accountDashboard,ready,progress.updatedAt]);

  const topics = lessons.map(lesson=>({slug:lesson.slug,title:lesson.title,missed:answers.needsPractice.filter(answer=>answer.lessonSlug===lesson.slug).length})).filter(topic=>topic.missed>0).sort((a,b)=>b.missed-a.missed);
  const quizHistory = lessons.flatMap(lesson=>{
    const attempts=(progress.completedLessons[lesson.slug]?.quizAttempts??[]).filter(attempt=>Number.isFinite(attempt.score)&&Number.isFinite(Date.parse(attempt.completedAt))).slice().sort((a,b)=>Date.parse(a.completedAt)-Date.parse(b.completedAt));
    if(!attempts.length)return [];
    return [{slug:lesson.slug,title:lesson.title,first:attempts[0].score,latest:attempts[attempts.length-1].score,total:attempts.length,date:attempts[attempts.length-1].completedAt}];
  }).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  const startGames = summary?.levels.find(level=>level.level==="start");
  const completedGames = startGames?.gamesPassed ?? 0;
  const startGameChecklist=startGames?(Object.keys(GAME_TITLES) as Array<keyof typeof GAME_TITLES>).map(id=>gameChecklistItem(id,startGames.games[id])):null;
  const startStudyChecklist=summary?.study.lessons?.map(studyChecklistItem)??null;
  const totalRevisions = summary?.levels.reduce((sum,level)=>sum+level.review.length,0) ?? 0;
  useEffect(()=>{if(totalRevisions>0||window.location.hash==="#words-to-revise")setReviewExpanded(true)},[totalRevisions]);
  const qualifyingTarget = 60;
  const activeLevel = progression?.unlocked.sturdy ? "sturdy" : progression?.unlocked.smooth ? "smooth" : "start";
  const currentGames = summary?.levels.find(level => level.level === activeLevel);
  const pendingGames = currentGames ? Object.entries(currentGames.games).filter(([id, game]) => id!=="transport" && !game.passed) : [];
  // Prioritise a previously attempted game that still needs improvement, then a new game.
  pendingGames.sort((a,b) => Number(b[1].rounds > 0) - Number(a[1].rounds > 0) || (a[1].bestQualifyingAccuracy ?? -1) - (b[1].bestQualifyingAccuracy ?? -1));
  const pendingGame = pendingGames[0];
  const activeStudyPassed = activeLevel === "start" ? summary?.study.completed : Number(((activeLevel === "smooth" ? progression?.smoothStudy : progression?.sturdyStudy)?.bestScore ?? 0) >=60);
  const activeStudyTotal = activeLevel === "start" ? summary?.study.totalLessons : 1;
  const nextGame = !summary ? {title:"Saved scores unavailable",detail:state === "error" ? "Refresh scores to see your next game." : "Loading your next game…"} : pendingGame ? {
    title:gameNames[pendingGame[0]],
    detail:pendingGame[1].bestQualifyingAccuracy !== null ? "Best qualifying score: " + pendingGame[1].bestQualifyingAccuracy + "%. Aim for 60% or more." : "Aim for 60% in a completed round (5+ answers).",
    href:"/arcade/" + activeLevel + "?game=" + pendingGame[0]
  } : {title:"✓ All " + activeLevel.toUpperCase() + " games passed",detail:"Great work! Practise any game again to build confidence.",href:"/arcade/" + activeLevel};
  const pendingStudy = summary?.study.lessons.filter(item => !item.passed).sort((a,b) => Number(b.bestQuiz !== null) - Number(a.bestQuiz !== null) || (a.bestQuiz ?? -1) - (b.bestQuiz ?? -1))[0];
  const scenario = activeLevel === "smooth" ? progression?.smoothStudy : progression?.sturdyStudy;
  const nextStudy = !summary ? {title:"Saved scores unavailable",detail:state === "error" ? "Refresh scores to see your next lesson." : "Loading your next lesson…"} : activeLevel !== "start" ? {
    title:(scenario?.bestScore ?? 0) >=60 ? "✓ Sentence challenge passed" : activeLevel.toUpperCase() + " sentence challenge",
    detail:scenario ? "Best score: " + scenario.bestScore + "%. Aim for 60% or more." : "Aim for 60% in the sentence challenge.",
    href:"/lesson/greetings?level=" + (activeLevel === "smooth" ? "Intermediate" : "Advanced") + "#translate-crisis-game"
  } : pendingStudy ? {
    title:pendingStudy.title,
    detail:pendingStudy.bestQuiz === null ? "Complete the quiz and Phrase Builder." : pendingStudy.bestQuiz <60 ? "Best quiz: " + pendingStudy.bestQuiz + "%. Aim for 60% or more." + (!pendingStudy.phraseDone ? " Complete Phrase Builder too." : "") : "Complete Phrase Builder to pass this lesson.",
    href:"/lesson/" + pendingStudy.slug
  } : {title:"✓ All START Study lessons passed",detail:topics.length ? "Revise " + topics[0].title + " to strengthen your knowledge." : "Excellent work! Revisit lessons to keep your skills fresh.",href:topics.length ? "/lesson/" + topics[0].slug : "/study/start"};
  const nextGoal = !progression ? "Your saved progress will determine your next milestone." :
    progression.sturdyPassed ? "Congratulations! You passed all three levels." :
    progression.smoothPassed ? (progression.unlocked.sturdy ? "Pass STURDY Games and Study." : "Subscribe to unlock STURDY.") :
    progression.startPassed ? (progression.unlocked.smooth ? "Pass " + (10-progression.smoothGamesPassed) + " more SMOOTH games" + ((progression.smoothStudy?.bestScore??0)>=60 ? "." : " and the Study sentence challenge.") : "Subscribe to unlock SMOOTH.") :
    "Pass START Games and Study to progress to SMOOTH. Subscription is required.";


  return (
    <section id="learning-dashboard" className="dashboard-overview scroll-mt-6" aria-labelledby="student-progress-heading">
      <header className="dashboard-heading">
        <div>
          <h2 id="student-progress-heading">MY LEARNING</h2>
        </div>
        <div className="dashboard-nav">
          <VoiceControls compact />
        </div>
      </header>
      <div className="dashboard-sync-row"><p role="status">{state==="loading"?"Loading saved account scores…":state==="error"?(summary?"Could not refresh saved scores. Previous results are shown.":"Saved account scores unavailable. Sign in or refresh to retry."):"Saved rounds only · Free previews excluded."}</p><button type="button" onClick={()=>setRevision(value=>value+1)} disabled={state==="loading"}>REFRESH</button></div>

      <DashboardAtAGlance
        steps={[
          {name:"START",subtitle:"Beginner",status:!progression?"Loading":progression.startPassed?"Passed":"Current level"},
          {name:"SMOOTH",subtitle:"Intermediate",status:!progression?"Loading":progression.smoothPassed?"Passed":progression.unlocked.smooth?"Current level":"Locked"},
          {name:"STURDY",subtitle:"Advanced",status:!progression?"Loading":progression.sturdyPassed?"Passed":progression.unlocked.sturdy?"Current level":"Locked"}
        ]}
        accuracy={summary?.arcade.accuracy??null}
        mastery={studyScore}
        nextGoal={nextGoal}
        passes={summary ? { level: activeLevel.toUpperCase(), games: currentGames?.gamesPassed ?? 0, study: activeStudyPassed ?? 0, studyTotal: activeStudyTotal ?? 1 } : undefined}
        games={nextGame}
        study={nextStudy}
      />

      <details id="words-to-revise" className="pg-progress-details pg-revision-priority scroll-mt-6" open={reviewExpanded} onToggle={event=>setReviewExpanded(event.currentTarget.open)}><summary>WORDS TO REVISE <span>{summary ? `${answers.needsPractice.length + totalRevisions} items to practise` : "Loading…"}</span></summary><div className="pg-progress-detail-body">
      <section className="dashboard-detail-panel dashboard-revision-panel" aria-labelledby="game-revision-heading">
        <h3 id="game-revision-heading">Games · Do again ({totalRevisions})</h3>
        <p>Words and phrases missed during saved games, with the EU Portuguese and English together. Correct them first time in a later game to remove them from this list.</p>
        {!summary?<p>Loading game revision…</p>:totalRevisions===0?<p className="dashboard-help">No missed game words waiting to be practised.</p>:summary.levels.filter(level=>level.review.length>0).map(level=><div key={level.level}><h4 className="font-bold">{level.level.toUpperCase()} Games</h4><div className="dashboard-game-revision-grid">{level.review.slice().reverse().map(item=><article key={item.key} className="dashboard-game-revision"><div><span>{item.game?gameNames[item.game]+" · "+item.topic:item.topic}</span><strong lang="pt-PT">{item.portuguese}</strong><p>{item.english}</p></div><button type="button" data-portuguese-voice-managed="true" aria-label={"Hear "+item.portuguese} onClick={()=>speakEuropeanPortuguese(item.portuguese,{rate:.9})}>🔊 Listen</button></article>)}</div></div>)}
      </section>
      <section className="dashboard-detail-panel dashboard-revision-panel" aria-labelledby="revision-heading">
        <h3 id="revision-heading">What to practise next</h3>
        <p>Study topics based on your latest recorded answers. Correcting a mistake moves it out of the practice list.</p>
        {ready&&topics.length>0?<div className="dashboard-topic-list">{topics.map(topic=><Link key={topic.slug} href={`/lesson/${topic.slug}`}>{topic.title}<strong>{topic.missed} to revise →</strong></Link>)}</div>:<p className="dashboard-help">{ready?"No missed Study answers recorded yet.":"Loading your revision items…"}</p>}
        <div className="grid items-start gap-3 md:grid-cols-2">
          <div className="rounded-[1.5rem] border border-portugalRed/15 bg-portugalRed/5 p-3 sm:p-4">
            <h4 className="text-xl font-extrabold text-portugalRed">Do again ({answers.needsPractice.length})</h4>
            <div className="mt-3"><AnswerList answers={answers.needsPractice} needsPractice emptyMessage="Any words or sentences you miss will appear here with the correct answer."/></div>
          </div>
          <div className="rounded-[1.5rem] border border-portugalGreen/15 bg-portugalGreen/5 p-3 sm:p-4">
            <h4 className="text-xl font-extrabold text-portugalGreen">Correct answers ({answers.correct.length})</h4>
            <div className="mt-3"><AnswerList answers={answers.correct} emptyMessage="Correct answers will appear here as you complete the activities."/></div>
          </div>
        </div>
      </section></div></details>
      <section className="pg-level-tests" aria-label="Level tests"><strong>LEVEL TESTS · 60% to pass</strong>{(["start","smooth","sturdy"] as const).map(level=>{const result=progress.levelTestResults?.[level];const available=level==="start"||progression?.unlocked[level];return available?<Link key={level} href={("/assessment/"+level) as Route}>{level.toUpperCase()} {result?`· ${result.bestScore}%`:"· Take test"}</Link>:<span key={level} className="pg-test-locked">{level.toUpperCase()} · Locked</span>})}</section>
      <details className="pg-progress-details"><summary>PASS CHECKLIST <span>Requirements and milestones</span></summary><div className="pg-progress-detail-body">
      <section className="dashboard-detail-panel dashboard-achievements" aria-labelledby="milestone-heading">
        <h3 id="milestone-heading">Unlock SMOOTH — START pass checklist</h3>
        <p>See exactly what you have passed and what you still need to improve. Pass all ten Games and all four Study lessons.</p>
        <div className="dashboard-summary-grid">
          <div className="dashboard-milestone dashboard-milestone--games">
            <h4>{completedGames===10?"🏆 All ten Games passed!":"Games · your next goal"}</h4>
            <div className="dashboard-metric-line"><span>Games passed</span><strong>{summary?completedGames+"/10":"—"}</strong></div>
            <ScoreBar label="START Games passed" value={summary?100*completedGames/10:null}/>
            <p>{completedGames===10?"Muito bem! You passed every game.":completedGames>0?"Muito bem! Keep practising the games still to pass.":"Every correct answer is a step forward."}</p>
            <p className="dashboard-help">Pass each game with at least {qualifyingTarget}% accuracy in a saved round with at least 5 answers. A pass stays earned when you practise again.</p>
            {startGameChecklist?<PassChecklist items={startGameChecklist} label="START Games pass checklist"/>:<p role="status">Saved game pass requirements {state==="error"?"unavailable — refresh scores to retry.":"loading…"}</p>}
          </div>
          <div className="dashboard-milestone dashboard-milestone--study">
            <h4>{summary?.study.completed===lessons.length?"🏆 START Study passed!":"Study · your next goal"}</h4>
            <div className="dashboard-metric-line"><span>Lessons passed</span><strong>{summary?summary.study.completed+"/"+summary.study.totalLessons:"—"}</strong></div>
            <ScoreBar label="START Study lessons passed" value={summary?100*summary.study.completed/summary.study.totalLessons:null}/>
            <p>{summary?.study.completed===lessons.length?"Muito bem! You have passed every START Study lesson.":summary?.study.completed?"Excellent progress. Keep going one lesson at a time.":"Start with a lesson and build your confidence."}</p>
            <p className="dashboard-help">Pass every START lesson with at least 60% in its quiz and complete its Phrase Builder. A pass stays earned when you practise again.</p>
            {startStudyChecklist?<PassChecklist items={startStudyChecklist} label="START Study pass checklist"/>:<p role="status">Saved Study pass requirements {state==="error"?"unavailable — refresh scores to retry.":"loading…"}</p>}
          </div>
        </div>
        {progression&&<div className="dashboard-unlock-status" data-passed={progression.startPassed}>
          <strong>{progression.startPassed?(progression.unlocked.smooth?"🏆 START passed — SMOOTH unlocked!":"🏆 START passed — subscribe to unlock SMOOTH"):"SMOOTH unlocks when you pass both START Games and START Study"}</strong>
          <p>{!progression.startPassed?`${10-progression.startGamesPassed} games and ${progression.startStudyTotal-progression.startStudyPassed} Study lessons left to pass. An active subscription is also required.`:progression.unlocked.smooth?"Congratulations! Your progress has earned the next level.":"Your passes are saved. You also need an active subscription."}</p>
          {progression.unlocked.smooth&&<div className="dashboard-unlock-links" data-learning-level="smooth"><Link href="/arcade/smooth">SMOOTH Games</Link><Link href="/lesson/greetings?level=Intermediate#translate-crisis-game">SMOOTH Study</Link></div>}
        </div>}
        {progression?.startPassed&&<div className="dashboard-unlock-status" data-passed={progression.smoothPassed}>
          <strong>{progression.smoothPassed?(progression.unlocked.sturdy?"🏆 SMOOTH passed — STURDY unlocked!":"🏆 SMOOTH passed"):"Your next milestone: pass SMOOTH"}</strong>
          <p>Games passed: {progression.smoothGamesPassed}/10. Study: {progression.smoothStudy?`best sentence challenge ${progression.smoothStudy.bestScore}%`:"complete the ten-situation sentence challenge"} (60% required). Both paths must be passed to unlock STURDY.</p>
          {progression.unlocked.sturdy&&<div className="dashboard-unlock-links" data-learning-level="sturdy"><Link href="/arcade/sturdy">STURDY Games</Link><Link href="/lesson/greetings?level=Advanced#translate-crisis-game">STURDY Study</Link></div>}
        </div>}
        {progression?.smoothPassed&&<div className="dashboard-unlock-status" data-passed={progression.sturdyPassed}><strong>{progression.sturdyPassed?"🏆 Muito bem! All three levels passed!":"Your final milestone: pass STURDY"}</strong><p>Games passed: {progression.sturdyGamesPassed}/10. Study: {progression.sturdyStudy?`best sentence challenge ${progression.sturdyStudy.bestScore}%`:"complete the ten-situation sentence challenge"} (60% required).</p></div>}
      </section></div></details>
      <details className="pg-progress-details"><summary>PERFORMANCE BREAKDOWN <span>Scores and learning curve</span></summary><div className="pg-progress-detail-body">
      <div className="dashboard-summary-grid">
        <section className="dashboard-score-panel dashboard-arcade-panel" aria-labelledby="arcade-score-heading">
          <h3 id="arcade-score-heading">Arcade games</h3>
          <p>Saved game results across your unlocked levels.</p>
          <div className="dashboard-metric-line"><span>Answer accuracy</span><strong>{summary?.arcade.accuracy!=null?`${summary.arcade.accuracy}%`:"—"}</strong></div>
          <ScoreBar label="Arcade answer accuracy" value={summary?.arcade.accuracy??null}/>
          <div className="dashboard-stats-grid">
            <div><span>Correct answer attempts</span><strong>{summary?`${count(summary.arcade.correct)}/${count(summary.arcade.attempted)}`:"—"}</strong></div>{summary?.arcade.questionResults&&<div><span>Right first time (recent rounds)</span><strong>{summary.arcade.questionResults.firstCorrect}/{summary.arcade.questionResults.completed}</strong></div>}
            <div><span>Rounds played</span><strong>{summary?count(summary.arcade.rounds):"—"}</strong></div>
            <div><span>Best-game points</span><strong>{summary?count(summary.arcade.bestPoints):"—"}</strong></div>
          </div>
          <p className="dashboard-help">Accuracy measures correct answers out of attempts. Points add your personal bests from each game and level; they are not a language mastery score.</p>
          <div className="dashboard-level-list">
            {["start","smooth","sturdy"].map(level=>{
              const item=summary?.levels.find(entry=>entry.level===level);
              return <div key={level} className={`dashboard-level dashboard-level--${level}`}><strong>{level.toUpperCase()}</strong>{item?.unlocked?<span>{item.attempted?`${item.correct}/${item.attempted} correct · ${item.accuracy}%`:"Not played yet"}</span>:<span>{item?"Locked · sample results not saved":"—"}</span>}</div>;
            })}
          </div>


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

        </section>
      </div>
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
          {!ready?<p>Loading quiz history…</p>:quizHistory.length?<div className="dashboard-curve-list">{quizHistory.map(item=><div key={item.slug}><Link href={`/lesson/${item.slug}`}>{item.title}</Link><div className="dashboard-curve-scores"><span>First: {item.first}%</span><span>{item.total>1?`Latest: ${item.latest}%`:"One attempt"}</span>{item.total>1&&<strong className={item.latest<item.first?"curve-decrease":""}>{item.latest-item.first>0?"+":""}{item.latest-item.first} pts</strong>}</div><ScoreBar label={`${item.title} latest quiz score`} value={item.latest}/></div>)}</div>:<p>Complete a quiz to see your first result here. Repeat it to track improvement.</p>}
          <p className="dashboard-help">Recorded lesson quizzes only; comparisons are not a combined Study and Games percentage.</p>
        </section>
      </div>
      </div></details>
      <details className="pg-progress-details"><summary>GAME &amp; STUDY RESULTS <span>Individual results</span></summary><div className="pg-progress-detail-body">
      <section className="dashboard-detail-panel" aria-labelledby="game-results-heading">
        <h3 id="game-results-heading">Arcade game results</h3>
        <p>See your best points, answer accuracy, vocabulary learned and next practice target for each game.</p>
        {!summary?<p role="status">{state==="error"?"Game results could not be loaded.":"Loading saved game results…"}</p>:summary.levels.filter(level=>level.unlocked||level.rounds>0).map(level=><div key={level.level} className="dashboard-game-level" data-learning-level={level.level}>
          <div className="dashboard-game-level-title"><h4>{level.level.toUpperCase()} Games</h4><span>{level.gamesPassed}/10 games passed · {level.streak} day streak · {level.rounds} rounds</span></div>
          <div className="dashboard-game-grid">{Object.entries(level.games).map(([id,g])=><article key={id} className="dashboard-game-result">
            <div className="dashboard-game-result-title"><h5>{gameNames[id]}</h5><span data-passed={g.passed}>{id==="transport"?(g.rounds?"Extra practice":"Not played · optional"):g.passed?"✓ Passed":g.rounds?"Keep practising":"Not played"}</span></div>
            <dl><div><dt>Best points</dt><dd>{count(g.bestPoints)}</dd></div><div><dt>Correct answer attempts</dt><dd>{g.correct}/{g.attempted}</dd></div>{g.questionResults&&<div><dt>Right first time (recent rounds)</dt><dd>{g.questionResults.firstCorrect}/{g.questionResults.completed}</dd></div>}<div><dt>Overall accuracy</dt><dd>{g.attempted?Math.round(100*g.correct/g.attempted)+"%":"—"}</dd></div><div><dt>Best qualifying accuracy</dt><dd>{g.bestQualifyingAccuracy===null?"—":g.bestQualifyingAccuracy+"%"}</dd></div>{["cafe","hangman","maze"].includes(id)&&<div><dt>{id==="cafe"?"Vocabulary":"Questions"} completed</dt><dd>{g.mastered}/{g.vocabularyTotal}</dd></div>}</dl>
            {level.unlocked&&<Link href={`/arcade/${level.level}?game=${id}`}>{g.passed?"Play again":g.rounds?"Practise":"Play game"} →</Link>}
          </article>)}</div>
        </div>)}
      </section>
      <section className="dashboard-detail-panel" aria-labelledby="study-results-heading">
        <h3 id="study-results-heading">START Study results</h3>
        <p>Each lesson shows the best quiz score, Phrase Builder completion and the next step.</p>
        {!ready?<p>Loading your lessons…</p>:<div className="dashboard-study-rows">{lessons.map(lesson=>{
          const record=progress.completedLessons[lesson.slug],phraseDone=Boolean(progress.practiceByLesson[lesson.slug]?.phraseBuilderCompleted),passed=studyLessonPassed(progress,lesson.slug);
          const latest=record?.quizAttempts?.at(-1)?.score;
          const misses=answers.needsPractice.filter(item=>item.lessonSlug===lesson.slug).length;
          return <article key={lesson.slug} className="dashboard-study-row"><div><h4>{lesson.title}</h4><span data-passed={passed}>{passed?"✓ Passed":record||phraseDone?"In progress":"Not started"}</span></div><dl><div><dt>Best quiz</dt><dd>{record?record.bestScore+"%":"—"}</dd></div><div><dt>Latest quiz</dt><dd>{latest===undefined?"—":latest+"%"}</dd></div><div><dt>Phrase Builder</dt><dd>{phraseDone?"✓ Complete":"To do"}</dd></div><div><dt>To revise</dt><dd>{misses}</dd></div></dl><Link href={`/lesson/${lesson.slug}`}>{passed?(misses?"Revise lesson":"Practise again"):!phraseDone?"Complete Phrase Builder":"Complete quiz"} →</Link></article>
        })}</div>}
      </section>
      {progression&&(progression.unlocked.smooth||progression.smoothStudy||progression.sturdyStudy)&&<section className="dashboard-detail-panel" aria-labelledby="higher-study-heading"><h3 id="higher-study-heading">Higher-level Study results</h3><div className="dashboard-study-rows">{(["smooth","sturdy"] as const).filter(level=>progression.unlocked[level]||progression[level==="smooth"?"smoothStudy":"sturdyStudy"]).map(level=>{const result=progression[level==="smooth"?"smoothStudy":"sturdyStudy"];return <article key={level} className="dashboard-study-row"><div><h4>{level.toUpperCase()} Study · sentence challenge</h4><span data-passed={(result?.bestScore??0)>=60}>{(result?.bestScore??0)>=60?"✓ Passed":result?"Keep practising":"Not completed"}</span></div><dl><div><dt>Best score</dt><dd>{result?result.bestScore+"%":"—"}</dd></div><div><dt>Latest score</dt><dd>{result?result.latestScore+"%":"—"}</dd></div><div><dt>Pass target</dt><dd>60% (6/10)</dd></div></dl>{progression.unlocked[level]&&<Link href={`/lesson/greetings?level=${level==="smooth"?"Intermediate":"Advanced"}#translate-crisis-game`}>Practise challenge →</Link>}</article>})}</div></section>}
      </div></details>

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

      <p className="mt-3 text-sm text-ink/70">Study mastery measures guided learning, not Arcade scores. <Link href="/dashboard" className="font-bold text-ocean underline">View Dashboard</Link></p>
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

