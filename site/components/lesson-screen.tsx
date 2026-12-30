"use client";
import { RealWorldJourney } from "@/components/real-world-journey";
import type { CategoryLesson } from "@/lib/lesson-data";
export function LessonScreen({lesson,requestedLevel="start"}:{lesson:CategoryLesson;requestedLevel?:"start"|"smooth"|"sturdy"}){
  return <RealWorldJourney level={requestedLevel} initialSlug={requestedLevel==="start"?lesson.slug:undefined}/>;
}
