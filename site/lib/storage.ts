"use client";

import { useCallback, useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { lessons } from "@/lib/lesson-data";
import { PASS_PERCENT, type HigherAccess, type ScenarioLevel, type ScenarioResult } from "@/lib/progression-rules";

export type LessonRecord = {
  completed: boolean;
  bestScore: number;
  lastVisited: string | null;
  quizAttempts: QuizAttempt[];
};

export type QuizAttempt = {
  score: number;
  completedAt: string;
};

export type LearningAnswer = {
  lessonSlug: string;
  activity: "quiz" | "sentenceBuilder" | "listening" | "crisisGame" | "flashcard" | "roleplay";
  prompt: string;
  correctAnswer: string;
  learnerAnswer: string;
  correct: boolean;
  attemptedAt: string;
};

export type LessonPracticeRecord = {
  flashcardsReviewed: boolean;
  conversationPractised: boolean;
  listenCount: number;
  phraseBuilderCompleted: boolean;
  phraseBuilderCorrectAttempts: number;
  phraseBuilderIncorrectAttempts: number;
  listeningMatchCompleted: boolean;
  memoryReviewCount: number;
};

export type PracticeActivity =
  | "flashcards"
  | "conversation"
  | "speaking"
  | "listen"
  | "phraseBuilder"
  | "phraseBuilderCorrect"
  | "phraseBuilderIncorrect"
  | "listeningMatch"
  | "memoryReview";

export type JourneyStageStats = {
  total:number; completed:number; firstCorrect:number; neededRetry:number; finished:boolean; updatedAt:string;
};
export type JourneyLessonProgress = {
  stage:number; missed:string[]; passed:boolean; score?:number;
  stages?:Partial<Record<number,JourneyStageStats>>; updatedAt?:string;
};

export type AppProgress = {
  curriculumVersion: 2;
  updatedAt: string | null;
  streak: number;
  lastActiveDate: string | null;
  dailyGoal: number;
  lessonsToday: number;
  completedLessons: Record<string, LessonRecord>;
  practiceByLesson: Record<string, LessonPracticeRecord>;
  answerHistory: LearningAnswer[];
  realWorldJourney?: Record<string, JourneyLessonProgress>;
  realWorldFinalResults?: Partial<Record<"start"|ScenarioLevel,ScenarioResult>>;
  levelStudyResults?: Partial<Record<ScenarioLevel,ScenarioResult>>;
  levelTestResults?: Partial<Record<"start"|ScenarioLevel,ScenarioResult>>;
};

export type SubscriptionStatus = "trialing" | "active" | "past_due" | "canceled" | "expired" | null;

export const defaultProgress: AppProgress = {
  curriculumVersion: 2,
  updatedAt: null,
  streak: 0,
  lastActiveDate: null,
  dailyGoal: 2,
  lessonsToday: 0,
  completedLessons: {},
  practiceByLesson: {},
  answerHistory: [],
  levelStudyResults: {}, levelTestResults: {}
};

const STORAGE_KEY = "portuguese-path-progress";
const retiredScenarioPrompt = /^(The late arrival|The flat phone|The missed delivery|The missing item|The contract meeting|The wrong turning):/i;

function isCurrentLearningAnswer(answer: LearningAnswer) {
  return answer.activity !== "crisisGame" || !retiredScenarioPrompt.test(answer.prompt);
}

function sameDay(first: Date, second: Date) {
  return first.toDateString() === second.toDateString();
}

function isYesterday(lastDate: Date, currentDate: Date) {
  const clone = new Date(currentDate);
  clone.setDate(currentDate.getDate() - 1);
  return sameDay(lastDate, clone);
}

export function loadProgress(key = STORAGE_KEY): AppProgress {
  if (typeof window === "undefined") {
    return defaultProgress;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return defaultProgress;
    }
    const parsed = JSON.parse(raw) as Partial<AppProgress>;
    if (parsed.curriculumVersion !== defaultProgress.curriculumVersion) {
      return defaultProgress;
    }
    const completedLessons = Object.fromEntries(
      Object.entries(parsed.completedLessons ?? {}).map(([slug, record]) => {
        const quizAttempts =
          record.quizAttempts?.length
            ? record.quizAttempts
            : record.lastVisited
              ? [{ score: record.bestScore, completedAt: record.lastVisited }]
              : [];

        return [slug, { ...record, quizAttempts }];
      })
    );

    return {
      ...defaultProgress,
      ...parsed,
      completedLessons,
      practiceByLesson: parsed.practiceByLesson ?? {},
      answerHistory: (parsed.answerHistory ?? []).filter(isCurrentLearningAnswer)
    };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: AppProgress, key = STORAGE_KEY) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(key, JSON.stringify(progress));
  }
}

