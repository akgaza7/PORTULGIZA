import { randomUUID } from "node:crypto";
import { isIP } from "node:net";
import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

type RequestBody = { name?: unknown; email?: unknown; intent?: unknown; subscribeIntent?: unknown };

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
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || (intent === "start" && name.length < 2)) {
    return NextResponse.json({ message: "Enter your name and a valid email address." }, { status: 400 });
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return NextResponse.json({ message: "Invalid request." }, { status: 403 });
  const admin = createAdminClient();
  const { data: subscriber, error: subscriberError } = await admin
    .from("subscribers")
    .select("user_id,full_name,subscription_status,trial_activated_at,trial_ends_at")
    .eq("email", email)
    .maybeSingle();
  if (subscriberError) return NextResponse.json({ message: "Registration is temporarily unavailable. Please try again shortly." }, {status:503});
  // Existing learners use the same email and never receive a new trial.
  // Monitor new registration attempts only, not routine returning-learner login.
  const existingBrowser = request.cookies.get("portulgiza_trial_browser")?.value;
  const browser = existingBrowser && /^[a-f0-9-]{36}$/i.test(existingBrowser) ? existingBrowser : randomUUID();
  const forwarded = request.headers.get("x-vercel-forwarded-for")?.trim();
  const ip = process.env.VERCEL === "1" && forwarded && isIP(forwarded) ? forwarded : "";
  function reply(payload: Record<string, string>, status = 200) {
    const response = NextResponse.json(payload, { status });
    if (intent === "start" && !subscriber) response.cookies.set("portulgiza_trial_browser", browser, {
      httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 90 * 24 * 60 * 60
    });
    if (body?.subscribeIntent === true && status === 200) response.cookies.set("portulgiza_subscribe_intent", "1", { httpOnly:true, sameSite:"lax", secure: process.env.NODE_ENV==="production", path:"/", maxAge:3600 });
    return response;
  }
  if (intent === "start" && !subscriber) {
    const { data: decision, error: monitoringError } = await admin.rpc("monitor_trial_attempt", {
      p_email: email, p_browser: browser, p_ip: ip
    });
    if (monitoringError || !decision) return reply({ message: "Registration is temporarily unavailable. Please try again shortly." }, 503);
    if (!decision.allowed) return reply({ message: "Too many registration attempts. Please wait 15 minutes or log in to your existing account." }, 429);
  }
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const previewUrl = configuredUrl && new URL(configuredUrl).hostname.endsWith(".vercel.app") ? configuredUrl : request.nextUrl.origin;
  const siteUrl = (process.env.VERCEL_ENV === "preview" ? previewUrl : (configuredUrl ?? request.nextUrl.origin)).replace(/\/$/, "");
  const next = body?.subscribeIntent === true ? "/subscribe" : subscriber?.subscription_status === "active" ? "/dashboard" : "/lesson/greetings";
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
      return reply({ message: "Too many email requests. Check your inbox and spam folder for your latest email, or wait up to an hour before requesting a new one. Your trial has not started unless your email is verified." }, 429);
    }
    if (intent === "login" && !subscriber && error.status === 422) {
      return NextResponse.json({ message: "If you are new to Portulgiza, start your free trial first. Otherwise, check your email address and try again later." }, { status: 400 });
    }
    return reply({ message: "We could not send your email just now. Please wait before trying again." }, 502);
  }
  return reply({ message: "Check your email and click the secure link to verify or sign in." });
}
