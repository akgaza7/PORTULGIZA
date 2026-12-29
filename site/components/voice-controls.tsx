"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { stopPortugueseVoice, getPortugueseVoiceGender, setPortugueseVoiceGender, type PortugueseVoiceGender } from "@/components/speech-button";
import {
  getVoiceNotice, isVoiceEnabled, setVoiceEnabled, setVoiceNotice,
  subscribeVoicePreference, VOICE_NOTICE_EVENT
} from "@/lib/voice-preference";

export function PageVoiceControls() {
  const pathname = usePathname();
  return pathname === "/" || pathname === "/study/start" || pathname === "/dashboard" || pathname === "/dashboard/preview" || pathname.startsWith("/assessment/") ? null : <VoiceControls />;
}

export function VoiceControls({ inline = false, compact = false }: { inline?: boolean; compact?: boolean } = {}) {
  const [enabled, setEnabled] = useState(true);
  const [notice, setNotice] = useState("");
  const [gender, setGender] = useState<PortugueseVoiceGender>("feminine");

  useEffect(() => {
    const update = () => {
      const next = isVoiceEnabled();
      setEnabled(next);
      if (!next) stopPortugueseVoice();
    };
    const updateNotice = () => setNotice(getVoiceNotice());
    update();
    setGender(getPortugueseVoiceGender());
    updateNotice();
    const unsubscribe = subscribeVoicePreference(update);
    window.addEventListener(VOICE_NOTICE_EVENT, updateNotice);
    return () => {
      unsubscribe();
      window.removeEventListener(VOICE_NOTICE_EVENT, updateNotice);
      stopPortugueseVoice();
    };
  }, []);

  return (
    <div className={compact ? "dashboard-voice" : inline ? "flex w-full flex-wrap items-center justify-center gap-2 py-2" : "pointer-events-none sticky top-0 z-40 mx-auto flex w-full max-w-[90rem] flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-1.5 sm:px-6 lg:px-8"}>
      {notice ? (
        <p role="status" className="max-w-md rounded-xl border border-portugalGold/40 bg-white px-3 py-2 text-xs font-semibold text-ink shadow-sm">
          {notice}
        </p>
      ) : <span role="status" className="sr-only" />}
      <button
        type="button"
        aria-pressed={enabled}
        aria-label={enabled ? "Voice on — turn voice off" : "Voice off — turn voice on"}
        onClick={() => {
          setVoiceNotice("");
          setVoiceEnabled(!isVoiceEnabled());
        }}
        className={`pg-audio-control pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold shadow-soft transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portugalGreen ${enabled ? "border-portugalGreen bg-portugalGreen text-white" : "border-portugalGreen/30 bg-white text-portugalGreen"}`}
      >
        <span aria-hidden="true">{enabled ? "🔊" : "🔇"}</span>
        Voice {enabled ? "on" : "off"}
      </button>
      <select className="pg-audio-control pg-voice-gender pointer-events-auto min-h-11 rounded-xl px-2 text-sm font-bold" aria-label="Portuguese voice" value={gender} onChange={e=>{const next=e.target.value as PortugueseVoiceGender;setGender(next);setPortugueseVoiceGender(next);}}><option value="feminine">FEMALE VOICE</option><option value="masculine">MALE VOICE</option></select>
    </div>
  );
}
