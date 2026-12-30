"use client";

import { JOURNEY, canonical, STAGES, progressKey, type JourneyLevel } from "@/lib/journey-content";
import type { Route } from "next";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import type { LearningSummary } from "@/lib/dashboard-summary";
import { studyLessonPassed, journeyUnitPassed, journeyLevelProgress, journeyCompletionScore, PASS_PERCENT } from "@/lib/progression-rules";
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
  const studyScore = ready ? journeyCompletionScore(progress, progression?.unlocked.sturdy ? "sturdy" : progression?.unlocked.smooth ? "smooth" : "start") : null;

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
  const studyStatus = journeyLevelProgress(progress,activeLevel);
  const activeStudyPassed = studyStatus.passed;
  const activeStudyTotal = studyStatus.total;
  const nextGame = !summary ? {title:"Saved scores unavailable",detail:state === "error" ? "Refresh scores to see your next game." : "Loading your next game…"} : pendingGame ? {
    title:gameNames[pendingGame[0]],
    detail:pendingGame[1].bestQualifyingAccuracy !== null ? "Best qualifying score: " + pendingGame[1].bestQualifyingAccuracy + "%. Aim for 60% or more." : "Aim for 60% in a completed round (5+ answers).",
    href:"/arcade/" + activeLevel + "?game=" + pendingGame[0]
  } : {title:"✓ All " + activeLevel.toUpperCase() + " games passed",detail:"Great work! Practise any game again to build confidence.",href:"/arcade/" + activeLevel};
  const pendingStudy=JOURNEY[activeLevel].find(u=>!journeyUnitPassed(progress,activeLevel,u.slug));
  const studyHref=journeyHref(activeLevel);
  const nextStudy = !ready ? {title:"Loading your next lesson…",detail:"Your learning progress is loading."} : pendingStudy ? {
    title:pendingStudy.title,
    detail:`${Math.min(7,progress.realWorldJourney?.[progressKey(activeLevel,pendingStudy.slug)]?.stage??0)}/7 stages complete · pass the unit test at ${PASS_PERCENT}%.`,
    href:studyHref
  } : !studyStatus.finalPassed ? {title:activeLevel.toUpperCase()+" final level test",detail:"All four unit tests passed. Aim for 60% or more in your final test.",href:studyHref} : {title:"✓ All "+activeLevel.toUpperCase()+" Study passed",detail:"Revisit any lesson to keep your skills fresh.",href:studyHref};
  const nextGoal = !progression ? "Your saved progress will determine your next milestone." :
    progression.sturdyPassed ? "Congratulations! You passed all three levels." :
    progression.smoothPassed&&!progression.unlocked.sturdy ? "Subscribe to unlock STURDY." :
    progression.startPassed&&!progression.unlocked.smooth ? "Subscribe to unlock SMOOTH." :
    `Pass ${Math.max(0,10-(currentGames?.gamesPassed??0))} remaining ${activeLevel.toUpperCase()} games and ${studyStatus.total-studyStatus.passed} remaining Study tests.`;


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

      <JourneyProgressTables progress={progress} ready={ready??false} unlocked={progression?.unlocked}/>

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
      <section className="pg-level-tests" aria-label="Level tests"><strong>OPTIONAL PLACEMENT TESTS · 60% pass mark</strong>{(["start","smooth","sturdy"] as const).map(level=>{const result=progress.levelTestResults?.[level];const available=level==="start"||progression?.unlocked[level];return available?<Link key={level} href={("/assessment/"+level) as Route}>{level.toUpperCase()} {result?`· ${result.bestScore}%`:"· Take test"}</Link>:<span key={level} className="pg-test-locked">{level.toUpperCase()} · Locked</span>})}</section>
      <details className="pg-progress-details"><summary>PASS CHECKLIST <span>Requirements and milestones</span></summary><div className="pg-progress-detail-body">
      <section className="dashboard-detail-panel dashboard-achievements" aria-labelledby="milestone-heading">
        <h3 id="milestone-heading">Unlock SMOOTH — START pass checklist</h3>
        <p>See exactly what you have passed and what you still need to improve. Pass all ten Games and all four Study unit tests and the final level test.</p>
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
            <h4>{summary&&summary.study.completed===summary.study.totalLessons?"🏆 START Study passed!":"Study · your next goal"}</h4>
            <div className="dashboard-metric-line"><span>Tests passed</span><strong>{summary?summary.study.completed+"/"+summary.study.totalLessons:"—"}</strong></div>
            <ScoreBar label="START Study tests passed" value={summary?100*summary.study.completed/summary.study.totalLessons:null}/>
            <p>{summary&&summary.study.completed===summary.study.totalLessons?"Muito bem! You have passed every START Study test.":summary?.study.completed?"Excellent progress. Keep going one lesson at a time.":"Start with a lesson and build your confidence."}</p>
            <p className="dashboard-help">Complete the seven learning stages in each unit, then pass all four unit tests and the final level test with at least 60%. A pass stays earned when you practise again.</p>
            {startStudyChecklist?<PassChecklist items={startStudyChecklist} label="START Study pass checklist"/>:<p role="status">Saved Study pass requirements {state==="error"?"unavailable — refresh scores to retry.":"loading…"}</p>}
          </div>
        </div>
        {progression&&<div className="dashboard-unlock-status" data-passed={progression.startPassed}>
          <strong>{progression.startPassed?(progression.unlocked.smooth?"🏆 START passed — SMOOTH unlocked!":"🏆 START passed — subscribe to unlock SMOOTH"):"SMOOTH unlocks when you pass both START Games and START Study"}</strong>
          <p>{!progression.startPassed?`${10-progression.startGamesPassed} games and ${progression.startStudyTotal-progression.startStudyPassed} Study tests left to pass. An active subscription is also required.`:progression.unlocked.smooth?"Congratulations! Your progress has earned the next level.":"Your passes are saved. You also need an active subscription."}</p>
          {progression.unlocked.smooth&&<div className="dashboard-unlock-links" data-learning-level="smooth"><Link href="/arcade/smooth">SMOOTH Games</Link><Link href="/lesson/greetings?level=Intermediate">SMOOTH Study</Link></div>}
        </div>}
        {progression?.startPassed&&<div className="dashboard-unlock-status" data-passed={progression.smoothPassed}>
          <strong>{progression.smoothPassed?(progression.unlocked.sturdy?"🏆 SMOOTH passed — STURDY unlocked!":"🏆 SMOOTH passed"):"Your next milestone: pass SMOOTH"}</strong>
          <p>Games passed: {progression.smoothGamesPassed}/10. Study: {journeyLevelProgress(progress,"smooth").passed}/{journeyLevelProgress(progress,"smooth").total} unit and final tests passed (60% required). Both paths must be passed to unlock STURDY.</p>
          {progression.unlocked.sturdy&&<div className="dashboard-unlock-links" data-learning-level="sturdy"><Link href="/arcade/sturdy">STURDY Games</Link><Link href="/lesson/greetings?level=Advanced">STURDY Study</Link></div>}
        </div>}
        {progression?.smoothPassed&&<div className="dashboard-unlock-status" data-passed={progression.sturdyPassed}><strong>{progression.sturdyPassed?"🏆 Muito bem! All three levels passed!":"Your final milestone: pass STURDY"}</strong><p>Games passed: {progression.sturdyGamesPassed}/10. Study: {journeyLevelProgress(progress,"sturdy").passed}/{journeyLevelProgress(progress,"sturdy").total} unit and final tests passed (60% required).</p></div>}
      </section></div></details>
      <details className="pg-progress-details"><summary>PERFORMANCE BREAKDOWN <span>Game accuracy and Study progress</span></summary><div className="pg-progress-detail-body">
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
          <p>Real World Mode Learning — seven stages, four unit tests and the final level test.</p>
          <div className="dashboard-metric-line"><span>Study progress</span><strong>{studyScore===null?"—":`${studyScore}%`}</strong></div>
          <ScoreBar label="Study progress" value={studyScore}/>
          <p className="dashboard-proficiency-stage">{activeLevel.toUpperCase()+" learning progress"}</p>
          <div className="dashboard-stats-grid">
            <div><span>Tests passed</span><strong>{ready?`${studyStatus.passed}/${studyStatus.total}`:"—"}</strong></div>
            <div><span>Correct items</span><strong>{ready?count(answers.correct.length):"—"}</strong></div>
            <div><span>Items to revise</span><strong>{ready?count(answers.needsPractice.length):"—"}</strong></div>
          </div>
          <p className="dashboard-help">Progress is the proportion of required stages and tests completed. Game results are recorded separately.</p>

        </section>
      </div>
      </div></details>
      <details className="pg-progress-details"><summary>GAME RESULTS <span>Individual results</span></summary><div className="pg-progress-detail-body">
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
      </div></details>

    </section>
  );
}

