import { NextResponse, type NextRequest } from "next/server";
import { getArcadeAccess } from "@/lib/arcade-access";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { addArcadeRound, emptyArcadeSummary, isArcadeLevel, validateArcadeRound, type ArcadeRound } from "@/lib/arcade-progress";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store, max-age=0" };
function json(value: unknown, status = 200) { return NextResponse.json(value, { status, headers }); }

export async function GET(request: NextRequest) {
  const level = request.nextUrl.searchParams.get("level");
  if (!isArcadeLevel(level)) return json({ error: "Invalid level." }, 400);
  const access = await getArcadeAccess(level);
  if (!access.allowed) return json({ error: "Learning access could not be verified.", redirect: access.redirect }, access.status);
  const supabase = await createClient();
  const summary = emptyArcadeSummary();
  // Stable chronological order, so a cleared revision word stays cleared across devices.
  const pageSize = 500;
  let offset = 0;
  while (true) {
    const { data, error } = await supabase.from("arcade_rounds").select("round")
      .eq("user_id", access.userId).eq("level", level)
      .order("played_at", { ascending: true }).order("round_id", { ascending: true })
      .range(offset, offset + pageSize - 1);
    if (error) return json({ error: "Arcade progress could not be loaded." }, 503);
    for (const record of data ?? []) addArcadeRound(summary, record.round as ArcadeRound);
    if ((data?.length ?? 0) < pageSize) break;
    offset += pageSize;
  }
  return json({ progress: summary });
}

export async function POST(request: NextRequest) {
  const level = request.nextUrl.searchParams.get("level");
  if (!isArcadeLevel(level)) return json({ error: "Invalid level." }, 400);
  const access = await getArcadeAccess(level);
  if (!access.allowed) return json({ error: "Learning access could not be verified.", redirect: access.redirect }, access.status);
  if(access.testOnly) return json({error:"Owner test rounds are not saved to the learning record.",discard:true},403);
  const raw = await request.text();
  if (raw.length > 30000) return json({ error: "Round is too large." }, 413);
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { return json({ error: "Invalid round." }, 400); }
  const round = validateArcadeRound(parsed, level);
  if (!round) return json({ error: "Invalid or expired round.", discard: true }, 400);
  try {
    const admin = createAdminClient();
    const { data, error } = await admin.rpc("save_portulgiza_arcade_round", {
      p_user_id: access.userId, p_level: level, p_round_id: round.id,
      p_played_at: round.playedAt, p_round: round
    });
    if (error) return json({ error: "Progress could not be saved. Please try again." }, 503);
    if (data !== true) return json({ error: "This historical round can no longer be restored.", discard: true }, 409);
    return json({ saved: true });
  } catch {
    return json({ error: "Progress could not be saved. Please try again." }, 503);
  }
}
