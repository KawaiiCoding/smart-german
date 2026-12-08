// Text-to-speech through the browser's built-in German voice. Works offline when the
// operating system has a German voice installed; silently does nothing otherwise.
const supported = () => typeof window !== "undefined" && "speechSynthesis" in window;

function germanVoice(): SpeechSynthesisVoice | undefined {
  const all = speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith("de"));
  // prefer a standard German (de-DE) on-device voice over regional or novelty voices
  return all.find((v) => v.lang === "de-DE" && v.localService) ?? all.find((v) => v.lang === "de-DE") ?? all[0];
}

function utter(text: string): SpeechSynthesisUtterance {
  const u = new SpeechSynthesisUtterance(text.replace(/…/g, " "));
  u.lang = "de-DE";
  u.rate = 0.9;
  const v = germanVoice();
  if (v) u.voice = v;
  return u;
}

export function say(text: string) {
  if (!supported()) return;
  const u = utter(text);
  if (speechSynthesis.speaking || speechSynthesis.pending) {
    // WebKit can drop an utterance queued in the same tick as cancel()
    speechSynthesis.cancel();
    window.setTimeout(() => speechSynthesis.speak(u), 60);
  } else speechSynthesis.speak(u);
}

/**
 * iOS Safari only lets a page speak after speech has been started once from a real user action.
 * Sentences spoken automatically (a card turns, a question appears) are triggered from code, so
 * every tap tries a silent utterance until one has actually started.
 */
export function unlockSpeechOnFirstTouch() {
  if (!supported()) return;
  let unlocked = false;
  const unlock = () => {
    if (unlocked || speechSynthesis.speaking) return;
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    u.onstart = () => { unlocked = true; window.removeEventListener("click", unlock, true); window.removeEventListener("touchend", unlock, true); };
    speechSynthesis.speak(u);
  };
  window.addEventListener("click", unlock, true);
  window.addEventListener("touchend", unlock, true);
}

export const shuffle = <T,>(a: T[]): T[] => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
