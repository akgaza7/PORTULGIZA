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
function drawShip(c,x,y,scale=1,flame=1){c.save();c.translate(x,y);c.scale(scale,scale);c.shadowColor="#42ffdb";c.shadowBlur=20;poly(c,[[-25,15],[-25,-3],[-12,-9],[-6,-18],[0,-32],[6,-18],[12,-9],[25,-3],[25,15],[12,11],[7,22],[-7,22],[-12,11]],"#284665","#7bffe7",2.4);c.shadowBlur=0;poly(c,[[-19,10],[-19,0],[-7,-9],[-7,12]],"#6eb9ec");poly(c,[[19,10],[19,0],[7,-9],[7,12]],"#6eb9ec");poly(c,[[-6,-13],[0,-24],[6,-13],[6,-2],[-6,-2]],"#d0fffb");rect(c,-4,11,8,7,"#fff");rect(c,-24,12,4,5,"#ff8abf");rect(c,20,12,4,5,"#ff8abf");c.shadowColor="#52fdef";c.shadowBlur=13;poly(c,[[-7,22],[0,39+flame*8],[7,22]],"#49e7ef");poly(c,[[-3,22],[0,35+flame*3],[3,22]],"#f7ffff");c.restore()}
function drawDrone(c,x,y,r,color="#ff77c4",hp=1){c.save();c.translate(x,y);c.shadowColor=color;c.shadowBlur=14;poly(c,[[-r,-r*.45],[-r*.58,-r*.45],[-r*.58,-r*.83],[r*.58,-r*.83],[r*.58,-r*.45],[r,-r*.45],[r,r*.65],[r*.48,r*.65],[r*.48,r*.25],[-r*.48,r*.25],[-r*.48,r*.65],[-r,r*.65]],"#43244e",color,2.5);c.shadowBlur=0;rect(c,-r*.44,-r*.35,r*.28,r*.26,"#fff1fb");rect(c,r*.16,-r*.35,r*.28,r*.26,"#fff1fb");rect(c,-4,0,8,6,color);if(hp>1)rect(c,-r,-r-8,r*2,3,color);c.restore()}
function neonScene(c,m,thumbnail=false){gradient(c,"#060b21","#191838");let g=c.createRadialGradient(W*.65,H*.28,1,W*.65,H*.28,W*.55);g.addColorStop(0,"#7c3be344");g.addColorStop(1,"#0000");c.fillStyle=g;c.fillRect(0,0,W,H);
 for(const s of stars)rect(c,s.x,(s.y+(m?.elapsed||0)*s.speed)%H,s.size,s.size,s.size>1.5?"#81fff2":"#99b4ed");
 c.strokeStyle="#5662cd44";c.lineWidth=1;for(let x=-8;x<=8;x++){c.beginPath();c.moveTo(W/2+x*9,H*.58);c.lineTo(W/2+x*W*.15,H);c.stroke()}for(let i=0;i<8;i++){const y=H*.58+H*.42*Math.pow(i/7,2.5);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
 rect(c,0,H-6,W,2,"#6286db");
 if(thumbnail){for(let i=0;i<5;i++)drawDrone(c,155+i*145,117+(i%2)*42,31,i%2?"#b9a0ff":"#ff70c9");for(let i=0;i<4;i++)drawDrone(c,226+i*145,235,24,"#ffa971");drawShip(c,W*.48,H*.79,2.3,.9);for(let k=0;k<3;k++){c.shadowColor="#72ffe0";c.shadowBlur=16;rect(c,W*.48-4,320-k*34,8,22,"#8fffe6");c.shadowBlur=0;}return}
 for(const e of m.enemies)drawDrone(c,e.x,e.y,e.r,e.color,e.hp);for(const b of m.shots){c.shadowColor="#55ffd7";c.shadowBlur=12;rect(c,b.x-2,b.y-14,4,20,"#aeffeb");c.shadowBlur=0}for(const b of m.bolts){c.shadowColor="#ff72a3";c.shadowBlur=12;rect(c,b.x-3,b.y-6,6,14,"#ff7baa");c.shadowBlur=0}if(!m.inv||Math.floor(m.inv*7)%2===0)drawShip(c,m.ship.x,m.ship.y,1,.7+Math.sin(time*14)*.5);if(m.ring>0){c.beginPath();c.arc(m.ship.x,m.ship.y,(.85-m.ring)*1200+8,0,Math.PI*2);c.strokeStyle="#bf8aff";c.globalAlpha=clamp(m.ring,0,1);c.lineWidth=9;c.shadowColor="#a64fff";c.shadowBlur=18;c.stroke();c.globalAlpha=1;c.shadowBlur=0}}
function pigSprite(c,x,y,scale=1,run=0,shield=0){c.save();c.translate(x,y);c.scale(scale,scale);if(shield){circle(c,0,-28,52,"#8ffce82b","#c0ffe9",3)}
 // Body, snout, ears and little boots.
 round(c,-32,-43,51,34,13,"#ffa4c0","#75405b",2);round(c,-12,-53,48,41,13,"#ffc5d2","#75405b",2);poly(c,[[-7,-47],[-11,-65],[5,-54]],"#f893b5","#75405b",2);poly(c,[[19,-48],[27,-64],[31,-45]],"#f893b5","#75405b",2);round(c,23,-35,20,17,6,"#f79db7","#934764",2);circle(c,30,-27,2,"#92506a");circle(c,38,-27,2,"#92506a");circle(c,16,-38,3.7,"#27233b");circle(c,17,-39,1.2,"#fff");rect(c,-20,-24,27,10,"#39669a");rect(c,-20,-30,6,24,"#4494c5");rect(c,-2,-30,6,24,"#4494c5");circle(c,-14,-22,2.5,"#ffcf72");let step=Math.sin(run*10)*6;round(c,-23,-10+step,15,10,3,"#75445d");round(c,2,-10-step,15,10,3,"#75445d");c.beginPath();c.moveTo(-32,-28);c.bezierCurveTo(-49,-20,-50,-49,-37,-39);c.strokeStyle="#f6a8be";c.lineWidth=6;c.stroke();c.restore()}
function village(c,m,thumbnail=false){gradient(c,"#77b8ed","#ffd6ad");circle(c,700,75,51,"#fff0bf");let road=m?.road||0;for(let i=-1;i<6;i++){let x=(i*230-(road*.11)%230);poly(c,[[x-20,300],[x+100,130],[x+230,300]],i%2?"#85b4ac":"#7fa7b7")}for(let i=-1;i<8;i++){let x=i*157-(road*.25)%157,y=223+(i%2)*20;let color=pickFixed(i,["#f9f0d8","#f5e3cf","#f2d7bb"]);rect(c,x,y,125,146,color);poly(c,[[x-8,y+5],[x+61,y-49],[x+134,y+5]],"#a94c52");rect(c,x+16,y+35,26,37,"#427bab");rect(c,x+19,y+38,20,30,"#a4dbe4");rect(c,x+81,y+34,26,37,"#427bab");rect(c,x+84,y+37,20,30,"#b0d3d8");rect(c,x+50,y+80,28,65,"#7b9c89");rect(c,x,y+126,125,12,"#3d80b0");for(let k=0;k<8;k++)rect(c,x+k*16,y+129,8,6,"#ecf5ee")}
 rect(c,0,365,W,155,"#d7b495");rect(c,0,365,W,9,"#bd9678");for(let j=0;j<4;j++)for(let i=-1;i<13;i++){let x=i*77-(road%(77))+(j%2)*39,y=385+j*39;round(c,x,y,70,31,3,j%2?"#e9caa9":"#d5af8f");}rect(c,0,499,W,21,"#b48870");
 if(thumbnail){pigSprite(c,190,405,2.25,4,0);for(const [i,word] of [["NOVE","(NINE)"],["DOIS","(TWO)"],["CINCO","(FIVE)"],["DEZ","(TEN)"]].entries()){const x=35+i*216;round(c,x,108,182,95,14,"#88ccee","#10182a",3);label(c,word[0],x+91,140,"900 31px Arial","#10182a");round(c,x+14,157,154,36,6,"#999933");label(c,word[1],x+91,175,"800 22px Arial","#10182a")}label(c,"LISTEN AND MATCH",W/2,55,"900 34px Arial","#10182a");return}

}
function pickFixed(i,arr){return arr[((i%arr.length)+arr.length)%arr.length]}
const BUBBLE_COLORS=["#13bff4","#ff5291","#ffbe21"],BUBBLE_RADIUS=30,BUBBLE_ORIGIN={x:W/2,y:465};
function bubble(c,x,y,r,color,num=null,glow=true){c.save();if(glow){c.shadowColor=color;c.shadowBlur=14}let g=c.createRadialGradient(x-r*.3,y-r*.4,3,x,y,r);g.addColorStop(0,"#fefeffb5");g.addColorStop(.35,color);g.addColorStop(1,"#27244a");circle(c,x,y,r,g,color,2);c.shadowBlur=0;circle(c,x-r*.32,y-r*.4,Math.max(3,r*.14),"#ffffff8f");if(num!==null){circle(c,x,y+1,r*.49,"#11182cdb");label(c,String(num),x,y+2,"900 "+(r*.66)+"px Arial, sans-serif","#fff")}c.restore()}
function glossyBubble(c,x,y,r,index){
 const palettes=[["#ecfdff","#7feaff","#13bff4","#0875bd","#c4f7ff"],["#fff3fb","#ffaed8","#ff5291","#b91d67","#ffe2f2"],["#fffde1","#ffe78b","#ffbe21","#d36d06","#fff5bd"]];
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
 gradient(c,"#afe8ff","#ffefc5");const wash=c.createRadialGradient(W*.51,H*.32,30,W*.51,H*.32,W*.65);wash.addColorStop(0,"#f9f1ff");wash.addColorStop(.70,"#cfe8ff88");wash.addColorStop(1,"#ffffff00");c.fillStyle=wash;c.fillRect(0,0,W,H);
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
function cafeScene(c,m,thumbnail=false){gradient(c,"#fff0d6","#ddbb97");rect(c,0,0,W,75,"#714552");for(let i=0;i<16;i++){rect(c,i*58,0,29,62,"#ea796b");rect(c,i*58+29,0,29,62,"#fff0cf");circle(c,i*58+15,63,15,"#ea796b");circle(c,i*58+44,63,15,"#fff0cf")}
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
 gradient(c,"#10243b","#173e53");
 label(c,"WORD BUILDER",450,72,"900 40px system-ui","#d1edf7");
 const letters=["F","É","C","A"];
 for(let i=0;i<4;i++){const x=210+i*126;round(c,x,158,104,100,13,"#88ccee","#d7eeff",3);label(c,letters[i],x+52,208,"900 48px system-ui","#10182a")}
 for(let i=0;i<4;i++){const x=210+i*126;round(c,x,314,104,100,13,"#233850","#7795ac",2);label(c,"—",x+52,364,"900 38px system-ui","#a9bbcf")}
 label(c,"LISTEN  ·  BUILD  ·  LEARN",450,477,"900 27px system-ui","#cbe6de")
}
function hangScene(c,m,thumb){
 gradient(c,"#1e1735","#3b2848");
 label(c,"HANGMAN",450,57,"900 36px system-ui","#ffdc7c");
 const misses=thumb?6:clamp(m?.hang?.misses||0,0,6);
 const figureColor="#fff0ba";
 const stroke=(points,color,width)=>{
  c.beginPath();c.moveTo(points[0][0],points[0][1]);
  for(const [x,y] of points.slice(1))c.lineTo(x,y);
  c.strokeStyle=color;c.lineWidth=width;c.lineCap="round";c.lineJoin="round";c.stroke();
 };
 c.save();
 // The stand stays visible; each missed letter adds exactly one part.
 stroke([[90,453],[565,453]],"#ac8c88",13);
 stroke([[177,453],[177,111],[485,111]],"#ac8c88",14);
 stroke([[177,187],[256,111]],"#ac8c88",10);
 stroke([[485,111],[485,150]],"#d1bda4",7);
 c.shadowBlur=14;c.shadowColor="#ffdc7c55";
 if(misses>=1){c.beginPath();c.arc(485,184,34,0,Math.PI*2);c.strokeStyle=figureColor;c.lineWidth=10;c.stroke()}
 if(misses>=2)stroke([[485,218],[485,329]],figureColor,10);
 if(misses>=3)stroke([[485,247],[423,294]],figureColor,10);
 if(misses>=4)stroke([[485,247],[547,294]],figureColor,10);
 if(misses>=5)stroke([[485,329],[438,401]],figureColor,10);
 if(misses>=6)stroke([[485,329],[532,401]],figureColor,10);
 c.restore();
 if(thumb){
  label(c,"GUESS THE",729,225,"900 27px system-ui","#fff0ba");
  label(c,"MISSING WORD",729,259,"900 27px system-ui","#fff0ba");
 }else if(m?.hang?.won){
  // Cheerful original Portulgiza Piglet pops up beside the stick figure only for a correct word.
  const elapsed=Math.max(0,(Date.now()-m.hang.celebrationAt)/1000);
  const lift=Math.min(1,elapsed*3.4),ease=1-Math.pow(1-lift,3);
  const bounce=Math.sin(Math.min(1,elapsed*2.5)*Math.PI)*13;
  c.save();
  for(let i=0;i<12;i++){const angle=i*Math.PI/6,rad=65+ease*39;circle(c,725+Math.cos(angle)*rad,240+Math.sin(angle)*rad,4+(i%3),["#ffdc7c","#a2f6d3","#ffaacf"][i%3])}
  pigSprite(c,725,340+(1-ease)*34-bounce,1.35+ease*.85,0,0);
  label(c,"MUITO BEM!",725,385,"900 28px system-ui","#a2f6d3");c.restore();
 }
}
function matchScene(c,m,thumb){
 gradient(c,"#081c35","#23386a");label(c,"MATCH THE ITEM",450,42,"900 34px system-ui","#9acbff");
 label(c,"CAFÉ",450,82,"900 29px system-ui","#f3e7a8");
 const symbols=["☕","🍞","🧀","🥛","🐟","🍚"];
 for(let i=0;i<6;i++){const x=160+(i%3)*195,y=105+Math.floor(i/3)*177;round(c,x,y,170,157,14,"#f4eee2","#9acbff",3);label(c,symbols[i],x+85,y+104,"80px Arial","#142139")}
}
function renderScene(c,id,m,thumbnail=false){c.save();c.clearRect(0,0,W,H);if(id==="neon")neonScene(c,m,thumbnail);if(id==="piglet")village(c,m,thumbnail);if(id==="bubble")bubbleScene(c,m,thumbnail);if(id==="cafe")cafeScene(c,m,thumbnail);if(id==="maze")mazeScene(c,m,thumbnail);if(id==="hangman")hangScene(c,m,thumbnail);if(id==="match")matchScene(c,m,thumbnail);if(m&&!thumbnail){for(let p of m.particles){c.globalAlpha=clamp(p.life/.6,0,1);rect(c,p.x,p.y,p.size,p.size,p.color)}c.globalAlpha=1;if(m.pressure>75){c.strokeStyle="#ff618373";c.lineWidth=9;c.strokeRect(4,4,W-8,H-8)}if(m.flash){rect(c,0,0,W,H,"rgba(255,85,133,"+(m.flash*.26)+")")}}c.restore()}
function drawThumbnail(cv,id){const c=cv.getContext("2d");c.save();c.setTransform(cv.width/W,0,0,cv.height/H,0,0);renderScene(c,id,null,true);c.restore()}
function hero(cv){let c=cv.getContext("2d");c.clearRect(0,0,cv.width,cv.height);let g=c.createRadialGradient(300,150,8,300,150,280);g.addColorStop(0,"#404b8e75");g.addColorStop(1,"#0000");c.fillStyle=g;c.fillRect(0,0,580,330);for(let i=0;i<65;i++)circle(c,(i*59)%580,(i*97)%330,1+(i%3)*.35,i%4===0?"#7dffd8":"#c2c8f78c");
 // A central arcade cabinet and original piglet, bubble and ship.
 c.save();c.translate(288,132);c.rotate(-.07);round(c,-103,-102,206,213,21,"#263c68","#6e82b0",3);round(c,-81,-81,162,126,11,"#0a142c","#78efd5",3);let g2=c.createLinearGradient(0,-78,0,44);g2.addColorStop(0,"#1e2356");g2.addColorStop(1,"#162c4b");round(c,-76,-76,152,116,6,g2);drawDrone(c,-47,-53,13,"#fb8aba");drawDrone(c,0,-57,13,"#b8a0ff");drawDrone(c,47,-50,13,"#ffcf83");drawShip(c,0,16,.8,0);round(c,-78,60,156,36,8,"#182d47");circle(c,-49,77,12,"#233a55","#799bbd",1.5);rect(c,-51,60,4,20,"#eee");circle(c,-49,60,6,"#f86290");circle(c,35,78,7,"#52ffd1");circle(c,55,78,7,"#fdce75");c.restore();
 pigSprite(c,99,250,2,2,0);bubble(c,470,117,41,"#c489ff",null);bubble(c,515,191,31,"#6fe0d0",null);bubble(c,435,209,24,"#ff98bd",null);label(c,"Olá!",480,58,"900 28px system-ui","#defff9");label(c,"Bom dia!",105,310,"900 19px system-ui","#ffe0c7");
}

window.PortulgizaHomeArt=(root)=>{const banner=root.querySelector("[data-arcade-art='hero']");if(banner)hero(banner);for(const cv of root.querySelectorAll("canvas[data-arcade-art]:not([data-arcade-art='hero'])"))drawThumbnail(cv,cv.dataset.arcadeArt);};
})();

