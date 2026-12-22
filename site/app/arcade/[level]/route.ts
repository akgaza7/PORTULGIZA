import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getTrialAccess } from "@/lib/trial-access";
import { createClient } from "@/lib/supabase/server";
import { lessons } from "@/lib/lesson-data";
import { ARCADE_QUESTIONS, type ArcadeLevel } from "@/lib/arcade-content";
import { ARCADE_HTML } from "@/lib/arcade-html";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const noStore = { "Cache-Control": "private, no-store, max-age=0" };
const backLinks: Record<ArcadeLevel, string> = {
  start: "/#learn",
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
  const access = await getTrialAccess();
  if (access.state === "signed_out") return deny(request, "/sign-up");
  if (access.state === "expired") return deny(request, "/subscribe-required");
  if (level !== "start") {
    if (access.state !== "active") return deny(request, "/subscribe-required");
    const supabase = await createClient();
    const { data, error } = await supabase.from("learning_progress").select("progress").eq("user_id", access.user.id).maybeSingle();
    if (error) return new NextResponse("Learning progress could not be verified. Please try again.", { status: 503, headers: noStore });
    const progress = data?.progress as { completedLessons?: Record<string, { completed?: boolean }> } | undefined;
    if (!lessons.every(lesson => progress?.completedLessons?.[lesson.slug]?.completed === true)) return deny(request, "/#learn");
  }
  if (request.nextUrl.searchParams.has("access")) return NextResponse.json({ allowed: true }, { headers: noStore });
  const accountKey = createHash("sha256").update("portulgiza-arcade-v2:" + access.user.id).digest("hex").slice(0, 24);
  // Only the authenticated learner's permitted question bank is included in this response.
  const data = JSON.stringify({ config: { level, accountKey, backHref: backLinks[level], accessHref: "/arcade/" + level + "?access=1" }, questions: { [level]: ARCADE_QUESTIONS[level] } }).replace(/</g, "\\u003c");
  const configScript = "const arcadeData=" + data + ";window.PORTULGIZA_ARCADE_CONFIG=arcadeData.config;window.ARCADE_QUESTIONS=arcadeData.questions;";
  return new NextResponse(ARCADE_HTML.replace("/* PORTULGIZA_ARCADE_CONFIG */", () => configScript), {
    headers: {
      ...noStore,
      "Content-Type": "text/html; charset=UTF-8",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Content-Security-Policy": "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; media-src 'self'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; object-src 'none'; frame-ancestors 'self'"
    }
  });
}
