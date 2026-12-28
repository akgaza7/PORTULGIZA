/* eslint-disable @next/next/no-html-link-for-pages -- Owner links open standalone Arcade HTML documents and lesson anchors with a full navigation. */
import { ConnectedStudentProgressDashboard } from "@/components/student-progress-dashboard";
import { TrialMonitoringPanel } from "@/components/trial-monitoring-panel";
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
      {access.ownerAccess && <section className="pg-owner-dashboard"><h2>OWNER TEST ACCESS</h2><p>All levels are available for testing. The dashboard below continues to show actual earned passes, not owner permissions.{access.state==="owner"?" Test scores are not saved while there is no active subscription or trial.":""}</p><div className="pg-owner-links"><a href="/arcade/start">START GAMES</a><a href="/arcade/smooth">SMOOTH GAMES</a><a href="/arcade/sturdy">STURDY GAMES</a><a href="/study/start">START STUDY</a><a href="/lesson/greetings?level=Intermediate#translate-crisis-game">SMOOTH STUDY</a><a href="/lesson/greetings?level=Advanced#translate-crisis-game">STURDY STUDY</a></div></section>}
      {access.ownerAccess && <a href="/site-analytics" className="pg-start-action inline-flex my-3 px-4 py-2">SITE ANALYTICS</a>}
      <ConnectedStudentProgressDashboard />
      <TrialMonitoringPanel />
    </main>
  );
}
