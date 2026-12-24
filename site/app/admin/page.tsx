import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { trialAdminAccess } from "@/lib/trial-admin";

export const dynamic = "force-dynamic";

type TrialEvent = { id: string; occurred_at: string; email_hint: string; outcome: string; flags: string[]; reviewed_at: string | null };
type MonitoringData = { requests: number; activated: number; flagged: number; throttled: number; duplicates: number; events: TrialEvent[] };
const labels: Record<string,string> = {
  gmail_alias: "Gmail alias", existing_trial: "Earlier trial", disposable_email: "Known temporary email",
  same_browser: "Another email on this browser", shared_ip: "Multiple emails on network",
  email_rate_limit: "Email request limit", network_rate_limit: "Network request limit",
  duplicate_verified_email: "Repeat verified trial prevented"
};
const outcomes: Record<string,string> = { requested: "Registration requested", throttled: "Temporarily limited", activated: "Trial activated", duplicate: "Repeat trial prevented" };
const time = (value: string) => new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/London" }).format(new Date(value));
async function reviewEvent(form: FormData) {
  "use server";
  if (await trialAdminAccess() !== "allowed") notFound();
  const id = form.get("id");
  if (typeof id !== "string" || !/^[a-f0-9-]{36}$/i.test(id)) return;
  const { error } = await createAdminClient().rpc("review_trial_event", { p_id: id });
  if (error) throw new Error("Unable to mark this event reviewed.");
  revalidatePath("/admin");
}

export default async function AdminPage() {
  const access = await trialAdminAccess();
  if (access === "signed-out") redirect("/sign-in");
  if (access !== "allowed") notFound();
  const { data, error } = await createAdminClient().rpc("trial_monitor_dashboard");
  const monitor = data as MonitoringData | null;
  return (
    <main className="page-shell space-y-6 py-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="text-sm font-semibold text-ocean">← Back to Portulgiza</Link>
        <span className="rounded-full bg-portugalGreen/10 px-4 py-2 text-sm font-bold text-portugalGreen">Administrator only</span>
      </div>
      <header>
        <p className="text-sm font-semibold text-ocean">Administration</p>
        <h1 className="mt-1 text-3xl font-extrabold text-ink sm:text-5xl">Trial monitoring</h1>
        <p className="mt-2 text-ink/75">Last 90 days · Registration activity, repeat trial prevention and signals for review.</p>
      </header>
      {error || !monitor ? <p role="alert" className="card-surface p-5 text-portugalRed">Monitoring is temporarily unavailable. Please refresh and try again.</p> : <>
        <section aria-label="Trial monitoring totals" className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          {[
            ["Requests", monitor.requests], ["Activated trials", monitor.activated], ["Needs review", monitor.flagged],
            ["Rate limited", monitor.throttled], ["Repeat trials prevented", monitor.duplicates]
          ].map(([label, count]) => <div className="card-surface p-4" key={label}><p className="text-sm font-semibold text-ink/70">{label}</p><p className="mt-2 text-3xl font-extrabold text-portugalGreen">{count}</p></div>)}
        </section>
        <section className="card-surface p-4 sm:p-6">
          <h2 className="text-2xl font-bold text-ink">Recent activity</h2>
          <p className="mt-2 text-sm text-ink/75">Flagged activity is prioritised. A shared browser or network is not proof of abuse. Mark an event reviewed after checking it; this does not suspend any learner.</p>
          <div className="mt-6 space-y-3">
            {monitor.events.length === 0 && <p className="rounded-xl bg-sand/30 p-5 text-ink/75">No registration activity yet.</p>}
            {monitor.events.map((event) => <article key={event.id} className="rounded-2xl border border-ocean/15 bg-white p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><h3 className="font-bold text-ink">{outcomes[event.outcome] ?? event.outcome}</h3><p className="mt-1 break-all text-sm text-ink/75">{event.email_hint} · {time(event.occurred_at)}</p></div>
                {event.flags.length > 0 && !event.reviewed_at ? <form action={reviewEvent}><input type="hidden" name="id" value={event.id}/><button className="rounded-full border border-ocean/25 px-4 py-2 text-sm font-bold text-ocean hover:bg-sand/40">Mark reviewed</button></form> : event.reviewed_at ? <span className="text-sm font-semibold text-portugalGreen">Reviewed</span> : null}
              </div>
              {!!event.flags.length && <ul className="mt-3 flex flex-wrap gap-2">{event.flags.map(flag => <li key={flag} className="rounded-full bg-portugalGold/25 px-3 py-1 text-xs font-semibold text-ink">{labels[flag] ?? flag}</li>)}</ul>}
            </article>)}
          </div>
        </section>
        <section className="rounded-2xl border border-ocean/15 bg-white/70 p-5 text-sm leading-6 text-ink/75">
          <h2 className="font-bold text-ink">How safeguards work</h2>
          <p className="mt-2">The first verified eligible email starts a 14-day START trial. Gmail dot variations and plus aliases share a single trial claim. Repeated new registrations are temporarily limited to three per email and fifteen per network every 15 minutes. Existing accounts can still request a secure sign-in link. Known temporary email domains and repeated browser/network use are review signals, not automatic account bans.</p>
          <p className="mt-2">No raw network addresses or browser identifiers are displayed or retained in the monitoring database. Activity is masked and retained for up to 90 days of active registration processing. The pseudonymous trial claim stops the same verified address reusing a trial.</p>
        </section>
      </>}
    </main>
  );
}
