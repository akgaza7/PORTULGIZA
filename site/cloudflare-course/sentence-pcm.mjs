// Match complete words only. Prefer the fewest same-speaker recordings and
// keep phrase breaks. Never drop a word or use a different person's recording.
export const norm = s => s.normalize("NFC").toLocaleLowerCase("pt-PT").trim()
  .replace(/[.!?…,;:]+$/u,"").replace(/\s+/g," ");

export function plan(text, lookup) {
  const tokens=norm(text).split(" ");
  const best=Array(tokens.length+1).fill(null);
  best[tokens.length]=[];
  for(let i=tokens.length-1;i>=0;i--) {
    for(let j=tokens.length;j>i;j--) {
      if(!best[j] || (best[i] && best[i].length<=1+best[j].length)) continue;
      const url=lookup(norm(tokens.slice(i,j).join(" ")));
      if(url) best[i]=[{url,pause:/[,;:]$/u.test(tokens[j-1])?160:45},...best[j]];
    }
  }
  return best[0];
}

const rate=24000;
const ms=t=>Math.round(rate*t/1000);
export function trim(pcm) {
  const samples=new Int16Array(pcm.buffer,pcm.byteOffset,pcm.byteLength/2);
  let a=0,b=samples.length;
  while(a<b && Math.abs(samples[a])<110) a++;
  while(b>a && Math.abs(samples[b-1])<110) b--;
  if(b-a<ms(50)) throw Error("Silent source clip");
  a=Math.max(0,a-ms(30)); b=Math.min(samples.length,b+ms(35));
  const result=Buffer.alloc(2*(b-a));
  let peak=0;
  for(let k=a;k<b;k++)peak=Math.max(peak,Math.abs(samples[k]));
  const gain=Math.min(1.4,26000/peak);
  for(let k=a;k<b;k++) {
    const fade=Math.min(1,(k-a)/ms(8),(b-k-1)/ms(8));
    result.writeInt16LE(Math.round(samples[k]*gain*fade),2*(k-a));
  }
  return result;
}

export function sentence(parts, decode) {
  const chunks=[];
  for(const [i,part] of parts.entries()){
    if(i) chunks.push(Buffer.alloc(2*ms(parts[i-1].pause)));
    chunks.push(decode(part.url));
  }
  const size=chunks.reduce((n,c)=>n+c.length,0);
  const header=Buffer.alloc(44);
  header.write("RIFF");header.writeUInt32LE(36+size,4);
  header.write("WAVEfmt ",8);header.writeUInt32LE(16,16);
  header.writeUInt16LE(1,20);header.writeUInt16LE(1,22);
  header.writeUInt32LE(rate,24);header.writeUInt32LE(rate*2,28);
  header.writeUInt16LE(2,32);header.writeUInt16LE(16,34);
  header.write("data",36);header.writeUInt32LE(size,40);
  return Buffer.concat([header,...chunks]);
}
