import { getTrialAccess } from "@/lib/trial-access";
import { createClient } from "@/lib/supabase/server";
import { lessons } from "@/lib/lesson-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { ArcadeLevel } from "@/lib/arcade-content";

export async function getArcadeAccess(level: ArcadeLevel) {
  if (!isSupabaseConfigured()) return { allowed: false as const, status: 503, redirect: null };
  try {
    const access = await getTrialAccess();
    if (access.state === "signed_out") return { allowed: false as const, status: 403, redirect: "/sign-up" };
    if (access.state === "expired") return { allowed: false as const, status: 403, redirect: "/subscribe-required" };
    if (level !== "start") {
      if (access.state !== "active") return { allowed: false as const, status: 403, redirect: "/subscribe-required" };
      const supabase = await createClient();
      const { data, error } = await supabase.from("learning_progress").select("progress").eq("user_id", access.user.id).maybeSingle();
      if (error) return { allowed: false as const, status: 503, redirect: null };
      const progress = data?.progress as { completedLessons?: Record<string, { completed?: boolean }> } | undefined;
      if (!lessons.every(lesson => progress?.completedLessons?.[lesson.slug]?.completed === true)) return { allowed: false as const, status: 403, redirect: "/study/start" };
    }
    return { allowed: true as const, userId: access.user.id };
  } catch {
    return { allowed: false as const, status: 503, redirect: null };
  }
}
