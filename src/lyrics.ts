/**
 * தொலைந்து போனவர்கள் — கவிக்கோ அப்துல் ரகுமான்
 * 11th Std Samacheer Kalvi Tamil — memory poem
 *
 * ─── HOW TO ADJUST TIMING ────────────────────────────────────────────
 * Run `npm run dev`, scrub the timeline in Remotion Studio, and edit the
 * `start` / `end` seconds in CUES below. The studio hot-reloads instantly.
 *
 * • LINES  = the 8 poem lines (Tamil + one-line English meaning).
 * • CUES   = every time a line is SUNG in the audio. `line` is the index
 *            into LINES (0–7). The song sings the poem twice and repeats
 *            lines 7–8, so several cues point to the same line.
 * Times were derived from a word-level speech alignment of the track.
 * ─────────────────────────────────────────────────────────────────────
 */

export const FPS = 30;

export type PoemLine = { ta: string; en: string };

export const LINES: PoemLine[] = [
  { ta: "தின்றேன் என்பாய் அணுஅணுவாய் - உனைத்", en: "You boast 'I consumed it bit by bit'—yet you" },
  { ta: "தின்னும் பசிகளுக் கிரையாவாய்", en: "become prey to the very cravings that consume you;" },
  { ta: "வென்றேன் என்பர் மனிதரெல்லாம் - பெறும்", en: "everyone proclaims 'I have won'—yet inside that" },
  { ta: "வெற்றியிலே தான் தோற்கிறேன்", en: "very victory, I find myself defeated;" },
  { ta: "‘நான்’ என்பாய் அது நீயில்லை - வெறும்", en: "you say 'I'—that is not truly you; you are merely" },
  { ta: "நாடக வசனம் பேசுகிறாய்", en: "reciting rehearsed lines in a stage play;" },
  { ta: "ஏன்? என்பாய் இது கேள்வியில்லை - அந்த", en: "you ask 'Why?'—this is not a mere question; in that" },
  { ta: "ஏன் என்னும் ஒளியில் உனைத் தொடு.", en: "radiant light of 'Why?', touch and discover your true self!" },
];

export type Cue = { line: number; start: number; end: number };

export const CUES: Cue[] = [
  // ── Verse 1 ──
  { line: 0, start: 8.2, end: 12.55 },
  { line: 1, start: 12.55, end: 16.2 },
  { line: 2, start: 17.4, end: 21.8 },
  { line: 3, start: 21.8, end: 25.2 },
  { line: 4, start: 25.9, end: 30.55 },
  { line: 5, start: 30.55, end: 34.2 },
  { line: 6, start: 34.9, end: 39.35 },
  { line: 7, start: 39.35, end: 42.6 },
  // ── Hook (repeat) ──
  { line: 6, start: 43.6, end: 48.1 },
  { line: 7, start: 48.1, end: 51.1 },
  // ── Verse 2 ──
  { line: 0, start: 51.6, end: 56.2 },
  { line: 1, start: 56.2, end: 59.3 },
  { line: 2, start: 61.1, end: 65.5 },
  { line: 3, start: 65.5, end: 68.4 },
  { line: 4, start: 69.8, end: 74.3 },
  { line: 5, start: 74.3, end: 77.3 },
  { line: 6, start: 77.7, end: 83.0 },
  { line: 7, start: 83.0, end: 86.7 },
  // ── Outro hook ──
  { line: 7, start: 86.7, end: 89.8 },
];

/** Title card runs until the first sung line. */
export const INTRO_END = 8.0;
/** Revision recap card (all 8 lines) starts here and runs to the end. */
export const RECAP_START = 90.0;
/** Audio file length is ~91.6 s; the recap holds a few silent seconds for revision. */
export const VIDEO_DURATION = 100;
