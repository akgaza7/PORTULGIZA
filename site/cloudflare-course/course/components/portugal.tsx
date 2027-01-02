"use client";
import {useEffect, useState} from "react";
import {speakEuropeanPortuguese,stopPortugueseVoice} from "./speech-button";
import {isVoiceEnabled,subscribeVoicePreference} from "@/lib/voice-preference";
import type {JourneyLevel} from "@/lib/journey-content";
const scenes=[
 {id:"tram",alt:"A yellow tram on a cobbled street in Lisbon",location:"Lisboa",title:"On the tram",pt:"Quanto custa o bilhete?",en:"How much is the ticket?"},
 {id:"douro",alt:"Sunlit houses on the banks of the Douro in Porto",location:"Porto",title:"Meeting a neighbour",pt:"Olá, como está?",en:"Hello, how are you?"},
 {id:"station",alt:"A train under the glass roof of a Lisbon station",location:"Lisboa",title:"Meeting a colleague",pt:"Encontramo-nos às três",en:"We’ll meet at three."},
 {id:"coast",alt:"The sun on the beach and golden cliffs near Lagos",location:"Algarve",title:"Back by the sea",pt:"O que é que me recomenda fazer por aqui?",en:"What do you recommend I do around here?"},
 {id:"alfama",alt:"Terracotta rooftops of Alfama under a blue sky",location:"Alfama",title:"At home in Lisbon",pt:"A minha casa fica aqui.",en:"My house is here."},
 {id:"pastry",alt:"Pastéis de nata in a Lisbon bakery",location:"Lisboa",title:"At the café",pt:"Queria um café, por favor.",en:"I’d like a coffee, please."}
];
function Photo({index}:{index:number}){
 const scene=scenes[index];
 const [failed,fail]=useState(false);
 return <img className="pt-photo" width="1080" height="675" alt={failed?"Lisbon":scene.alt}
 src={failed?"/portulgiza-lisbon-hero.webp":"/portugal/"+scene.id+".jpg"} onError={()=>fail(true)}/>;
}
export function Place(){
 const [index,set]=useState(0),[enabled,voice]=useState(true),[playing,play]=useState(false);
 useEffect(()=>{const update=()=>{voice(isVoiceEnabled());if(!isVoiceEnabled())play(false)};update();const off=subscribeVoicePreference(update);return()=>{off();stopPortugueseVoice()}},[]);
 const scene=scenes[index];
 function listen(){
   if(playing){stopPortugueseVoice();play(false);return}
   const done=()=>play(false);
   play(true);if(!speakEuropeanPortuguese(scene.pt,{onEnd:done,onError:done}))done();
 }
 return <section className="pt-place" aria-label="Portuguese in daily life">
  <Photo index={index} key={index}/>
  <div className="pt-strip">
   <div aria-live="polite" aria-atomic="true">
    <p className="pt-place-label">{scene.location} · {scene.title}</p>
    <h2 lang="pt-PT">{scene.pt}</h2><p className="pt-english">{scene.en}</p>
   </div>
   <div className="pt-pair">
    {enabled?<button type="button" className="pt-listen" onClick={listen}>{playing?"■  Stop":"▷  Listen"}</button>:<span>Voice off</span>}
    <button type="button" className="pt-next" onClick={()=>{stopPortugueseVoice();play(false);set((index+1)%scenes.length)}}>Next scene →</button>
   </div>
  </div>
 </section>;
}
export function StudyView({level,unit}:{level:JourneyLevel;unit:number}){
 const byLevel={start:[1,5,2,0],smooth:[4,5,3,0],sturdy:[1,2,4,3]};
 const index=byLevel[level][unit]??0;
 return <div className="pt-study-photo"><Photo key={index} index={index}/><span>{scenes[index].location}</span></div>;
}
