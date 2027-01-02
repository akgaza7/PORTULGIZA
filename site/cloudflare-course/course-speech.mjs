// Runs only during the standalone Pages export. Keep a single file per
// sentence, shared by Study, Sound it out, assessment and the arcade.
import fs from "node:fs";
import path from "node:path";
import {tmpdir} from "node:os";
import {createHash} from "node:crypto";
import {createRequire} from "node:module";
import {execFileSync} from "node:child_process";
import {norm,plan,trim,sentence} from "./sentence-pcm.mjs";

const require=createRequire(import.meta.url);
const phrases=[...require("./voice-phrases.json"),...Object.keys(require("./course/lib/pronunciation-cues.json"))];
const manifestPath="lib/portuguese-audio-manifest.ts";
const source=fs.readFileSync(manifestPath,"utf8");
const start=source.indexOf("= {")+2,end=source.lastIndexOf("}")+1;
const manifest=JSON.parse(source.slice(start,end));
const byText=new Map();
const voices={feminine:"pt-PT-RaquelNeural",masculine:"pt-PT-DuarteNeural"};
const genders=Object.keys(voices);
for(const [key,item] of Object.entries(manifest)) {
  const old=byText.get(norm(key))||{};
  for(const g of genders) {
    const url=item[g];
    if(url?.startsWith("/audio/pt-pt/")&&!url.includes("/fallback-")&&
       fs.statSync("public"+url,{throwIfNoEntry:false})?.size>300)old[g]=url;
  }
  byText.set(norm(key),old);
}
const prompts=[...new Map(phrases.map(s=>[norm(s),s])).values()];
const jobs=[];
for(const g of genders)for(const text of prompts){
  if(!byText.get(norm(text))?.[g])jobs.push({text,g});
}
const guideWords=require("./guide-words.json");
const guideJobs=genders.flatMap(g=>guideWords.map(text=>({text,g,guide:true})));
const missing=()=>jobs.filter(({text,g})=>!byText.get(norm(text))?.[g]);
function save(text,g,bytes,ext){
  const hash=createHash("sha256").update(bytes).digest("hex").slice(0,20);
  const url="/audio/pt-pt/lesson-"+g+"-"+hash+"."+ext;
  fs.writeFileSync("public"+url,bytes);
  const key=norm(text),entry=byText.get(key)||{};
  entry[g]=url;byText.set(key,entry);
}
const temp=fs.mkdtempSync(path.join(tmpdir(),"portulgiza-lessons-"));
function install(pkg){
  execFileSync("npm",["install","--prefix",temp,"--ignore-scripts","--no-audit","--no-fund",
    "--no-package-lock","--fetch-retries=1","--fetch-timeout=25000",pkg],
    {timeout:60000,stdio:"pipe"});
}
async function fullSentences(){
  if(!jobs.length&&!guideJobs.length)return;
  // The original locked build dependency uses a retired speech endpoint.
  try{install("@andresaya/edge-tts@1.9.2")}catch{install("@andresaya/edge-tts@1.8.3")}
  const {EdgeTTS}=createRequire(path.join(temp,"package.json"))("@andresaya/edge-tts");
  const queue=[...jobs,...guideJobs];
  const until=Date.now()+390000;
  let cursor=0,failures=0;
  const retries=new Set();
  async function record(){
    while(cursor<queue.length && failures<5 && Date.now()<until) {
      const {text,g,guide}=queue[cursor++];
      try{
        const tts=new EdgeTTS({timeout:11000});
        await Promise.race([tts.synthesize(text,voices[g],{rate:guide?"-32%":"-8%",timeout:11000}),
          new Promise((_,reject)=>setTimeout(()=>reject(Error("timeout")),15000).unref())]);
        const mp3=tts.toBuffer();
        if(mp3.length<1200 || !(mp3.toString("ascii",0,3)==="ID3"||
          (mp3[0]===255 && (mp3[1]&224)===224)))throw Error("Invalid audio");
        save(guide?"guide:"+text:text,g,mp3,"mp3");
      }catch(e){
        const key=(guide?"guide:":"")+g+":"+text;
        if(!retries.has(key)){retries.add(key);queue.push({text,g,guide});if(retries.size>8&&cursor<=10)failures=5;}
        else failures++;
        console.warn("Lesson voice unavailable",g,e.code||e.name,e.status||"");
      }
    }
  }
  await Promise.all([record(),record(),record()]);
}
function joinRecordings(){
  const rest=missing().filter(({text})=>text.includes(" ")).map(({text,g})=>({
    text,g,parts:plan(text,key=>byText.get(key)?.[g])
  })).filter(row=>row.parts);
  if(!rest.length)return;
  install("@ffmpeg-installer/linux-x64@4.1.0");
  const exe=path.join(temp,"node_modules/@ffmpeg-installer/linux-x64/ffmpeg");
  fs.chmodSync(exe,0o700);
  const cache=new Map();
  function decode(url){
    if(!cache.has(url))cache.set(url,trim(execFileSync(exe,
      ["-nostdin","-v","error","-i","public"+url,"-f","s16le","-ar","24000","-ac","1","pipe:1"])));
    return cache.get(url);
  }
  for(const {text,g,parts} of rest){
    try{save(text,g,sentence(parts,decode),"wav")}
    catch(e){console.warn("Could not assemble",text,e.code||e.name)}
  }
}
try{
  await fullSentences().catch(e=>console.warn("Full voice failed",e.code||e.name));
  console.log("Course voice: "+(jobs.length-missing().length)+" new whole recordings of "+jobs.length+" missing.");
  joinRecordings();
}finally{fs.rmSync(temp,{recursive:true,force:true})}
for(const g of genders){
  const gaps=missing().filter(row=>row.g===g);
  const sentences=gaps.filter(row=>row.text.includes(" "));
  console.log("Course voice "+g+": "+gaps.length+" backups including "+sentences.length+" phrases.");
  if(gaps.length)throw Error("Preserve the previous test deployment until all "+g+" prompts have clear audio.");
}
const guideCoverage=guideJobs.filter(({text,g})=>byText.get("guide:"+norm(text))?.[g]);
console.log("Slow guide recordings: "+guideCoverage.length+" of "+guideJobs.length);
if(guideCoverage.length!==guideJobs.length)throw Error("Incomplete slow recordings. Retain the previous preview.");
for(const text of new Set([...Object.keys(manifest),...phrases,...guideWords.map(s=>"guide:"+norm(s))])){
  const entry=byText.get(norm(text));
  if(entry) manifest[text]={feminine:entry.feminine||"",masculine:entry.masculine||""};
}
fs.writeFileSync(manifestPath,source.slice(0,start)+JSON.stringify(manifest,null,2)+source.slice(end));
