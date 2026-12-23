import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

type RequestBody = { name?: unknown; email?: unknown; intent?: unknown };

function normaliseEmail(value: unknown) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export async function POST(request: NextRequest) {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SECRET_KEY) {
    return NextResponse.json({ message: "Registration is temporarily unavailable. Please try again shortly." }, { status: 503 });
  }
  const body = await request.json().catch(() => null) as RequestBody | null;
  const email = normaliseEmail(body?.email);
  const name = typeof body?.name === "string" ? body.name.trim().slice(0, 100) : "";
  const intent = body?.intent === "login" ? "login" : "start";
  if (!email || !email.includes("@") || (intent === "start" && name.length < 2)) {
    return NextResponse.json({ message: "Enter your name and a valid email address." }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data: subscriber, error: subscriberError } = await admin
    .from("subscribers")
    .select("user_id,full_name,subscription_status,trial_activated_at,trial_ends_at")
    .eq("email", email)
    .maybeSingle();
  if (subscriberError) return NextResponse.json({ message: "Registration is temporarily unavailable. Please try again shortly." }, {status:503});
  const trialExpired = subscriber?.subscription_status === "expired" ||
    (subscriber?.trial_activated_at && subscriber.trial_ends_at && new Date(subscriber.trial_ends_at).getTime() <= Date.now());
  if (trialExpired && subscriber?.subscription_status !== "active") {
    return NextResponse.json({
      code: "trial_expired",
      message: "Your 14-day START trial has ended. Subscribe for £4.99 per month to carry on learning."
    }, { status: 409 });
  }

  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const previewUrl = configuredUrl && new URL(configuredUrl).hostname.endsWith(".vercel.app") ? configuredUrl : request.nextUrl.origin;
  const siteUrl = (process.env.VERCEL_ENV === "preview" ? previewUrl : (configuredUrl ?? request.nextUrl.origin)).replace(/\/$/, "");
  const next = subscriber?.subscription_status === "active" ? "/dashboard" : "/lesson/greetings";
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      // An unconfirmed account can be treated as a signup by Supabase. Allow
      // its existing subscriber to request a fresh verification email on login.
      shouldCreateUser: intent === "start" || Boolean(subscriber),
      emailRedirectTo: `${siteUrl}/auth/confirm?next=${encodeURIComponent(next)}`,
      data: { full_name: name || subscriber?.full_name || "Learner" }
    }
  });
  if (error) {
    if (error.status === 429 || error.code === "over_email_send_rate_limit" || error.code === "over_request_rate_limit") {
      return NextResponse.json({ message: "Too many email requests. Check your inbox and spam folder for your latest email, or wait up to an hour before requesting a new one. Your trial has not started unless your email is verified." }, { status: 429 });
    }
    if (intent === "login" && !subscriber && error.status === 422) {
      return NextResponse.json({ message: "If you are new to Portulgiza, start your free trial first. Otherwise, check your email address and try again later." }, { status: 400 });
    }
    return NextResponse.json({ message: "We could not send your email just now. Please wait before trying again." }, { status: 502 });
  }
  return NextResponse.json({ message: "Check your email and click the secure link to activate START." });
}
