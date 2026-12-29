/* The original Portulgiza arcade illustration and thumbnails, drawn with the existing arcade artwork routines. */
(()=>{
"use strict";
const W=900,H=520;const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),rand=(a,b)=>a+Math.random()*(b-a);const stars=Array.from({length:130},()=>({x:Math.random()*W,y:Math.random()*H,size:rand(.6,2.2),speed:rand(6,40)}));
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function circle(c,x,y,r,color,stroke="",width=1){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function poly(c,pts,color,stroke="",width=1){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function round(c,x,y,w,h,r,color,stroke="",width=1){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function label(c,s,x,y,font,color,align="center"){c.font=font;c.fillStyle=color;c.textAlign=align;c.textBaseline="middle";c.fillText(s,x,y)}
function gradient(c,colorA,colorB){let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,colorA);g.addColorStop(1,colorB);c.fillStyle=g;c.fillRect(0,0,W,H)}
const INVADER_COLORS=["#FF55B7","#48D8FF","#FFD15C","#AB87FF","#58F0A8","#FF8B62","#5E96FF","#F1F77C","#FF718A","#31E5D5"];
// Ten original extraterrestrial silhouettes: crystal, comet, manta, crown, jelly, beetle, prism, owl, saucer and rocket.
const INVADER_SHAPES=[
 [[0,-1],[-.72,-.4],[-1,.35],[-.45,.84],[0,.58],[.45,.84],[1,.35],[.72,-.4]],
 [[-1,-.52],[-.55,-.95],[.2,-.83],[.78,-.44],[1,.1],[.62,.85],[.16,.5],[-.45,.82],[-.2,.25],[-.95,.08]],
 [[-1,-.55],[-.51,-.23],[0,-.86],[.51,-.23],[1,-.55],[.79,.45],[.4,.68],[0,.38],[-.4,.68],[-.79,.45]],
 [[-1,-.72],[-.55,-.35],[-.25,-.95],[0,-.43],[.25,-.95],[.55,-.35],[1,-.72],[.84,.63],[-.84,.63]],
 [[-.75,-.65],[0,-.96],[.75,-.65],[1,-.06],[.72,.75],[.34,.45],[0,.91],[-.34,.45],[-.72,.75],[-1,-.06]],
 [[-.63,-.83],[-.95,-.55],[-.72,-.26],[-1,.12],[-.62,.76],[0,.95],[.62,.76],[1,.12],[.72,-.26],[.95,-.55],[.63,-.83],[0,-.65]],
 [[0,-1],[.94,-.52],[.94,.52],[0,1],[-.94,.52],[-.94,-.52]],
 [[-1,-.8],[-.48,-.5],[0,-.7],[.48,-.5],[1,-.8],[.83,.36],[.42,.86],[0,.54],[-.42,.86],[-.83,.36]],
 [[0,-.88],[.46,-.72],[.58,-.3],[1,-.05],[.83,.42],[.35,.65],[-.35,.65],[-.83,.42],[-1,-.05],[-.58,-.3],[-.46,-.72]],
 [[0,-1],[.48,-.48],[.58,.22],[1,.8],[.28,.58],[0,.92],[-.28,.58],[-1,.8],[-.58,.22],[-.48,-.48]]
];
function drawShip(c,x,y,scale=1,flame=1,ratio=1){c.save();c.translate(x,y);c.scale(scale*ratio,scale);c.shadowColor="#18a8ff";c.shadowBlur=24;let g=c.createLinearGradient(-28,-32,28,25);g.addColorStop(0,"#92f3ff");g.addColorStop(.45,"#1478e8");g.addColorStop(1,"#143c91");poly(c,[[0,-36],[11,-13],[28,9],[25,22],[10,15],[6,24],[-6,24],[-10,15],[-25,22],[-28,9],[-11,-13]],g,"#6ee8ff",2.5);c.shadowBlur=0;poly(c,[[0,-28],[7,-10],[0,3],[-7,-10]],"#c7faff","#0074d8",1.3);poly(c,[[-23,8],[-12,-5],[-10,13],[-25,18]],"#154da5","#ffd568",1.6);poly(c,[[23,8],[12,-5],[10,13],[25,18]],"#154da5","#ffd568",1.6);for(let sign of [-1,1])for(let i=0;i<3;i++)circle(c,sign*(12+i*4),9+i*2,1.5,"#ffdc76");rect(c,-4,17,8,7,"#ffd568");c.shadowColor="#32caff";c.shadowBlur=18;poly(c,[[-7,24],[0,37+flame*7],[7,24]],"#34b9ff");poly(c,[[-3,24],[0,34+flame*3],[3,24]],"#fff2ac");c.restore()}
function drawDrone(c,x,y,r,color="#ff77c4",hp=1,kind=0){c.save();c.translate(x,y);kind=((kind%10)+10)%10;c.shadowColor=color;c.shadowBlur=12;const g=c.createLinearGradient(0,-r,0,r);g.addColorStop(0,color);g.addColorStop(.44,"#25406a");g.addColorStop(1,"#101a39");poly(c,INVADER_SHAPES[kind].map(([a,b])=>[a*r,b*r*.77]),g,color,2.6);c.shadowBlur=0;const eyeY=kind===9?-r*.16:-r*.11;for(const side of [-1,1]){round(c,side*r*.29-r*.17,eyeY-r*.12,r*.34,r*.25,r*.08,"#f7ffff");circle(c,side*r*.29,eyeY,r*.055,"#08182e");}rect(c,-r*.13,r*.21,r*.26,r*.07,color);if(kind%2===0){circle(c,0,-r*.46,r*.085,"#fff8cf")}else{rect(c,-r*.4,r*.42,r*.18,r*.06,color);rect(c,r*.22,r*.42,r*.18,r*.06,color)}c.restore()}
const fishAtlas=typeof window.Image==="function"?new window.Image():null;
if(fishAtlas)fishAtlas.src="/arcade-art/fishing-atlas.webp";
const FISH_COLORS=["#17b6e5","#ff7397","#ffca35","#28cc88","#a77aef"];
const FISH_CROPS=[[746,28,660,350],[34,393,652,327],[749,391,660,335],[34,723,655,342],[746,724,665,342]];
function fishGraphic(c,kind,w,h,swim=0){
 const i=kind%5;
 if(fishAtlas?.complete&&fishAtlas.naturalWidth){
  const [x,y,sw,sh]=FISH_CROPS[i],cut=.195;
  if(!swim){c.drawImage(fishAtlas,x,y,sw,sh,0,0,w,h);return;}
  // Tail paddles around its join; the belly and words remain stable.
  c.save();c.translate(w*cut,h*.5);c.scale(1-.1*Math.abs(Math.sin(swim)),1+.20*Math.sin(swim));c.rotate(.12*Math.sin(swim));c.drawImage(fishAtlas,x,y,sw*(cut+.025),sh,-w*cut,-h/2,w*(cut+.025),h);c.restore();
  c.drawImage(fishAtlas,x+sw*cut,y,sw*(1-cut),sh,w*cut,0,w*(1-cut),h);return;
 }
 const col=FISH_COLORS[i];poly(c,[[w*.04,h*.15],[w*.27,h*.5],[w*.04,h*.85],[w*.07,h*.5]],col,"#29728b",2);
 c.beginPath();c.ellipse(w*.58,h*.5,w*.4,h*.4,0,0,Math.PI*2);c.fillStyle=col;c.fill();
 c.beginPath();c.ellipse(w*.55,h*.5,w*.29,h*.30,0,0,Math.PI*2);c.fillStyle="#effff7";c.fill();circle(c,w*.89,h*.43,h*.09,"#fff");circle(c,w*.9,h*.43,h*.05,"#173447");
}
function fishingBoat(c,x,y,w,h,hop=0){
 if(fishAtlas?.complete&&fishAtlas.naturalWidth){
  if(hop<.01){c.drawImage(fishAtlas,76,0,608,390,x,y,w,h);return;}
  // Mask the fisherman and rod above the hull, then lift them together.
  const points=[[.17,0],[.63,0],[.64,.25],[.99,.14],[.99,.25],[.63,.62],[.65,.76],[.60,.82],[.25,.82],[.32,.49],[.17,.34]];
  function actorPath(){points.forEach(([px,py],i)=>i?c.lineTo(x+px*w,y+py*h):c.moveTo(x+px*w,y+py*h));c.closePath()}
  c.save();c.beginPath();c.rect(x,y,w,h);actorPath();c.clip("evenodd");c.drawImage(fishAtlas,76,0,608,390,x,y,w,h);c.restore();
  c.fillStyle="#bd8351";c.fillRect(x+w*.3,y+h*.73,w*.25,h*.08);
  c.save();c.translate(0,-hop*h*.12);c.beginPath();actorPath();c.clip();c.drawImage(fishAtlas,76,0,608,390,x,y,w,h);c.restore();return;
 }
 poly(c,[[x,y+h*.65],[x+w,y+h*.65],[x+w*.85,y+h],[x+w*.18,y+h]],"#b87439","#724522",3);
 circle(c,x+w*.46,y+h*.40,h*.18,"#ffdcad");round(c,x+w*.27,y+h*.20,w*.36,h*.14,8,"#edb864");rect(c,x+w*.39,y+h*.54,w*.19,h*.19,"#24a4a2");
 c.strokeStyle="#684021";c.lineWidth=4;c.beginPath();c.moveTo(x+w*.53,y+h*.57);c.lineTo(x+w*.98,y+h*.20);c.stroke();
}
function fishingWater(c,t=0){
 gradient(c,"#d7f6ff","#067eaf");
 rect(c,0,0,W,H*.24,"#bdefff");
 circle(c,W*.84,H*.06,31,"#fff3a2");
 for(let i=0;i<4;i++){const x=(i*237+71)%W;for(let j=0;j<3;j++)circle(c,x+j*23,29+(i%2)*22,15+j*3,"#ffffffb7")}
 poly(c,[[0,H*.24],[0,H*.155],[90,H*.10],[175,H*.21],[275,H*.14],[390,H*.24]],"#7ac6ab");
 poly(c,[[W,H*.24],[W,H*.18],[W-80,H*.10],[W-210,H*.24]],"#5ab5a9");
 let water=c.createLinearGradient(0,H*.24,0,H);water.addColorStop(0,"#89e5ee");water.addColorStop(.34,"#39c5d9");water.addColorStop(1,"#147dac");rect(c,0,H*.24,W,H*.76,water);
 // Moving glints and rising air bubbles are deliberately behind every answer.
 c.lineCap="round";for(let i=0;i<20;i++){const x=(i*137+Math.sin(t*.6+i)*24+W)%W,y=H*.25+(i*71)%(H*.70);c.strokeStyle=i%3===0?"#e2ffff65":"#c4f8ff45";c.lineWidth=2.5;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+17,y+3,x+40,y);c.stroke()}
 for(let i=0;i<13;i++){const y=H*.25+((i*71-t*(9+i%5)+H*20)%(H*.73)+H*.73)%(H*.73);c.strokeStyle="#e1ffff80";c.lineWidth=1.5;c.beginPath();c.arc((i*173+35)%W,y,3+i%5,0,Math.PI*2);c.stroke()}
 for(const x of [17,48,W-18,W-48]){c.strokeStyle="#238e8a80";c.lineWidth=5;for(let j=0;j<3;j++){c.beginPath();c.moveTo(x,H);c.quadraticCurveTo(x+26*Math.sin(t*.65+j),H-38,x+(j-1)*13,H-65-j*9);c.stroke()}}
}
function fishLayoutMetrics(w,h){const cols=w<640?2:3,rows=Math.ceil(6/cols),zoneW=w/cols,zoneH=h*.73/rows;return{cols,rows,zoneW,zoneH}}
function boatGeometry(m,thumbnail){const sw=900,sh=520;const width=Math.min(sw*.43,sh*.36,235),height=width*.641;const w=width*W/sw,h=height*H/sh,x=12*W/sw,y=H*.245-h;return{x,y,w,h,tipX:x+w*.98,tipY:y+h*.22}}
function neonScene(c,m,thumbnail=false){
 const t=thumbnail?1:(m?.fishingTime||0);fishingWater(c,t);
 const b=boatGeometry(m,thumbnail),hop=thumbnail?0:Math.sin(Math.PI*Math.min(1,(m?.fishHop||0)/.8));c.save();c.translate(b.x+b.w/2,b.y+b.h*.8+Math.sin(t*1.8)*2);c.rotate(Math.sin(t*1.4)*.045);fishingBoat(c,-b.w/2,-b.h*.8,b.w,b.h,Math.max(0,hop));c.restore();
 if(thumbnail){["COFFEE","BREAD","MILK","CHEESE","FISH","WATER"].forEach((s,i)=>{const x=34+i%3*292,y=164+Math.floor(i/3)*166;c.save();c.translate(x,y);fishGraphic(c,i,248,124);label(c,s,142,65,"650 20px Arial","#133c50");c.restore()});return;}
 if(m?.neonShot){let shot=m.neonShot;const cast=clamp((.75-shot.life)/.25,0,1);const lift=clamp((.5-shot.life)/.5,0,1);const x=b.tipX+(shot.x-b.tipX)*cast*(1-lift*.9),y=b.tipY+(shot.y-b.tipY)*cast*(1-lift*.9);c.strokeStyle="#fffbe5";c.lineWidth=2.3;c.beginPath();c.moveTo(b.tipX,b.tipY);c.quadraticCurveTo((x+b.tipX)/2,y*.65+b.tipY*.35,x,y);c.stroke();c.strokeStyle="#f0a44c";c.lineWidth=3;c.beginPath();c.arc(x,y+5,6,0,Math.PI);c.stroke();circle(c,x,y,3,"#ffcd61");}
}

const catAtlas=typeof window.Image==="function"?new window.Image():null;
if(catAtlas)catAtlas.src="/arcade-art/cat-birds-v2.webp";
function artReady(img){return !!(img?.complete&&img.naturalWidth>0)}
function drawCatAtlas(c,x,y,scale,run,jump,facing=1){
 if(!artReady(catAtlas))return false;
 const cw=catAtlas.naturalWidth/2,ch=catAtlas.naturalHeight/3;
 const leap=jump>.12, bob=leap?0:Math.sin(run*11)*1.8;
 c.save();c.translate(x,y+bob);c.scale(scale*facing,scale);if(leap){c.rotate(-.32*jump);c.scale(1+.08*jump,1-.055*jump)}
 const w=leap?100:78,h=leap?84:89;
 c.drawImage(catAtlas,(leap?1:0)*cw+cw*.055,ch*.068,cw*.90,ch*.90,-w/2,-h,w,h);
 c.restore();return true
}
function drawBirdAtlas(c,x,y,scale,kind,flap){
 if(!artReady(catAtlas))return false;
 const cw=catAtlas.naturalWidth/2,ch=catAtlas.naturalHeight/3,i=((kind%4)+4)%4;
 c.save();c.translate(x,y);c.scale(scale,scale);
 c.drawImage(catAtlas,(i%2)*cw+cw*.08,(1+Math.floor(i/2))*ch+ch*.095,cw*.84,ch*.75,-99,-78,198,158);
 c.restore();return true
}
function pigSprite(c,x,y,scale=1,run=0,shield=0,jump=0,facing=1){
 if(drawCatAtlas(c,x,y,scale,run,jump,facing))return;
 c.save();c.translate(x,y);c.scale(scale,scale);
 const fur=c.createLinearGradient(-30,-65,35,-5);fur.addColorStop(0,"#fff1c8");fur.addColorStop(.45,"#ffc46f");fur.addColorStop(1,"#ef9951");
 const outline="#924f35",cream="#fff5db",step=Math.sin(run*11)*4;
 // Curved upwards tail visibly follows the spring.
 c.lineCap="round";c.beginPath();c.moveTo(-33,-25);c.bezierCurveTo(-52,-30,-54,-52,-38,-54);c.bezierCurveTo(-27,-55,-31,-42,-38,-44);c.strokeStyle=outline;c.lineWidth=9;c.stroke();c.strokeStyle="#f4aa55";c.lineWidth=6;c.stroke();
 round(c,-37,-42,56,37,18,fur,outline,1.6);
 // Ginger tabby markings.
 for(let i=0;i<3;i++){c.beginPath();c.moveTo(-26+i*10,-40);c.quadraticCurveTo(-21+i*10,-36,-24+i*10,-32);c.strokeStyle="#c77a42";c.lineWidth=3;c.stroke()}
 // Hind paws and front paws stretch towards a selected bird.
 const stretch=jump?12*jump:0;
 round(c,-30,-14+step-jump*7,18,12,6,fur,outline,1.4);round(c,-6,-14-step-jump*7,17,12,6,cream,outline,1.4);
 if(jump){round(c,17,-26-stretch,15,12,6,cream,outline,1.3);round(c,27,-30-stretch,15,12,6,cream,outline,1.3)}else round(c,19,-15+step,18,13,6,cream,outline,1.4);
 // Large pointed ears, round head and expressive eyes.
 poly(c,[[-9,-51],[-12,-72],[7,-60]],fur,outline,1.9);poly(c,[[-8,-66],[2,-59],[-6,-56]],"#f9a3a6");
 poly(c,[[23,-59],[38,-72],[39,-48]],fur,outline,1.9);poly(c,[[35,-65],[35,-54],[28,-58]],"#f9a3a6");
 round(c,-8,-60,52,47,23,fur,outline,1.8);
 for(let i=0;i<3;i++){c.beginPath();c.moveTo(9+i*8,-58);c.lineTo(11+i*8,-51);c.strokeStyle="#bf7444";c.lineWidth=2.6;c.stroke()}
 for(const [ex,ey,r] of [[6,-43,9],[25,-43,10]]){circle(c,ex,ey,r,"#fff","#ad7049",.7);circle(c,ex+1,ey+.6,r*.71,"#24654d");circle(c,ex+2,ey+.8,r*.42,"#172946");circle(c,ex+3.2,ey-2.4,r*.22,"#fff");circle(c,ex-2,ey+2,r*.085,"#bbf3e4")}
 round(c,5,-34,27,15,7,cream);circle(c,0,-30,3.4,"#f1a091");circle(c,36,-30,3.4,"#f1a091");
 poly(c,[[15,-32],[23,-32],[19,-27]],"#b65f69");c.strokeStyle="#874348";c.lineWidth=1.3;c.beginPath();c.moveTo(19,-27);c.quadraticCurveTo(17,-21,13,-25);c.moveTo(19,-27);c.quadraticCurveTo(23,-21,26,-25);c.stroke();
 for(const side of [-1,1])for(let i=0;i<2;i++){c.beginPath();c.moveTo(19+side*12,-28+i*4);c.lineTo(19+side*22,-31+i*6);c.strokeStyle="#9b6344";c.lineWidth=1;c.stroke()}
 // Blue collar and golden bell.
 round(c,2,-19,31,6,3,"#3286c5");circle(c,18,-13,4.8,"#ffce42","#af7024",1);
 c.restore();
}
const CAT_BIRD_PALETTES=[
 ["#43b8eb","#18659e","#e4f7ff"],
 ["#fb8a68","#aa4f58","#fff0dc"],
 ["#ad8bfa","#6d4caa","#f4edff"],
 ["#55d6a4","#258469","#e4fff0"]
];
function drawCatBird(c,x,y,scale=1,kind=0,flap=0){
 if(drawBirdAtlas(c,x,y,scale,kind,flap))return;
 const [color,dark,belly]=CAT_BIRD_PALETTES[((kind%4)+4)%4];
 c.save();c.translate(x,y);c.scale(scale,scale);c.lineJoin="round";
 // A small fan tail and slightly lifted wings surround a broad, light belly.
 poly(c,[[-56,-9],[-91,-25],[-78,0],[-94,15],[-52,19]],color,dark,2);
 c.save();c.translate(-23,-6);c.rotate(-.18+Math.sin(flap)*.24);poly(c,[[-45,0],[-69,-29],[-26,-45],[9,-28],[28,-2],[8,19]],color,dark,2);c.restore();
 const g=c.createLinearGradient(0,-36,0,37);g.addColorStop(0,color);g.addColorStop(1,dark);
 c.beginPath();c.ellipse(0,3,66,37,0,0,Math.PI*2);c.fillStyle=g;c.fill();c.lineWidth=2;c.strokeStyle=dark;c.stroke();
 // Belly is deliberately broad and clean; the real text is an HTML overlay.
 c.beginPath();c.ellipse(1,9,57,29,0,0,Math.PI*2);c.fillStyle=belly;c.fill();c.lineWidth=1.2;c.strokeStyle="#ffffffa0";c.stroke();
 const head=c.createRadialGradient(43,-35,1,53,-22,25);head.addColorStop(0,"#fff5e8");head.addColorStop(.27,color);head.addColorStop(1,color);
 circle(c,54,-23,23,head,dark,1.7);
 poly(c,[[72,-26],[92,-18],[72,-11]],"#ffbc3b","#a86723",1.2);
 circle(c,60,-27,7,"#fff");circle(c,62,-26,4.2,"#172637");circle(c,63,-28,1.5,"#fff");
 circle(c,63,-13,3,"#ffbeac99");circle(c,-39,28,2.5,"#fff9");
 c.restore()
}

function village(c,m,thumbnail=false){
 const road=m?.road||0;
 gradient(c,"#64c7f7","#f7efe5");
 circle(c,745,79,48,"#fff2aa");
 // Soft clouds drift across the bright Atlantic sky.
 for(let i=-1;i<4;i++){
  const x=i*335-(road*.045)%335,y=62+(i%2)*36;
  circle(c,x+75,y+11,27,"#fff9efb8");circle(c,x+105,y-5,34,"#fff9efc9");circle(c,x+143,y+9,24,"#fff9efc9");
  round(c,x+61,y+5,111,22,11,"#fff9efb8");
 }
 // Far blue mountains and green coastal ridges use gentle parallax.
 for(let i=-1;i<5;i++){
  const x=i*260-(road*.085)%260;
  poly(c,[[x-45,254],[x+72,107],[x+140,170],[x+208,95],[x+313,254]],i%2?"#88aecf":"#779fc6");
  poly(c,[[x+72,107],[x+118,254],[x-45,254]],"#a8c6df");
 }
 for(let i=-1;i<4;i++){
  const x=i*360-(road*.17)%360;
  poly(c,[[x-65,278],[x+48,199],[x+115,218],[x+200,151],[x+287,210],[x+400,278]],"#70b49f");
  poly(c,[[x-65,278],[x+48,199],[x+115,218],[x+200,151],[x+166,278]],"#91cbb0");
 }
 // Atlantic sea, sun glitter, small foam trails and a sandy seaside path.
 const sea=c.createLinearGradient(0,235,0,374);sea.addColorStop(0,"#42c3d4");sea.addColorStop(.52,"#31a8c4");sea.addColorStop(1,"#137cae");rect(c,0,246,W,126,sea);
 for(let i=0;i<42;i++){let x=(i*137-road*.23)%W;if(x<0)x+=W;const y=257+(i*31)%108,w=10+i%4*13;round(c,x,y,w,2.3,1,"#e4ffff70")}
 for(let i=0;i<5;i++){c.beginPath();c.moveTo(0,353+i*4);for(let x=0;x<=W;x+=40)c.lineTo(x,353+i*4+Math.sin((x+road*.3)/42+i)*4);c.strokeStyle=i%2?"#ffffff8c":"#a5eced9c";c.lineWidth=2.4;c.stroke()}
 poly(c,[[0,367],[W,367],[W,381],[0,386]],"#9fd3bb");rect(c,0,376,W,144,"#e9b983");rect(c,0,376,W,9,"#fdebaf");
 for(let j=0;j<3;j++)for(let i=-1;i<13;i++){const x=i*83-(road%83)+(j%2)*42;round(c,x,394+j*44,68,33,6,j%2?"#f1c798":"#f9d8aa")}
 rect(c,0,507,W,13,"#cd9964");
 if(thumbnail){
  pigSprite(c,190,420,2.15,4,0);
  for(const [i,word] of ["NOVE","DOIS","CINCO","DEZ"].entries()){
   const x=120+i*219,y=[136,209,120,195][i];
   drawCatBird(c,x,y,1.0,i,1.8+i);label(c,word,x+20,y+39,"800 16px Arial","#50372a");
  }
  
 }
}
function pickFixed(i,arr){return arr[((i%arr.length)+arr.length)%arr.length]}
const BUBBLE_COLORS=["#13bff4","#ff5291","#ffbe21"],BUBBLE_RADIUS=30,BUBBLE_ORIGIN={x:W/2,y:465};
function bubble(c,x,y,r,color,num=null,glow=true){c.save();if(glow){c.shadowColor=color;c.shadowBlur=14}let g=c.createRadialGradient(x-r*.3,y-r*.4,3,x,y,r);g.addColorStop(0,"#fefeffb5");g.addColorStop(.35,color);g.addColorStop(1,"#27244a");circle(c,x,y,r,g,color,2);c.shadowBlur=0;circle(c,x-r*.32,y-r*.4,Math.max(3,r*.14),"#ffffff8f");if(num!==null){circle(c,x,y+1,r*.49,"#11182cdb");label(c,String(num),x,y+2,"900 "+(r*.66)+"px Arial, sans-serif","#fff")}c.restore()}
function glossyBubble(c,x,y,r,index){
 const palettes=[["#efffff","#bdeffc","#4fd1e7","#1c8eac","#d7fbff"],["#fff5fa","#ffc4e2","#f875aa","#c34987","#ffe1f1"],["#fffce6","#fff5af","#ffd65c","#db953a","#fff5c4"]];
 const [light,mid,base,edge,reflect]=palettes[index];c.save();
 c.shadowColor=edge+"55";c.shadowBlur=r*.22;c.shadowOffsetY=r*.12;
 const sphere=c.createRadialGradient(x-r*.32,y-r*.44,r*.03,x+r*.12,y+r*.17,r*1.13);
 sphere.addColorStop(0,light);sphere.addColorStop(.27,mid);sphere.addColorStop(.64,base);sphere.addColorStop(1,edge);
 circle(c,x,y,r,sphere,edge,1.5);c.shadowBlur=0;c.shadowOffsetY=0;
 const rim=c.createLinearGradient(x-r,y-r,x+r,y+r);rim.addColorStop(0,"#ffffffdf");rim.addColorStop(.45,"#ffffff40");rim.addColorStop(1,reflect);
 c.beginPath();c.arc(x,y,r-2,0,Math.PI*2);c.strokeStyle=rim;c.lineWidth=2;c.stroke();
 c.save();c.translate(x-r*.29,y-r*.42);c.rotate(-.52);c.beginPath();c.ellipse(0,0,r*.27,r*.145,0,0,Math.PI*2);c.fillStyle="#ffffffed";c.fill();c.restore();
 circle(c,x-r*.49,y-r*.17,r*.055,"#ffffffcf");
 c.beginPath();c.arc(x,y,r*.77,.25,1.3);c.strokeStyle=reflect+"bd";c.lineWidth=r*.09;c.lineCap="round";c.stroke();
 c.restore();
}
function bubbleBoardLayout(numbers=Array.from({length:40},(_,i)=>(i+Math.floor(i/10))%3)){return numbers.map((index,i)=>({index,x:64+(i%10)*82+(Math.floor(i/10)%2)*34,y:47+Math.floor(i/10)*63}))}
function bubbleTip(aim){const {x,y}=BUBBLE_ORIGIN,dx=aim.x-x,dy=aim.y-y,d=Math.hypot(dx,dy)||1;const length=Math.min(70,Math.max(0,d-8));return{x:x+dx/d*length,y:y+dy/d*length}}
function drawBubbleLauncher(c,aim){
 const {x,y}=BUBBLE_ORIGIN;const angle=Math.atan2(aim.y-y,aim.x-x)+Math.PI/2;
 // Rounded stand, a pivot and a tapered, pointed arcade launcher.
 round(c,x-53,y+28,106,15,7,"#223951","#a6c7e4",2);
 circle(c,x,y,31,"#20344e","#9dc7e6",3);
 c.save();c.translate(x,y);c.rotate(angle);
 const g=c.createLinearGradient(-20,0,20,0);g.addColorStop(0,"#30576f");g.addColorStop(.5,"#c5e7f5");g.addColorStop(1,"#5686a6");
 poly(c,[[-23,13],[-24,-23],[-14,-42],[0,-70],[14,-42],[24,-23],[23,13],[0,21]],g,"#e5f6ff",2.5);
 poly(c,[[-13,-24],[0,-64],[13,-24],[0,-10]],"#82d6f5","#def7ff",1.5);
 poly(c,[[-23,-7],[-34,12],[-12,7]],"#45708f","#92bdd9",1.5);
 poly(c,[[23,-7],[34,12],[12,7]],"#45708f","#92bdd9",1.5);
 c.restore();circle(c,x,y,14,"#1e3e57","#b5e9f9",2);circle(c,x,y,5,"#d8f9ff");
}
function bubbleScene(c,m,thumbnail=false){
 gradient(c,"#96e9f7","#b2f4e2");const wash=c.createRadialGradient(W*.51,H*.32,30,W*.51,H*.32,W*.65);wash.addColorStop(0,"#f5fffd");wash.addColorStop(.70,"#d3fbf588");wash.addColorStop(1,"#ffffff00");c.fillStyle=wash;c.fillRect(0,0,W,H);
 for(let i=0;i<22;i++)circle(c,(i*137+30)%W,(i*87+32)%H,3+(i%3)*2,"#ffffff72");
 const board=thumbnail||!m?bubbleBoardLayout():m.bubbleRows,fall=m?.bubbleFall||0;
 for(const b of board)glossyBubble(c,b.x,b.y+fall,BUBBLE_RADIUS,b.index);
 const aim=m?.bubbleAim||{x:W/2,y:200},shot=m?.bubbleShot;
 c.save();if(!shot){c.strokeStyle="#16457390";c.lineWidth=2;c.setLineDash([5,10]);c.beginPath();const tip=bubbleTip(aim);c.moveTo(tip.x,tip.y);c.lineTo(aim.x,aim.y);c.stroke();c.setLineDash([]);circle(c,aim.x,aim.y,9,"#0000","#164573",2)}c.restore();
 if(shot){c.save();c.shadowColor="#f7fdff";c.shadowBlur=12;circle(c,shot.x,shot.y,9,"#f7fdff","#bad8ed",2);c.restore()}
 drawBubbleLauncher(c,aim);
 for(const p of m?.bubblePopFx||[]){c.save();c.globalAlpha=clamp(p.life/.38,0,1);circle(c,p.x,p.y,BUBBLE_RADIUS+(1-p.life/.38)*29,"#0000",BUBBLE_COLORS[p.index],5);c.restore()}
 for(const p of m?.bubbleConfetti||[]){c.save();c.globalAlpha=clamp(p.life/.3,0,1);c.translate(p.x,p.y);c.rotate(p.angle);rect(c,-p.size/2,-p.size/3,p.size,p.size*.65,p.color);c.restore()}
}
function cup(c,x,y,scale=1){c.save();c.translate(x,y);c.scale(scale,scale);round(c,-27,-8,54,38,10,"#fff0d9","#815f56",2);circle(c,30,8,12,"#fff0d9","#815f56",3);circle(c,30,8,6,"#925958");round(c,-24,-6,48,10,4,"#633d32");round(c,-36,30,72,7,3,"#e6cfae");c.restore()}
function customer(c,x,y,person,scale=1){c.save();c.translate(x,y);c.scale(scale,scale);round(c,-26,-9,52,64,13,person.color);circle(c,0,-30,27,"#e5b38c","#533e48",1.5);poly(c,[[-27,-30],[-26,-49],[-11,-60],[13,-58],[27,-46],[27,-24],[17,-37],[-17,-37]],person.hair);circle(c,-9,-31,2.3,"#2a2838");circle(c,10,-31,2.3,"#2a2838");c.beginPath();c.arc(0,-20,6,0,Math.PI);c.strokeStyle="#7e4a4d";c.lineWidth=2;c.stroke();c.restore()}
function departingCustomer(c,person){
 // Collect the takeaway at the head of the queue, then walk left in front of the counter.
 const pick=clamp(person.phase/.38,0,1),walk=clamp((person.phase-.38)/1.47,0,1);
 const x=person.from+( -85-person.from)*walk,y=305+93*pick+Math.abs(Math.sin(walk*21))*3;
 const scale=.96, gait=Math.sin(person.phase*19)*9*(walk>0?1:0);
 c.save();c.globalAlpha=clamp((1.85-person.phase)/.16,0,1);c.translate(x,y);c.scale(scale,scale);
 // Legs and shoes remain visible in front of the counter.
 round(c,-18+gait,40,15,36,6,"#344761");round(c,4-gait,40,15,36,6,"#344761");
 round(c,-23+gait,70,24,10,5,"#2e2b39");round(c,0-gait,70,24,10,5,"#2e2b39");
 customer(c,0,0,person,1);
 if(person.hasOrder){
  // The same customer carries the actual takeaway bag and a cup away.
  round(c,-31,4,13,18,6,"#e5b38c");
  round(c,-56,9,36,39,5,"#e9b66f","#805a43",1.5);
  c.beginPath();c.arc(-38,9,9,Math.PI,0);c.strokeStyle="#805a43";c.lineWidth=2;c.stroke();
  circle(c,-38,27,7,"#fff2d4");label(c,"✓",-38,27,"900 12px system-ui","#337959");
  round(c,22,7,19,28,4,"#fff0d9","#825f55",1.5);round(c,20,5,23,6,2,"#825f55");round(c,25,15,13,8,3,"#bc895d");circle(c,22,23,5,"#e5b38c");
  if(person.phase<.72){round(c,-49,-82,98,22,11,"#e4fff0","#40976c",1);label(c,"ORDER SERVED",-0,-71,"800 11px system-ui","#24704c")}
 }
 c.restore();
}

// A warm original Lisbon café backdrop with the existing live customer queue.
const cafeArt=typeof window.Image==="function"?new window.Image():null;
if(cafeArt)cafeArt.src="/arcade-art/cafe-interior-v2.webp";
function illustratedCafe(c,m,thumbnail){
 if(!artReady(cafeArt))return false;
 c.save();
 const Hc=thumbnail?H:400;
 if(!thumbnail)c.scale(1,520/400);
 c.drawImage(cafeArt,0,0,W,Hc);
 const people=thumbnail?[{color:"#9cd8c5",hair:"#393645"},{color:"#e9b6bf",hair:"#79553f"},{color:"#9cc8ea",hair:"#333549"}]:(m?.customers||[]);
 const factor=Hc/400,clock=thumbnail||window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches?0:(typeof time==="number"?time:0);
 for(let i=people.length-1;i>=0;i--){
  const x=thumbnail?150+i*82:people[i].x,scale=(.93+(people.length-i)*.04)*factor,bob=Math.sin(clock*3+i*2.4)*2;
  c.save();c.translate(x+Math.sin(clock*2.1+i)*2.5,286*factor+bob);c.rotate(Math.sin(clock*1.5+i)*.026);
  customer(c,0,0,people[i],scale);c.restore();
 }
 if(!thumbnail)for(const person of m?.departures||[])departingCustomer(c,person);
 // Restore the foreground serving counter in front of the animated characters.
 const cut=.785;
 c.drawImage(cafeArt,0,cafeArt.naturalHeight*cut,cafeArt.naturalWidth,cafeArt.naturalHeight*(1-cut),0,Hc*cut,W,Hc*(1-cut));
 if(!thumbnail&&m){
  round(c,12,11,172,32,10,"#fff6e8e8","#b7734c",1);
  label(c,"SERVED "+m.served+"  ·  QUEUE "+people.length,98,27,"700 13px Arial","#67422d");
  if(m.serviceFlash>0){circle(c,660,300,34,"#95ffd485","#fff4d7",2);label(c,"+1",660,295,"800 24px Arial","#276b58")}
  if(m.steam>0){c.save();c.strokeStyle="#fffce1";c.lineWidth=2.5;c.globalAlpha=Math.min(1,m.steam/1.5);for(let i=0;i<3;i++){c.beginPath();c.moveTo(645+i*12,298);c.bezierCurveTo(630+i*12,277,669+i*12,270,645+i*12,250);c.stroke()}c.restore()}
 }
 c.restore();return true;
}
function cafeScene(c,m,thumbnail=false){if(illustratedCafe(c,m,thumbnail))return;gradient(c,"#fff0d6","#ddbb97");rect(c,0,0,W,75,"#714552");for(let i=0;i<16;i++){rect(c,i*58,0,29,62,"#ea796b");rect(c,i*58+29,0,29,62,"#fff0cf");circle(c,i*58+15,63,15,"#ea796b");circle(c,i*58+44,63,15,"#fff0cf")}
 rect(c,38,107,240,151,"#2b4d56");rect(c,47,116,222,133,"#1d3b42");label(c,"CAFÉ",158,145,"900 32px system-ui","#ffdb96");label(c,"CAFÉ • CHÁ",158,188,"700 20px system-ui","#f9e9c9");label(c,"PASTEL DE NATA",158,219,"700 16px system-ui","#d6e8ca");
 rect(c,621,90,216,183,"#416e85");rect(c,630,99,198,165,"#a7d7d8");rect(c,724,99,8,165,"#faf0d6");rect(c,630,177,198,8,"#faf0d6");poly(c,[[632,177],[680,128],[724,177]],"#86b3b5");poly(c,[[733,177],[785,131],[830,177]],"#8cb69f");
 for(let x=305;x<600;x+=29)for(let y=93;y<270;y+=28){rect(c,x,y,27,26,"#f0e4cf");poly(c,[[x+13,y+3],[x+24,y+13],[x+13,y+24],[x+2,y+13]],"#7fadc8");circle(c,x+13,y+13,5,"#eaf0e9")}
 let people=thumbnail?[{color:"#9cd8c5",hair:"#393645"},{color:"#e9b6bf",hair:"#79553f"},{color:"#9cc8ea",hair:"#333549"}]:m.customers;
 for(let i=people.length-1;i>=0;i--){let x=thumbnail?150+i*82:people[i].x,scale=.93+(people.length-i)*.04;customer(c,x,305,people[i],scale)}
 rect(c,0,348,W,172,"#517b8c");for(let j=0;j<4;j++)for(let i=0;i<18;i++){rect(c,i*50+1,358+j*42,47,40,"#f8efd8");poly(c,[[i*50+25,361+j*42],[i*50+45,378+j*42],[i*50+25,396+j*42],[i*50+5,378+j*42]],"#4089b0");circle(c,i*50+25,378+j*42,8,"#f8efd8")}
 rect(c,0,332,W,27,"#9b6652");rect(c,0,328,W,8,"#e2b886");cup(c,658,298,1.1);cup(c,760,298,.8);round(c,801,285,67,40,6,"#ddb981");for(let i=0;i<3;i++)circle(c,816+i*18,291,10,"#efae58","#b87b34",2);
 if(thumbnail){label(c,"OPEN",W/2,112,"900 25px system-ui","#78424e");return}
 for(const person of m.departures)departingCustomer(c,person);

 round(c,310,87,275,55,9,"#2c4658");label(c,"SERVED  "+m.served+"   ·   QUEUE  "+m.customers.length,447,115,"800 18px system-ui","#fff1d2");if(m.serviceFlash>0){circle(c,658,283,42,"#95ffd485","#fff4d7",2);label(c,"+1",658,269,"900 24px system-ui","#276b58")}if(m.steam>0){c.strokeStyle="#fffce1";c.lineWidth=3;c.globalAlpha=m.steam/1.5;for(let i=0;i<3;i++){c.beginPath();c.moveTo(645+i*12,288);c.bezierCurveTo(630+i*12,267,669+i*12,260,645+i*12,240);c.stroke()}c.globalAlpha=1}
}
function mazeScene(c,m,thumbnail=false){
 gradient(c,"#ffb052","#ffefb0");const fg=c.createRadialGradient(125,95,5,125,95,260);fg.addColorStop(0,"#fffdf2");fg.addColorStop(.45,"#ffe99199");fg.addColorStop(1,"#fff0");c.fillStyle=fg;c.fillRect(0,0,W,H);
 for(let i=0;i<44;i++){const x=(i*137+30)%W,y=(i*73+22)%H;circle(c,x,y,2+i%3,"#fff6d080")}
 const letters=["O","L","Á"];for(let i=0;i<3;i++){
  const x=235+i*220,y=H*.48+(i===1?-35:28),r=83;
  c.shadowColor="#704e2755";c.shadowOffsetY=10;c.shadowBlur=18;
  const g=c.createRadialGradient(x-28,y-38,5,x+12,y+14,102);g.addColorStop(0,"#c5fff4");g.addColorStop(.24,"#55dfd9");g.addColorStop(.68,"#02a4b6");g.addColorStop(1,"#087786");circle(c,x,y,r,g,"#02798d",3);
  c.shadowBlur=0;c.shadowOffsetY=0;c.save();c.translate(x-28,y-36);c.rotate(-.4);c.beginPath();c.ellipse(0,0,28,12,0,0,Math.PI*2);c.fillStyle="#ffffffb5";c.fill();c.restore();
  label(c,letters[i],x,y+4,"900 78px Arial","#fff");
 }
 if(thumbnail){label(c,"WORD BUILDER",W/2,76,"800 37px Arial","#74421f")}
}
function hangScene(c,m,thumb){
 gradient(c,"#112959","#193f75");
 const still=thumb||!!(typeof window!=="undefined"&&window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
 const t=thumb?2:still?0:(typeof time==="number"?time:0);
 const misses=thumb?3:clamp(m?.hang?.misses||0,0,6);
 const win=!thumb&&m?.hang?.won;
 c.save();
 for(const [x,y,r,color] of [[160,125,280,"#176edb99"],[670,250,330,"#9a53d458"],[460,460,350,"#26b9cb65"]]){
   const g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,color);g.addColorStop(1,"#0000");c.fillStyle=g;c.fillRect(0,0,W,H);
 }
 for(let i=0;i<52;i++){
   const x=25+(i*139)%850,y=18+(i*91)%445,pulse=.32+.55*(1+Math.sin(t*1.65+i*2))/2;
   c.globalAlpha=pulse;circle(c,x,y,1+(i%3)*.55,i%4===0?"#ffe6a4":"#bdeaff");
   if(i%9===0){c.strokeStyle="#eafaff";c.lineWidth=1.3;c.beginPath();c.moveTo(x-5,y);c.lineTo(x+5,y);c.moveTo(x,y-5);c.lineTo(x,y+5);c.stroke()}
 }
 c.globalAlpha=1;
 const stage=c.createLinearGradient(0,423,0,487);stage.addColorStop(0,"#9de6f0");stage.addColorStop(.17,"#297aa7");stage.addColorStop(1,"#173158");
 c.shadowColor="#31dfff80";c.shadowBlur=20;round(c,125,442,650,35,16,stage,"#97eaff",2);c.shadowBlur=0;
 const stroke=(points,color,width,glow=0)=>{c.beginPath();c.moveTo(points[0][0],points[0][1]);for(const [x,y] of points.slice(1))c.lineTo(x,y);c.strokeStyle=color;c.lineWidth=width;c.lineCap="round";c.lineJoin="round";c.shadowColor=color;c.shadowBlur=glow;c.stroke();c.shadowBlur=0};
 const stand=[[245,441],[245,104],[595,104]],brace=[[245,188],[329,104]];
 stroke(stand,"#071b39",27);stroke(brace,"#071b39",19);
 stroke(stand,"#9aecff",17,14);stroke(brace,"#9aecff",11,10);
 stroke([[241,432],[241,100],[590,100]],"#eefcff",3);
 stroke([[595,104],[595,148]],"#ffdf89",6,10);
 const fc=win?"#a7ffe1":"#ffe7a2";
 if(misses>=1){c.shadowColor=fc;c.shadowBlur=14;c.beginPath();c.arc(595,183,34,0,Math.PI*2);c.strokeStyle=fc;c.lineWidth=10;c.stroke();c.shadowBlur=0}
 if(misses>=2)stroke([[595,217],[595,323]],fc,10,11);
 if(misses>=3)stroke([[595,242],[532,289]],fc,10,11);
 if(misses>=4)stroke([[595,242],[658,289]],fc,10,11);
 if(misses>=5)stroke([[595,323],[548,397]],fc,10,11);
 if(misses>=6)stroke([[595,323],[642,397]],fc,10,11);
 for(let i=0;i<6;i++){const x=335+i*46,y=42;const active=i<6-misses;circle(c,x,y,13,active?"#ffc962":"#213a60",active?"#ffe9a4":"#5276a0",2);if(active)circle(c,x-4,y-5,3,"#fff4ce")}
 if(win){const elapsed=Math.max(0,(Date.now()-m.hang.celebrationAt)/1000),ease=still?1:Math.min(1,elapsed*2.6);
   for(let i=0;i<18;i++){const angle=i*Math.PI/9;const rad=55+ease*95;const x=595+Math.cos(angle)*rad,y=260+Math.sin(angle)*rad;const p=[];for(let j=0;j<10;j++){const a=j*Math.PI/5;const rr=j%2?3:8;p.push([x+Math.cos(a)*rr,y+Math.sin(a)*rr])}poly(c,p,["#ffda73","#b6fff0","#ffc2e6"][i%3])}
   round(c,299,330,300,65,15,"#075d78","#baffeb",2);label(c,"MUITO BEM!",449,362,"900 34px system-ui","#e2fff3");
 }
 c.restore();
}
const itemPhotoAtlas=typeof window.Image==="function"?new window.Image():null;if(itemPhotoAtlas)itemPhotoAtlas.src="/item-match-start.webp";
function matchScene(c,m,thumb){
 gradient(c,"#dbf5fa","#acd9ef");
 const size=196,gap=12,ox=(W-3*size-2*gap)/2,oy=(H-2*size-gap)/2;
 for(let i=0;i<6;i++){const x=ox+(i%3)*(size+gap),y=oy+Math.floor(i/3)*(size+gap);round(c,x-4,y-4,size+8,size+8,12,"#fffaf0","#ffffff",3);if(itemPhotoAtlas?.complete&&itemPhotoAtlas.naturalWidth){const sw=itemPhotoAtlas.naturalWidth/4,sh=itemPhotoAtlas.naturalHeight/4;c.drawImage(itemPhotoAtlas,(i%4)*sw,Math.floor(i/4)*sh,sw,sh,x,y,size,size)}}
}
function scrambleScene(c,m,thumb){gradient(c,"#ffd971","#faf3d9");label(c,"SCRAMBLE WORDS",W/2,62,"900 36px system-ui","#183d4d");const words=["C A S A","_ _ _","_ _ _ _ _ _"];words.forEach((w,i)=>{round(c,120+i*230,100,210,85,14,"#fff9e7","#dbb15b",3);label(c,w,225+i*230,152,"800 30px system-ui","#17485a")});["C","A","S","O","A","C"].forEach((w,i)=>{round(c,111+i*115,285,96,102,18,["#bd383f","#127c74","#1d76a7"][i%3],"#fff2ac",4);label(c,w,159+i*115,350,"900 56px system-ui","#fffceb")});}
const transportAtlas=typeof Image==="function"?new Image():null;if(transportAtlas)transportAtlas.src="/arcade-art/transport-atlas.webp";
const foodAtlas=typeof window.Image==="function"?new window.Image():null;
if(foodAtlas)foodAtlas.src="/arcade-art/food-everyday.webp";
function foodScene(c,m,thumb){
 c.fillStyle="#fce9cd";c.fillRect(0,0,W,H);
 for(let i=0;i<6;i++){const x=(i%3)*W/3,y=Math.floor(i/3)*H/2;
 if(foodAtlas?.complete&&foodAtlas.naturalWidth){const sw=foodAtlas.naturalWidth/3,sh=foodAtlas.naturalHeight/3;c.drawImage(foodAtlas,(i%3)*sw,Math.floor(i/3)*sh,sw,sh,x+6,y+6,W/3-12,H/2-12)}
 else{c.fillStyle=["#ffb85f","#f7d67d","#e6b65c","#eca25d","#becbd6","#bf8a65"][i];c.fillRect(x+6,y+6,W/3-12,H/2-12)}
 }
}
function dropScene(c,m,thumb){
 gradient(c,"#fff8de","#c8eaf1");
 const colors=["#39bd73","#f04951","#318ddd","#f8cd3e","#a56ce9","#f39a38"],names=["Verde","Vermelho","Azul","Amarelo","Roxo","Laranja"];
 const jewel=(x,y,r,color)=>{circle(c,x,y,r,color,"#fff8d7",3);c.globalAlpha=.65;circle(c,x-r*.25,y-r*.32,r*.3,"#fff");c.globalAlpha=1};
 jewel(W/2,67,37,colors[3]);
 for(let i=0;i<6;i++){const x=27+i*142,y=161,w=128,h=283;round(c,x+14,y,w-28,34,15,"#bccee0","#f7fcff",3);round(c,x,y+22,w,h-22,27,"#e6f5ffc8","#9bafc8",4);for(let j=0;j<(i%3)+1;j++)jewel(x+w/2+(j%2?17:-17),y+h-29-Math.floor(j/2)*38,22,colors[i]);round(c,x+10,y+49,12,100,6,"#ffffffc8");round(c,x,y+h+7,w,36,10,"#fffbec","#dbb660",2);label(c,names[i],x+w/2,y+h+30,"800 17px system-ui","#234b56")}
}
function renderScene(c,id,m,thumbnail=false){c.save();c.clearRect(0,0,W,H);if(id==="neon")neonScene(c,m,thumbnail);if(id==="piglet")village(c,m,thumbnail);if(id==="bubble")bubbleScene(c,m,thumbnail);if(id==="cafe")cafeScene(c,m,thumbnail);if(id==="maze")mazeScene(c,m,thumbnail);if(id==="hangman")scrambleScene(c,m,thumbnail);if(id==="match")matchScene(c,m,thumbnail);if(id==="food")foodScene(c,m,thumbnail);if(id==="calendar"){rect(c,0,0,W,H,"#ffe3a2");round(c,W*.04,H*.08,W*.92,H*.84,23,"#fff7de","#c9a05a",4);label(c,"DAYS OF THE WEEK",W/2,H*.20,"900 34px system-ui","#154e70");const names=["MONDAY","TUESDAY","WEDNESDAY"],pt=["segunda-feira","","quarta-feira"];names.forEach((d,i)=>{const x=W*.085+i*W*.28;round(c,x,H*.31,W*.26,H*.33,12,"#fff9e9","#8ba6ae",2);round(c,x,H*.31,W*.26,H*.10,10,"#154e70");label(c,d,x+W*.13,H*.365,"800 22px system-ui","#fff7e0");round(c,x+W*.015,H*.435,W*.23,H*.17,8,i===1?"#fff1ad":"#c9f1de",i===1?"#bd861d":"#269b84",3);if(pt[i])label(c,pt[i],x+W*.13,H*.52,"700 22px system-ui","#164d48")});round(c,W*.34,H*.72,W*.32,H*.12,12,"#175575","#0b405f",3);label(c,"terça-feira",W/2,H*.78,"800 26px system-ui","#fff9df")}if(id==="transport"){rect(c,0,0,W,H,"#fcf7e9");if(transportAtlas?.complete&&transportAtlas.naturalWidth){const w=transportAtlas.naturalWidth,h=transportAtlas.naturalHeight;c.drawImage(transportAtlas,0,0,w,h*2/3,0,0,W,H)}}if(id==="drop")dropScene(c,m,thumbnail);if(m&&!thumbnail){for(let p of m.particles){c.globalAlpha=clamp(p.life/.6,0,1);rect(c,p.x,p.y,p.size,p.size,p.color)}c.globalAlpha=1;if(m.pressure>75){c.strokeStyle="#ff618373";c.lineWidth=9;c.strokeRect(4,4,W-8,H-8)}if(m.flash){rect(c,0,0,W,H,"rgba(255,85,133,"+(m.flash*.26)+")")}}c.restore()}
function drawThumbnail(cv,id){const c=cv.getContext("2d");c.save();c.setTransform(cv.width/W,0,0,cv.height/H,0,0);renderScene(c,id,null,true);c.restore()}
function hero(cv){let c=cv.getContext("2d");c.clearRect(0,0,cv.width,cv.height);let g=c.createRadialGradient(300,150,8,300,150,280);g.addColorStop(0,"#404b8e75");g.addColorStop(1,"#0000");c.fillStyle=g;c.fillRect(0,0,580,330);for(let i=0;i<65;i++)circle(c,(i*59)%580,(i*97)%330,1+(i%3)*.35,i%4===0?"#7dffd8":"#c2c8f78c");
 // A central arcade cabinet and original piglet, bubble and ship.
 c.save();c.translate(288,132);c.rotate(-.07);round(c,-103,-102,206,213,21,"#263c68","#6e82b0",3);round(c,-81,-81,162,126,11,"#0a142c","#78efd5",3);let g2=c.createLinearGradient(0,-78,0,44);g2.addColorStop(0,"#1e2356");g2.addColorStop(1,"#162c4b");round(c,-76,-76,152,116,6,g2);c.save();c.translate(-62,-63);fishGraphic(c,0,52,26);c.translate(72,10);fishGraphic(c,1,52,26);c.translate(-37,43);fishGraphic(c,2,52,26);c.restore();round(c,-78,60,156,36,8,"#182d47");circle(c,-49,77,12,"#233a55","#799bbd",1.5);rect(c,-51,60,4,20,"#eee");circle(c,-49,60,6,"#f86290");circle(c,35,78,7,"#52ffd1");circle(c,55,78,7,"#fdce75");c.restore();
 pigSprite(c,99,250,2,2,0);bubble(c,470,117,41,"#c489ff",null);bubble(c,515,191,31,"#6fe0d0",null);bubble(c,435,209,24,"#ff98bd",null);label(c,"Olá!",480,58,"900 28px system-ui","#defff9");label(c,"Bom dia!",105,310,"900 19px system-ui","#ffe0c7");
}

if(transportAtlas)transportAtlas.addEventListener("load",()=>window.PortulgizaHomeArt?.(document));if(itemPhotoAtlas)itemPhotoAtlas.addEventListener("load",()=>window.PortulgizaHomeArt?.(document));if(foodAtlas)foodAtlas.addEventListener("load",()=>window.PortulgizaHomeArt?.(document));if(fishAtlas)fishAtlas.addEventListener("load",()=>window.PortulgizaHomeArt?.(document));if(cafeArt)cafeArt.addEventListener("load",()=>window.PortulgizaHomeArt?.(document));if(catAtlas)catAtlas.addEventListener("load",()=>window.PortulgizaHomeArt?.(document));
window.PortulgizaHomeArt=(root)=>{const banner=root.querySelector("[data-arcade-art='hero']");if(banner)hero(banner);for(const cv of root.querySelectorAll("canvas[data-arcade-art]:not([data-arcade-art='hero'])"))drawThumbnail(cv,cv.dataset.arcadeArt);};
})();

