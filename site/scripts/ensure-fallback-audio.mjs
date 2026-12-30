// Build-only, local European Portuguese synthesis: no runtime service or per-play fee.
// Natural recordings remain first choice. eSpeak NG is a synthetic fallback (Portugal, not Brazilian Portuguese).
// The package is pinned, installed without lifecycle scripts in a temporary directory, and never shipped to clients.
// https://github.com/espeak-ng/espeak-ng/blob/master/docs/languages.md
import {createHash} from "node:crypto";
import {mkdtemp,readFile,writeFile,mkdir,stat,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join,dirname,resolve} from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {createRequire} from "node:module";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const out=join(root,"public/audio/pt-pt");
const manifestPath=join(root,"lib/portuguese-audio-manifest.ts");
const normal=s=>s.trim().normalize("NFC").toLocaleLowerCase("pt-PT").replace(/[.!?…,;:]+$/u,"").replace(/\s+/g," ");
const valid=async url=>{try{return url?.startsWith("/audio/pt-pt/")&&(await stat(join(root,"public",url))).size>300}catch{return false}};
const voices={feminine:"pt+f3",masculine:"pt+m3"};
async function main(){
 const gamePhrases=JSON.parse(await readFile(join(root,"scripts/game-voice-phrases.json"),"utf8"));
 const discoverPhrases=JSON.parse(await readFile(join(root,"lib/discover-examples.json"),"utf8")).map(entry=>entry.pt);
 const pronunciationWords=Object.keys(JSON.parse(await readFile(join(root,"lib/pronunciation-cues.json"),"utf8")));
 const phrases=[...new Set([...gamePhrases,...discoverPhrases,...pronunciationWords])];
 const src=await readFile(manifestPath,"utf8"),start=src.indexOf("= {")+2,end=src.lastIndexOf("}")+1;
 const manifest=JSON.parse(src.slice(start,end)),normalized=new Map(Object.entries(manifest).map(([k,v])=>[normal(k),v]));
 const missing=[];
 for(const text of phrases){
  const old=normalized.get(normal(text))||{}, entry={};
  for(const gender of Object.keys(voices))if(await valid(old[gender]))entry[gender]=old[gender];
  if(!entry.feminine||!entry.masculine)missing.push({text,entry});
 }
 if(!missing.length){console.log("Offline game voice: all phrases have recordings.");return}
 let dir;
 try{
  dir=await mkdtemp(join(tmpdir(),"portulgiza-espeak-"));
  await promisify(execFile)("npm",["install","--prefix",dir,"--ignore-scripts","--no-audit","--no-fund","--no-package-lock","--fetch-retries=0","--fetch-timeout=20000","espeak-ng@1.0.2"],{timeout:45000,maxBuffer:1024*1024});
  const dep=createRequire(join(dir,"package.json")).resolve("espeak-ng");
  const factory=(await import(pathToFileURL(dep).href)).default;
  if(typeof factory!=="function")throw Error("Offline synthesizer unavailable");
  await mkdir(out,{recursive:true});
  let count=0;
  for(const {text,entry} of missing){
   for(const [gender,voice] of Object.entries(voices)){
    if(entry[gender])continue;
    const name="fallback-"+gender+"-"+createHash("sha256").update(text).digest("hex").slice(0,16)+".wav";
    const instance=await factory({arguments:["-v",voice,"-s","145","-w","/phrase.wav",text],print:()=>{},printErr:()=>{},noExitRuntime:true});
    const bytes=instance.FS.readFile("/phrase.wav");
    if(bytes.length<1000||Buffer.from(bytes.slice(0,4)).toString()!=="RIFF")throw Error("Invalid generated WAV");
    await writeFile(join(out,name),bytes);
    entry[gender]="/audio/pt-pt/"+name;count++;
   }
   if(entry.feminine&&entry.masculine)manifest[text]=entry;
  }
  await writeFile(manifestPath,src.slice(0,start)+JSON.stringify(manifest,null,2)+src.slice(end));
  console.log("Offline game voice: "+count+" new European Portuguese recordings for "+missing.length+" phrases (both voice variants).");
 }finally{if(dir)await rm(dir,{recursive:true,force:true}).catch(()=>{})}
}
try{await main()}catch(error){console.warn("Offline game voice could not be built; existing recordings and device voices remain available:",String(error?.message||error).slice(0,220))}
