import { SCRAMBLE_QUESTIONS } from "./scramble-content";
import { CALENDAR_QUESTIONS } from "./quest-content";
import { ARCADE_QUESTIONS, type ArcadeLevel } from "./arcade-content";
import { CAFE_QUESTIONS } from "./cafe-content";
import { ITEM_MATCH_QUESTIONS } from "./item-match-content";
import { WORD_BUILDER_QUESTIONS } from "./word-builder-content";
import { FOOD_QUESTIONS } from "./food-content";
import { DROP_QUESTIONS } from "./drop-content";
export type AssessmentItem = { pt:string; answer:string; topic:string; choices:string[] };
const key = (v:string) => v.trim().normalize("NFC").toLocaleLowerCase("pt-PT").replace(/[.!?…,;:]+$/u,"");
const shuffle = <T>(items:readonly T[]) => { const result=[...items]; for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [result[i],result[j]]=[result[j],result[i]];} return result; };
export function assessmentPool(level:ArcadeLevel) {
 const raw=[...ARCADE_QUESTIONS[level],...SCRAMBLE_QUESTIONS[level],...CAFE_QUESTIONS[level],...ITEM_MATCH_QUESTIONS[level].map(q=>({...q,topic:q.scene.group})),...WORD_BUILDER_QUESTIONS[level],...FOOD_QUESTIONS[level],...DROP_QUESTIONS[level],...CALENDAR_QUESTIONS[level]];
 const unique=new Map<string,{pt:string;answer:string;topic:string}>();
 for(const q of raw) if(q.pt?.trim()&&q.answer?.trim()&&q.topic?.trim()&&!unique.has(key(q.pt))) unique.set(key(q.pt),{pt:q.pt,answer:q.answer,topic:q.topic});
 return [...unique.values()];
}
export function buildAssessment(level:ArcadeLevel):AssessmentItem[]{
 const pool=assessmentPool(level);
 const groups=new Map<string,typeof pool>();
 for(const q of shuffle(pool)){const group=groups.get(q.topic)||[];group.push(q);groups.set(q.topic,group);}
 const buckets=shuffle([...groups.values()]);
 const selected:typeof pool=[];
 // Rotate across taught topics, so an assessment never consists solely of one vocabulary area.
 while(selected.length<25&&buckets.some(bucket=>bucket.length)) for(const bucket of buckets){if(selected.length>=25)break;const q=bucket.pop();if(q)selected.push(q);}
 return shuffle(selected).map(q=>{
  const wrong=shuffle(pool.filter(x=>x.topic===q.topic&&key(x.answer)!==key(q.answer))).concat(shuffle(pool.filter(x=>x.topic!==q.topic&&key(x.answer)!==key(q.answer))));
  const distinct=[...new Map(wrong.map(x=>[key(x.answer),x.answer])).values()].slice(0,3);
  return {...q,choices:shuffle([q.answer,...distinct])};
 });
}
