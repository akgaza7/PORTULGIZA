import { PASS_PERCENT,MIN_GAME_ANSWERS,type StartStudyPassDetail } from "./progression-rules";
export const GAME_TITLES={hangman:"Scramble Words",match:"Match the Item",neon:"Word Fishing",piglet:"Cat Dash",bubble:"Bubble Match",cafe:"Café Rush",maze:"Word Builder",food:"Match the Food",drop:"Token Drop",calendar:"Calendar Quest"} as const;
type GamePassInput={rounds:number;bestQualifyingAccuracy:number|null;bestRoundAccuracy:number|null;passed:boolean};
export type PassChecklistItem={id:string;name:string;passed:boolean;score:string;next:string;href:string};
function improvement(score:number){return Math.ceil(PASS_PERCENT-score)+" percentage "+(Math.ceil(PASS_PERCENT-score)===1?"point":"points")+" to reach "+PASS_PERCENT+"%";}
export function gameChecklistItem(id:keyof typeof GAME_TITLES,result:GamePassInput,level="start"):PassChecklistItem{
  const best=result.bestQualifyingAccuracy;
  const score=best!==null?"Best qualifying round: "+best+"% / "+PASS_PERCENT+"%":result.bestRoundAccuracy!==null?"Best short round: "+result.bestRoundAccuracy+"% (not qualifying)":"No qualifying score yet";
  const next=result.passed?"Pass earned":best!==null&&best<PASS_PERCENT?improvement(best)+" in a qualifying round.":(result.rounds?"Complete another round":"Play your first round")+" with at least "+MIN_GAME_ANSWERS+" answers and "+PASS_PERCENT+"% accuracy.";
  return {id,name:GAME_TITLES[id],passed:result.passed,score,next,href:"/arcade/"+level+"?game="+id};
}
export function studyChecklistItem(result:StartStudyPassDetail):PassChecklistItem{
  if(result.kind){
    const isFinal=result.kind==="final";
    const score=(isFinal?(result.phraseDone?"Four unit tests passed":"Complete all four unit tests"):`${result.stagesCompleted??0}/7 stages complete`)+" · "+(result.bestQuiz===null?"Test not taken":"Best test: "+result.bestQuiz+"% / "+PASS_PERCENT+"%");
    const next=result.passed?"Pass earned":!result.phraseDone?(isFinal?"Pass all four unit tests to unlock the final test.":"Complete all seven stages."):"Pass the "+(isFinal?"final level":"unit")+" test with at least "+PASS_PERCENT+"%.";
    return {id:result.slug,name:result.title,passed:result.passed,score,next,href:"/study/start"};
  }
  const score=(result.bestQuiz===null?"Quiz not taken":"Best quiz: "+result.bestQuiz+"% / "+PASS_PERCENT+"%")+" · Phrase Builder "+(result.phraseDone?"complete":"to do");
  const tasks:string[]=[];
  if(!result.phraseDone)tasks.push("Complete Phrase Builder");
  if(result.bestQuiz===null)tasks.push("take quiz and score "+PASS_PERCENT+"% or higher");
  else if(result.bestQuiz<PASS_PERCENT)tasks.push(improvement(result.bestQuiz)+" in the quiz");
  else if(!result.passed)tasks.push("retake quiz at "+PASS_PERCENT+"% or higher after Phrase Builder");
  const next=result.passed?"Pass earned":tasks.join("; ")+".";
  return {id:result.slug,name:result.title,passed:result.passed,score,next:next.charAt(0).toUpperCase()+next.slice(1),href:"/lesson/"+result.slug};
}

