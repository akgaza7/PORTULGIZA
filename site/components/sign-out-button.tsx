"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton({ label = "Sign out", className = "rounded-full border border-ocean/15 bg-white px-4 py-2 text-sm font-semibold text-ocean hover:border-ocean/35" }: { label?: string; className?: string } = {}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  async function signOut() {
    if (busy) return;
    setBusy(true);
    setError(false);
    try {
      const { error } = await createClient().auth.signOut({ scope: "local" });
      if (error) throw error;
      window.location.replace("/");
    } catch {
      setError(true);
      setBusy(false);
    }
  }
  return <>
    <button type="button" disabled={busy} onClick={signOut} className={className}>{busy ? "Logging out…" : label}</button>
    {error && <span role="alert" className="rounded-lg bg-white px-2 py-1 text-xs text-portugalRed">Could not log out. Please try again.</span>}
  </>;
}
