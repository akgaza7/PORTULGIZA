import { DashboardShell } from "@/components/dashboard-shell";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let signedIn = false;
  if (isSupabaseConfigured()) {
    try {
      const client = await createClient();
      const { data, error } = await client.auth.getUser();
      signedIn = !error && Boolean(data.user);
    } catch { /* Account access remains protected if verification is unavailable. */ }
  }
  return <DashboardShell signedIn={signedIn} />;
}
