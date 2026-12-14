# தொலைந்து போனவர்கள் — Tholaindhu Ponavargal (Lyric Video)

**கவிக்கோ அப்துல் ரகுமான் · 11th Std Samacheer Kalvi Tamil · Memory Poem**

A 1920×1080, 30 fps educational Tamil karaoke lyric video built with Remotion (React + TypeScript),
synced to `public/tholaindhu-ponavargal.mp3`.

Theme: *‘ஏன்’ என்னும் ஒளி — The Light of Self-Discovery*: midnight indigo, lantern amber, golden light.

## Run

```bash
npm install
npm run dev      # Remotion Studio: preview + scrub
npm run build    # renders out/tholaindhu-ponavargal.mp4
```

## Adjust timing

All timing is in **`src/lyrics.ts`**:

- `LINES` — the 8 poem lines (Tamil + one-line English meaning).
- `CUES` — each time a line is sung: `{ line, start, end }` in seconds. The song sings the poem
  twice and repeats lines 7–8, so several cues share a line index.
- `INTRO_END`, `RECAP_START`, `VIDEO_DURATION` — title card, revision recap, total length.

Edit a number, save, and Studio hot-reloads. Scene changes follow the cues automatically
(lines 1–4 → hourglass & trophy, 5–6 → stage, 7–8 → light of “ஏன்?”).

## Structure

| Time | Scene |
|---|---|
| 0–8 s | Title card: lantern-lit poetry journal |
| Lines 1–4 | Hourglass draining grain by grain (அணுஅணுவாய்) + hollow trophy with a long shadow |
| Lines 5–6 | Stage spotlight on an empty mask and drifting script pages |
| Lines 7–8 | Golden beam from “ஏன்?” onto a calm, seated figure |
| 90 s → end | Revision recap card with all 8 lines |

Fonts (Noto Serif Tamil, Plus Jakarta Sans; SIL OFL) are bundled in `public/fonts` so rendering
works offline.
