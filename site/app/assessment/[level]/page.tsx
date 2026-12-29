import type { Route } from "next";
import { notFound, redirect } from "next/navigation";
import { getArcadeAccess } from "@/lib/arcade-access";
import { LevelAssessment } from "@/components/level-assessment";
import { buildAssessment } from "@/lib/assessment-content";

export const dynamic = "force-dynamic";

export default async function AssessmentPage({params}:{params:Promise<{level:string}>}){
 const {level}=await params;
 if(level!=="start"&&level!=="smooth"&&level!=="sturdy")notFound();
 const access=await getArcadeAccess(level);
 if(!access.allowed){if(access.redirect)redirect(access.redirect as Route);return <main className="page-shell"><h1>Test unavailable</h1><p>Please reconnect and try again.</p></main>}
 return <LevelAssessment level={level} questions={buildAssessment(level)} testOnly={access.testOnly}/>;
}
