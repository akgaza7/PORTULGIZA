"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";

type AuthFormProps = {
  mode: "sign-in" | "sign-up";
  initialMessage?: string;
  subscribeIntent?: boolean;
};

export function AuthForm({ mode, initialMessage = "", subscribeIntent = false }: AuthFormProps) {
  const isSignUp = mode === "sign-up";
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "expired" | "error">(initialMessage ? "error" : "idle");
  const [message, setMessage] = useState(initialMessage);
  const [sentEmail, setSentEmail] = useState("");
  const confirmationHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") confirmationHeading.current?.focus();
  }, [status]);

  async function submitEmailLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name");
    const email = formData.get("email");
    const trimmedName = typeof name === "string" ? name.trim() : "";
    const trimmedEmail = typeof email === "string" ? email.trim() : "";
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/trial/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmedName, email: trimmedEmail, intent: isSignUp ? "start" : "login", subscribeIntent })
      });
      const body = await response.json() as { message?: string; code?: string };
      if (!response.ok) {
        setStatus(body.code === "trial_expired" ? "expired" : "error");
        setMessage(body.message ?? "We could not send the email. Please wait before trying again.");
        return;
      }
      setSentEmail(trimmedEmail);
      form.reset();
      setStatus("sent");
      setMessage("");
    } catch {
      setStatus("error");
      setMessage("We could not send the email. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <section className="card-surface mx-auto max-w-lg p-5 text-center sm:p-10" aria-labelledby="email-sent-heading">
        <div aria-hidden="true" className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-portugalGreen/10 text-3xl font-bold text-portugalGreen">✓</div>
        <h1 id="email-sent-heading" ref={confirmationHeading} tabIndex={-1} className="text-3xl font-bold tracking-tight text-portugalGreen outline-none sm:text-4xl">
          Email sent — check and verify
        </h1>
        <p className="mt-4 text-base leading-7 text-ink">We have sent a secure {isSignUp ? "verification" : "sign-in"} email to:</p>
        <p className="mt-2 break-all rounded-2xl bg-portugalGreen/10 px-4 py-3 font-semibold text-portugalGreen">{sentEmail}</p>
        <p className="mt-5 text-base leading-7 text-ink">{subscribeIntent ? "Open the verification email, then continue to your subscription. No payment is taken until checkout." : isSignUp ? "Open the email and click the verification link. If this is your first eligible trial, your 14 days begin when you verify. Returning learners keep their existing account and dates." : "Open the email and click the secure link to sign in and continue learning."}</p>
        <div className="mt-6 border-t border-ocean/15 pt-5 text-sm leading-6 text-ink/75">
          <p>Can’t find your email? Check your spam or junk folder. Use the most recent email and avoid requesting multiple links.</p>
          <button type="button" className="mt-3 font-semibold text-ocean underline underline-offset-4 hover:text-ink" onClick={() => { setSentEmail(""); setStatus("idle"); setMessage(""); }}>Use a different email or try again</button>
          <p className="mt-3"><Link href="/verify-email" className="font-semibold text-ocean underline underline-offset-4">Received a verification code instead?</Link></p>
        </div>
      </section>
    );
  }

  if (!isSignUp) {
    return (
      <section className="card-surface mx-auto max-w-lg p-5 sm:p-10">
        <h1 className="text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">{subscribeIntent ? "Log in to subscribe" : "Log in to your dashboard"}</h1>
        <form className="mt-8 space-y-5" onSubmit={submitEmailLink}>
          <label className="block text-left font-semibold text-ink">
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className="mt-2 w-full rounded-2xl border border-ocean/20 bg-white px-4 py-3.5 font-normal outline-none transition focus:border-ocean focus:ring-2 focus:ring-ocean/15"
            />
          </label>
          <p className="text-sm leading-6 text-ink/65">{subscribeIntent ? "We’ll email you a secure sign-in link. You can then continue to Stripe checkout." : "We will email you a secure link to your personal learning dashboard, including during your free trial. No password is needed."}</p>
          {message ? <p role="status" className={`rounded-2xl p-4 text-sm font-semibold ${status === "expired" ? "bg-portugalYellow/35 text-ink" : status === "error" ? "bg-portugalRed/10 text-portugalRed" : "bg-portugalGreen/10 text-portugalGreen"}`}>{message}</p> : null}
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex w-full items-center justify-center rounded-full bg-ocean px-5 py-3.5 font-semibold text-white transition hover:bg-ink disabled:cursor-wait disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Email my login link"}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-ink/75">New learner? <Link href={subscribeIntent?"/sign-up?subscribe=1":"/sign-up"} className="font-semibold text-portugalGreen underline underline-offset-4">{subscribeIntent?"Create an account":"Start your 14-day free trial"}</Link></p>
        <p className="mt-3 text-center text-sm"><Link href="/verify-email" className="font-semibold text-ocean underline underline-offset-4">Already have a verification code?</Link></p>
      </section>
    );
  }

  return (
    <section className="card-surface mx-auto max-w-lg p-5 sm:p-10">
      <h1 className="text-center text-3xl font-bold tracking-tight text-portugalGreen sm:text-4xl">
        {subscribeIntent ? "Create your subscription account" : "Start your 14-day free trial"}
      </h1>
      <p className="mx-auto mt-4 max-w-md text-center text-lg font-bold leading-7 text-portugalGreen">
        {subscribeIntent ? "Verify your email, then continue to secure £4.99/month checkout." : "Enter your name and email address. Verify your email to activate START. No card required."}
      </p>
      <form className="mt-8 space-y-5" onSubmit={submitEmailLink}>
        <label className="block text-left font-semibold text-ink">
          Name
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            className="mt-2 w-full rounded-2xl border border-portugalGreen/25 bg-white px-4 py-3.5 font-normal outline-none transition focus:border-portugalGreen focus:ring-2 focus:ring-portugalGreen/15"
          />
        </label>
        <label className="block text-left font-semibold text-ink">
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-2 w-full rounded-2xl border border-portugalGreen/25 bg-white px-4 py-3.5 font-normal outline-none transition focus:border-portugalGreen focus:ring-2 focus:ring-portugalGreen/15"
          />
        </label>
        {message ? <p role="status" className={`rounded-2xl p-4 text-sm font-semibold ${status === "expired" ? "bg-portugalYellow/35 text-ink" : "bg-portugalRed/10 text-portugalRed"}`}>{message}</p> : null}
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-full items-center justify-center rounded-full bg-portugalGreen px-5 py-3.5 font-semibold text-white transition hover:brightness-95 disabled:cursor-wait disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : subscribeIntent?"Verify email to subscribe":"Start free trial"}
        </button>
      </form>
      <p className="mt-4 text-xs leading-relaxed text-ink/65">One trial per learner. To protect free trials, we check verified email aliases and use a short-lived browser identifier and pseudonymised network indicators. Shared connections alone do not prevent registration.</p>
      <p className="mt-5 text-center text-sm text-ink/75">Already registered? <Link href={subscribeIntent?"/sign-in?subscribe=1":"/sign-in"} className="font-semibold text-portugalGreen underline underline-offset-4">{subscribeIntent?"Log in to subscribe":"Log in to my dashboard"}</Link></p>
    </section>
  );
}
