import React from "react";
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { CUES, LINES, INTRO_END, RECAP_START } from "../lyrics";
import { activeCueIndex } from "../timeline";
import { SANS, TAMIL } from "../fonts";
import { C } from "../theme";

/** Glass karaoke card in the lower-centre safe zone. */
export const LyricCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const cardOpacity = interpolate(t, [INTRO_END - 0.4, INTRO_END + 0.2, RECAP_START - 0.6, RECAP_START], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (cardOpacity <= 0) return null;

  const ai = activeCueIndex(t);
  const cue = ai >= 0 ? CUES[ai] : null;
  const upcoming = ai >= 0 ? CUES[ai + 1] : CUES[0];
  // Before the first cue we preview line 1 (not yet highlighted).
  const current = cue ? LINES[cue.line] : LINES[CUES[0].line];
  const next = cue ? (upcoming ? LINES[upcoming.line] : null) : CUES[1] ? LINES[CUES[1].line] : null;
  const lineNo = cue ? cue.line + 1 : CUES[0].line + 1;

  const progress = cue
    ? interpolate(t, [cue.start, cue.end], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 0;
  const since = cue ? t - cue.start : 0;
  const enter = cue
    ? interpolate(since, [0, 0.35], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) })
    : 1;
  const sung = cue ? t <= cue.end + 0.15 : false;

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 54, opacity: cardOpacity }}>
      <div
        style={{
          width: 1560,
          padding: "26px 56px 24px",
          borderRadius: 30,
          background: "linear-gradient(180deg, rgba(14,16,48,0.62) 0%, rgba(8,9,30,0.74) 100%)",
          border: "1.5px solid rgba(255,209,102,0.22)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -18,
            left: 56,
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 19,
            letterSpacing: 2,
            color: C.night,
            background: `linear-gradient(90deg, ${C.gold}, ${C.amber})`,
            padding: "6px 16px",
            borderRadius: 999,
          }}
        >
          LINE {lineNo} / 8
        </div>

        {/* Active line with karaoke gold sweep */}
        <div
          style={{
            position: "relative",
            fontFamily: TAMIL,
            fontWeight: 700,
            fontSize: 54,
            lineHeight: 1.45,
            whiteSpace: "nowrap",
            transform: `translateY(${(1 - enter) * 18}px)`,
            opacity: 0.35 + 0.65 * enter,
          }}
        >
          <span style={{ color: "rgba(255,244,218,0.82)" }}>{current.ta}</span>
          <span
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              color: C.gold,
              textShadow: sung ? "0 0 22px rgba(255,209,102,0.55)" : "0 0 12px rgba(255,209,102,0.3)",
              clipPath: `inset(-20% ${(1 - progress) * 100}% -20% 0)`,
            }}
          >
            {current.ta}
          </span>
        </div>

        {/* English meaning */}
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 500,
            fontSize: 27,
            color: "#E7DFFF",
            marginTop: 2,
            opacity: 0.5 + 0.5 * enter,
          }}
        >
          {current.en}
        </div>

        {/* Next line (dim) */}
        <div
          style={{
            marginTop: 14,
            paddingTop: 12,
            borderTop: "1px solid rgba(255,255,255,0.09)",
            fontFamily: TAMIL,
            fontWeight: 600,
            fontSize: 32,
            color: "rgba(255,244,218,0.36)",
            whiteSpace: "nowrap",
            minHeight: 46,
          }}
        >
          {next ? (
            <>
              <span style={{ fontFamily: SANS, fontSize: 16, letterSpacing: 3, fontWeight: 700, marginRight: 16, verticalAlign: 4 }}>
                NEXT
              </span>
              {next.ta}
            </>
          ) : (
            <span style={{ fontFamily: SANS, fontSize: 20, letterSpacing: 3 }}>— revision recap —</span>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
