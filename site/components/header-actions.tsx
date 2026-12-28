"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function LearningNavigation() {
  const pathname=usePathname();
  const studying=pathname.startsWith("/study/")||pathname.startsWith("/lesson/");
  const dashboard=pathname==="/dashboard"||pathname==="/account";
  const home=pathname==="/";
  if(!home&&!studying&&!dashboard&&!pathname.startsWith("/dashboard/"))return null;
  return <div className="learning-main-navigation" aria-label="Learning navigation">
    <Link href="/" className="learning-nav-home" aria-current={home?"page":undefined}>Home</Link>
    <Link href="/study/start" className="learning-nav-study" aria-current={studying?"page":undefined}>Study</Link>
    <Link href="/arcade/start" className="learning-nav-games">Games</Link>
    <Link href="/dashboard" className="learning-nav-dashboard" aria-current={dashboard?"page":undefined}>Dashboard</Link>
    {home && <Link href="/sign-up" className="learning-nav-subscribe"><span>Subscribe £4.99</span><small>Monthly</small></Link>}
  </div>;
}

export function StudyPageSubtitle() {
  const pathname=usePathname();
  if(pathname==="/")return <p className="study-page-subtitle">Learn European Portuguese through games, vocabulary, listening, matching and quizzes.</p>;
  return pathname==="/study/start"?<p className="study-page-subtitle">Study European Portuguese through vocabulary, listening, matching and quizzes.</p>:null;
}

export function HeaderActions() {
  const home=usePathname()==="/";
  if(home)return <div className="home-header-visual"><Image src="/portulgiza-community-banner-v2.png" alt="Learners enjoying European Portuguese in Portugal" fill priority sizes="(max-width: 760px) 45vw, 368px" className="home-header-community-image" /></div>;
  return (
    <div className="portulgiza-header-actions flex flex-wrap items-center justify-end gap-2 sm:gap-3">
      <Link
        href="/sign-up"
        className="home-header-subscribe inline-flex flex-col items-center rounded-full border border-[#ffdc78] bg-[#ffdc78] px-4 py-2 text-xs font-bold uppercase leading-tight tracking-[0.1em] text-black transition hover:bg-[#ffe5a0] sm:px-5 sm:text-sm"
      >
        <span>Subscribe £4.99</span>
        <span className="mt-0.5 text-[0.6rem] tracking-[0.14em] text-[#514718] sm:text-[0.65rem]">Monthly</span>
      </Link>
    </div>
  );
}
