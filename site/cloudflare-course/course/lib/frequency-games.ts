import { JOURNEY, EXTRAS, canonical, type JourneyLevel, type JourneyUnit, type Pair } from './journey-content';
import { ITEM_MATCH_QUESTIONS } from './item-match-content';
import { FOOD_QUESTIONS } from './food-content';
import { CALENDAR_QUESTIONS, TRANSPORT_QUESTIONS } from './quest-content';

function unique<T extends {pt:string}>(rows:T[]){
 return [...new Map(rows.map(r=>[canonical(r.pt),r])).values()];
}
function choices(rows:Pair[]){
 return rows.map((word,i)=>({
  prompt:word.pt,pt:word.pt,answer:word.en,audio:"",topic:"High-frequency words",kind:"meaning",tip:"",
  wrong:Array.from(new Set([...rows.slice(i+1),...rows.slice(0,i)].map(x=>x.en).filter(x=>x!==word.en))).slice(0,7)
 }));
}
export function gameBanks(level:JourneyLevel){
 const units=JOURNEY[level],focus=units[0].words;
 const vocabulary=unique(units.flatMap(u=>u.words));
 const words=choices(vocabulary);
 // Each rack belongs to one taught word. Keep accents and repeated letters.
 const scramble=focus.map((w,i)=>({pt:w.pt,answer:w.en,prompt:w.pt,topic:"High-frequency words",group:i+1,rack:w.pt.toLocaleUpperCase("pt-PT"),audio:""}));
 const builder=choices([...focus,...units.slice(1).flatMap(u=>u.words.slice(0,5))]);
 const context=[...units,EXTRAS[level]];
 const taught=new Set(context.flatMap(u=>[...u.words,...u.sentences]).map(w=>canonical(w.pt)));
 const match=ITEM_MATCH_QUESTIONS[level].filter(q=>taught.has(canonical(q.pt)));
 const food=FOOD_QUESTIONS[level].slice(0,10);
 const service=units[1];
 const cafe=choices(unique([...service.words,...service.sentences,...food.map((x,i)=>({id:"dish"+i,pt:x.pt,en:x.answer})),...EXTRAS[level].words,...focus]).slice(0,25));
 const calendar=CALENDAR_QUESTIONS[level].filter(q=>q.sequence!=="date").map(q=>{
  const prefix=level==="start"?"":level==="sturdy"?"até ":q.sequence==="months"?"em ":q.scene.position!<5?"na ":"no ";
  const en=level==="start"?"":level==="sturdy"?"until ":q.sequence==="months"?"in ":"on ";
  return {...q,pt:prefix+q.pt,answer:en+q.answer,scene:{...q.scene,label:prefix+q.pt}};
 });
 const transport=TRANSPORT_QUESTIONS[level];
 // Two sets of five jars link a Portuguese token to the English meaning.
 const stages=[0,5].map(first=>{
  const section=focus.slice(first,first+5);
  const id="meaning"+first;
  const columns=section.map((x,i)=>({id:String(i),label:x.en}));
  const tokens=section.map((x,i)=>({pt:x.pt,en:x.en,category:String(i),token:x.pt}));
  return {id,title:"Match each word to its meaning",kind:"sort",columns,tokens,rows:1,sentences:[] as string[]};
 });
 const drop=stages.flatMap(s=>s.tokens.map(t=>({...t,prompt:t.pt,answer:t.en,audio:"",topic:s.title,stage:s.id,scene:{id:t.category,description:t.en}})));
 return {words,scramble,builder,match,food,cafe,calendar,transport,stages,drop};
}
export function soundUnits(level:JourneyLevel):JourneyUnit[]{
 const {food,cafe,calendar,transport}=gameBanks(level);
 const extra=(slug:string,title:string,bank:{pt:string;answer:string}[])=>({
  slug,title,description:title,sentences:[],words:unique(bank).map(({pt,answer},i)=>({pt,en:answer,id:slug+i}))
 });
 return [...JOURNEY[level],EXTRAS[level],extra('orders','Café & food games',[...food,...cafe]),extra('dates','Calendar Quest',calendar),extra('vehicles','Transport Quest',transport)];
}
