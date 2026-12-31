import {JOURNEY,type JourneyLevel} from './journey-content';
import {PASS_PERCENT,journeyLevelProgress} from './progression-rules';
import type {AppProgress} from './storage';
export const levels:JourneyLevel[]=["start","smooth","sturdy"];
export const gameNames={hangman:"Scramble Words",neon:"Word Fishing",piglet:"Cat Dash",bubble:"Bubble Match",maze:"Word Builder",drop:"Token Drop",match:"Match the Item",food:"Match the Food",cafe:"Café Rush",calendar:"Calendar Quest"};
export function marks(level:JourneyLevel):Record<string,number>{
 try{return JSON.parse(localStorage.getItem("portulgiza-arcade-v2-preview-"+level)||"{}").frequencyMarks||{}}catch{return {}}
}
export function courseStatus(progress:Partial<AppProgress>,level:JourneyLevel){
 const result=journeyLevelProgress(progress,level);
 const scores=marks(level);
 const remaining=Object.keys(gameNames).filter(id=>!(scores[id]>=PASS_PERCENT&&scores[id]<=100));
 const canTest=result.unitPassed===JOURNEY[level].length&&remaining.length===0;
 return {...result,scores,remaining,canTest,complete:canTest&&result.finalPassed};
}
export function canOpen(progress:Partial<AppProgress>,level:JourneyLevel){
 return levels.slice(0,levels.indexOf(level)).every(previous=>courseStatus(progress,previous).complete);
}
// Static game pages run outside the React tree. Enforce the same browser-local rules on direct visits.
export function arcadeGuard(level:JourneyLevel){
 const previous=levels.slice(0,levels.indexOf(level)).map(l=>[l,JOURNEY[l].map(u=>l+":"+u.slug)]);
 return `(function(){
 let ok=false;
 try{
  const p=JSON.parse(localStorage.getItem('portuguese-path-progress:cf-test')||'{}');
  ok=${JSON.stringify(previous)}.every(([l,keys])=>{
   const games=JSON.parse(localStorage.getItem('portulgiza-arcade-v2-preview-'+l)||'{}').frequencyMarks||{};
   const pass=n=>Number.isFinite(n)&&n>=${PASS_PERCENT}&&n<=100;
   return keys.every(k=>{const r=p.realWorldJourney?.[k];return r?.passed===true&&r.stage>=7&&pass(r.score)})&&
    ${JSON.stringify(Object.keys(gameNames))}.every(id=>pass(games[id]))&&pass(p.realWorldFinalResults?.[l]?.bestScore);
  });
 }catch{}
 if(!ok){document.documentElement.hidden=true;location.replace('/dashboard');}
 })();`;
}
