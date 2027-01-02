"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {levels} from "@/lib/course-status";
export function LearningNavigation(){
 const pathname=usePathname();
 const level=levels.find(l=>pathname.split("/").includes(l))||"start";
 const [open,change]=useState(false);
 const button=useRef<HTMLButtonElement>(null);
 useEffect(()=>change(false),[pathname]);
 return <>
  <aside className="pt-notice">Test site · Progress saved in this browser<span> · Sign-in and payments off</span></aside>
  <header className="pt-top" onKeyDown={e=>{if(open&&e.key==="Escape"){change(false);button.current?.focus()}}}>
   <div className="pt-bar">
    <Link href="/" className="pt-logo" onClick={()=>change(false)}>
     <Image src="/portulgiza-logo-v2.png" alt="Portulgiza" width={1946} height={808} priority sizes="180px"/>
     <span>European Portuguese</span>
    </Link>
    <button className="pt-menu" ref={button} type="button" aria-expanded={open} aria-controls="pt-nav" onClick={()=>change(!open)}><span aria-hidden="true">{open?"×":"☰"}</span> {open?"Close":"Menu"}</button>
    <nav id="pt-nav" aria-label="Main navigation" data-open={open} onClick={()=>change(false)}>
     {pathname!=="/"&&<Link href="/">Home</Link>}
     <Link href={"/study/"+level} aria-current={pathname.startsWith("/study/")?"page":undefined}>Study</Link>
     <a href={"/arcade/"+level}>Games</a>
     <Link href={"/sounds/"+level} aria-current={pathname.startsWith("/sounds/")?"page":undefined}>Sound it out</Link>
     <Link href="/dashboard" aria-current={pathname.startsWith("/dashboard")?"page":undefined}>Dashboard</Link>
    </nav>
   </div>
  </header>
 </>;
}
export function HeaderActions(){return null}
