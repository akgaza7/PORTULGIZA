import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
const levels = new Set(["start", "smooth", "sturdy"]);
const games = new Set(["hangman", "match", "neon", "piglet", "bubble", "cafe", "maze", "food", "drop"]);
const lessons = new Set(["greetings","numbers","food","travel","introductions","polite-phrases","time-dates","family","home","daily-routine","shopping","directions","public-transport","hotel","weather","hobbies","work-study","health-basics","making-plans","beginner-review","greeting-responses","food-conversations","numbers-in-sentences"]);
const respond = (status=204) => new NextResponse(null,{status,headers:{"Cache-Control":"no-store"}});
export async function POST(request: NextRequest) {
  // Only requests from this website with explicit analytics consent are recorded.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host || (origin !== "https://"+host && origin !== "http://"+host && origin !== request.nextUrl.origin)) return respond(403);
  if (request.cookies.get("pg_analytics")?.value !== "accepted") return respond(204);
  try {
    if(Number(request.headers.get("content-length")||0)>600)return respond(400);
    const body = await request.text();
    if (body.length > 600) return respond(400);
    const {kind,level,item} = JSON.parse(body) ?? {};
    if (typeof kind !== "string" || typeof level !== "string" || typeof item !== "string") return respond(400);
    const valid = kind === "visit" ? level === "none" && item === "site" : levels.has(level) && ((kind === "game" || kind === "preview") ? games.has(item) : kind === "study" && lessons.has(item));
    if (!valid) return respond(400);
    const {error} = await createAdminClient().rpc("pg_record_usage",{p_kind:kind,p_level:level,p_item:item});
    return respond(error ? 503 : 204);
  } catch { return respond(503); }
}
