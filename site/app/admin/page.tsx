import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { trialAdminAccess } from "@/lib/trial-admin";
import { TrialMonitoringPanel } from "@/components/trial-monitoring-panel";

export const dynamic = "force-dynamic";
export default async function AdminPage() {
  const access = await trialAdminAccess();
  if (access === "signed-out") redirect("/sign-in");
  if (access !== "allowed") notFound();
  return <main className="page-shell space-y-6 py-6 sm:py-10">
    <Link href="/dashboard" className="inline-flex rounded-full border border-ocean/25 bg-white px-5 py-3 font-bold text-ocean">← My learning dashboard</Link>
    <TrialMonitoringPanel />
  </main>;
}