export function hydrateDailyState(progress: AppProgress) {
  const today = new Date();
  if (!progress.lastActiveDate) {
    return progress;
  }

  const lastActive = new Date(progress.lastActiveDate);
  if (sameDay(lastActive, today)) {
    return progress;
  }

  return {
    ...progress,
    streak: isYesterday(lastActive, today) ? progress.streak : 1,
    lessonsToday: 0
  };
}

function applyActivityDate(progress: AppProgress, now: Date): AppProgress {
  const todayIso = now.toISOString();

  return {
    ...progress,
    lastActiveDate: todayIso,
    streak:
      progress.lastActiveDate && sameDay(new Date(progress.lastActiveDate), now)
        ? progress.streak
        : progress.lastActiveDate && isYesterday(new Date(progress.lastActiveDate), now)
          ? progress.streak + 1
          : 1
  };
}

export function markLessonActivity(progress: AppProgress, slug: string, score: number) {
  const now = new Date();
  const todayIso = now.toISOString();
  const previous = progress.completedLessons[slug];
  const passed = score >= PASS_PERCENT && Boolean(progress.practiceByLesson[slug]?.phraseBuilderCompleted);
  const alreadyCountedToday = previous?.completed && previous.lastVisited
    ? sameDay(new Date(previous.lastVisited), now)
    : false;
  const datedProgress = applyActivityDate(progress, now);

  return {
    ...datedProgress,
    lessonsToday: passed && !alreadyCountedToday ? progress.lessonsToday + 1 : progress.lessonsToday,
    completedLessons: {
      ...progress.completedLessons,
      [slug]: {
        completed: previous?.completed || passed,
        bestScore: Math.max(previous?.bestScore ?? 0, score),
        lastVisited: todayIso,
        quizAttempts: [...(previous?.quizAttempts ?? []), { score, completedAt: todayIso }]
      }
    }
  };
}

export function markPracticeActivity(
  progress: AppProgress,
  slug: string,
  activity: PracticeActivity
): AppProgress {
  const previous = progress.practiceByLesson[slug] ?? {
    flashcardsReviewed: false,
    conversationPractised: false,
    listenCount: 0,
    phraseBuilderCompleted: false,
    phraseBuilderCorrectAttempts: 0,
    phraseBuilderIncorrectAttempts: 0,
    listeningMatchCompleted: false,
    memoryReviewCount: 0
  };
  const datedProgress = applyActivityDate(progress, new Date());

  return {
    ...datedProgress,
    practiceByLesson: {
      ...progress.practiceByLesson,
      [slug]: {
        flashcardsReviewed: activity === "flashcards" ? true : previous.flashcardsReviewed,
        conversationPractised: activity === "conversation" || activity === "speaking" ? true : previous.conversationPractised,
        listenCount: activity === "listen" ? Math.min(previous.listenCount + 1, 3) : previous.listenCount,
        phraseBuilderCompleted:
          activity === "phraseBuilder" ? true : (previous.phraseBuilderCompleted ?? false),
        phraseBuilderCorrectAttempts:
          activity === "phraseBuilderCorrect"
            ? (previous.phraseBuilderCorrectAttempts ?? 0) + 1
            : (previous.phraseBuilderCorrectAttempts ?? 0),
        phraseBuilderIncorrectAttempts:
          activity === "phraseBuilderIncorrect"
            ? (previous.phraseBuilderIncorrectAttempts ?? 0) + 1
            : (previous.phraseBuilderIncorrectAttempts ?? 0),
        listeningMatchCompleted:
          activity === "listeningMatch" ? true : (previous.listeningMatchCompleted ?? false),
        memoryReviewCount:
          activity === "memoryReview"
            ? Math.min((previous.memoryReviewCount ?? 0) + 1, 10)
            : (previous.memoryReviewCount ?? 0)
      }
    }
  };
}

