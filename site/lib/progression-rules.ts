import { JOURNEY, progressKey, type JourneyLevel } from "./journey-content";
import type { AppProgress } from "./storage";
export const PASS_PERCENT = 60;
export const MIN_GAME_ANSWERS = 5;
export const GAME_COUNT = 10;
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
  return Number(record?.bestScore)>=PASS_PERCENT&&progress?.practiceByLesson?.[slug]?.phraseBuilderCompleted===true;
}
// Real World Study passes are earned through the seven stages, unit test, and its own final test.
export function journeyUnitPassed(progress:Partial<AppProgress>|null|undefined,level:JourneyLevel,slug:string):boolean {
  const record=progress?.realWorldJourney?.[progressKey(level,slug)];
  return record?.passed===true&&record.stage>=7&&Number(record.score)>=PASS_PERCENT;
}
export function journeyFinalResult(progress:Partial<AppProgress>|null|undefined,level:JourneyLevel):ScenarioResult|null{
  const result=progress?.realWorldFinalResults?.[level];
  if(!result||!Number.isFinite(result.bestScore)||!Number.isFinite(result.latestScore)||result.bestScore<0||result.bestScore>100||result.latestScore<0||result.latestScore>100||typeof result.completedAt!=="string"||!Number.isFinite(Date.parse(result.completedAt)))return null;
  return {bestScore:Math.round(result.bestScore),latestScore:Math.round(result.latestScore),completedAt:result.completedAt};
}
export function journeyLevelProgress(progress:Partial<AppProgress>|null|undefined,level:JourneyLevel){
  const units=JOURNEY[level];const unitPassed=units.filter(u=>journeyUnitPassed(progress,level,u.slug)).length;
  const finalResult=journeyFinalResult(progress,level);
  const finalPassed=unitPassed===units.length&&(finalResult?.bestScore??0)>=PASS_PERCENT;
  return {unitPassed,unitTotal:units.length,finalResult,finalPassed,passed:unitPassed+Number(finalPassed),total:units.length+1};
}
export function journeyLevelPassed(progress:Partial<AppProgress>|null|undefined,level:JourneyLevel){
  const result=journeyLevelProgress(progress,level);return result.passed===result.total;
}
export function journeyCompletionScore(progress:Partial<AppProgress>|null|undefined,level:JourneyLevel){
  const units=JOURNEY[level];
  const done=units.reduce((sum,u)=>{const record=progress?.realWorldJourney?.[progressKey(level,u.slug)];return sum+Math.min(7,Math.max(0,Number(record?.stage)||0))+Number(journeyUnitPassed(progress,level,u.slug));},0);
  return Math.round(100*(done+Number(journeyLevelProgress(progress,level).finalPassed))/(units.length*8+1));
}
export function calculateProgression(progress:Partial<AppProgress>|null|undefined, gamePasses:{start:number;smooth:number;sturdy:number}, subscriptionActive:boolean):LevelProgression{
  const start=journeyLevelProgress(progress,"start"),smooth=journeyLevelProgress(progress,"smooth"),sturdy=journeyLevelProgress(progress,"sturdy");
  const startPassed=start.passed===start.total&&gamePasses.start===GAME_COUNT;
  const smoothPassed=startPassed&&gamePasses.smooth===GAME_COUNT&&smooth.passed===smooth.total;
  const sturdyPassed=smoothPassed&&gamePasses.sturdy===GAME_COUNT&&sturdy.passed===sturdy.total;
  return {subscriptionActive,startStudyPassed:start.passed,startStudyTotal:start.total,startGamesPassed:gamePasses.start,smoothGamesPassed:gamePasses.smooth,sturdyGamesPassed:gamePasses.sturdy,smoothStudy:smooth.finalResult,sturdyStudy:sturdy.finalResult,startPassed,smoothPassed,sturdyPassed,unlocked:{smooth:subscriptionActive&&startPassed,sturdy:subscriptionActive&&smoothPassed}};
}
export type StartStudyPassDetail = {slug:string;title:string;bestQuiz:number|null;phraseDone:boolean;passed:boolean;kind?:"unit"|"final";stagesCompleted?:number};
export function getStartStudyPassDetails(progress:Partial<AppProgress>|null|undefined):StartStudyPassDetail[]{
 const result=journeyLevelProgress(progress,"start");
 const units:StartStudyPassDetail[]=JOURNEY.start.map(u=>{const r=progress?.realWorldJourney?.[progressKey("start",u.slug)];return {slug:u.slug,title:u.title,bestQuiz:typeof r?.score==="number"?r.score:null,phraseDone:(r?.stage??0)>=7,passed:journeyUnitPassed(progress,"start",u.slug),kind:"unit",stagesCompleted:Math.min(7,r?.stage??0)};});
 return [...units,{slug:"final",title:"Final START level test",bestQuiz:result.finalResult?.bestScore??null,phraseDone:result.unitPassed===result.unitTotal,passed:result.finalPassed,kind:"final"}];
}
