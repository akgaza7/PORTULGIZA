import type { Metadata } from "next";
import Script from "next/script";
import { LearningNavigation } from "@/components/header-actions";
import { PageFooterNavigation } from "@/components/page-footer-navigation";
import { PortugueseVoiceLayer } from "@/components/portuguese-voice-layer";

import { PORTULGIZA_THEME_CSS } from "@/lib/brand-theme";
import "./globals.css";
import "./creative-refresh.css";
import "./daily-practice.css";
import "./portugal.css";

export const metadata: Metadata = {
  title: "Portulgiza | European Portuguese",
  description: "Build real-world European Portuguese confidence through short, practical daily lessons."
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en" className="scroll-pt-20">
      <body className="pt-calm flex min-h-screen flex-col">
        <style>{PORTULGIZA_THEME_CSS}</style>
        <PortugueseVoiceLayer />
        <LearningNavigation/>
        <div className="flex-1">{children}</div>
        <PageFooterNavigation />
        <Script src="/pg-analytics.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
