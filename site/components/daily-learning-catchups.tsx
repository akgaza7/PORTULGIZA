"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type PreferenceResponse = { optedIn?: boolean; saved?: boolean; error?: string };

export function DailyLearningCatchups() {
  const [optedIn, setOptedIn] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [needsLogin, setNeedsLogin] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function loadPreference() {
      setLoading(true);
      setError("");
      setNeedsLogin(false);
      try {
        const response = await fetch("/api/subscriber/reminders", {
          cache: "no-store", signal: controller.signal
        });
        const result = await response.json() as PreferenceResponse;
        if (controller.signal.aborted) return;
        if (!response.ok || typeof result.optedIn !== "boolean") {
          setNeedsLogin(response.status === 401);
          setError(result.error ?? "We could not load your reminder preference. Please try again.");
          return;
        }
        setOptedIn(result.optedIn);
      } catch {
        if (!controller.signal.aborted) setError("We could not load your reminder preference. Please try again.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void loadPreference();
    return () => controller.abort();
  }, [reload]);

  async function savePreference(choice: boolean) {
    if (saving || loading) return;
    setSaving(true);
    setSaved(false);
    setError("");
    setNeedsLogin(false);
    try {
      const response = await fetch("/api/subscriber/reminders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ optedIn: choice })
      });
      const result = await response.json() as PreferenceResponse;
      if (!response.ok || result.saved !== true || result.optedIn !== choice) {
        setNeedsLogin(response.status === 401);
        setError(result.error ?? "Your choice could not be saved. Please try again.");
        return;
      }
      setOptedIn(result.optedIn);
      setSaved(true);
    } catch {
      setError("Your choice could not be saved. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section id="daily-learning-preference" className="card-surface mt-6 scroll-mt-6 p-5 sm:p-6" aria-labelledby="daily-learning-catchups-heading">
      <h2 id="daily-learning-catchups-heading" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        Daily learning catch-ups
      </h2>
      <p className="mt-2 leading-7 text-ink/65">Would you like daily learning reminders by email? You can change this preference at any time. Your free trial continues either way.</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap" role="group" aria-label="Daily learning catch-up preference">
        <button type="button" aria-pressed={optedIn === true} disabled={loading || saving || optedIn === null}
          onClick={() => void savePreference(true)}
          className="pg-decision inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-portugalGreen/30 bg-portugalGreen/5 px-4 py-2.5 font-semibold text-portugalGreen transition hover:bg-portugalGreen/10 disabled:opacity-60 sm:w-36">
          <span className="flex h-5 w-5 items-center justify-center rounded border border-portugalGreen" aria-hidden="true">{optedIn === true && "✓"}</span>
          Opt in
        </button>
        <button type="button" aria-pressed={optedIn === false} disabled={loading || saving || optedIn === null}
          onClick={() => void savePreference(false)}
          className="pg-decision inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-ocean/20 bg-white px-4 py-2.5 font-semibold text-ocean transition hover:bg-sky/10 disabled:opacity-60 sm:w-36">
          <span className="flex h-5 w-5 items-center justify-center rounded border border-ocean/40" aria-hidden="true">{optedIn === false && "✓"}</span>
          Opt out
        </button>
      </div>
      <p className="mt-3 text-sm text-ink/75" role="status">
        {loading ? "Loading your preference…" : saving ? "Saving your choice…" : saved
          ? optedIn ? "Preference saved — you have opted in to daily learning emails." : "Preference saved — you have opted out of daily learning emails."
          : optedIn === true ? "Daily learning emails: opted in." : optedIn === false ? "Daily learning emails: opted out." : ""}
      </p>
      {error && <div className="mt-3 rounded-xl bg-portugalRed/10 p-3 text-sm text-portugalRed" role="alert">
        <p>{error}</p>
        {needsLogin ? <Link href="/sign-in" className="mt-2 inline-block font-semibold underline">Sign in again</Link>
          : optedIn === null && <button type="button" onClick={() => setReload(n => n + 1)} className="mt-2 font-semibold underline">Try again</button>}
      </div>}
      <Link href="#core-phrases" className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-portugalGreen px-5 py-3 font-bold text-white transition hover:brightness-95">
        Continue learning
      </Link>
    </section>
  );
}
