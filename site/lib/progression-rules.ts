import { lessons } from "./lesson-data";
import type { AppProgress } from "./storage";
export const PASS_PERCENT = 80;
export const MIN_GAME_ANSWERS = 5;
export const GAME_COUNT = 7;
export type ScenarioLevel = "smooth"|"sturdy";
export type ScenarioResult = {bestScore:number;latestScore:number;completedAt:string};
export type HigherAccess = {smooth:boolean;sturdy:boolean};
export type LevelProgression = {
  subscriptionActive:boolean; startStudyPassed:number; startStudyTotal:number;
  startGamesPassed:number; smoothGamesPassed:number; sturdyGamesPassed:number;
  smoothStudy:ScenarioResult|null; sturdyStudy:ScenarioResult|null;
  startPassed:boolean; smoothPassed:boolean; sturdyPassed:boolean; unlocked:HigherAccess;
};

export function studyLessonPassed(progress:Partial<AppProgress>|null|undefined,slug:string):boolean {
  const record=progress?.completedLessons?.[slug];
  return record?.completed===true&&Number(record.bestScore)>=PASS_PERCENT&&progress?.practiceByLesson?.[slug]?.phraseBuilderCompleted===true;
}
function scenarioResult(progress:Partial<AppProgress>|null|undefined,level:ScenarioLevel):ScenarioResult|null{
  const result=progress?.levelStudyResults?.[level];
  if(!result||!Number.isFinite(result.bestScore)||!Number.isFinite(result.latestScore)||result.bestScore<0||result.bestScore>100||result.latestScore<0||result.latestScore>100||typeof result.completedAt!=="string"||!Number.isFinite(Date.parse(result.completedAt)))return null;
  return {bestScore:Math.round(result.bestScore),latestScore:Math.round(result.latestScore),completedAt:result.completedAt};
}
export function calculateProgression(progress:Partial<AppProgress>|null|undefined, gamePasses:{start:number;smooth:number;sturdy:number}, subscriptionActive:boolean):LevelProgression{
  const startStudyPassed=lessons.filter(lesson=>studyLessonPassed(progress,lesson.slug)).length;
  const smoothStudy=scenarioResult(progress,"smooth"),sturdyStudy=scenarioResult(progress,"sturdy");
  const startPassed=startStudyPassed===lessons.length&&gamePasses.start===GAME_COUNT;
  const smoothPassed=startPassed&&gamePasses.smooth===GAME_COUNT&&(smoothStudy?.bestScore??0)>=PASS_PERCENT;
  const sturdyPassed=smoothPassed&&gamePasses.sturdy===GAME_COUNT&&(sturdyStudy?.bestScore??0)>=PASS_PERCENT;
  return {subscriptionActive,startStudyPassed,startStudyTotal:lessons.length,startGamesPassed:gamePasses.start,smoothGamesPassed:gamePasses.smooth,sturdyGamesPassed:gamePasses.sturdy,smoothStudy,sturdyStudy,startPassed,smoothPassed,sturdyPassed,unlocked:{smooth:subscriptionActive&&startPassed,sturdy:subscriptionActive&&smoothPassed}};
}

export type StartStudyPassDetail = {slug:string;title:string;bestQuiz:number|null;phraseDone:boolean;passed:boolean};
export function getStartStudyPassDetails(progress:Partial<AppProgress>|null|undefined):StartStudyPassDetail[]{
  return lessons.map(lesson=>{
    const score=progress?.completedLessons?.[lesson.slug]?.bestScore;
    return {slug:lesson.slug,title:lesson.title,bestQuiz:typeof score==="number"&&Number.isFinite(score)&&score>=0&&score<=100?score:null,phraseDone:progress?.practiceByLesson?.[lesson.slug]?.phraseBuilderCompleted===true,passed:studyLessonPassed(progress,lesson.slug)};
  });
}
