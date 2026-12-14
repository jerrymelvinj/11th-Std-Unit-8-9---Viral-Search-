import { CUES, Cue, INTRO_END, RECAP_START, VIDEO_DURATION } from "./lyrics";

export type SceneKey = "intro" | "desire" | "stage" | "light" | "recap";

export const sceneForLine = (line: number): SceneKey =>
  line <= 3 ? "desire" : line <= 5 ? "stage" : "light";

export type Block = { scene: SceneKey; start: number; end: number; cues: Cue[] };

/** Groups consecutive cues of the same scene into visual blocks. A block runs
 *  from slightly before its first cue to the start of the next block. */
export const buildBlocks = (): Block[] => {
  const LEAD = 0.6;
  const blocks: Block[] = [{ scene: "intro", start: 0, end: INTRO_END, cues: [] }];
  for (const cue of CUES) {
    const scene = sceneForLine(cue.line);
    const last = blocks[blocks.length - 1];
    if (last.scene === scene) {
      last.cues.push(cue);
    } else {
      const start = Math.max(cue.start - LEAD, last.start + 0.5);
      last.end = start;
      blocks.push({ scene, start, end: start, cues: [cue] });
    }
  }
  const last = blocks[blocks.length - 1];
  last.end = RECAP_START;
  blocks.push({ scene: "recap", start: RECAP_START, end: VIDEO_DURATION, cues: [] });
  return blocks;
};

export const BLOCKS = buildBlocks();

/** The cue that owns the lyric card at time t: the last cue that has started,
 *  held until the next one begins. */
export const activeCueIndex = (t: number): number => {
  let idx = -1;
  for (let i = 0; i < CUES.length; i++) if (CUES[i].start <= t) idx = i;
  return idx;
};
