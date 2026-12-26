import { NextResponse } from "next/server";
import { getTrialAccess } from "@/lib/trial-access";
import { createClient } from "@/lib/supabase/server";
import { lessons } from "@/lib/lesson-data";
import { combineArcadeMetrics, countRound, newLevelMetrics, type DashboardLevel, type LearningSummary } from "@/lib/dashboard-summary";

export const dynamic = "force-dynamic";
const headers = {"Cache-Control":"private, no-store, max-age=0"};
function json(body:unknown,status=200){return NextResponse.json(body,{status,headers});}

export async function GET(){
  try{
    const access=await getTrialAccess();
    if(access.state!=="active" && access.state!=="trial") return json({error:"Sign in with active learning access to view your results."},403);
    const supabase=await createClient();
    const {data:study,error:studyError}=await supabase.from("learning_progress").select("progress,mastery_score").eq("user_id",access.user.id).maybeSingle();
    if(studyError) return json({error:"Study progress could not be loaded."},503);
    const progress=study?.progress as {completedLessons?:Record<string,{completed?:boolean}>} | null | undefined;
    const completed=lessons.filter(lesson=>progress?.completedLessons?.[lesson.slug]?.completed===true).length;
    const unlocked:DashboardLevel[]=access.state==="active"&&completed===lessons.length?["start","smooth","sturdy"]:["start"];
    const levels=newLevelMetrics(unlocked);
    // Only the signed-in learner's completed, saved Arcade rounds. Free tasters never write rounds.
    const pageSize=500;
    for(let offset=0;;offset+=pageSize){
      const {data,error}=await supabase.from("arcade_rounds").select("level,round")
        .eq("user_id",access.user.id).in("level",unlocked)
        .order("played_at",{ascending:true}).order("round_id",{ascending:true}).range(offset,offset+pageSize-1);
      if(error)return json({error:"Arcade progress could not be loaded."},503);
      for(const row of data??[])countRound(levels,row.level,row.round);
      if((data?.length??0)<pageSize)break;
    }
    const studyScore=Math.max(0,Math.min(100,Math.round(Number(study?.mastery_score)||0)));
    const summary:LearningSummary={study:{score:studyScore,completed,totalLessons:lessons.length},arcade:combineArcadeMetrics(levels),levels};
    return json(summary);
  }catch{return json({error:"Learning progress could not be loaded. Please try again."},503);}
}
