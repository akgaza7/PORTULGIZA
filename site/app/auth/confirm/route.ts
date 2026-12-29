import { NextResponse, type NextRequest } from "next/server";
import type { User } from "@supabase/supabase-js";
import { isVerifiedTrialAdmin } from "@/lib/trial-admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

function redirect(request: NextRequest, path: string, status = 303) {
  const response = NextResponse.redirect(new URL(path, request.nextUrl.origin), status);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}

async function finishVerification(request: NextRequest, user: User) {
  const wantsSubscription = request.cookies.get("portulgiza_subscribe_intent")?.value === "1" || request.nextUrl.searchParams.get("next") === "/subscribe";
  const destination = (normal: string) => {
    const response = redirect(request, wantsSubscription ? "/subscribe" : normal);
    if (wantsSubscription) response.cookies.delete("portulgiza_subscribe_intent");
    return response;
  };
  if (!user.email_confirmed_at) return redirect(request, "/sign-in?error=invalid_link");
  if(isVerifiedTrialAdmin(user)) return destination("/dashboard");
  const admin = createAdminClient();
  const { data: subscriber, error: subscriberError } = await admin.from("subscribers")
    .select("trial_activated_at,subscription_status,trial_ends_at")
    .eq("user_id", user.id).maybeSingle();
  if (subscriberError || !subscriber) return redirect(request, "/sign-in?error=account_unavailable");

  if (subscriber.subscription_status === "active") return destination("/dashboard");
  const expired = subscriber.subscription_status === "expired" ||
    (subscriber.trial_activated_at && subscriber.trial_ends_at && new Date(subscriber.trial_ends_at).getTime() <= Date.now());
  if (expired) return destination("/subscribe-required");

  // Idempotent: a successful sign-in never resets or extends an existing trial.
  const firstActivation = !subscriber.trial_activated_at && subscriber.subscription_status === "trialing";
  if (firstActivation) {
    const startedAt = new Date();
    const endsAt = new Date(startedAt.getTime() + 14 * 24 * 60 * 60 * 1000);
    const { data: activated, error: activationError } = await admin.from("subscribers").update({
      trial_activated_at: startedAt.toISOString(),
      trial_started_at: startedAt.toISOString(),
      trial_ends_at: endsAt.toISOString(),
      subscription_status: "trialing",
      updated_at: startedAt.toISOString()
    }).eq("user_id", user.id).eq("subscription_status", "trialing").is("trial_activated_at", null).select("trial_activated_at,subscription_status,trial_ends_at").maybeSingle();
    if (activationError) return redirect(request, "/sign-in?error=account_unavailable");
    // The database can deny a verified alias that already claimed START. A concurrent
    // verification may also have activated the same account; re-read in that case.
    const resolved = activated ?? (await admin.from("subscribers").select("trial_activated_at,subscription_status,trial_ends_at").eq("user_id",user.id).maybeSingle()).data;
    if (!resolved) return redirect(request, "/sign-in?error=account_unavailable");
    if (resolved.subscription_status === "active") return destination("/dashboard");
    if (resolved.subscription_status !== "trialing" || !resolved.trial_activated_at || !resolved.trial_ends_at) return destination("/subscribe-required");
  } else if (subscriber.subscription_status !== "trialing" || !subscriber.trial_ends_at) {
    return destination("/subscribe-required");
  }

  return destination(firstActivation ? "/lesson/greetings" : "/dashboard");
}

// Legacy Supabase PKCE link support. A token-hash link instead opens an
// interstitial without consuming the token on a GET or email scanner visit.
export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const code = request.nextUrl.searchParams.get("code");
  if (tokenHash && tokenHash.length <= 256) {
    return redirect(request, "/verify-email?token_hash=" + encodeURIComponent(tokenHash));
  }
  if (!code || !isSupabaseConfigured() || !process.env.SUPABASE_SECRET_KEY) {
    return redirect(request, "/sign-in?error=invalid_link");
  }
  const supabase = await createClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !data.user) return redirect(request, "/sign-in?error=expired_link");
  return finishVerification(request, data.user);
}

export async function POST(request: NextRequest) {
  // Verification is explicit and same-origin. A mail scanner's GET cannot
  // consume the token or create a session. Never log the code or token hash.
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  // A browser may send Origin: null for a form using the previous no-referrer
  // privacy policy. Only accept that (or a missing Origin) with browser-supplied
  // same-origin fetch metadata. Explicitly reject cross-site and same-site
  // requests, or any origin that does not match this exact host.
  const sameOrigin = (!fetchSite || fetchSite === "same-origin") &&
    (origin === request.nextUrl.origin ||
      ((!origin || origin === "null") && fetchSite === "same-origin"));
  if (!sameOrigin) {
    return new NextResponse("Verification must be submitted from the Portulgiza verification page. Return to Portulgiza and try again.", {
      status: 403, headers: { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" }
    });
  }
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SECRET_KEY) {
    return redirect(request, "/sign-in?error=account_unavailable");
  }
  const form = await request.formData().catch(() => null);
  const tokenHash = form?.get("token_hash");
  const email = form?.get("email");
  const token = form?.get("token");
  const supabase = await createClient();
  const result = typeof tokenHash === "string" && tokenHash.length >= 20 && tokenHash.length <= 256
    ? await supabase.auth.verifyOtp({ token_hash: tokenHash, type: "email" })
    : typeof email === "string" && email.length <= 254 && email.includes("@") && typeof token === "string" && /^\d{6,10}$/.test(token.trim())
      ? await supabase.auth.verifyOtp({ email: email.trim().toLowerCase(), token: token.trim(), type: "email" })
      : null;
  if (!result || result.error || !result.data.user) {
    return redirect(request, "/verify-email?error=invalid");
  }
  return finishVerification(request, result.data.user);
}
