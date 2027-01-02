// Cache licensed stills in the static export. No third-party request from a learner's browser.
const fs=require("node:fs"),path=require("node:path");
const photos=require("./photographs.json");
const dest="public/portugal";fs.mkdirSync(dest,{recursive:true});
async function take(photo){
 for(let i=0;i<3;i++){
  try{
   const response=await fetch(photo.url,{signal:AbortSignal.timeout(14000)});
   if(!response.ok)throw Error(String(response.status));
   const jpg=Buffer.from(await response.arrayBuffer());
   if(jpg.length<9000||jpg.length>1250000||jpg[0]!==255||jpg[1]!==216)throw Error("Unexpected JPEG");
   fs.writeFileSync(path.join(dest,photo.id+".jpg"),jpg);console.log("Photo ready",photo.id,jpg.length);return;
  }catch(e){if(i===2)console.warn("Use local Lisbon fallback",photo.id,e.message)}
 }
}
Promise.all(photos.map(take)).then(()=>{fs.writeFileSync(path.join(dest,"credits.txt"),"Portugal photography · Unsplash License · https://unsplash.com/license\n\n"+photos.map(p=>p.id+" — "+p.author+"\n"+p.source).join("\n\n"));});
