import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const headers = { "Cache-Control": "private, no-store, max-age=0" };
function json(value: unknown, status = 200) {
  return NextResponse.json(value, { status, headers });
}

export async function GET() {
  if (!isSupabaseConfigured()) return json({ error: "Subscriber accounts are temporarily unavailable." }, 503);
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user?.email_confirmed_at) return json({ error: "Please sign in to your verified account." }, 401);
    const { data, error } = await supabase.from("subscribers")
      .select("daily_reminder_opt_in").eq("user_id", user.id).maybeSingle();
    if (error || !data) return json({ error: "Your reminder preference could not be loaded." }, 503);
    return json({ optedIn: data.daily_reminder_opt_in === true });
  } catch {
    return json({ error: "Your reminder preference could not be loaded." }, 503);
  }
}

export async function PUT(request: NextRequest) {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SECRET_KEY)
    return json({ error: "Reminder preferences are temporarily unavailable." }, 503);
  // This is a same-origin, authenticated settings update, not a signup.
  // Reject cross-site requests, including requests with missing or null origins
  // unless browser-provided fetch metadata confirms the request is same-origin.
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  const sameOrigin = (!fetchSite || fetchSite === "same-origin") &&
    (origin === request.nextUrl.origin || ((!origin || origin === "null") && fetchSite === "same-origin"));
  if (!sameOrigin) return json({ error: "Please update preferences from Portulgiza." }, 403);
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))
    return json({ error: "Invalid reminder setting." }, 400);
  const body = await request.json().catch(() => null) as { optedIn?: unknown } | null;
  if (typeof body?.optedIn !== "boolean") return json({ error: "Choose opt in or opt out." }, 400);

  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user?.email_confirmed_at) return json({ error: "Please sign in to your verified account." }, 401);
    const now = new Date().toISOString();
    const optedIn = body.optedIn;
    // Never update trial dates, subscription status or learning progress.
    const { data, error } = await createAdminClient().from("subscribers").update({
      reminder_channel: "email",
      daily_reminder_opt_in: optedIn,
      reminder_consent_at: optedIn ? now : null,
      updated_at: now
    }).eq("user_id", user.id).select("daily_reminder_opt_in").maybeSingle();

    if (error || !data || data.daily_reminder_opt_in !== optedIn)
      return json({ error: "Your reminder preference could not be saved. Please try again." }, 503);
    return json({ saved: true, optedIn: data.daily_reminder_opt_in });
  } catch {
    return json({ error: "Your reminder preference could not be saved. Please try again." }, 503);
  }
}
