"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {dayKey,readStars,reminder,todayStars} from "@/lib/word-trail";
export function Reminder(){
 const [time,setTime]=useState("09:00");
 const [tip,setTip]=useState("");
 function add(google:boolean){
  if(!time)return;
  const event=reminder(time,location.origin);
  if(google)window.open(event.google,"_blank","noopener,noreferrer");
  else{
   const file=URL.createObjectURL(new Blob([event.ics],{type:"text/calendar;charset=utf-8"}));
   const a=document.createElement("a");a.href=file;a.download="Portulgiza-daily.ics";
   document.body.appendChild(a);a.click();a.remove();
   window.setTimeout(()=>URL.revokeObjectURL(file),60000);
  }
  setTip(google?"Save the daily event in Google Calendar. Check that a notification is set for the start time.":"Open the calendar file and add the daily event. Check that alerts are on in your calendar.");
 }
 return <details className="pg-remind" onToggle={e=>{if(!e.currentTarget.open)setTip("")}}>
  <summary>Set a daily reminder</summary>
  <p>Choose a local time for five minutes of Portuguese. Reminders are optional and off by default.</p>
  <label>Every day at <input type="time" value={time} onChange={e=>{setTime(e.currentTarget.value);setTip("")}}/></label>
  <div className="pg-remind-buttons"><button type="button" disabled={!time} onClick={()=>add(false)}>Add to calendar</button>
  <button type="button" disabled={!time} onClick={()=>add(true)}>Google Calendar ↗</button></div>
  <p role="status">{tip}</p>
  <small>Use one option and save the event in your calendar to start alerts. To change the time or stop alerts, edit or delete the repeating series there.</small>
 </details>;
}
export function DailyLink(){
 const [count,setCount]=useState(0);
 useEffect(()=>{const update=()=>setCount(todayStars(readStars(),dayKey()).length);update();
   window.addEventListener("pageshow",update);window.addEventListener("storage",update);
   window.addEventListener("focus",update);const tick=window.setInterval(update,60000);
   return()=>{window.clearInterval(tick);window.removeEventListener("focus",update);window.removeEventListener("pageshow",update);window.removeEventListener("storage",update)};
 },[]);
 return <section className="pg-daily">
  <div className="pg-daily-row"><div><h2>Word Trail <span>★ {count} today</span></h2>
   <p>Join the letters. Earn a star for each new word. Aim for five a day.</p></div>
   <Link href="/word-trail">Play Word Trail →</Link>
  </div>
  <Reminder/>
 </section>;
}