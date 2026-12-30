// Generate only missing arcade recordings with the project's established voices.
// Build remains usable if the speech provider is temporarily unavailable.
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile, stat, rename, unlink } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public/audio/pt-pt");
const manifestPath = path.join(root, "lib/portuguese-audio-manifest.ts");
const voices = {feminine:"pt-PT-RaquelNeural",masculine:"pt-PT-DuarteNeural"};
const safeFile = async p => {try{return (await stat(p)).size>300}catch{return false}};
function filename(text,gender){return gender+"-"+createHash("sha256").update(gender+":"+text).digest("hex").slice(0,16)+".mp3"}
if(process.argv[2]==="--worker"){
  const [text,gender,base]=process.argv.slice(3);
  const { EdgeTTS, Constants } = await import("@andresaya/edge-tts");
  const tts=new EdgeTTS();
  await tts.synthesize(text,voices[gender],{rate:"-8%",outputFormat:Constants.OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3});
  await tts.toFile(base);
  process.exit(0);
}
const exec=promisify(execFile);
const source=await readFile(path.join(root,"lib/item-match-content.ts"),"utf8");
const discoverPhrases=JSON.parse(await readFile(path.join(root,"lib/discover-examples.json"),"utf8")).map(entry=>entry.pt);
const phrases=[...new Set([...discoverPhrases,...[...source.matchAll(/"pt":\s*"((?:\\.|[^"\\])*)"/g)].map(m=>JSON.parse('"'+m[1]+'"')),"Tente outra vez."])];
const existing=await readFile(manifestPath,"utf8");
const start=existing.indexOf("= {")+2,end=existing.lastIndexOf("}")+1;
const manifest=JSON.parse(existing.slice(start,end));
const norm=s=>s.trim().normalize("NFC").toLocaleLowerCase("pt-PT").replace(/[.!?…,;:]+$/u,"").replace(/\s+/g," ");
const normalized=new Map(Object.entries(manifest).map(([k,v])=>[norm(k),v]));
await mkdir(out,{recursive:true});
let missing=[];
for(const text of phrases){
  const prior=normalized.get(norm(text));
  if(prior?.feminine&&prior?.masculine&&await safeFile(path.join(root,"public",prior.feminine))&&await safeFile(path.join(root,"public",prior.masculine)))continue;
  missing.push({text,prior});
}
console.log("Game audio: "+missing.length+" missing or incomplete phrases out of "+phrases.length);
const completed=[];let partialUpdates=false;
let cursor=0,failures=0;
async function worker(){
  while(cursor<missing.length&&failures<8){
    const {text,prior}=missing[cursor++];
    const result={};
    for(const gender of ["feminine","masculine"]){
      const name=filename(text,gender),target=path.join(out,name);
      if(prior?.[gender]&&await safeFile(path.join(root,"public",prior[gender]))){result[gender]=prior[gender];continue}
      if(await safeFile(target)){result[gender]="/audio/pt-pt/"+name;continue}
      const base=path.join(out,"temp-"+name.replace(/\.mp3$/,""));
      try{
        await exec(process.execPath,[fileURLToPath(import.meta.url),"--worker",text,gender,base],{timeout:14000,maxBuffer:1024*1024});
        if(!await safeFile(base+".mp3"))throw Error("empty audio");
        await rename(base+".mp3",target);
        result[gender]="/audio/pt-pt/"+name;
      }catch(e){failures++;console.warn("Audio generation unavailable for "+gender+" / "+text+" — "+String(e.code??e.message).slice(0,120));await unlink(base+".mp3").catch(()=>{});}
      if(failures>=8)break;
    }
    if(result.feminine||result.masculine){manifest[text]={feminine:result.feminine??prior?.feminine??"",masculine:result.masculine??prior?.masculine??""};if(result.feminine&&result.masculine)completed.push(text);else partialUpdates=true;}
  }
}
await Promise.all(Array.from({length:4},worker));
if(completed.length||partialUpdates)await writeFile(manifestPath,existing.slice(0,start)+JSON.stringify(manifest,null,2)+existing.slice(end));
console.log("Game audio: saved "+completed.length+"/"+missing.length+" missing phrases; "+Math.max(0,missing.length-completed.length)+" still unavailable (device voice fallback).");
