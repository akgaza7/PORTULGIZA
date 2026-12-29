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
  const [openingStudy, setOpeningStudy] = useState<"start"|"smooth"|"sturdy"|null>(null);
  useEffect(() => {
    setAccountMenu(document.getElementById("home-account-menu"));
    const resetOpening = () => setOpeningStudy(null);
    window.addEventListener("pageshow", resetOpening);
    return () => window.removeEventListener("pageshow", resetOpening);
  }, []);

  return (
    <main className="page-shell home-learning-page">
      {accountMenu && !signedIn ? createPortal(<div className="home-header-account-actions" aria-label="Trial and account access">
        <Link href="/sign-in" className="home-header-account-primary">Log in to my dashboard</Link>
        <Link href="/dashboard/preview" className="home-header-account-secondary">Preview dashboard</Link>
      </div>, accountMenu) : null}
      


      <aside className="pg-home-hero" aria-label="Free trial and level access">
        <div className="pg-hero-copy">
        {ownerAccess && <p className="pg-owner-notice"><strong>OWNER TEST ACCESS</strong><br/>All learning levels unlocked.{!access.isPaidSubscriber&&!access.isTrialActive?" Test scores are not saved.":""}</p>}
        <h1>14 days free. No credit card.</h1>
        <p><strong>START:</strong> 10 required games + extra transport practice + real world lessons. <strong>SMOOTH &amp; STURDY:</strong> 3 previews each.</p>
        <p>Pass both learning modes, then subscribe to unlock the next level.</p>
        {!signedIn && <Link href="/sign-up" className="home-trial-link pg-start-action">Start free trial</Link>}
      </div><div className="pg-hero-art" aria-hidden="true"/>
      </aside>
      <div id="learn" className="home-learning-choices scroll-mt-6" aria-label="Choose how to learn">
        <ArcadeShowcase ready={ready} signedIn={signedIn} paid={access.isPaidSubscriber||ownerAccess} ownerAccess={ownerAccess} testOnly={ownerAccess&&!access.isPaidSubscriber&&!access.isTrialActive} start={ready && access.canAccessStart} smooth={ready && access.canAccessSmooth} sturdy={ready && access.canAccessSturdy} />

        <section className="learning-choice-panel learning-choice-panel--study" aria-labelledby="study-heading">
          <div className="learning-choice-header">
            <h2 id="study-heading">Real world mode learning</h2>
          </div>
          <div className="learning-choice-levels" aria-label="Real world mode learning levels">
            {([
              {id:"start",difficulty:"Beginner",allowed:access.canAccessStart,href:"/study/start",previous:""},
              {id:"smooth",difficulty:"Intermediate",allowed:access.canAccessSmooth,href:"/lesson/greetings?level=Intermediate#translate-crisis-game",previous:"START"},
              {id:"sturdy",difficulty:"Advanced",allowed:access.canAccessSturdy,href:"/lesson/greetings?level=Advanced#translate-crisis-game",previous:"SMOOTH"}
            ] as const).map(item => {
              const name = item.id.toUpperCase();
              const locked = item.id !== "start" && !item.allowed;
              const opening = openingStudy === item.id;
              const label = <><span className="pg-level-choice-name">{name}</span><span className="pg-level-choice-difficulty">{item.difficulty}</span><span className="pg-level-choice-state" aria-hidden="true">{locked?"🔒 Locked":opening?"✓ Opening…":""}</span></>;
              return <article key={item.id} className={"learning-choice-level learning-choice-level--"+item.id}>
                <div className="learning-choice-frame">
                  {locked ? <span className="learning-choice-action learning-choice-action--locked" aria-disabled="true" aria-label={name+" — "+item.difficulty+", locked"} title={"Pass both "+item.previous+" learning modes and subscribe to unlock"}>{label}</span> :
                    <Link href={item.allowed?item.href:"/sign-up"} aria-label={item.allowed?"Open "+name+" real world lessons":"Start the 14-day free START trial"} data-opening={opening?"true":undefined} onClick={event=>{if(!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey)setOpeningStudy(item.id)}} className="learning-choice-action">{label}</Link>}
                </div>
              </article>;
            })}
          </div>
        </section>

      </div>


    <section className="pg-level-tests" aria-label="Level tests"><strong>LEVEL TESTS</strong>{(["start","smooth","sturdy"] as const).map(level=>{const allowed=level==="start"?access.canAccessStart:level==="smooth"?access.canAccessSmooth:access.canAccessSturdy;return allowed?<Link href={("/assessment/"+level) as Route} key={level}>{level.toUpperCase()} · Test</Link>:level==="start"?<Link href="/sign-up" key={level}>START · Test</Link>:<span key={level} className="pg-test-locked">{level.toUpperCase()} · Locked</span>})}</section>
    <section className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e8d4aa] bg-[#fff3d9] p-4"><div><h2 className="font-bold text-lg">Discover Portuguese food &amp; culture</h2><p className="text-sm">Learn dishes and everyday food vocabulary with Portuguese audio.</p></div><Link href="/food" className="rounded-xl bg-[#167667] px-4 py-2 font-bold text-white">Explore food →</Link><Link href="/token-study" className="rounded-xl border border-[#167667] px-4 py-2 font-bold text-[#167667]">Learn the tokens →</Link></section>
    </main>
  );
}
