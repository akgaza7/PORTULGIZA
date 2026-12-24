import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Verify your email | Portulgiza",
  // Keep tokens and query strings out of referrers, while allowing native
  // same-origin form submissions to carry their real Origin.
  referrer: "strict-origin",
  robots: { index: false, follow: false }
};
export const dynamic = "force-dynamic";

export default async function VerifyEmailPage({ searchParams }: { searchParams: Promise<{ token_hash?: string; error?: string }> }) {
  const { token_hash, error } = await searchParams;
  const tokenHash = typeof token_hash === "string" && token_hash.length >= 20 && token_hash.length <= 256 ? token_hash : "";
  const inputStyle = "mt-2 w-full rounded-2xl border border-portugalGreen/25 bg-white px-4 py-3.5 font-normal outline-none focus:border-portugalGreen focus:ring-2 focus:ring-portugalGreen/15";
  return (
    <main className="page-shell py-8 sm:py-12">
      <section className="card-surface mx-auto max-w-lg p-5 sm:p-10">
        <h1 className="text-center text-3xl font-bold text-portugalGreen sm:text-4xl">Verify your email</h1>
        <p className="mt-4 text-center leading-7 text-ink">{tokenHash ? "Confirm your email to sign in and begin or continue your START trial." : "If you received a verification code, enter it with your email address."}</p>
        {error ? <p role="alert" className="mt-5 rounded-2xl bg-portugalRed/10 p-4 text-sm font-semibold text-portugalRed">This link or code is invalid or expired. Use the most recent email or request a fresh one.</p> : null}
        <form action="/auth/confirm" method="post" className="mt-6 space-y-5">
          {tokenHash ? <input type="hidden" name="token_hash" value={tokenHash} /> : <>
            <label className="block font-semibold text-ink">Email address
              <input name="email" type="email" autoComplete="email" maxLength={254} required className={inputStyle} />
            </label>
            <label className="block font-semibold text-ink">Verification code
              <input name="token" type="text" autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6,10}" maxLength={10} required className={inputStyle} />
            </label>
          </>}
          <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-portugalGreen px-5 py-3.5 font-semibold text-white hover:brightness-95">Verify and continue</button>
        </form>
        {tokenHash ? <p className="mt-4 text-center text-sm"><Link href="/verify-email" className="font-semibold text-ocean underline underline-offset-4">Use a verification code instead</Link></p> : null}
        <p className="mt-5 text-center text-sm text-ink/75">Need a fresh email? <Link href="/sign-in" className="font-semibold text-ocean underline underline-offset-4">Request a sign-in link</Link></p>
        <p className="mt-3 text-center text-sm text-ink/75">New learner? <Link href="/sign-up" className="font-semibold text-portugalGreen underline underline-offset-4">Start your free trial</Link></p>
      </section>
    </main>
  );
}
