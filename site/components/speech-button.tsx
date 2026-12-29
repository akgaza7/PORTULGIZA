"use client";

import { portugueseAudioManifest } from "@/lib/portuguese-audio-manifest";
import { isVoiceEnabled, setVoiceNotice } from "@/lib/voice-preference";

export type PortugueseVoiceGender = "masculine" | "feminine";

type SpeechHandlers = {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
  voiceGender?: PortugueseVoiceGender;
  rate?: number;
};

const feminineVoiceNames = ["helia", "joana", "raquel", "fernanda", "ines", "inês", "maria", "catarina", "luciana", "francisca", "female", "mulher"];
const masculineVoiceNames = ["duarte", "joaquim", "jorge", "joao", "joão", "tiago", "antonio", "antónio", "ricardo", "cristiano", "male", "homem"];
let activeAudio: HTMLAudioElement | null = null;
let reusableAudio: HTMLAudioElement | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
export function getPortugueseVoiceGender(): PortugueseVoiceGender { try { return localStorage.getItem("portulgiza-voice-gender") === "masculine" ? "masculine" : "feminine"; } catch { return "feminine"; } }
export function setPortugueseVoiceGender(gender: PortugueseVoiceGender) { try { localStorage.setItem("portulgiza-voice-gender", gender); } catch {} }
let playbackGeneration = 0;
let pendingVoiceCleanup: (() => void) | null = null;
let normalizedAudioManifest: Map<string, (typeof portugueseAudioManifest)[string]> | null = null;

function normalizePortugueseText(text: string) {
  return text
    .trim()
    .normalize("NFC")
    .toLocaleLowerCase("pt-PT")
    .replace(/[.!?…,;:]+$/u, "")
    .replace(/\s+/g, " ");
}

export function resolvePortugueseVoiceGender(text: string, voiceGender?: PortugueseVoiceGender) {
  // Inês is the agreed speaker for this greeting. This affects only the
  // character voice; the lesson still correctly teaches dia as masculine.
  if (/\bbom dia\b/u.test(normalizePortugueseText(text))) return "feminine";

  return voiceGender ?? getPortugueseVoiceGender();
}

function findRecordedAudio(text: string, gender: PortugueseVoiceGender) {
  normalizedAudioManifest ??= new Map(
    Object.entries(portugueseAudioManifest).map(([recordedText, sources]) => [
      normalizePortugueseText(recordedText),
      sources
    ])
  );

  return normalizedAudioManifest.get(normalizePortugueseText(text))?.[gender];
}

function findEuropeanPortugueseVoice(voices: SpeechSynthesisVoice[], voiceGender?: PortugueseVoiceGender) {
  const portugalVoices = voices.filter((voice) => {
    const language = voice.lang.replace("_", "-").toLocaleLowerCase();
    const identity = `${voice.name} ${voice.voiceURI}`.toLocaleLowerCase();
    return language === "pt-pt" || (language.startsWith("pt-") && identity.includes("portugal"));
  });
  const genderNames = voiceGender === "feminine"
    ? feminineVoiceNames
    : voiceGender === "masculine"
      ? masculineVoiceNames
      : [];
  const matchedGenderVoice = portugalVoices.find((voice) => {
    const identity = `${voice.name} ${voice.voiceURI}`.toLocaleLowerCase();
    return genderNames.some((name) => identity.includes(name));
  });

  return matchedGenderVoice ?? portugalVoices.find((voice) => voice.localService) ?? portugalVoices[0];
}

export function stopPortugueseVoice() {
  playbackGeneration++;
  pendingVoiceCleanup?.();
  pendingVoiceCleanup = null;
  if (activeAudio) { activeAudio.onended = activeAudio.onerror = activeAudio.onplay = null; activeAudio.pause(); }
  activeAudio = null;
  activeUtterance = null;
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}

export function speakEuropeanPortuguese(text: string, handlers: SpeechHandlers = {}) {
  if (typeof window === "undefined" || !text.trim()) return false;

  stopPortugueseVoice();
  if (!isVoiceEnabled()) return false;
  setVoiceNotice("");
  const token = playbackGeneration;
  const current = () => token === playbackGeneration && isVoiceEnabled();
  const gender = resolvePortugueseVoiceGender(text, handlers.voiceGender);
  let started = false;
  const start = () => {
    if (!current() || started) return;
    started = true;
    handlers.onStart?.();
  };
  const end = () => { if (current()) handlers.onEnd?.(); };
  const fail = () => {
    if (!current()) return;
    setVoiceNotice("European Portuguese audio is unavailable for this phrase on your device. You can continue learning from the text.");
    handlers.onError?.();
  };

  // Use the existing European Portuguese system voice if a recording is unavailable or fails.
  const native = () => {
    if (!current()) return false;
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      fail();
      return false;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    activeUtterance = utterance;
    utterance.lang = "pt-PT";
    utterance.rate = handlers.rate ?? 0.9;
    utterance.onstart = start;
    utterance.onend = end;
    utterance.onerror = fail;

    const play = () => {
      if (!current()) return true;
      const portugalVoice = findEuropeanPortugueseVoice(window.speechSynthesis.getVoices(), gender);
      if (!portugalVoice) return false;
      utterance.voice = portugalVoice;
      try { window.speechSynthesis.speak(utterance); return true; }
      catch { fail(); return true; }
    };

    if (!play()) {
      const cleanup = () => {
        window.clearTimeout(timeout);
        window.speechSynthesis.removeEventListener("voiceschanged", retry);
        if (pendingVoiceCleanup === cleanup) pendingVoiceCleanup = null;
      };
      const retry = () => {
        cleanup();
        if (current() && !play()) fail();
      };
      const timeout = window.setTimeout(retry, 1200);
      pendingVoiceCleanup = cleanup;
      window.speechSynthesis.addEventListener("voiceschanged", retry, { once: true });
    }
    return true;
  };

  const recordedAudio = portugueseAudioManifest[text]?.[gender] ?? findRecordedAudio(text, gender);
  if (recordedAudio) {
    const audio = reusableAudio ?? (reusableAudio = new Audio());
    audio.src = recordedAudio;
    activeAudio = audio;
    audio.preload = "auto";
    audio.onplay = start;
    audio.onended = () => {
      if (activeAudio !== audio || !current()) return;
      activeAudio = null;
      end();
    };
    const fallback = () => {
      if (activeAudio !== audio || !current()) return;
      activeAudio = null;
      audio.pause();
      native();
    };
    audio.onerror = fallback;
    try { void audio.play().catch(fallback); } catch { fallback(); }
    return true;
  }
  return native();
}
