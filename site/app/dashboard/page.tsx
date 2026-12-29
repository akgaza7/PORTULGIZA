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
      {access.ownerAccess && <section className="pg-owner-dashboard"><div className="pg-owner-heading"><h2>OWNER TEST ACCESS</h2><a href="/site-analytics" className="pg-start-action">SITE ANALYTICS</a></div><p>All levels unlocked for testing. Actual learning progress is shown below.{access.state==="owner"?" Test scores are not saved.":""}</p><div className="pg-owner-groups"><div className="pg-owner-group" aria-label="Games levels"><h3>GAMES</h3><div className="pg-owner-links pg-owner-games"><a href="/arcade/start" aria-label="START games">START</a><a href="/arcade/smooth" aria-label="SMOOTH games">SMOOTH</a><a href="/arcade/sturdy" aria-label="STURDY games">STURDY</a></div></div><div className="pg-owner-group" aria-label="Study levels"><h3>STUDY</h3><div className="pg-owner-links pg-owner-study"><a href="/study/start" aria-label="START study">START</a><a href="/lesson/greetings?level=Intermediate#translate-crisis-game" aria-label="SMOOTH study">SMOOTH</a><a href="/lesson/greetings?level=Advanced#translate-crisis-game" aria-label="STURDY study">STURDY</a></div></div></div></section>}
      <ConnectedStudentProgressDashboard />
      <TrialMonitoringPanel />
    </main>
  );
}