export function markAnswerAttempt(progress: AppProgress, answer: Omit<LearningAnswer, "attemptedAt">): AppProgress {
  const datedProgress = applyActivityDate(progress, new Date());

  return {
    ...datedProgress,
    answerHistory: [
      ...(progress.answerHistory ?? []),
      { ...answer, attemptedAt: new Date().toISOString() }
    ].slice(-200)
  };
}

export function markScenarioLevelComplete(progress:AppProgress,level:ScenarioLevel,correct:number,total:number):AppProgress{
  if(total!==10||!Number.isInteger(correct)||correct<0||correct>total)return progress;
  const latestScore=Math.round(100*correct/total);
  return {...progress,levelStudyResults:{...(progress.levelStudyResults??{}),[level]:{bestScore:Math.max(progress.levelStudyResults?.[level]?.bestScore??0,latestScore),latestScore,completedAt:new Date().toISOString()}}};
}

export function getAnswerReview(progress: AppProgress) {
  const latestByItem = new Map<string, LearningAnswer>();

  for (const answer of (progress.answerHistory ?? []).filter(isCurrentLearningAnswer)) {
    latestByItem.set(`${answer.lessonSlug}:${answer.activity}:${answer.prompt}`, answer);
  }

  const latest = Array.from(latestByItem.values()).sort(
    (first, second) => Date.parse(second.attemptedAt) - Date.parse(first.attemptedAt)
  );

  return {
    correct: latest.filter((answer) => answer.correct),
    needsPractice: latest.filter((answer) => !answer.correct)
  };
}

export type MasteryStage = "Getting started" | "Developing" | "Making progress" | "Confident" | "Mastered";

export function getMasteryStage(score: number): MasteryStage {
  if (score < 40) return "Getting started";
  if (score < 60) return "Developing";
  if (score < 75) return "Making progress";
  if (score < 90) return "Confident";
  return "Mastered";
}

function practiceScore(practice?: LessonPracticeRecord) {
  if (!practice) return 0;

  const listeningScore = practice.listenCount >= 3 ? 20 : practice.listenCount > 0 ? 10 : 0;
  const existingPractice =
    (practice.flashcardsReviewed ? 40 : 0) +
    (practice.conversationPractised ? 40 : 0) +
    listeningScore;
  const gameBonus =
    (practice.phraseBuilderCompleted ? 15 : 0) +
    (practice.listeningMatchCompleted ? 15 : 0) +
    Math.min(practice.memoryReviewCount ?? 0, 5) * 2;

  return Math.min(existingPractice + gameBonus, 100);
}

function sentenceBuildingScore(practice?: LessonPracticeRecord) {
  if (!practice) return 0;
  const correct = practice.phraseBuilderCorrectAttempts ?? 0;
  const incorrect = practice.phraseBuilderIncorrectAttempts ?? 0;
  const attempts = correct + incorrect;
  return attempts ? Math.round((correct / attempts) * 100) : 0;
}

function retentionScore(record?: LessonRecord) {
  if (!record?.quizAttempts.length) return 0;

  const reviewDays = new Set(record.quizAttempts.map((attempt) => attempt.completedAt.slice(0, 10))).size;
  return record.bestScore * Math.min(reviewDays / 2, 1);
}

