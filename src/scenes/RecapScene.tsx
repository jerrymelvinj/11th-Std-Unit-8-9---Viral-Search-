import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { LINES } from "../lyrics";
import { C } from "../theme";
import { SANS, TAMIL } from "../fonts";
import { SceneProps } from "./types";

/** Clean revision card with all 8 lines. */
export const RecapScene: React.FC<SceneProps> = ({ local }) => {
  const head = interpolate(local, [0.2, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: "rgba(3,4,16,0.55)" }}>
      <div
        style={{
          width: 1600,
          padding: "34px 64px 30px",
          borderRadius: 32,
          background: "linear-gradient(180deg, rgba(16,18,54,0.78), rgba(8,9,30,0.88))",
          border: "1.5px solid rgba(255,209,102,0.28)",
          boxShadow: "0 30px 90px rgba(0,0,0,0.6)",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", opacity: head, marginBottom: 14 }}>
          <div style={{ fontFamily: TAMIL, fontWeight: 800, fontSize: 46, color: C.gold }}>தொலைந்து போனவர்கள்</div>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 20, letterSpacing: 4, color: C.amberSoft }}>
            REVISION RECAP ·{" "}
            <span style={{ fontFamily: TAMIL, letterSpacing: 0, fontSize: 24 }}>கவிக்கோ அப்துல் ரகுமான்</span>
          </div>
        </div>
        <div style={{ height: 2, background: `linear-gradient(90deg, ${C.gold}, transparent)`, opacity: head, marginBottom: 10 }} />
        {LINES.map((l, i) => {
          const a = interpolate(local, [0.6 + i * 0.18, 1.2 + i * 0.18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 26,
                padding: "6px 0",
                marginTop: i > 0 && i % 2 === 0 ? 10 : 0,
                opacity: a,
                transform: `translateX(${(1 - a) * -24}px)`,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  flexShrink: 0,
                  background: i >= 6 ? `linear-gradient(135deg, ${C.gold}, ${C.amber})` : "rgba(255,209,102,0.14)",
                  color: i >= 6 ? C.night : C.gold,
                  fontFamily: SANS,
                  fontWeight: 700,
                  fontSize: 19,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {i + 1}
              </div>
              <div style={{ flex: 1, display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 30 }}>
                <div style={{ fontFamily: TAMIL, fontWeight: 700, fontSize: 34, color: i >= 6 ? C.gold : C.cream, whiteSpace: "nowrap" }}>
                  {l.ta}
                </div>
                <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 19, color: "#cfc6ff", textAlign: "right" }}>{l.en}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
