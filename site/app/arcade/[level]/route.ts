import { SCRAMBLE_QUESTIONS } from "@/lib/scramble-content";
import { CALENDAR_QUESTIONS, TRANSPORT_QUESTIONS } from "@/lib/quest-content";
import { FOOD_QUESTIONS } from "@/lib/food-content";
import { DROP_QUESTIONS, DROP_STAGES } from "@/lib/drop-content";
import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getArcadeAccess } from "@/lib/arcade-access";
import { ARCADE_QUESTIONS, type ArcadeLevel } from "@/lib/arcade-content";
import { CAFE_QUESTIONS } from "@/lib/cafe-content";
import { ITEM_MATCH_QUESTIONS, ITEM_MATCH_RETRY_AUDIO } from "@/lib/item-match-content";
import { MEMORY_QUESTIONS } from "@/lib/memory-content";
import { WORD_BUILDER_QUESTIONS } from "@/lib/word-builder-content";
import { portugueseAudioManifest } from "@/lib/portuguese-audio-manifest";
import { ARCADE_HTML } from "@/lib/arcade-html";
import { PORTULGIZA_THEME_CSS } from "@/lib/brand-theme";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const noStore = { "Cache-Control": "private, no-store, max-age=0" };
const backLinks: Record<ArcadeLevel, string> = {
  start: "/study/start",
  smooth: "/lesson/greetings?level=Intermediate#translate-crisis-game",
  sturdy: "/lesson/greetings?level=Advanced#translate-crisis-game"
};

function isArcadeLevel(value: string): value is ArcadeLevel {
  return value === "start" || value === "smooth" || value === "sturdy";
}

function deny(request: NextRequest, path: string) {
  if (request.nextUrl.searchParams.has("access")) {
    return NextResponse.json({ allowed: false, redirect: path }, { status: 403, headers: noStore });
  }
  return NextResponse.redirect(new URL(path, request.url), { headers: noStore });
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  if (!isArcadeLevel(level)) return new NextResponse("Not found", { status: 404, headers: noStore });
  const access = await getArcadeAccess(level);
  if (!access.allowed) {
    if (access.redirect) return deny(request, access.redirect);
    if (request.nextUrl.searchParams.has("access")) return NextResponse.json({ allowed: false, error: "Learning service temporarily unavailable." }, { status: 503, headers: noStore });
    return new NextResponse("Learning service temporarily unavailable. Please try again later.", { status: 503, headers: noStore });
  }
  if (request.nextUrl.searchParams.has("access")) return NextResponse.json({ allowed: true }, { headers: noStore });
  if(request.nextUrl.searchParams.get("view")==="progress") return NextResponse.redirect(new URL("/dashboard",request.url),{headers:noStore});
  const accountKey = createHash("sha256").update("portulgiza-arcade-v2:" + access.userId + (access.testOnly?":owner-test":"")).digest("hex").slice(0, 24);
  const norm = (text: string) => text.trim().normalize("NFC").toLocaleLowerCase("pt-PT").replace(/[.!?…,;:]+$/u, "").replace(/\s+/g, " ");
  const allowedVoiceTexts = new Set<string>(["Tente outra vez.","Não faz mal"]);
  for (const row of [...ARCADE_QUESTIONS[level], ...SCRAMBLE_QUESTIONS[level], ...CAFE_QUESTIONS[level], ...MEMORY_QUESTIONS[level], ...ITEM_MATCH_QUESTIONS[level], ...WORD_BUILDER_QUESTIONS[level], ...FOOD_QUESTIONS[level], ...DROP_QUESTIONS[level],...CALENDAR_QUESTIONS[level],...TRANSPORT_QUESTIONS[level]]) {
    if ("pt" in row && typeof row.pt === "string") allowedVoiceTexts.add(row.pt);
  }
  for(const row of CALENDAR_QUESTIONS[level]) if(row.spoken) allowedVoiceTexts.add(row.spoken);
  for(const stage of DROP_STAGES[level]) for(const sentence of stage.sentences||[]) allowedVoiceTexts.add(sentence);
  const allowedVoiceKeys = new Set([...allowedVoiceTexts].map(norm));
  const voiceRecordings = Object.fromEntries(Object.entries(portugueseAudioManifest).filter(([word]) => allowedVoiceKeys.has(norm(word))).map(([word, recordings]) => [norm(word), recordings]));
  // Only the authenticated learner's permitted question bank is included in this response.
  const data = JSON.stringify({ config: { level, accountKey, voiceRecordings, itemRetryAudio:ITEM_MATCH_RETRY_AUDIO, backHref: backLinks[level], accessHref: "/arcade/" + level + "?access=1", ownerAccess:access.ownerAccess, testOnly:access.testOnly, ...(!access.testOnly?{progressHref:"/api/arcade/progress?level="+level}:{}) }, questions: { [level]: ARCADE_QUESTIONS[level] }, scrambleQuestions:{[level]:SCRAMBLE_QUESTIONS[level]}, cafeQuestions: { [level]: CAFE_QUESTIONS[level] }, memoryQuestions: { [level]: MEMORY_QUESTIONS[level] }, itemQuestions: { [level]: ITEM_MATCH_QUESTIONS[level] }, builderQuestions: { [level]: WORD_BUILDER_QUESTIONS[level] }, foodQuestions: {[level]: FOOD_QUESTIONS[level]}, calendarQuestions:{[level]:CALENDAR_QUESTIONS[level]},transportQuestions:{[level]:TRANSPORT_QUESTIONS[level]},dropQuestions: {[level]: DROP_QUESTIONS[level]}, dropStages: {[level]: DROP_STAGES[level]} }).replace(/</g, "\\u003c");
  const configScript = "const arcadeData=" + data + ";window.PORTULGIZA_ARCADE_CONFIG=arcadeData.config;window.ARCADE_QUESTIONS=arcadeData.questions;window.SCRAMBLE_QUESTIONS=arcadeData.scrambleQuestions;window.CAFE_QUESTIONS=arcadeData.cafeQuestions;window.MEMORY_QUESTIONS=arcadeData.memoryQuestions;window.ITEM_MATCH_QUESTIONS=arcadeData.itemQuestions;window.WORD_BUILDER_QUESTIONS=arcadeData.builderQuestions;window.FOOD_QUESTIONS=arcadeData.foodQuestions;window.CALENDAR_QUESTIONS=arcadeData.calendarQuestions;window.TRANSPORT_QUESTIONS=arcadeData.transportQuestions;window.DROP_QUESTIONS=arcadeData.dropQuestions;window.DROP_STAGES=arcadeData.dropStages;";
  return new NextResponse(ARCADE_HTML.replace("</style>", () => "</style><style>" + PORTULGIZA_THEME_CSS + "</style>").replace("/* PORTULGIZA_ARCADE_CONFIG */", () => configScript), {
    headers: {
      ...noStore,
      "Content-Type": "text/html; charset=UTF-8",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Content-Security-Policy": "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; media-src 'self'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; object-src 'none'; frame-ancestors 'self'"
    }
  });
}

