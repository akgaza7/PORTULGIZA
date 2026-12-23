import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const initialMessage = error === "account_unavailable"
    ? "Your account could not be loaded. Please request a new sign-in link."
    : error === "expired_link" || error === "invalid_link"
      ? "This verification link is invalid or has expired. Request a fresh email, then use only the newest link."
      : "";
  return (
    <main className="page-shell py-10 sm:py-16">
      <Link href="/" className="text-sm font-semibold text-ocean hover:text-ink">← Back</Link>
      <div className="mt-8"><AuthForm mode="sign-in" initialMessage={initialMessage} /></div>
    </main>
  );
}
