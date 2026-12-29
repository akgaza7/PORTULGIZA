import Link from "next/link";
import { redirect } from "next/navigation";
import { getTrialAccess } from "@/lib/trial-access";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AuthForm } from "@/components/auth-form";

export default async function SignUpPage({ searchParams }: { searchParams: Promise<{ reminder?: string; subscribe?: string }> }) {
  // Old lesson links used this URL. Never ask an existing learner to start
  // another trial or change consent via a GET request.
  const { reminder, subscribe } = await searchParams;
  if (reminder === "yes" || reminder === "no") {
    if (!isSupabaseConfigured()) redirect("/sign-in");
    const access = await getTrialAccess();
    if (access.state === "signed_out") redirect("/sign-in");
    if (access.state === "expired") redirect("/subscribe-required");
    redirect("/lesson/greetings#daily-learning-preference");
  }
  return (
    <main className="page-shell pg-auth-page">
      <Link href="/" className="text-sm font-semibold text-ocean hover:text-ink">← Back</Link>
      <div className="mt-8">
        <AuthForm mode="sign-up" subscribeIntent={subscribe==="1"} />
      </div>
    </main>
  );
}
