import { createClient } from "@/lib/supabase/server";
import { newLevelMetrics, countRound, type LevelMetric } from "@/lib/dashboard-summary";
import { calculateProgression } from "@/lib/progression-rules";
import type { AppProgress } from "@/lib/storage";
type Db = Awaited<ReturnType<typeof createClient>>;

export async function readSavedGameMetrics(db:Db,userId:string):Promise<LevelMetric[]>{
  const levels=newLevelMetrics(["start"]);
  const size=500;
  for(let offset=0;;offset+=size){
    const {data,error}=await db.from("arcade_rounds").select("level,round").eq("user_id",userId)
      .order("played_at",{ascending:true}).order("round_id",{ascending:true}).range(offset,offset+size-1);
    if(error)throw new Error("Arcade results unavailable.");
    for(const row of data??[])countRound(levels,row.level,row.round);
    if((data?.length??0)<size)break;
  }
  return levels;
}
export function progressionFromMetrics(progress:Partial<AppProgress>|null|undefined,levels:LevelMetric[],active:boolean){
  const progression=calculateProgression(progress,{start:levels[0].gamesPassed,smooth:levels[1].gamesPassed,sturdy:levels[2].gamesPassed},active);
  for(const level of levels)level.unlocked=level.level==="start"||progression.unlocked[level.level];
  return progression;
}
export async function readSavedProgression(db:Db,userId:string,active:boolean,knownProgress?:Partial<AppProgress>|null){
  let progress=knownProgress;
  if(progress===undefined){
    const {data,error}=await db.from("learning_progress").select("progress").eq("user_id",userId).maybeSingle();
    if(error)throw new Error("Study results unavailable.");
    progress=(data?.progress??null) as Partial<AppProgress>|null;
  }
  return progressionFromMetrics(progress,await readSavedGameMetrics(db,userId),active);
}