function wordMatchingRetentionScore(progress: AppProgress, lessonSlugs: readonly string[]) {
  const latestMatchByPrompt = new Map<string, LearningAnswer>();

  for (const answer of (progress.answerHistory ?? []).filter(isCurrentLearningAnswer)) {
    if (
      lessonSlugs.includes(answer.lessonSlug) &&
      answer.activity === "flashcard" &&
      answer.prompt.startsWith("Match “")
    ) {
      latestMatchByPrompt.set(`${answer.lessonSlug}:${answer.prompt}`, answer);
    }
  }

  const firstAttempts = Array.from(latestMatchByPrompt.values());
  if (!firstAttempts.length) return 0;

  const correct = firstAttempts.filter((answer) => answer.correct).length;
  return Math.round((correct / firstAttempts.length) * 100);
}

export function calculateLessonMastery(progress: AppProgress, slug: string) {
  const record = progress.completedLessons[slug];
  const quiz = record?.bestScore ?? 0;
  const retention = retentionScore(record);
  const practice = practiceScore(progress.practiceByLesson[slug]);
  const completion = record?.completed ? 100 : 0;
  const score = Math.round(quiz * 0.4 + retention * 0.25 + practice * 0.25 + completion * 0.1);

  return { score, stage: getMasteryStage(score) };
}

export function calculateLessonProgress(progress: AppProgress, slug: string) {
  const practice = progress.practiceByLesson[slug];
  const lesson = progress.completedLessons[slug];

  return [
    (practice?.listenCount ?? 0) > 0,
    practice?.flashcardsReviewed ?? false,
    practice?.phraseBuilderCompleted ?? false,
    lesson?.completed ?? false
  ].filter(Boolean).length;
}

export function calculateCourseMastery(progress: AppProgress, lessonSlugs: readonly string[]) {
  const average = (values: number[]) =>
    values.length ? values.reduce((total, value) => total + value, 0) / values.length : 0;
  const quiz = average(lessonSlugs.map((slug) => progress.completedLessons[slug]?.bestScore ?? 0));
  const retention = wordMatchingRetentionScore(progress, lessonSlugs);
  const practice = average(lessonSlugs.map((slug) => practiceScore(progress.practiceByLesson[slug])));
  const sentenceBuilding = average(
    lessonSlugs.map((slug) => sentenceBuildingScore(progress.practiceByLesson[slug]))
  );
  const completion = average(lessonSlugs.map((slug) => (progress.completedLessons[slug]?.completed ? 100 : 0)));
  const hasEvidence = lessonSlugs.some(
    (slug) => progress.completedLessons[slug] || progress.practiceByLesson[slug]
  );
  const consistency = hasEvidence ? Math.min(progress.streak / 7, 1) * 100 : 0;
  const score = Math.round(
    quiz * 0.3 + retention * 0.2 + practice * 0.15 + sentenceBuilding * 0.15 + completion * 0.1 + consistency * 0.1
  );

  return {
    score,
    stage: getMasteryStage(score),
    breakdown: {
      quiz: Math.round(quiz),
      catchUp: Math.round(retention),
      practice: Math.round(practice),
      sentenceBuilding: Math.round(sentenceBuilding),
      completion: Math.round(completion),
      consistency: Math.round(consistency)
    }
  };
}

