import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function trialAdminAccess() {
  const allowed = (process.env.PORTULGIZA_ADMIN_EMAILS ?? "").split(",").map((value) => value.trim().toLowerCase()).filter(Boolean);
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SECRET_KEY || !allowed.length) return "disabled";
  const client = await createClient();
  const { data: { user } } = await client.auth.getUser();
  if (!user) return "signed-out";
  return user.email_confirmed_at && user.email && allowed.includes(user.email.toLowerCase()) ? "allowed" : "denied";
}
