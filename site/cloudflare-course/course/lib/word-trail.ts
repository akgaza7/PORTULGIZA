import {JOURNEY,canonical,type JourneyLevel} from "./journey-content";
export const dayKey=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
export const trailKey="portulgiza:cf-test:word-trail:1";
type Stars=Record<string,string[]>;
export function readStars():Stars{
 try{const value=JSON.parse(localStorage.getItem(trailKey)||"{}");return value&&typeof value==="object"&&!Array.isArray(value)?value:{}}catch{return {}}
}
export function todayStars(stars:Stars,day=dayKey()){
 const list=stars[day];return Array.isArray(list)?list:[];
}
export function collect(stars:Stars,day:string,id:string){
 const list=todayStars(stars,day);
 return {...stars,[day]:list.includes(id)?list:[...list,id]};
}
export function trailWords(level:JourneyLevel,day:string){
 const words=[...new Map(JOURNEY[level].flatMap(u=>u.words)
 .filter(w=>/^\p{L}{2,8}$/u.test(canonical(w.pt)))
 .map(w=>[canonical(w.pt),w])).values()];
 const first=words.shift()!;
 const date=Math.floor(Date.parse(day+"T12:00:00Z")/86400000);
 // A familiar first word, then rotate through vocabulary from all four units.
 const offset=(date*4)%words.length;
 return [first,...words.slice(offset),...words.slice(0,offset)];
}
export function tiles(text:string){
 const chars=Array.from(text.normalize("NFC").toLocaleUpperCase("pt-PT"));
 for(let i=chars.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [chars[i],chars[j]]=[chars[j],chars[i]];
 }
 if(chars.join("")===text.toLocaleUpperCase("pt-PT"))chars.push(chars.shift()!);
 return chars.map((letter,i)=>{
  const angle=2*Math.PI*i/chars.length-Math.PI/2;
  const radius=chars.length===2?28:chars.length===3?31:36.5;
  return {letter,x:50+radius*Math.cos(angle),y:50+radius*Math.sin(angle)};
 });
}
export function extend(path:number[],i:number){
 return path.includes(i)?path:[...path,i];
}

// Use the nearest tile, even just outside its painted edge. Never undo a
// selection on a crossing. A quick swipe may cross a tile between samples.
export type TrailPoint={x:number;y:number};
export function hitTile(letters:TrailPoint[],path:number[],width:number,size:number,to:TrailPoint,from?:TrailPoint){
 const last=path.length===letters.length-1;
 const radius=size/2+(last?Math.max(16,width*.065):Math.min(10,width*.035));
 const dx=from?to.x-from.x:0,dy=from?to.y-from.y:0;
 const length2=dx*dx+dy*dy;
 let nearest=-1,distance=Infinity,crossed=-1,first=1;
 for(let i=0;i<letters.length;i++){
  const x=letters[i].x*width/100,y=letters[i].y*width/100;
  const d=Math.hypot(x-to.x,y-to.y);
  if(d<distance){nearest=i;distance=d}
  if(!from||!length2||path.includes(i))continue;
  const t=((x-from.x)*dx+(y-from.y)*dy)/length2;
  if(t>0&&t<first&&Math.hypot(x-from.x-t*dx,y-from.y-t*dy)<(last?radius:size*.44)){
   crossed=i;first=t;
  }
 }
 if(distance<=radius&&!path.includes(nearest))return nearest;
 return crossed;
}

const praise=[
 {pt:"Muito bem!",en:"Well done!"},
 {pt:"Continua assim!",en:"Keep it up!"},
 {pt:"Excelente!",en:"Excellent!"},
 {pt:"Mantém o foco!",en:"Stay focused!"},
 {pt:"Boa!",en:"Nice one!"},
 {pt:"Conseguiste!",en:"You did it!"},
 {pt:"Fantástico!",en:"Fantastic!"},
 {pt:"Parabéns!",en:"Congratulations!"}
];
// Leave a quiet round after praise and avoid repeating the previous phrase.
export function encouragement(previous:string,justPlayed:boolean){
 if(justPlayed||Math.random()>=.4)return null;
 const options=praise.filter(p=>p.pt!==previous);
 return options[Math.floor(Math.random()*options.length)];
}

export function reminder(time:string,origin:string,now=new Date()){
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))throw Error("Choose a time");
 const [h,m]=time.split(":").map(Number);
 const start=new Date(now);start.setHours(h,m,0,0);
 if(start<=now)start.setDate(start.getDate()+1);
 const end=new Date(start.getTime()+5*60000);
 const local=(d:Date)=>dayKey(d).replace(/-/g,"")+"T"+[d.getHours(),d.getMinutes(),0].map(n=>String(n).padStart(2,"0")).join("");
 const title="Portulgiza · Five minutes of Portuguese";
 const href=origin+"/word-trail";
 const stamp=now.toISOString().replace(/[-:]/g,"").replace(/\.\d+Z$/,"Z");
 const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Portulgiza//Daily Portuguese//EN","CALSCALE:GREGORIAN",
 "BEGIN:VEVENT","UID:portulgiza-practice-"+origin.split("//")[1],"DTSTAMP:"+stamp,"DTSTART:"+local(start),"DTEND:"+local(end),
 "RRULE:FREQ=DAILY","SUMMARY:"+title,"DESCRIPTION:"+href,"URL:"+href,"TRANSP:TRANSPARENT",
 "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+title,"TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR",""].join("\r\n");
 const google="https://calendar.google.com/calendar/render?"+new URLSearchParams({action:"TEMPLATE",text:title,dates:local(start)+"/"+local(end),details:href,recur:"RRULE:FREQ=DAILY",ctz:Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"}).toString();
 return {ics,google};
}