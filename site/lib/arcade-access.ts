import { getTrialAccess } from "@/lib/trial-access";
import { createClient } from "@/lib/supabase/server";
import { readSavedProgression } from "@/lib/saved-learning-progress";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { ArcadeLevel } from "@/lib/arcade-content";

export async function getArcadeAccess(level: ArcadeLevel) {
  if (!isSupabaseConfigured()) return { allowed: false as const, status: 503, redirect: null };
  try {
    const access = await getTrialAccess();
    if (access.state === "signed_out") return { allowed: false as const, status: 403, redirect: "/sign-up" };
    if (access.state === "expired") return { allowed: false as const, status: 403, redirect: "/subscribe-required" };
    if (level !== "start" && !access.ownerAccess) {
      if (access.state !== "active") return { allowed: false as const, status: 403, redirect: "/subscribe-required" };
      const supabase = await createClient();
      const progression=await readSavedProgression(supabase,access.user.id,true);
      if(!progression.unlocked[level])return {allowed:false as const,status:403,redirect:"/dashboard"};
    }
    return { allowed: true as const, userId: access.user.id, ownerAccess:access.ownerAccess, testOnly:access.state==="owner" };
  } catch {
    return { allowed: false as const, status: 503, redirect: null };
  }
}
