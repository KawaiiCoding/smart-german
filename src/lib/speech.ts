// Text-to-speech through the device's built-in German voice. Works offline when the operating
// system has a German voice installed.
//
// iOS rules this file is written around:
//  - speak() must be called synchronously inside a tap until speech has been started once;
//    anything deferred with a timer is silently dropped;
//  - after that first tap-started utterance, speech started from code is allowed.
const supported = () => typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

export function germanVoices(): SpeechSynthesisVoice[] {
  return supported() ? speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().replace("_", "-").startsWith("de")) : [];
}
function germanVoice(): SpeechSynthesisVoice | undefined {
  const all = germanVoices();
  const de = all.filter((v) => v.lang.replace("_", "-") === "de-DE");
  // a standard on-device German voice if there is one, otherwise any German voice
  return de.find((v) => v.localService) ?? de[0] ?? all[0];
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
  // Everything here stays synchronous: on iOS a speak() that is delayed by a timer loses the tap
  // that allows it. cancel() clears anything still playing; resume() un-sticks a paused engine.
  speechSynthesis.cancel();
  speechSynthesis.resume();
  speechSynthesis.speak(utter(text));
}

/**
 * The first tap anywhere starts one empty utterance. That is enough for iOS to allow the speech
 * the app starts by itself afterwards (a new card, a new question). It runs once and never
 * touches the queue again, so it cannot interfere with a sentence the same tap asks for.
 */
export function unlockSpeechOnFirstTouch() {
  if (!supported()) return;
  const unlock = () => {
    window.removeEventListener("touchend", unlock, true);
    window.removeEventListener("click", unlock, true);
    speechSynthesis.speak(new SpeechSynthesisUtterance(""));
  };
  window.addEventListener("touchend", unlock, true);
  window.addEventListener("click", unlock, true);
  // voices load asynchronously; asking early means they are there by the first sentence
  speechSynthesis.getVoices();
}

export interface SoundCheck { supported: boolean; voices: number; german: number; voice: string; result: "started" | "no response" | string }

/** Speak a test sentence and report what the browser did. Must be called from a tap. */
export function soundCheck(): Promise<SoundCheck> {
  const base = { supported: supported(), voices: 0, german: 0, voice: "" };
  if (!base.supported) return Promise.resolve({ ...base, result: "not supported by this browser" });
  const v = germanVoice();
  const info = { ...base, voices: speechSynthesis.getVoices().length, german: germanVoices().length, voice: v ? `${v.name} (${v.lang})` : "" };
  return new Promise((resolve) => {
    const u = utter("Guten Tag. Der Ton funktioniert.");
    const timer = window.setTimeout(() => resolve({ ...info, result: "no response" }), 3000);
    u.onstart = () => { window.clearTimeout(timer); resolve({ ...info, result: "started" }); };
    u.onerror = (e) => { window.clearTimeout(timer); resolve({ ...info, result: `error: ${e.error}` }); };
    speechSynthesis.cancel();
    speechSynthesis.resume();
    speechSynthesis.speak(u);
  });
}

export const shuffle = <T,>(a: T[]): T[] => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
