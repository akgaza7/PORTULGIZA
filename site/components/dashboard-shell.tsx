"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArcadeShowcase } from "@/components/arcade-showcase";
import { getLearningAccess } from "@/lib/learning-access";
import { useProgressState } from "@/lib/storage";

export function DashboardShell({ signedIn }: { signedIn: boolean }) {
  const { progress, ready, subscriptionStatus, trialEndsAt, higherAccess, ownerAccess } = useProgressState();
  const access = getLearningAccess(progress, subscriptionStatus, trialEndsAt, new Date(), higherAccess, ownerAccess);
  const [accountMenu, setAccountMenu] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setAccountMenu(document.getElementById("home-account-menu"));
  }, []);

  return (
    <main className="page-shell home-learning-page">
      {accountMenu && !signedIn ? createPortal(<div className="home-header-account-actions" aria-label="Trial and account access">
        <Link href="/sign-in" className="home-header-account-primary">Log in to my dashboard</Link>
        <Link href="/dashboard/preview" className="home-header-account-secondary">Preview dashboard</Link>
      </div>, accountMenu) : null}
      


      <aside className="home-level-key" aria-labelledby="home-level-key-title"><h2 id="home-level-key-title">LEVEL KEY</h2><dl><div className="learning-choice-level--start"><dt>START</dt><dd>— BEGINNER</dd></div><div className="learning-choice-level--smooth"><dt>SMOOTH</dt><dd>— INTERMEDIATE</dd></div><div className="learning-choice-level--sturdy"><dt>STURDY</dt><dd>— ADVANCE</dd></div></dl></aside>
      <div id="learn" className="home-learning-choices scroll-mt-6" aria-label="Choose how to learn">
        <ArcadeShowcase ready={ready} signedIn={signedIn} paid={access.isPaidSubscriber||ownerAccess} ownerAccess={ownerAccess} testOnly={ownerAccess&&!access.isPaidSubscriber&&!access.isTrialActive} start={ready && access.canAccessStart} smooth={ready && access.canAccessSmooth} sturdy={ready && access.canAccessSturdy} />

        <section className="learning-choice-panel learning-choice-panel--study" aria-labelledby="study-heading">
          <div className="learning-choice-header">
            <h2 id="study-heading">STUDY with no games</h2>
          </div>
          <div className="learning-choice-levels" aria-label="Study levels">
            <article className="learning-choice-level learning-choice-level--start">
              <div className="learning-choice-frame">
              {access.canAccessStart ? (
                <Link href="/study/start" aria-label="Open START Study lessons" className="learning-choice-action">START</Link>
              ) : (
                <Link href="/sign-up" aria-label="Start the 14-day free START trial" className="learning-choice-action">START</Link>
              )}
              </div>
              
            </article>
            <article className="learning-choice-level learning-choice-level--smooth">
              <div className="learning-choice-frame">
              {access.canAccessSmooth ? (
                <Link href="/lesson/greetings?level=Intermediate#translate-crisis-game" aria-label="Open SMOOTH Study lessons" className="learning-choice-action">SMOOTH</Link>
              ) : (
                <span className="learning-choice-action learning-choice-action--locked" aria-disabled="true" aria-label="SMOOTH Study — locked" title="Pass both START Games and START Study and subscribe to unlock">🔒 SMOOTH</span>
              )}
              </div>
              
            </article>
            <article className="learning-choice-level learning-choice-level--sturdy">
              <div className="learning-choice-frame">
              {access.canAccessSturdy ? (
                <Link href="/lesson/greetings?level=Advanced#translate-crisis-game" aria-label="Open STURDY Study lessons" className="learning-choice-action">STURDY</Link>
              ) : (
                <span className="learning-choice-action learning-choice-action--locked" aria-disabled="true" aria-label="STURDY Study — locked" title="Pass both SMOOTH Games and SMOOTH Study and subscribe to unlock">🔒 STURDY</span>
              )}
              </div>
              
            </article>
          </div>
        </section>
      <aside className="home-trial-message home-study-info pg-home-trial-information" aria-label="Free trial and level access">
        {ownerAccess && <p className="pg-owner-notice"><strong>OWNER TEST ACCESS</strong><br/>All Games and Study levels unlocked.{!access.isPaidSubscriber&&!access.isTrialActive?" Test scores are not saved.":""}</p>}
        <h2>Play games and study free for 14 days.</h2>
        <p>No credit card required.</p>
        <p><strong>START:</strong> All 7 games and study lessons.</p>
        <p><strong>SMOOTH &amp; STURDY:</strong> 3 free game previews per level.</p>
        <p>Pass Games and Study, then subscribe to unlock the next level.</p>
        {!signedIn && <Link href="/sign-up" className="home-trial-link pg-start-action">Start free trial</Link>}
      </aside>
      </div>


    </main>
  );
}
