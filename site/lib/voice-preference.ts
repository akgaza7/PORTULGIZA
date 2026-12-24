export const VOICE_PREFERENCE_KEY = "portulgiza-voice-enabled";
export const VOICE_PREFERENCE_EVENT = "portulgiza-voice-preference-change";
export const VOICE_NOTICE_EVENT = "portulgiza-voice-notice";
let enabledInMemory = true;
let notice = "";

export function isVoiceEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const saved = window.localStorage.getItem(VOICE_PREFERENCE_KEY);
    enabledInMemory = saved !== "false";
  } catch {}
  return enabledInMemory;
}

export function setVoiceEnabled(enabled: boolean) {
  if (typeof window === "undefined") return;
  enabledInMemory = enabled;
  try { window.localStorage.setItem(VOICE_PREFERENCE_KEY, String(enabled)); } catch {}
  window.dispatchEvent(new Event(VOICE_PREFERENCE_EVENT));
}

export function subscribeVoicePreference(listener: () => void) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === VOICE_PREFERENCE_KEY || event.key === null) listener();
  };
  window.addEventListener(VOICE_PREFERENCE_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(VOICE_PREFERENCE_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function setVoiceNotice(message: string) {
  notice = message;
  if (typeof window !== "undefined") window.dispatchEvent(new Event(VOICE_NOTICE_EVENT));
}

export function getVoiceNotice() { return notice; }
