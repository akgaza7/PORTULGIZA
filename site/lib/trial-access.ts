import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { isVerifiedTrialAdmin } from "@/lib/trial-admin";

export async function getTrialAccess() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { state: "signed_out" as const, user: null, ownerAccess:false };
  const ownerAccess=isVerifiedTrialAdmin(user);
  const { data: subscriber, error: subscriberError } = await supabase.from("subscribers")
    .select("subscription_status,trial_activated_at,trial_ends_at")
    .eq("user_id", user.id).maybeSingle();
  if (subscriberError) throw new Error("Learning account could not be verified.");
  if (subscriber?.subscription_status === "active") return { state: "active" as const, user, ownerAccess };
  const trialIsActive = subscriber?.subscription_status === "trialing" &&
    Boolean(subscriber.trial_activated_at) &&
    Boolean(subscriber.trial_ends_at) &&
    new Date(subscriber.trial_ends_at).getTime() > Date.now();
  if (trialIsActive) return { state: "trial" as const, user, ownerAccess };
  if (subscriber?.subscription_status === "trialing" && subscriber.trial_activated_at && subscriber.trial_ends_at && new Date(subscriber.trial_ends_at).getTime() <= Date.now()) {
    const admin = createAdminClient();
    await admin.from("subscribers").update({ subscription_status: "expired", updated_at: new Date().toISOString() }).eq("user_id", user.id).eq("subscription_status", "trialing").lte("trial_ends_at", new Date().toISOString());
  }
  if(ownerAccess) return {state:"owner" as const,user,ownerAccess:true};
  return { state: "expired" as const, user, ownerAccess:false };
}
