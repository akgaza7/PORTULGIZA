"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function LearningNavigation() {
  const pathname=usePathname();
  const level=pathname.split("/").find(s=>["start","smooth","sturdy"].includes(s))||"start";
  const studying=pathname.startsWith("/study/")||pathname.startsWith("/lesson/");
  const dashboard=pathname.startsWith("/dashboard")||pathname==="/account";
  const home=pathname==="/";
  return <nav className="pg-nav" aria-label="Main navigation">
    {!home && <Link href="/" className="pg-nav-item pg-nav-home">Home</Link>}
    <Link href={"/study/"+level} className="pg-nav-item pg-nav-study" aria-current={studying?"page":undefined}>Study</Link>
    <a href={home?"#arcade-heading":"/arcade/"+level} className="pg-nav-item pg-nav-games">Games</a>
    <Link href="/dashboard" className="pg-nav-item pg-nav-dashboard" aria-current={dashboard?"page":undefined}>Dashboard</Link>
    <Link href={"/sounds/"+level} className="pg-nav-item pg-nav-subscribe" aria-current={pathname.startsWith("/sounds/")?"page":undefined}>Sound it out</Link>
  </nav>;
}

export function HeaderActions() {
  return <div className="pg-header-picture"><Image src="/portulgiza-community-banner-v2.png" alt="Learners enjoying European Portuguese in Portugal" fill priority sizes="(max-width: 760px) 45vw, 368px" /></div>;
}
