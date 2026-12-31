const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const {courseHtml}=require('./dist/lib/course-html'),{ARCADE_HTML}=require('./dist/lib/arcade-html');
const {gameBanks,soundUnits}=require('./dist/lib/frequency-games');
const {JOURNEY,discoverExample,canonical,finalItems}=require('./dist/lib/journey-content');
const {canOpen,courseStatus,levels,gameNames,arcadeGuard}=require('./dist/lib/course-status');
const {journeyUnitPassed}=require('./dist/lib/progression-rules');
const cues=require('./dist/lib/pronunciation-cues.json');
const p={realWorldJourney:{},realWorldFinalResults:{}}, records={'portuguese-path-progress:cf-test':p};
global.localStorage={getItem:k=>JSON.stringify(records[k])||null};
function allowed(l){let ok=true;vm.runInNewContext(arcadeGuard(l),{document:{documentElement:{}},location:{replace(){ok=false}},localStorage});return ok}
const normal=x=>x.toLocaleLowerCase('pt-PT').match(/[\p{L}]+(?:-[\p{L}]+)*/gu)||[];
assert.deepEqual(JOURNEY.start[0].words.map(w=>w.pt),['olá','sim','não','bem','aqui','hoje','casa','água','muito','agora']);
for(const [index,l] of levels.entries()){
 const u=JOURNEY[l],next=levels[index+1],b=gameBanks(l);
 const html=courseHtml(ARCADE_HTML,l);
 for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
 assert.equal(b.words.length,40);assert.equal(b.builder.length,25);
 assert.deepEqual(b.scramble.map(q=>q.pt),u[0].words.map(w=>w.pt));
 assert.deepEqual(b.drop.map(q=>q.pt),b.scramble.map(q=>q.pt));
 assert.ok(b.scramble.every(q=>q.rack.length>=3&&q.rack.length<=6&&q.rack.toLowerCase()===q.pt));
 assert.ok(new Set(b.match.map(q=>q.scene.id)).size>=6);
 const phrases=new Set();
 for(const unit of soundUnits(l)){
  const pool=[...unit.words,...unit.sentences];
  const examples=unit.words.map(w=>discoverExample(l,w,pool));
  if(u.includes(unit))assert.ok(examples.every(Boolean),l+' '+unit.slug+' has example');
  for(const pair of [...pool,...examples.filter(Boolean)]){phrases.add(canonical(pair.pt));for(const t of normal(pair.pt))assert.ok(cues[t],t)}
 }
 for(const [k,bank] of Object.entries(b))if(k!=='stages')for(const q of bank)assert.ok(phrases.has(canonical(q.pt)),k+" "+q.pt);
 for(let n=0;n<100;n++){
  const test=finalItems(l);assert.equal(test.length,20);assert.equal(new Set(test.map(x=>canonical(x.pt))).size,20);
  for(const unit of u)assert.equal(test.filter(t=>t.id.startsWith(unit.slug+':')).length,5);
 }
 const key='portulgiza-arcade-v2-preview-'+l;
 const scores={};records[key]={frequencyMarks:scores};
 assert.ok(canOpen(p,l)&&allowed(l));
 assert.equal(courseStatus(p,l).canTest,false);
 for(const unit of u)p.realWorldJourney[l+':'+unit.slug]={passed:true,stage:7,score:60};
 for(const id of Object.keys(gameNames))scores[id]=60;
 scores.neon=59;assert.equal(courseStatus(p,l).canTest,false);scores.neon=60;
 const r=p.realWorldJourney[l+':frequency'];r.stage=6;assert.equal(courseStatus(p,l).canTest,false);r.stage=7;
 assert.ok(courseStatus(p,l).canTest);
 for(const n of [11,12]){
  const score=100*n/20;
  p.realWorldFinalResults[l]={latestScore:score,bestScore:score,completedAt:new Date().toISOString()};
  assert.equal(courseStatus(p,l).complete,n===12);
  if(next){assert.equal(canOpen(p,next),n===12);assert.equal(allowed(next),n===12)}
 }
 p.realWorldFinalResults[l].latestScore=40;
 assert.ok(courseStatus(p,l).complete);
 console.log('PASS',l,'study, sound guides, all games, 100 random tests, 55/60, retained passes and game URL guard');
}
