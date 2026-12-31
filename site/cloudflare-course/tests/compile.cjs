const ts=require('typescript'),fs=require('fs');
process.chdir(__dirname); fs.mkdirSync('ref/lib',{recursive:true});for(const name of ['arcade-html','food-content','item-match-content','quest-content','progression-rules'])fs.copyFileSync('../../lib/'+name+'.ts','ref/lib/'+name+'.ts'); fs.cpSync('../course','course',{recursive:true});
const walk=dir=>fs.readdirSync(dir,{recursive:true}).map(p=>dir+'/'+p.replaceAll('\\','/')).filter(p=>/\.tsx?$/.test(p));
for(const p of [...walk('ref'),...walk('course')]){
 if(!p.includes('/lib/')&&!p.includes('/components/')&&!p.includes('/app/'))continue;
 const path='dist/'+p.slice(p.indexOf('/')+1).replace(/tsx?$/,'js');fs.mkdirSync(require('path').dirname(path),{recursive:true});
 const r=ts.transpileModule(fs.readFileSync(p,'utf8'),{fileName:p,compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true},reportDiagnostics:true});
 for(const e of r.diagnostics){console.log(p,e.start,ts.flattenDiagnosticMessageText(e.messageText,' '));process.exitCode=1}
 fs.writeFileSync(path,r.outputText)
}
fs.writeFileSync('dist/lib/portuguese-audio-manifest.js','exports.portugueseAudioManifest={}');
for(const f of ['discover-examples','pronunciation-cues'])fs.copyFileSync((fs.existsSync('course/lib/'+f+'.json')?'course':'ref')+'/lib/'+f+'.json','dist/lib/'+f+'.json')
const {gameBanks,soundUnits}=require('./dist/lib/frequency-games'),{JOURNEY,discoverExample,canonical,finalItems}=require('./dist/lib/journey-content');
const cues=require('./dist/lib/pronunciation-cues.json');
let all=new Set(),missing=new Set();
for(const level of Object.keys(JOURNEY)){
 const b=gameBanks(level),us=soundUnits(level);
 console.log(level, Object.entries(b).map(([n,qs])=>n+':'+qs.length).join(', '),new Set(b.match.map(x=>x.scene.id)).size+' scenes',finalItems(level).length+' final items');
 for(const unit of us){
  const pool=[...unit.words,...unit.sentences];
  for(const p of [...pool,...unit.words.map(w=>discoverExample(level,w,pool)).filter(Boolean)]){
   all.add(p.pt);for(const x of p.pt.toLowerCase().match(/[\p{L}]+(?:-[\p{L}]+)*/gu)||[])if(!cues[x])missing.add(x)
  }
 }
}
console.log(missing.size,'missing',Array.from(missing).join(' '));fs.writeFileSync('phrases.json',JSON.stringify([...all]));
