"use client";
import type { Route } from "next";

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
      


      <aside className="pg-home-hero" aria-label="Free trial and level access">
        <div className="pg-hero-copy">
        {ownerAccess && <p className="pg-owner-notice"><strong>OWNER TEST ACCESS</strong><br/>All Games and Study levels unlocked.{!access.isPaidSubscriber&&!access.isTrialActive?" Test scores are not saved.":""}</p>}
        <h1>14 days free. No credit card.</h1>
        <p><strong>START:</strong> 9 games + study. <strong>SMOOTH &amp; STURDY:</strong> 3 previews each.</p>
        <p>Pass both Games and Study, then subscribe to unlock the next level.</p>
        {!signedIn && <Link href="/sign-up" className="home-trial-link pg-start-action">Start free trial</Link>}
      </div><div className="pg-hero-art" aria-hidden="true"/>
      </aside>
      <aside className="home-level-key" aria-labelledby="home-level-key-title"><h2 id="home-level-key-title">LEVEL KEY</h2><dl><div data-key-level="start"><dt>START</dt><dd>— BEGINNER</dd></div><div data-key-level="smooth"><dt>SMOOTH</dt><dd>— INTERMEDIATE</dd></div><div data-key-level="sturdy"><dt>STURDY</dt><dd>— ADVANCE</dd></div></dl></aside>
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

      </div>


    <section className="pg-level-tests" aria-label="Level tests"><strong>LEVEL TESTS</strong>{(["start","smooth","sturdy"] as const).map(level=>{const allowed=level==="start"?access.canAccessStart:level==="smooth"?access.canAccessSmooth:access.canAccessSturdy;return allowed?<Link href={("/assessment/"+level) as Route} key={level}>{level.toUpperCase()} · Test</Link>:level==="start"?<Link href="/sign-up" key={level}>START · Test</Link>:<span key={level} className="pg-test-locked">{level.toUpperCase()} · Locked</span>})}</section>
    <section className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e8d4aa] bg-[#fff3d9] p-4"><div><h2 className="font-bold text-lg">Discover Portuguese food &amp; culture</h2><p className="text-sm">Learn dishes and everyday food vocabulary with Portuguese audio.</p></div><Link href="/food" className="rounded-xl bg-[#167667] px-4 py-2 font-bold text-white">Explore food →</Link><Link href="/token-study" className="rounded-xl border border-[#167667] px-4 py-2 font-bold text-[#167667]">Learn the tokens →</Link></section>
    </main>
  );
}