function journeyHref(level:JourneyLevel):Route {return (level==="start"?"/study/start":"/lesson/greetings?level="+(level==="smooth"?"Intermediate":"Advanced")) as Route;}

function JourneyProgressTables({progress,ready,unlocked}:{progress:AppProgress;ready:boolean;unlocked?:{smooth:boolean;sturdy:boolean}}){
 return <section className="dashboard-detail-panel" aria-labelledby="journey-tables-heading" id="real-world-progress">
  <style>{`
  .rw-dashboard-level{border:1px solid #c7be9f;border-radius:16px;background:#fffbed;overflow:hidden;margin-top:16px;color:#122638}
  .rw-dashboard-level header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;background:#143447;color:white;border-bottom:4px solid var(--journey-color)}
  .rw-dashboard-level header h4{font-weight:850;font-size:1.2rem;margin:0}.rw-dashboard-level header a{color:#ffdf65;text-decoration:underline;font-weight:700}
  .rw-dashboard-scroll{overflow-x:auto}.rw-dashboard-table{width:100%;min-width:980px;border-collapse:separate;border-spacing:0;font-size:.8rem;text-align:center}
  .rw-dashboard-table th,.rw-dashboard-table td{padding:11px 8px;border-right:1px solid #d8d6c7;border-bottom:1px solid #d8d6c7;vertical-align:middle}
  .rw-dashboard-table thead th{background:#e5f0ec;font-weight:800;line-height:1.25}.rw-dashboard-table tbody th{min-width:165px;text-align:left;background:#fff8df;font-weight:800}
  .rw-dashboard-table td{min-width:78px;background:#fffdf5;color:#55636b}.rw-dashboard-table td[data-status="done"]{background:#daf3e5;color:#095e49;font-weight:800}
  .rw-dashboard-table td[data-status="current"]{background:#fff0ad;color:#583b00;box-shadow:inset 0 0 0 2px #e2b63a;font-weight:800}
  .rw-dashboard-table td small{display:block;font-size:.69rem;font-weight:600;margin-top:3px}
  .rw-dashboard-final{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:14px 16px;font-weight:700;background:#fff8df}
  .rw-dashboard-final strong[data-passed="true"]{color:#00795e}.rw-dashboard-final a{color:#075f70;text-decoration:underline}
  `}</style>
  <h3 id="journey-tables-heading">Real World Mode Learning</h3>
  <p>Each lesson follows the same seven stages, then a unit test. Complete all four unit tests before the final level test.</p>
  {!ready?<p role="status">Loading your learning tables…</p>:(["start","smooth","sturdy"] as const).map(level=>{
   const status=journeyLevelProgress(progress,level),available=level==="start"||unlocked?.[level];
   return <article className="rw-dashboard-level" key={level} style={{"--journey-color":{start:"#0c9a7b",smooth:"#55a2dd",sturdy:"#e04a42"}[level]} as CSSProperties}>
    <header><h4>{level.toUpperCase()} · {status.unitPassed}/{status.unitTotal} units passed</h4>{available?<Link href={journeyHref(level)}>Continue learning →</Link>:<span>Locked</span>}</header>
    <div className="rw-dashboard-scroll" tabIndex={0} aria-label={level.toUpperCase()+" learning progress table"}>
     <table className="rw-dashboard-table"><thead><tr><th scope="col">Lesson</th>{STAGES.map((name,i)=><th scope="col" key={name}>{i+1}<br/>{name}</th>)}<th scope="col">8<br/>Unit test</th></tr></thead><tbody>
      {JOURNEY[level].map(unit=>{const r=progress.realWorldJourney?.[progressKey(level,unit.slug)],passed=journeyUnitPassed(progress,level,unit.slug);return <tr key={unit.slug}><th scope="row">{unit.title}</th>{STAGES.map((name,i)=>{const s=r?.stages?.[i],done=(r?.stage??0)>i||Boolean(s?.finished),current=!done&&available&&(r?.stage??0)===i;return <td key={name} data-status={done?"done":current?"current":"pending"}>{done?"✓ Complete":s?s.completed+"/"+s.total:current?"To do":"—"}{s&&<small>{s.firstCorrect} first time · {s.neededRetry} retry</small>}</td>})}<td data-status={passed?"done":(r?.stage??0)>=7?"current":"pending"}>{passed?"✓ Passed":r?.score!==undefined?"Retry":"—"}{r?.score!==undefined&&<small>Best {r.score}%</small>}</td></tr>})}
     </tbody></table>
    </div><div className="rw-dashboard-final"><span>Final level test · {PASS_PERCENT}% to pass</span><strong data-passed={status.finalPassed}>{status.finalPassed?"✓ Passed · "+status.finalResult?.bestScore+"%":status.finalResult?"Best "+status.finalResult.bestScore+"% · Try again":status.unitPassed===status.unitTotal?"Ready to take":"Locked until all four unit tests pass"}</strong>{available&&status.unitPassed===status.unitTotal&&<Link href={journeyHref(level)}>{status.finalPassed?"Practise again":"Take final test"} →</Link>}</div>
   </article>;
  })}
 </section>;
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
          Study progress
        </h2>
        <div className="mt-3" aria-label={`Current learning level: ${learningLevel}, ${levelDescription[learningLevel]}`}>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/65">Current learning level</p>
          <p className="mt-1 font-display text-xl font-bold leading-tight text-portugalGreen sm:text-2xl">
            {learningLevel} <span className="font-semibold text-ink/70">· {levelDescription[learningLevel]}</span>
          </p>
        </div>
      </div>

      <div className="mt-4" aria-label={`Study progress: ${masteryScore} out of 100`}>
        <div className="mb-2 flex items-center justify-between gap-3 text-sm font-semibold text-ink/70">
          <span>Study progress</span>
          <span>{masteryScore}/100</span>
        </div>
        <div
          className="h-6 overflow-hidden rounded-full bg-white/80"
          role="progressbar"
          aria-label="Study progress"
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

      <p className="mt-3 text-sm text-ink/70">Study progress measures guided learning, not Arcade scores. <Link href="/dashboard" className="font-bold text-ocean underline">View Dashboard</Link></p>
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

