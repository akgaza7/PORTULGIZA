import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {plan,norm,trim,sentence} from "../sentence-pcm.mjs";
const read=name=>readFileSync(new URL(name,import.meta.url),"utf8");
const phrases=JSON.parse(read("../voice-phrases.json"));
const raw=read("../../lib/portuguese-audio-manifest.ts");
const manifest=JSON.parse(raw.slice(raw.indexOf("= {")+2,raw.lastIndexOf("}")+1));
const map=new Map(Object.entries(manifest).map(([key,v])=>[norm(key),v]));
assert.equal(norm("  OLÁ,  como está? "), "olá, como está");
assert.equal(plan("Olá, salto desconhecido.",p=>p==="olá"?p:null),null);
const words=Object.keys(JSON.parse(read("../course/lib/pronunciation-cues.json")));
const prompts=new Set([...phrases,...words].map(norm));
const intro=phrases.slice(10,20);
for(const {pt} of JSON.parse(read("../course/lib/discover-examples.json")))assert.ok(prompts.has(norm(pt)),pt);
for(const text of phrases)for(const token of norm(text).match(/[\p{L}]+(?:-[\p{L}]+)*/gu)||[]){
  assert.ok(prompts.has(token)||map.has(token),token);
}
for(const gender of ["feminine","masculine"]){
  const lookup=k=>map.get(k)?.[gender];
  for(const text of intro){
    assert.ok(plan(text,lookup),text);
  }
}
const parts=plan("Olá, como está?",k=>["olá","como","está","como está"].includes(k)?k:null);
assert.deepEqual(parts,[{url:"olá",pause:160},{url:"como está",pause:45}]);
const pcm=Buffer.alloc(24000*2);
for(let i=8000;i<14000;i++)pcm.writeInt16LE(i%2?32767:-32768,2*i);
const trimmed=trim(pcm);
assert.ok(trimmed.length<pcm.length && trimmed.length>=12000);
assert.throws(()=>trim(Buffer.alloc(4000)));
const wav=sentence(parts,()=>trimmed);
assert.equal(wav.toString("ascii",0,4),"RIFF");
assert.equal(wav.readUInt32LE(24),24000);
assert.equal(wav.readUInt32LE(40),wav.length-44);
assert.equal(wav.length,44+trimmed.length*2+160*24*2);
for(let i=44;i<wav.length;i+=2)assert.ok(Math.abs(wav.readInt16LE(i))<=26000);
console.log("Voice checks passed: both speakers, full coverage of START unit 1, pauses, trim and peak levels.");
