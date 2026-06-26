// Web Speech API wrapper for OET-style dictation.
// Speaks only the word/phrase, prefers an en-GB English voice.

export const RATE_NORMAL = 0.9;
export const RATE_SLOW = 0.65;

let cachedVoices: SpeechSynthesisVoice[] = [];

function refreshVoices(): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  cachedVoices = window.speechSynthesis.getVoices();
}

if (typeof window !== 'undefined' && window.speechSynthesis) {
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = refreshVoices;
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function pickEnglishVoice(): SpeechSynthesisVoice | undefined {
  if (cachedVoices.length === 0) refreshVoices();
  // 1. Prefer en-GB.
  const gb = cachedVoices.find((v) => /^en-GB/i.test(v.lang));
  if (gb) return gb;
  // 2. Any other English voice.
  const anyEnglish = cachedVoices.find((v) => /^en/i.test(v.lang));
  return anyEnglish;
}

export function speak(text: string, rate: number = RATE_NORMAL): void {
  if (!isSpeechSupported()) return;
  const synth = window.speechSynthesis;
  synth.cancel(); // stop anything already playing
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickEnglishVoice();
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? 'en-GB';
  utterance.rate = rate;
  utterance.pitch = 1;
  synth.speak(utterance);
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) window.speechSynthesis.cancel();
}
