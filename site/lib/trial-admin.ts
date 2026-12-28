import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function configuredAdminEmails() { return (process.env.PORTULGIZA_ADMIN_EMAILS ?? "").split(",").map(value=>value.trim().toLowerCase()).filter(Boolean); }

/** Only a verified, server-authenticated account on the existing allowlist receives owner access. */
export function isVerifiedTrialAdmin(user:{email?:string|null;email_confirmed_at?:string|null}|null|undefined) {
  return Boolean(isSupabaseConfigured() && process.env.SUPABASE_SECRET_KEY && user?.email_confirmed_at && user.email && configuredAdminEmails().includes(user.email.toLowerCase()));
}

export async function trialAdminAccess() {
  const allowed = configuredAdminEmails();
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SECRET_KEY || !allowed.length) return "disabled";
  const client = await createClient();
  const { data: { user } } = await client.auth.getUser();
  if (!user) return "signed-out";
  return isVerifiedTrialAdmin(user) ? "allowed" : "denied";
}
