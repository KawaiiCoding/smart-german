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

/** Speaking rate, set from the learner's settings. */
let rate = 0.9;
export const setSpeechRate = (r: number) => { rate = r; };

function utter(text: string): SpeechSynthesisUtterance {
  const u = new SpeechSynthesisUtterance(text.replace(/…/g, " "));
  u.lang = "de-DE";
  u.rate = rate;
  const v = germanVoice();
  if (v) u.voice = v;
  return u;
}

// WebKit can garbage-collect an utterance that nothing references while it is still queued,
// which ends in silence. Holding the current one here prevents that.
let current: SpeechSynthesisUtterance | null = null;

/** Pause the engine needs between a cancel and the next sentence. */
export const GAP_MS = 180;
/** How long to wait for a sentence to start before treating it as lost. */
const START_TIMEOUT_MS = 600;

let next: SpeechSynthesisUtterance | null = null; // the sentence that should play as soon as possible
let timer: number | undefined;
let handed: SpeechSynthesisUtterance | null = null; // given to the engine and not finished yet
let handedStarted = false;
let handedAt = 0;
let lastCancel = 0;

/**
 * Play `u` now, replacing whatever is playing. The newest request always wins.
 *
 * What was measured in Safari, and what iOS requires, shapes this:
 *  1. iOS only allows speech that starts synchronously inside a tap, until speech has started
 *     once. So when the engine is idle, speak() is called at once, with no timer.
 *  2. An utterance queued right after cancel() is often dropped. So after any cancel the next
 *     sentence waits GAP_MS. (This path only runs when something was already playing, which on
 *     iOS means speech is unlocked, so the timer is harmless.)
 *  3. A cancel() sent before the previous utterance has actually started is lost: the old
 *     sentence plays on and the new one queues up behind it. So the old one is cancelled only
 *     once it has started.
 *  4. Right after speak(), `speaking` and `pending` are still false, so the engine's own flags
 *     cannot be trusted; `handed` is this module's record of what the engine holds.
 */
function start(u: SpeechSynthesisUtterance) {
  current = u;
  next = u;
  pump();
}

function pump() {
  window.clearTimeout(timer);
  if (!next) return;
  const now = Date.now();
  if (speechSynthesis.paused) speechSynthesis.resume();
  if (handed) {
    if (!handedStarted && now - handedAt < START_TIMEOUT_MS) { timer = window.setTimeout(pump, 40); return; } // rule 3
    speechSynthesis.cancel();
    handed = null;
    lastCancel = now;
  } else if ((speechSynthesis.speaking || speechSynthesis.pending) && now - lastCancel > GAP_MS) {
    speechSynthesis.cancel(); // something this module did not start, e.g. the unlock utterance
    lastCancel = now;
  }
  const wait = lastCancel + GAP_MS - now; // rule 2
  if (wait > 0) { timer = window.setTimeout(pump, wait); return; }
  const u = next;
  next = null;
  handed = u;
  handedStarted = false;
  handedAt = now;
  u.addEventListener("start", () => { if (handed === u) { handedStarted = true; if (next) pump(); } });
  const done = () => { if (handed === u) handed = null; };
  u.addEventListener("end", done);
  u.addEventListener("error", done);
  speechSynthesis.speak(u); // rule 1: synchronous when the engine was idle
}

export function say(text: string) {
  if (!supported()) return;
  start(utter(text));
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
    const timer = window.setTimeout(() => resolve({ ...info, result: "no response" }), 3000 + GAP_MS);
    u.onstart = () => { window.clearTimeout(timer); resolve({ ...info, result: "started" }); };
    u.onerror = (e) => { window.clearTimeout(timer); resolve({ ...info, result: `error: ${e.error}` }); };
    start(u);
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
