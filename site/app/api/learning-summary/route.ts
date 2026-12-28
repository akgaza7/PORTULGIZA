import { NextResponse } from "next/server";
import { getTrialAccess } from "@/lib/trial-access";
import { createClient } from "@/lib/supabase/server";
import { combineArcadeMetrics, type LearningSummary } from "@/lib/dashboard-summary";
import { readSavedGameMetrics, progressionFromMetrics } from "@/lib/saved-learning-progress";
import { getStartStudyPassDetails } from "@/lib/progression-rules";
import type { AppProgress } from "@/lib/storage";
export const dynamic="force-dynamic";
const headers={"Cache-Control":"private, no-store, max-age=0"};
function json(body:unknown,status=200){return NextResponse.json(body,{status,headers});}
export async function GET(){
  try{
    const access=await getTrialAccess();
    if(access.state!=="active"&&access.state!=="trial"&&access.state!=="owner")return json({error:"Sign in with active learning access to view your results."},403);
    const db=await createClient();
    const [{data:study,error},levels]=await Promise.all([db.from("learning_progress").select("progress,mastery_score").eq("user_id",access.user.id).maybeSingle(),readSavedGameMetrics(db,access.user.id)]);
    if(error)return json({error:"Study results unavailable."},503);
    const progress=(study?.progress??null) as Partial<AppProgress>|null;
    const progression=progressionFromMetrics(progress,levels,access.state==="active");
    const summary:LearningSummary={study:{score:Math.max(0,Math.min(100,Math.round(Number(study?.mastery_score)||0))),completed:progression.startStudyPassed,totalLessons:progression.startStudyTotal,lessons:getStartStudyPassDetails(progress)},arcade:combineArcadeMetrics(levels),levels,progression};
    return json(summary);
  }catch{return json({error:"Learning progress could not be loaded. Please try again."},503);}
}
