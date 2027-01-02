const assert=require("node:assert/strict");
const {tiles,extend,trailWords,dayKey,reminder,collect,todayStars}=require("./dist/lib/word-trail");
const {JOURNEY}=require("./dist/lib/journey-content");
const day="2027-01-02";
for(const l of ["start","smooth","sturdy"]){
 const pool=trailWords(l,day);
 assert.ok(pool.length>=5 && pool.every(p=>JOURNEY[l].some(u=>u.words.some(w=>w.pt===p.pt))));
 if(l==="start")assert.equal(pool[0].pt,"olá");
 for(const {pt} of pool){
  for(let i=0;i<12;i++){
   const parts=tiles(pt);
   const answer=pt.toLocaleUpperCase("pt-PT");
   assert.notEqual(parts.map(p=>p.letter).join(""),answer);
   assert.deepEqual(parts.map(p=>p.letter).sort(),[...answer].sort());
   let path=[];
   for(const ch of answer){
    const t=parts.findIndex((p,i)=>p.letter===ch&&!path.includes(i));
    assert.ok(t>=0);path=extend(path,t);
   }
   assert.equal(path.map(i=>parts[i].letter).join(""),answer);
  }
 }
 console.log(l,pool.length,"distinct words with shuffled, solvable letters");
}
assert.deepEqual(extend([0,2],0),[0]);
assert.deepEqual(extend([0,2,1],0),[0,2,1]);
let stars=collect(collect({},day,"start:olá"),day,"start:olá");
assert.equal(todayStars(stars,day).length,1);
for(let i=1;i<=4;i++)stars=collect(stars,day,"start:"+i);
assert.equal(todayStars(stars,day).length,5);
assert.equal(todayStars(stars,"2027-01-03").length,0);
const origin="https://preview.example";
const r=reminder("09:05",origin,new Date(2027,0,2,9,40));
assert.ok(r.ics.includes("DTSTART:20270103T090500\r\nDTEND:20270103T091000"));
assert.ok(r.ics.includes("RRULE:FREQ=DAILY")&&r.ics.includes("TRIGGER:PT0M"));
assert.equal(new URL(r.google).searchParams.get("recur"),"RRULE:FREQ=DAILY");
assert.ok(reminder("23:58",origin,new Date(2027,11,31,11)).ics.includes("DTEND:20280101T000300"));
assert.throws(()=>reminder("25:90",origin));
console.log("Star limits, midnight reset, daily alerts, local time, midnight and year rollover passed.");
