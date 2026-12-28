"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function LearningNavigation() {
  const pathname=usePathname();
  const studying=pathname.startsWith("/study/")||pathname.startsWith("/lesson/");
  const dashboard=pathname.startsWith("/dashboard")||pathname==="/account";
  const home=pathname==="/";
  // Arcade serves standalone HTML rather than a React page; navigate the full document.
  const arcadeHref="/arcade/start";
  return <nav className="pg-nav" aria-label="Main navigation">
    {!home && <Link href="/" className="pg-nav-item pg-nav-home">Home</Link>}
    <Link href="/study/start" className="pg-nav-item pg-nav-study" aria-current={studying?"page":undefined}>Study</Link>
    <a href={arcadeHref} className="pg-nav-item pg-nav-games" aria-current={pathname.startsWith("/arcade/")?"page":undefined}>Games</a>
    <Link href="/dashboard" className="pg-nav-item pg-nav-dashboard" aria-current={dashboard?"page":undefined}>Dashboard</Link>
    <Link href="/sign-up" className="pg-nav-item pg-nav-subscribe" aria-current={pathname==="/sign-up"?"page":undefined}><span>Subscribe £4.99</span><small>Monthly</small></Link>
  </nav>;
}

export function HeaderActions() {
  return <div className="pg-header-picture"><Image src="/portulgiza-community-banner-v2.png" alt="Learners enjoying European Portuguese in Portugal" fill priority sizes="(max-width: 760px) 45vw, 368px" /></div>;
}
