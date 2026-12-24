import { ConnectedStudentProgressDashboard } from "@/components/student-progress-dashboard";
import Link from "next/link";
import { trialAdminAccess } from "@/lib/trial-admin";
import { redirect } from "next/navigation";
import { getTrialAccess } from "@/lib/trial-access";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const access = await getTrialAccess();
  if (access.state === "signed_out") redirect("/sign-in");
  if (access.state === "expired") redirect("/subscribe-required");
  return (
    <main className="page-shell py-4 sm:py-6">
      <h1 className="sr-only">Learning dashboard</h1>
      {await trialAdminAccess() === "allowed" && <Link href="/admin" className="mb-4 inline-flex rounded-full border border-ocean/25 bg-white px-5 py-3 text-sm font-bold text-ocean">Admin · Trial monitoring</Link>}
      <ConnectedStudentProgressDashboard />
    </main>
  );
}
