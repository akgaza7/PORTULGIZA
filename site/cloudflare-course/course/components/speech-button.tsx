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
  guide?: boolean;
};

const feminineVoiceNames = ["helia", "joana", "raquel", "fernanda", "ines", "inês", "maria", "catarina", "luciana", "francisca", "female", "mulher"];
const masculineVoiceNames = ["duarte", "joaquim", "jorge", "joao", "joão", "tiago", "antonio", "antónio", "ricardo", "cristiano", "male", "homem"];
let activeAudio: HTMLAudioElement | null = null;
let reusableAudio: HTMLAudioElement | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let audioContext: AudioContext | null = null;
let activeSource: AudioBufferSourceNode | null = null;
const decodedRecordings = new Map<string,Promise<AudioBuffer>>();
export function primePortugueseVoice(){
 if(typeof window==="undefined"||!isVoiceEnabled())return;
 try{const AC=window.AudioContext||((window as Window & {webkitAudioContext?:typeof AudioContext}).webkitAudioContext);if(AC){audioContext??=new AC();if(audioContext.state!=="running")void audioContext.resume().catch(()=>{});}}catch{}
 try{window.speechSynthesis?.getVoices();window.speechSynthesis?.resume()}catch{}
}
function decodeRecording(url:string,ctx:AudioContext){
 const previous=decodedRecordings.get(url);if(previous)return previous;
 const result=fetch(url,{cache:"force-cache",credentials:"same-origin"}).then(response=>{if(!response.ok)throw Error("Audio missing");return response.arrayBuffer()}).then(bytes=>ctx.decodeAudioData(bytes)).catch(err=>{decodedRecordings.delete(url);throw err});
 decodedRecordings.set(url,result);if(decodedRecordings.size>90){const oldest=decodedRecordings.keys().next().value;if(oldest)decodedRecordings.delete(oldest)}return result;
}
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
  const highQuality=(voice:SpeechSynthesisVoice)=>/neural|natural|premium|enhanced|online/i.test(voice.name+" "+voice.voiceURI);
  const preferredVoices=[...portugalVoices].sort((a,b)=>Number(highQuality(b))-Number(highQuality(a)));
  const matchedGenderVoice = preferredVoices.find((voice) => {
    const identity = `${voice.name} ${voice.voiceURI}`.toLocaleLowerCase();
    return genderNames.some((name) => name === "male" || name === "female" ? identity.split(/[^a-z]+/).includes(name) : identity.includes(name));
  });

  return matchedGenderVoice ?? preferredVoices.find(highQuality) ?? portugalVoices.find((voice) => voice.localService) ?? portugalVoices[0];
}

export function stopPortugueseVoice() {
  playbackGeneration++;
  pendingVoiceCleanup?.();
  pendingVoiceCleanup = null;
  if (activeAudio) { activeAudio.onended = activeAudio.onerror = activeAudio.onplay = null; activeAudio.pause(); }
  activeAudio = null;
  if(activeSource){activeSource.onended=null;try{activeSource.stop()}catch{}activeSource.disconnect();activeSource=null}
  if (activeUtterance) {activeUtterance.onend=activeUtterance.onerror=null;activeUtterance=null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }
}

