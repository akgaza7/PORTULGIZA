const assert = require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {stripTypeScriptTypes}=require('node:module');
let code=stripTypeScriptTypes(readFileSync(__dirname+'/../app/auth/confirm/route.ts','utf8'),{mode:'transform'}).replace(/^import .*;\n/gm,'').replace(/export\s+(?=async function)/g,'');
class NextResponse {
  constructor(body,opts) {this.body=body;this.status=opts.status;this.headers=new Headers(opts.headers)}
  static redirect(url,status){return {status,location:url.pathname+url.search,headers:new Headers()}}
}
let calls=0;const origin='https://portulgiza-git-arcade-levels-voice-portulgiza.vercel.app';
const {POST,GET}=new Function('NextResponse','isSupabaseConfigured','createClient','createAdminClient','process',code+';return {POST,GET};')(
  NextResponse,()=>true,async()=>({auth:{verifyOtp:async()=>{calls++;return {data:{user:null},error:{message:'test invalid code'}}}}}),()=>{throw Error('No account mutation expected')},{env:{SUPABASE_SECRET_KEY:'test'}}
);
function req(o,s){const headers=new Headers();if(o!==undefined)headers.set('origin',o);if(s!==undefined)headers.set('sec-fetch-site',s);
 return {headers,nextUrl:new URL(origin+'/auth/confirm'),formData:async()=>{const f=new FormData();f.set('email','synthetic@example.invalid');f.set('token','123456');return f;}};}
(async()=>{
 const accepted=[[origin,'same-origin'],['null','same-origin'],[undefined,'same-origin'],[origin,undefined]];
 for (const [o,s] of accepted){const before=calls;const res=await POST(req(o,s));assert.equal(res.status,303);assert.equal(res.location,'/verify-email?error=invalid');assert.equal(calls,before+1)}
 const rejected=[['https://evil.example','cross-site'],['null','cross-site'],['null',undefined],[undefined,undefined],[origin,'same-site'],[origin,'cross-site'],['https://evil.example','same-origin'],[undefined,'none']];
 for(const [o,s] of rejected){const before=calls;const res=await POST(req(o,s));assert.equal(res.status,403);assert.equal(calls,before)}
 const r=await GET({nextUrl:new URL(origin+'/auth/confirm?token_hash='+ 'a'.repeat(64))});assert.equal(r.status,303);assert.ok(r.location.startsWith('/verify-email?token_hash='));assert.equal(calls,4);
 console.log('PASS: 4 legitimate POST cases reach verification, 8 unsafe cases denied, scanner GET does not consume token.');
})().catch(e=>{console.error(e);process.exitCode=1});
