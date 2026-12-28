"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArcadeShowcase } from "@/components/arcade-showcase";
import { SignOutButton } from "@/components/sign-out-button";
import { getLearningAccess } from "@/lib/learning-access";
import { useProgressState } from "@/lib/storage";

export function DashboardShell({ signedIn }: { signedIn: boolean }) {
  const { progress, ready, subscriptionStatus, trialEndsAt, higherAccess } = useProgressState();
  const access = getLearningAccess(progress, subscriptionStatus, trialEndsAt, new Date(), higherAccess);
  const [accountMenu, setAccountMenu] = useState<HTMLElement | null>(null);
  useEffect(() => { setAccountMenu(document.getElementById("home-account-menu")); }, []);

  return (
    <main className="page-shell home-learning-page">
      {accountMenu ? createPortal(<div className="home-header-account-actions" aria-label="Trial and account access">
        {signedIn ? (
          <>
            <SignOutButton label="Log out" className="home-header-account-secondary" />
          </>
        ) : (
          <>
            <Link href="/sign-in" className="home-header-account-primary">Log in to my dashboard</Link>
            <Link href="/dashboard/preview" className="home-header-account-secondary">Preview dashboard</Link>
          </>
        )}
      </div>, accountMenu) : null}

      <div className="home-community-row">
      <section className="hero-panel home-community-banner relative mx-auto aspect-[5/2] w-full overflow-hidden rounded-[1.5rem]">
        <Image
          src="/portulgiza-community-banner-v2.png"
          alt="Inês and Tiago learning with older and younger people from diverse backgrounds in Portugal"
          fill
          priority
          sizes="(max-width: 640px) 100vw, 600px"
          className="object-cover object-center"
        />
      </section>
      <aside className="home-trial-message" aria-label="Free trial and level access">
        <h2>Play games and study free for 14 days.</h2>
        <p>No credit card required.</p>
        <p>Complete both Games and Study at each level and subscribe to unlock the next level.</p>
        <p>Try three free games at SMOOTH and STURDY. Sample scores aren’t saved.</p>
        {!signedIn && <Link href="/sign-up" className="home-trial-link">Start free trial</Link>}
      </aside>
      </div>

      <div id="learn" className="home-learning-choices scroll-mt-6" aria-label="Choose how to learn">
        <ArcadeShowcase start={ready && access.canAccessStart} smooth={ready && access.canAccessSmooth} sturdy={ready && access.canAccessSturdy} />

        <section className="learning-choice-panel learning-choice-panel--study" aria-labelledby="study-heading">
          <div className="learning-choice-header">
            <h2 id="study-heading">Study</h2>
            <p>Build your EU Portuguese with guided vocabulary, listening, matching and quizzes.</p>
          </div>
          <div className="learning-choice-levels" aria-label="Study levels">
            <article className="learning-choice-level learning-choice-level--start">
              <p>Beginner</p>
              {access.canAccessStart ? (
                <Link href="/study/start" aria-label="Open START Study lessons" className="learning-choice-action">START Study</Link>
              ) : (
                <Link href="/sign-up" aria-label="Start the 14-day free START trial" className="learning-choice-action">START Study</Link>
              )}
            </article>
            <article className="learning-choice-level learning-choice-level--smooth">
              <p>Intermediate</p>
              {access.canAccessSmooth ? (
                <Link href="/lesson/greetings?level=Intermediate#translate-crisis-game" aria-label="Open SMOOTH Study lessons" className="learning-choice-action">SMOOTH Study</Link>
              ) : (
                <span className="learning-choice-action learning-choice-action--locked" aria-disabled="true" aria-label="SMOOTH Study — locked" title="Pass both START Games and START Study and subscribe to unlock">🔒 SMOOTH Study</span>
              )}
            </article>
            <article className="learning-choice-level learning-choice-level--sturdy">
              <p>Advanced</p>
              {access.canAccessSturdy ? (
                <Link href="/lesson/greetings?level=Advanced#translate-crisis-game" aria-label="Open STURDY Study lessons" className="learning-choice-action">STURDY Study</Link>
              ) : (
                <span className="learning-choice-action learning-choice-action--locked" aria-disabled="true" aria-label="STURDY Study — locked" title="Pass both SMOOTH Games and SMOOTH Study and subscribe to unlock">🔒 STURDY Study</span>
              )}
            </article>
          </div>
        </section>

      <section className="home-study-info" aria-labelledby="start-trial-heading">
        <h1 id="start-trial-heading" className="home-study-info-title">
          Lessons begin with <span className="text-portugalGreen">START</span>—your free 14-day European Portuguese learning time, with no credit card required. Learn essential words for daily life.
        </h1>

        <div className="home-study-info-details">
          <p>
            Your learning is tracked by your dashboard. Your progress will show what you know and highlight what needs a quick replay.
          </p>
          <p>
            Choose whether to receive daily learning prompts by email. You can change your preference from your START lessons.
          </p>
          <p>
            Once the trial ends, you can subscribe for £4.99 a month. The lessons will progress to higher, more dynamic levels that build your language skills. Cancel anytime.
          </p>
        </div>
      </section>
      </div>


    </main>
  );
}
