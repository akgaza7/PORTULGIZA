import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { readSavedProgression } from "@/lib/saved-learning-progress";
import { isVerifiedTrialAdmin } from "@/lib/trial-admin";
import type { AppProgress } from "@/lib/storage";

const headers = { "Cache-Control": "private, no-store, max-age=0" };
function json(value: unknown, status=200) { return NextResponse.json(value, {status,headers}); }
function unauthorised() { return json({ error: "Unauthorised" },401); }

export async function GET() {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SECRET_KEY) return json({error:"Learning service temporarily unavailable."},503);
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return unauthorised();
    const admin = createAdminClient();
    const [progressResult, subscriberResult, retentionResult] = await Promise.all([
      supabase.from("learning_progress").select("progress,mastery_score,updated_at").eq("user_id", user.id).maybeSingle(),
      supabase.from("subscribers").select("subscription_status,trial_ends_at").eq("user_id", user.id).maybeSingle(),
      admin.from("progress_retention").select("last_purged_at").eq("user_id",user.id).maybeSingle()
    ]);
    if (progressResult.error || subscriberResult.error || retentionResult.error)
      return json({error:"Progress could not be loaded."},503);
    let higher_access={smooth:false,sturdy:false};
    if(subscriberResult.data?.subscription_status==="active"){
      try{higher_access=(await readSavedProgression(supabase,user.id,true,(progressResult.data?.progress??null) as Partial<AppProgress>|null)).unlocked;}catch{ /* Keep saved Study progress available while Games results are temporarily unavailable. */ }
    }
    return json({
      higher_access,
      owner_access:isVerifiedTrialAdmin(user),
      ...(progressResult.data ?? {progress:null,mastery_score:0,updated_at:null}),
      account_id:user.id,
      progress_purged_at:retentionResult.data?.last_purged_at ?? null,
      subscription_status:subscriberResult.data?.subscription_status ?? null,
      trial_ends_at:subscriberResult.data?.trial_ends_at ?? null
    });
  } catch { return json({error:"Progress could not be loaded."},503); }
}

export async function PUT(request: NextRequest) {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SECRET_KEY) return json({error:"Learning service temporarily unavailable."},503);
  try {
    const supabase=await createClient();
    const {data:{user}}=await supabase.auth.getUser();
    if(!user)return unauthorised();
    const raw=await request.text();
    if(raw.length>100000)return json({error:"Progress data is too large."},413);
    const body=JSON.parse(raw) as {progress?:unknown;masteryScore?:unknown;purgedAt?:unknown};
    if(!body || !body.progress || typeof body.progress!=="object" || Array.isArray(body.progress)
       || (body.purgedAt!==null && (typeof body.purgedAt!=="string" || !Number.isFinite(Date.parse(body.purgedAt)))))
      return json({error:"Invalid progress data."},400);
    const masteryScore=Math.max(0,Math.min(100,Math.round(Number(body.masteryScore)||0)));
    const {data:saved,error}=await createAdminClient().rpc("save_portulgiza_lesson_progress",{
      p_user_id:user.id,p_progress:body.progress,p_mastery_score:masteryScore,p_purged_at:body.purgedAt
    });
    if(error)return json({error:"Progress could not be saved."},503);
    if(saved!==true)return json({error:"Learning access has expired or your progress has been reset. Reload to continue."},409);
    let higher_access={smooth:false,sturdy:false};
    const {data:subscriber}=await supabase.from("subscribers").select("subscription_status").eq("user_id",user.id).maybeSingle();
    if(subscriber?.subscription_status==="active"){
      try{higher_access=(await readSavedProgression(supabase,user.id,true)).unlocked;}catch{return json({saved:true});}
    }
    return json({saved:true,higher_access});
  } catch(error) { return json({error:error instanceof SyntaxError?"Invalid progress data.":"Progress could not be saved."},error instanceof SyntaxError?400:503); }
}
