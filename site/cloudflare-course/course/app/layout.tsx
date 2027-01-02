import type { Metadata } from "next";
import Script from "next/script";
import Image from "next/image";
import Link from "next/link";
import { HeaderActions, LearningNavigation } from "@/components/header-actions";
import { PageFooterNavigation } from "@/components/page-footer-navigation";
import { PortugueseVoiceLayer } from "@/components/portuguese-voice-layer";
import { PageVoiceControls } from "@/components/voice-controls";
import { PORTULGIZA_THEME_CSS } from "@/lib/brand-theme";
import "./globals.css";
import "./creative-refresh.css";
import "./daily-practice.css";

export const metadata: Metadata = {
  title: "Portulgiza | European Portuguese",
  description: "Build real-world European Portuguese confidence through short, practical daily lessons."
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en" className="scroll-pt-20">
      <body className="flex min-h-screen flex-col">
        <style>{PORTULGIZA_THEME_CSS}</style>
        <aside style={{background:"#123654",color:"white",padding:"7px 10px",fontSize:13,textAlign:"center",fontWeight:600}}>TEST SITE · Progress stays in this browser. Accounts and payments are off.</aside><PortugueseVoiceLayer />
        <header className="pg-header">
          <div className="pg-header-bar">
            <Link href="/" className="pg-brand">
              <span className="pg-brand-wordmark"><Image src="/portulgiza-logo-v2.png" alt="Portulgiza" width={1946} height={808} priority sizes="(max-width: 760px) 45vw, 368px" /></span>
              <span className="pg-brand-copy"><strong>A little learning every day</strong><span>European Portuguese learning</span></span>
            </Link>
            <div className="pg-header-centre">
              <LearningNavigation />
              <div id="home-account-menu" />
            </div>
            <HeaderActions />
          </div>
          <div className="pg-trial-row"><div id="home-trial-info" /></div>
        </header>
        
        <div className="flex-1">{children}</div>
        <PageFooterNavigation />
        <Script src="/pg-analytics.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
