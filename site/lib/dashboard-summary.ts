import { SCRAMBLE_QUESTIONS } from "./scramble-content";
import { CALENDAR_QUESTIONS, TRANSPORT_QUESTIONS } from "./quest-content";
import { FOOD_QUESTIONS } from "./food-content";
import { DROP_QUESTIONS } from "./drop-content";
// Server-only aggregation of saved Study and Arcade results.
import { ARCADE_QUESTIONS } from "./arcade-content";
import { CAFE_QUESTIONS } from "./cafe-content";
import { WORD_BUILDER_QUESTIONS } from "./word-builder-content";
import { MEMORY_QUESTIONS } from "./memory-content";
import { ITEM_MATCH_QUESTIONS } from "./item-match-content";
import { PASS_PERCENT, MIN_GAME_ANSWERS, type LevelProgression, type StartStudyPassDetail } from "./progression-rules";
export const DASHBOARD_LEVELS = ["start","smooth","sturdy"] as const;
export type DashboardLevel = typeof DASHBOARD_LEVELS[number];
export const DASHBOARD_GAMES = ["hangman","match","neon","piglet","bubble","cafe","maze","food","drop","calendar","transport"] as const;
export type DashboardGame = typeof DASHBOARD_GAMES[number];
export type ReviewItem = {key:string; portuguese:string; english:string; topic:string; audio:string; game?:DashboardGame};
type QuestionResults = {completed:number;firstCorrect:number};
export type GameMetric = { questionResults?:QuestionResults; bestPoints:number; rounds:number; correct:number; attempted:number; bestRoundAccuracy:number|null; bestQualifyingAccuracy:number|null; mastered:number; vocabularyTotal:number; passed:boolean };
export type ArcadeMetric = { questionResults?:QuestionResults; rounds:number; correct:number; attempted:number; accuracy:number|null; bestPoints:number };
export type LevelMetric = ArcadeMetric & { level:DashboardLevel; unlocked:boolean; games:Record<DashboardGame,GameMetric>; review:ReviewItem[]; dates:string[]; streak:number; gamesPassed:number };
export type LearningSummary = { study:{score:number;completed:number;totalLessons:number;lessons:StartStudyPassDetail[]}; arcade:ArcadeMetric; levels:LevelMetric[]; progression:LevelProgression };
export const GAME_PASS_ACCURACY = PASS_PERCENT;
export const GAME_MIN_ANSWERS = MIN_GAME_ANSWERS;
function bank(game:DashboardGame,level:DashboardLevel){return game==="hangman"?SCRAMBLE_QUESTIONS[level]:game==="calendar"?CALENDAR_QUESTIONS[level]:game==="transport"?TRANSPORT_QUESTIONS[level]:game==="food"?FOOD_QUESTIONS[level]:game==="drop"?DROP_QUESTIONS[level]:game==="cafe"?CAFE_QUESTIONS[level]:game==="match"?ITEM_MATCH_QUESTIONS[level]:game==="bubble"?MEMORY_QUESTIONS[level]:game==="maze"?WORD_BUILDER_QUESTIONS[level]:ARCADE_QUESTIONS[level];}
function key(q:{pt:string;prompt:string}){return q.pt+"|"+q.prompt;}
function blankGame(game:DashboardGame,level:DashboardLevel):GameMetric{return {bestPoints:0,rounds:0,correct:0,attempted:0,bestRoundAccuracy:null,bestQualifyingAccuracy:null,mastered:0,vocabularyTotal:new Set(bank(game,level).map(key)).size,passed:false};}
function blankMetric():ArcadeMetric{return {rounds:0,correct:0,attempted:0,accuracy:null,bestPoints:0};}
const masteryKeys=new WeakMap<GameMetric,Set<string>>();
const questionLookup=new Map<string,ReviewItem>();
for(const level of DASHBOARD_LEVELS)for(const q of [...ARCADE_QUESTIONS[level],...SCRAMBLE_QUESTIONS[level],...CAFE_QUESTIONS[level],...MEMORY_QUESTIONS[level],...ITEM_MATCH_QUESTIONS[level],...WORD_BUILDER_QUESTIONS[level],...FOOD_QUESTIONS[level],...DROP_QUESTIONS[level],...CALENDAR_QUESTIONS[level],...TRANSPORT_QUESTIONS[level]])questionLookup.set(level+"|"+key(q),{key:key(q),portuguese:q.pt,english:q.answer,topic:"topic" in q?q.topic:q.scene.group,audio:q.audio});
const allowedKeys=new Map<string,Set<string>>();
for(const level of DASHBOARD_LEVELS)for(const game of DASHBOARD_GAMES)allowedKeys.set(level+"|"+game,new Set(bank(game,level).map(key)));
function safeInt(value:unknown,maximum:number){return typeof value==="number"&&Number.isInteger(value)&&value>=0&&value<=maximum?value:null;}
function currentStreak(dates:string[], now=new Date()){
  const days=new Set(dates);let n=0;const d=new Date(now);
  const day=()=>d.toISOString().slice(0,10);
  if(!days.has(day()))d.setUTCDate(d.getUTCDate()-1);
  while(days.has(day())){n++;d.setUTCDate(d.getUTCDate()-1)}
  return n;
}
export function newLevelMetrics(unlocked:readonly DashboardLevel[]):LevelMetric[]{
  return DASHBOARD_LEVELS.map(level=>({...blankMetric(),level,unlocked:unlocked.includes(level),games:Object.fromEntries(DASHBOARD_GAMES.map(game=>[game,blankGame(game,level)])) as Record<DashboardGame,GameMetric>,review:[],dates:[],streak:0,gamesPassed:0}));
}
export function countRound(levels:LevelMetric[], level:unknown, raw:unknown){
  const target=levels.find(item=>item.level===level);
  if(!target||!raw||typeof raw!=="object")return;
  const round=raw as {game?:unknown;score?:unknown;correct?:unknown;total?:unknown;mastered?:unknown;missed?:unknown;playedAt?:unknown;completed?:unknown;firstCorrect?:unknown};
  if(typeof round.game!=="string"||!DASHBOARD_GAMES.includes(round.game as DashboardGame))return;
  const gameId=round.game as DashboardGame;
  const points=safeInt(round.score,1000000),correct=safeInt(round.correct,1000),attempted=safeInt(round.total,1000);
  if(points===null||correct===null||attempted===null||correct>attempted)return;
  const game=target.games[gameId];
  const completed=safeInt(round.completed,attempted),firstCorrect=safeInt(round.firstCorrect,Math.min(correct,completed??0));
  if(completed!==null&&firstCorrect!==null){for(const metric of [game,target]){metric.questionResults??={completed:0,firstCorrect:0};metric.questionResults.completed+=completed;metric.questionResults.firstCorrect+=firstCorrect;}}
  game.bestPoints=Math.max(game.bestPoints,points);game.rounds++;game.correct+=correct;game.attempted+=attempted;
  if(attempted>0){
    const accuracy=Math.floor(100*correct/attempted);
    game.bestRoundAccuracy=Math.max(game.bestRoundAccuracy??0,accuracy);
    if(attempted>=GAME_MIN_ANSWERS){
      game.bestQualifyingAccuracy=Math.max(game.bestQualifyingAccuracy??0,accuracy);
      if(correct*100>=GAME_PASS_ACCURACY*attempted)game.passed=true;
    }
  }
  let mastered=masteryKeys.get(game);
  if(!mastered){mastered=new Set();masteryKeys.set(game,mastered);}
  const valid=allowedKeys.get(target.level+"|"+gameId)!;
  const masteredThisRound=Array.isArray(round.mastered)?round.mastered.filter((k):k is string=>typeof k==="string"&&questionLookup.has(target.level+"|"+k)).slice(0,120):[];
  for(const k of masteredThisRound)if(valid.has(k))mastered.add(k);
  game.mastered=mastered.size;
  const corrected=new Set(masteredThisRound);
  target.review=target.review.filter(item=>!corrected.has(item.key));
  if(round.missed&&typeof round.missed==="object"&&!Array.isArray(round.missed)){
    for(const k of Object.keys(round.missed).slice(0,120)){
      const q=questionLookup.get(target.level+"|"+k);
      if(q){target.review=target.review.filter(item=>item.key!==k);target.review.push({...q,game:gameId});}
    }
  }
  if(typeof round.playedAt==="string"&&Number.isFinite(Date.parse(round.playedAt))){const date=new Date(round.playedAt).toISOString().slice(0,10);if(!target.dates.includes(date))target.dates.push(date);}
  target.streak=currentStreak(target.dates);
  target.gamesPassed=Object.entries(target.games).filter(([id,game])=>id!=="transport"&&game.passed).length;
  target.rounds++;target.correct+=correct;target.attempted+=attempted;
  target.accuracy=target.attempted?Math.round(100*target.correct/target.attempted):null;
  target.bestPoints=Object.values(target.games).reduce((sum,value)=>sum+value.bestPoints,0);
}
export function combineArcadeMetrics(levels:LevelMetric[]):ArcadeMetric{
  const total=blankMetric();
  // Previously saved higher-level results remain visible even when a level is locked.
  for(const level of levels){total.rounds+=level.rounds;total.correct+=level.correct;total.attempted+=level.attempted;total.bestPoints+=level.bestPoints;if(level.questionResults){total.questionResults??={completed:0,firstCorrect:0};total.questionResults.completed+=level.questionResults.completed;total.questionResults.firstCorrect+=level.questionResults.firstCorrect;}}
  total.accuracy=total.attempted?Math.round(100*total.correct/total.attempted):null;
  return total;
}