export function useProgressState() {
  const [progress, setProgressState] = useState<AppProgress>(defaultProgress);
  const [ready, setReady] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState<SubscriptionStatus>(null);
  const [trialEndsAt, setTrialEndsAt] = useState<string | null>(null);
  const [ownerAccess,setOwnerAccess]=useState(false);
  const [higherAccess,setHigherAccess]=useState<HigherAccess>({smooth:false,sturdy:false});
  const [scope,setScope] = useState<{ key:string; authenticated:boolean; purgedAt:string|null } | null>(null);

  useEffect(() => {
    let active=true;
    async function hydrateAccountProgress() {
      let selected=defaultProgress;
      let selectedScope: {key:string;authenticated:boolean;purgedAt:string|null} | null=null;
      let accountSubscriptionStatus:SubscriptionStatus=null;
      let accountTrialEndsAt:string|null=null;
      let accountOwner=false;
      let accountHigher:HigherAccess={smooth:false,sturdy:false};
      try {
        const response=await fetch("/api/subscriber/progress",{cache:"no-store"});
        if(response.ok){
          const remote=await response.json() as {progress?:Partial<AppProgress>|null;updated_at?:string|null;subscription_status?:SubscriptionStatus;trial_ends_at?:string|null;account_id?:string;progress_purged_at?:string|null;higher_access?:HigherAccess;owner_access?:boolean};
          if(!remote.account_id)throw new Error("Missing account identity.");
          const purgedAt=remote.progress_purged_at??null;
          const key=STORAGE_KEY+":"+remote.account_id+":"+(purgedAt??"initial");
          // Never import the old global browser cache into an account. It may belong to another learner.
          accountSubscriptionStatus=remote.subscription_status??null;
          accountTrialEndsAt=remote.trial_ends_at??null;
          accountOwner=remote.owner_access===true;
          accountHigher=remote.higher_access??{smooth:false,sturdy:false};
          const remoteProgress:AppProgress={...defaultProgress,...(remote.progress??{})};
          if(remoteProgress.curriculumVersion===defaultProgress.curriculumVersion)selected=remoteProgress;
          const local=loadProgress(key);
          const valid=accountSubscriptionStatus==="active" || (accountSubscriptionStatus==="trialing"&&Date.parse(accountTrialEndsAt??"")>Date.now());
          if(valid && (Date.parse(local.updatedAt??"")||0)>(Date.parse(remote.updated_at??remoteProgress.updatedAt??"")||0))selected=local;
          selectedScope={key,authenticated:true,purgedAt};
        } else if(response.status===401) {
          selectedScope={key:STORAGE_KEY+":guest",authenticated:false,purgedAt:null};
          selected=loadProgress(selectedScope.key);
        }
      } catch {
        // Fail closed: no previously signed-in learner's data leaks to an unknown session.
      }
      if(active){
        setScope(selectedScope);
        setProgressState(hydrateDailyState(selected));
        setSubscriptionStatus(accountSubscriptionStatus);
        setTrialEndsAt(accountTrialEndsAt);
        setHigherAccess(accountHigher);
        setOwnerAccess(accountOwner);
        setReady(true);
      }
    }
    void hydrateAccountProgress();
    return ()=>{active=false};
  },[]);

  useEffect(()=>{
    if(!ready||!scope)return;
    const valid=subscriptionStatus==="active"||(subscriptionStatus==="trialing"&&Date.parse(trialEndsAt??"")>Date.now());
    if(scope.authenticated&&!valid)return;
    saveProgress(progress,scope.key);
    if(!scope.authenticated)return;
    // No initial empty PUT: a new account or reset must not overwrite server data during hydration.
    if(!progress.updatedAt)return;
    const timeout=window.setTimeout(()=>{
      const mastery=calculateCourseMastery(progress,lessons.map(lesson=>lesson.slug));
      void fetch("/api/subscriber/progress",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({progress,masteryScore:mastery.score,purgedAt:scope.purgedAt})}).then(async response=>{if(response.ok&&subscriptionStatus==="active"){const result=await response.json();if(result.higher_access)setHigherAccess(previous=>previous.smooth===result.higher_access.smooth&&previous.sturdy===result.higher_access.sturdy?previous:result.higher_access);}}).catch(()=>undefined);
    },800);
    return ()=>window.clearTimeout(timeout);
  },[progress,ready,scope,subscriptionStatus,trialEndsAt]);

  const setProgress=useCallback<Dispatch<SetStateAction<AppProgress>>>((update)=>{
    setProgressState(current=>{const next=typeof update==="function"?update(current):update;return {...next,updatedAt:new Date().toISOString()}});
  },[]);
  return {progress,setProgress,ready,subscriptionStatus,trialEndsAt,higherAccess,ownerAccess};
}
