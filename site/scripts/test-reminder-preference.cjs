const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { stripTypeScriptTypes } = require("node:module");
const code = stripTypeScriptTypes(readFileSync(__dirname + "/../app/api/subscriber/reminders/route.ts","utf8"), { mode: "transform" }).replace(/^import .*;\n/gm, "").replace(/export\s+(?=async function)/g, "");
const origin = "https://preview.example.test";
let owner = { id: "synthetic-owner", email_confirmed_at: "2026-12-24T00:00:00Z" };
let row = { user_id: "synthetic-owner", daily_reminder_opt_in: false, reminder_consent_at: null, trial_started_at: "original", trial_ends_at: "original-end" };
let updates = 0, dbUnavailable = false;
const NextResponse = { json: (body,opts) => ({ body,status:opts.status,headers:opts.headers }) };
function query() {
  let values = null, id = null;
  return {
    update(input) { values = input; return this; },
    select() { return this; },
    eq(field,value) { assert.equal(field,"user_id"); id = value; return this; },
    async maybeSingle() {
      if (dbUnavailable) return {data:null,error:{message:"test failure"}};
      if (!row || row.user_id !== id) return {data:null,error:null};
      if (values) {
        assert.deepEqual(Object.keys(values).sort(),["daily_reminder_opt_in","reminder_channel","reminder_consent_at","updated_at"].sort());
        row = { ...row, ...values }; updates++;
      }
      return {data:{daily_reminder_opt_in:row.daily_reminder_opt_in},error:null};
    }
  };
}
const {GET,PUT} = new Function("NextResponse","isSupabaseConfigured","createClient","createAdminClient","process",code+"\nreturn {GET,PUT};")(
  NextResponse,()=>true,async()=>({auth:{getUser:async()=>({data:{user:owner}})},from:()=>query()}),()=>({from:()=>query()}),{env:{SUPABASE_SECRET_KEY:"test-only"}}
);
function req(body,options={}) {
  const headers = new Headers({origin,"sec-fetch-site":"same-origin","content-type":"application/json",...options});
  return {headers,nextUrl:new URL(origin+"/api/subscriber/reminders"),json:async()=>body};
}
(async()=>{
  assert.equal((await GET()).body.optedIn,false);
  assert.deepEqual((await PUT(req({optedIn:true}))).body,{saved:true,optedIn:true});
  assert.ok(row.reminder_consent_at);
  assert.equal((await GET()).body.optedIn,true);
  assert.deepEqual((await PUT(req({optedIn:false}))).body,{saved:true,optedIn:false});
  assert.equal((await GET()).body.optedIn,false);assert.equal(row.reminder_consent_at,null);
  assert.equal(row.trial_started_at,"original");assert.equal(row.trial_ends_at,"original-end");
  assert.equal((await PUT(req({optedIn:"yes"}))).status,400);
  assert.equal((await PUT(req({}))).status,400);
  assert.equal((await PUT(req({optedIn:true},{"origin":"https://malicious.example","sec-fetch-site":"cross-site"}))).status,403);
  assert.equal((await PUT(req({optedIn:true},{"content-type":"text/plain"}))).status,400);
  assert.equal(updates,2);
  const savedOwner=owner;owner=null;assert.equal((await GET()).status,401);assert.equal((await PUT(req({optedIn:true}))).status,401);
  owner={...savedOwner,id:"different-user"};assert.equal((await PUT(req({optedIn:true,user_id:"synthetic-owner"}))).status,503);assert.equal(updates,2);
  owner=savedOwner;dbUnavailable=true;assert.equal((await PUT(req({optedIn:true}))).status,503);assert.equal(updates,2);
  dbUnavailable=false;assert.equal((await GET()).body.optedIn,false);
  console.log("PASS: Preference read, opt in, opt out, persistence, consent timestamp, unchanged trial dates, malformed input, cross-site protection, verified authentication, ownership and failed writes.");
})().catch(error=>{console.error(error);process.exitCode=1});
