import { Block } from "../timeline";

export type SceneProps = {
  /** Global time in seconds. */
  t: number;
  /** Seconds since this block began. */
  local: number;
  block: Block;
};

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (v: number) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};
/** Lantern-like flicker in 0..1 */
export const flicker = (t: number, seed = 0) =>
  0.82 + 0.1 * Math.sin(t * 7.3 + seed) + 0.06 * Math.sin(t * 13.1 + seed * 2) + 0.04 * Math.sin(t * 23.7 + seed * 3);