export function speakEuropeanPortuguese(text: string, handlers: SpeechHandlers = {}) {
  if (typeof window === "undefined" || !text.trim()) return false;

  const interrupted=!!activeUtterance;
  stopPortugueseVoice();
  if (!isVoiceEnabled()) return false;
  primePortugueseVoice();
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
  let completed=false;
  const end = () => { if (current()&&!completed) {completed=true;activeUtterance=null;handlers.onEnd?.();} };
  const fail = () => {
    if (!current()||completed) return;
    completed=true;activeUtterance=null;
    setVoiceNotice("European Portuguese audio is unavailable for this phrase on your device. You can continue learning from the text.");
    handlers.onError?.();
  };

  // Separate slow takes keep natural pitch. The normal recording is still
  // available if a guide is opened for a word outside the core vocabulary.
  const guideKey="guide:"+normalizePortugueseText(text);
  const recordedAudio = (handlers.guide?portugueseAudioManifest[guideKey]?.[gender]:undefined)
    || portugueseAudioManifest[text]?.[gender] || findRecordedAudio(text, gender);
  let triedRecording = false, triedNative = false;
  const syntheticBackup = Boolean(recordedAudio?.includes("/fallback-"));
  // A generated offline clip guarantees coverage; prefer a natural Portugal device
  // voice for those clips, while preserving the original recorded speaker when available.
  const tryNative = () => {
    if (!current() || triedNative) return false;
    triedNative = true;
    const synth = window.speechSynthesis;
    if (!synth || !("SpeechSynthesisUtterance" in window)) return tryRecording() || (fail(), false);
    const play = () => {
      if (!current()) return true;
      const voice = findEuropeanPortugueseVoice(synth.getVoices(), gender);
      if (!voice) return false;
      const utterance = new SpeechSynthesisUtterance(text);
      activeUtterance = utterance;
      utterance.lang = "pt-PT";
      utterance.voice = voice;
      utterance.rate = handlers.rate ?? (handlers.guide?0.72:0.9);
      let timeout = 0;
      const cleanup = () => {
        window.clearTimeout(timeout);
        if (pendingVoiceCleanup === cleanup) pendingVoiceCleanup = null;
      };
      const recover = () => {
        cleanup();
        if (!current() || activeUtterance !== utterance) return;
        utterance.onstart = utterance.onend = utterance.onerror = null;
        activeUtterance = null;
        try { synth.cancel(); } catch {}
        if (!tryRecording()) fail();
      };
      utterance.onstart = () => { cleanup();start(); };
      utterance.onend = () => { cleanup();end(); };
      utterance.onerror = recover;
      pendingVoiceCleanup = cleanup;
      timeout = window.setTimeout(recover, 2800);
      try {
        synth.resume();
        if (interrupted) window.setTimeout(() => { if (current() && activeUtterance === utterance) { try { synth.speak(utterance); } catch { recover(); } } }, 100);
        else synth.speak(utterance);
      } catch { recover(); }
      return true;
    };
    if (play()) return true;
    // Do not silently wait for unavailable OS voices when a bundled clip exists.
    if (recordedAudio && !triedRecording) return tryRecording();
    const cleanup = () => {
      window.clearTimeout(timeout);
      synth.removeEventListener("voiceschanged", retry);
      if (pendingVoiceCleanup === cleanup) pendingVoiceCleanup = null;
    };
    const retry = () => { cleanup();if (current() && !play()) fail(); };
    const timeout = window.setTimeout(retry, 1200);
    pendingVoiceCleanup = cleanup;
    synth.addEventListener("voiceschanged", retry, { once: true });
    return true;
  };
  const recordingFailed = () => { if (current() && !tryNative()) fail(); };
  const playMedia = () => {
    if (!current() || !recordedAudio) return false;
    const element = reusableAudio ?? (reusableAudio = new Audio());
    activeAudio = element;
    element.preload = "auto";
    element.src = recordedAudio;
    let timer = 0;
    const cleanup = () => {
      window.clearTimeout(timer);
      if (pendingVoiceCleanup === cleanup) pendingVoiceCleanup = null;
    };
    const fallback = () => {
      if (activeAudio !== element || !current()) return;
      cleanup();
      activeAudio = null;
      element.onended = element.onerror = element.onplay = null;
      element.pause();
      recordingFailed();
    };
    element.onplay = () => { cleanup();start(); };
    element.onended = () => {
      if (activeAudio !== element || !current()) return;
      cleanup();activeAudio = null;end();
    };
    element.onerror = fallback;
    pendingVoiceCleanup = cleanup;
    timer = window.setTimeout(fallback, 5500);
    try { void element.play().catch(fallback); } catch { fallback(); }
    return true;
  };
  function tryRecording() {
    if (!current() || !recordedAudio || triedRecording) return false;
    triedRecording = true;
    const ctx = audioContext;
    if (ctx?.state !== "running") return playMedia();
    let waiting = true;
    const cleanup = () => {
      waiting = false;window.clearTimeout(timer);
      if (pendingVoiceCleanup === cleanup) pendingVoiceCleanup = null;
    };
    const tryMedia = () => { if (!waiting || !current()) return;cleanup();playMedia(); };
    const timer = window.setTimeout(tryMedia, 3500);
    pendingVoiceCleanup = cleanup;
    decodeRecording(recordedAudio, ctx).then(buffer => {
      if (!waiting || !current()) return;
      cleanup();
      if (ctx.state !== "running") { playMedia();return; }
      try {
        const source = ctx.createBufferSource();
        activeSource = source;source.buffer = buffer;source.connect(ctx.destination);
        source.onended = () => { if (activeSource === source) { activeSource = null;source.disconnect();end(); } };
        source.start();start();
      } catch { playMedia(); }
    }).catch(tryMedia);
    return true;
  }
  if (syntheticBackup && window.speechSynthesis && findEuropeanPortugueseVoice(window.speechSynthesis.getVoices(), gender)) return tryNative();
  return tryRecording() || tryNative();

}

/** Warm the next few test recordings after a user gesture, never start audio here. */
export function preloadPortugueseVoice(texts: readonly string[]) {
 const ctx = audioContext;
 if (!ctx || !isVoiceEnabled()) return;
 for (const text of texts.slice(0,3)) {
  const gender = resolvePortugueseVoiceGender(text);
  const url = portugueseAudioManifest[text]?.[gender] ?? findRecordedAudio(text,gender);
  if (url) void decodeRecording(url,ctx).catch(()=>{});
 }
}
