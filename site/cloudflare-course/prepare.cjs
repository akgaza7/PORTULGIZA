// Add only the static course to a disposable, prepared Pages checkout.
// No subscriber API, payment, database, or live deployment is involved.
const fs=require('node:fs'),path=require('node:path');
const base='96ea74966cc06d2291410706ebbd7f4004c8e616';
if(process.env.CF_PAGES_COMMIT_SHA!==base || process.env.CF_PAGES_BRANCH!=='arcade-levels-voice' || !fs.existsSync('source-pages/arcade/[level]/route.ts') || !fs.readFileSync("lib/storage.ts","utf8").includes(":cf-test"))throw new Error("The isolated preview preparation must run first.");
for(const folder of ["app","lib","components"])fs.cpSync(path.join(__dirname,"course",folder),folder,{recursive:true,force:true});
const file='scripts/game-voice-phrases.json';
fs.writeFileSync(file,JSON.stringify([...new Set(["Tente outra vez.","Não faz mal",...require('./voice-phrases.json')])]));
for(const [link,section] of [['food','orders'],['transport-study','vehicles'],['token-study','frequency']]){
 fs.writeFileSync('app/'+link+'/page.tsx',`"use client";
import {useEffect} from "react";
export default function Guide(){useEffect(()=>{
 const level=new URLSearchParams(location.search).get('level');
 location.replace("/sounds/"+(level==="smooth"||level==="sturdy"?level:"start")+"?unit=${section}");
},[]);return <a href="/sounds/start">Sound it out</a>}`);
}
fs.mkdirSync('app/sign-up',{recursive:true});
fs.writeFileSync("app/sign-up/page.tsx",'export {default} from "../page";');
console.log("High-frequency course prepared: 3 levels, 4 units each, 11 arcade games and 60% final checks.");

// Run after the dependency install. Changes are confined to the temporary export.
const backup='scripts/ensure-fallback-audio.mjs';
const local=fs.readFileSync(backup,'utf8')
 .replace('"fallback-"+gender','"fallback-v2-"+gender')
 .replace('"-s","145"','"-s","138","-a","75","-g","2"');
fs.writeFileSync("scripts/course-backup.mjs",local);
fs.writeFileSync(backup,"await import('../cloudflare-course/course-speech.mjs');\nawait import('./course-backup.mjs');\n");

fs.copyFileSync(path.join(__dirname,"phone-preview.html"),"public/phone-preview.html");

require('node:child_process').execFileSync(process.execPath,[path.join(__dirname,'scenes.cjs')],{stdio:'inherit'});
