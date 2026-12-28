import { notFound, redirect } from "next/navigation";
import { LessonScreen } from "@/components/lesson-screen";
import { getLessonBySlug } from "@/lib/lesson-data";
import { getTrialAccess } from "@/lib/trial-access";
import { createClient } from "@/lib/supabase/server";
import { readSavedProgression } from "@/lib/saved-learning-progress";

export const dynamic = "force-dynamic";

export default async function LessonPage({
  params, searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ level?:string }>;
}) {
  const { slug } = await params;
  const access = await getTrialAccess();
  if (access.state === "signed_out") redirect("/sign-up");
  if (access.state === "expired") redirect("/subscribe-required");
  const requested=(await searchParams).level;
  if(!access.ownerAccess&&(requested==="Intermediate"||requested==="Advanced")){
    if(access.state!=="active")redirect("/dashboard");
    const progression=await readSavedProgression(await createClient(),access.user.id,true);
    if(!progression.unlocked[requested==="Intermediate"?"smooth":"sturdy"])redirect("/dashboard");
  }
  const lesson = getLessonBySlug(slug);

  if (!lesson) {
    notFound();
  }

  return <><span hidden data-pg-lesson={slug} data-pg-level={requested==="Intermediate"?"smooth":requested==="Advanced"?"sturdy":"start"}/><LessonScreen lesson={lesson} requestedLevel={requested==="Intermediate"?"smooth":requested==="Advanced"?"sturdy":"start"} /></>;
}
