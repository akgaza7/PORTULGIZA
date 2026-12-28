import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeaderActions, LearningNavigation, StudyPageSubtitle } from "@/components/header-actions";
import { PageFooterNavigation } from "@/components/page-footer-navigation";
import { PortugueseVoiceLayer } from "@/components/portuguese-voice-layer";
import { PageVoiceControls } from "@/components/voice-controls";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portulgiza | European Portuguese for beginners",
  description: "Build real-world European Portuguese confidence through short, practical daily lessons."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-pt-20">
      <body className="flex min-h-screen flex-col">
        <PortugueseVoiceLayer />
        <header className="mx-auto w-full max-w-[90rem] px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
          <nav
            aria-label="Main navigation"
            className="portulgiza-header-nav flex w-full flex-wrap items-center justify-between gap-3 rounded-[1.5rem] p-2 shadow-soft"
          >
            <div className="portulgiza-brand-group">
            <Link href="/" aria-label="Portulgiza home" className="portulgiza-brand-plate shrink-0 rounded-xl px-2 py-1 transition hover:opacity-90">
              <span className="portulgiza-brand-wordmark">
              <Image
                src="/portulgiza-logo-v2.png"
                alt="Portulgiza"
                width={1946}
                height={808}
                priority
                sizes="(max-width: 760px) 45vw, 368px"
                className="h-auto w-[10rem] sm:w-[13.5rem]"
              />
              </span>
              <span className="home-brand-copy">
                <strong>A little learning everyday</strong>
                <span>Learn European Portuguese through games, vocabulary, listening, matching and quizzes.</span>
              </span>
            </Link>
            </div>

            <div className="portulgiza-header-centre">
              <LearningNavigation />
              <div id="home-account-menu" />
            </div>

            <HeaderActions />
          </nav>
          <div className="mt-4 portulgiza-intro-row">
            <div className="portulgiza-intro-text">
            <p className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              A little learning everyday
            </p>
            <StudyPageSubtitle />
            </div>
            <div id="home-trial-info" />
          </div>
        </header>
        <PageVoiceControls />
        <div className="flex-1">{children}</div>
        <PageFooterNavigation />
      </body>
    </html>
  );
}
