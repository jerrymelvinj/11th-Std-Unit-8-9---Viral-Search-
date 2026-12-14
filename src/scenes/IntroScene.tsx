import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { C } from "../theme";
import { SANS, TAMIL } from "../fonts";
import { Lantern } from "./Lantern";
import { SceneProps, flicker } from "./types";

const rise = (local: number, at: number) =>
  interpolate(local, [at, at + 0.9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

/** Lantern-lit poetry journal + title card. */
export const IntroScene: React.FC<SceneProps> = ({ t, local }) => {
  const f = flicker(t, 1.7);
  const light = interpolate(local, [0, 1.6], [0, 1], { extrapolateRight: "clamp" });
  const scribble = (seed: number, y: number, w: number) =>
    `M 0 ${y} q ${w * 0.12} ${-6 - seed} ${w * 0.25} 0 t ${w * 0.25} 0 t ${w * 0.25} 0 t ${w * 0.25} 0`;

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="introWarm" cx="22%" cy="62%" r="70%">
            <stop offset="0" stopColor={C.amber} stopOpacity={0.42 * f * light} />
            <stop offset="0.5" stopColor={C.amber} stopOpacity={0.1 * light} />
            <stop offset="1" stopColor={C.amber} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="paperL" x1="0" x2="1">
            <stop offset="0" stopColor="#f3dfb2" />
            <stop offset="1" stopColor="#c9a86e" />
          </linearGradient>
          <linearGradient id="paperR" x1="0" x2="1">
            <stop offset="0" stopColor="#b8945c" />
            <stop offset="1" stopColor="#e6cd98" />
          </linearGradient>
          <linearGradient id="desk" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#2a1a2e" />
            <stop offset="1" stopColor="#0d0815" />
          </linearGradient>
        </defs>
        {/* desk */}
        <path d="M 0 860 L 1920 860 L 1920 1080 L 0 1080 Z" fill="url(#desk)" />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#introWarm)" />
        {/* journal */}
        <g transform="translate(960 900)" opacity={0.35 + 0.65 * light}>
          <ellipse cx={0} cy={40} rx={620} ry={40} fill="#000" opacity={0.5} />
          <path d="M -560 20 L -540 -150 Q -280 -190 0 -150 L 0 30 Q -280 -10 -560 20 Z" fill="#3b1f14" />
          <path d="M 560 20 L 540 -150 Q 280 -190 0 -150 L 0 30 Q 280 -10 560 20 Z" fill="#3b1f14" />
          <path d="M -540 4 L -522 -160 Q -270 -198 0 -160 L 0 18 Q -270 -24 -540 4 Z" fill="url(#paperL)" />
          <path d="M 540 4 L 522 -160 Q 270 -198 0 -160 L 0 18 Q 270 -24 540 4 Z" fill="url(#paperR)" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} opacity={0.35}>
              <path transform={`translate(-470 ${-130 + i * 28})`} d={scribble(i % 3, 0, 380)} stroke="#5b3a1e" strokeWidth={2.2} fill="none" />
              <path transform={`translate(70 ${-130 + i * 28})`} d={scribble((i + 1) % 3, 0, 360)} stroke="#5b3a1e" strokeWidth={2.2} fill="none" />
            </g>
          ))}
          <path d="M 0 -160 L 0 18" stroke="#6b4a2a" strokeWidth={3} />
          {/* quill */}
          <path d="M 300 -40 C 380 -150 470 -240 560 -300 C 520 -220 430 -120 310 -36 Z" fill="#e9e1d0" opacity={0.85} />
          <path d="M 300 -38 L 560 -300" stroke="#8a7a60" strokeWidth={2} />
        </g>
        <Lantern x={300} y={880} scale={1.25} t={t} />
      </svg>

      {/* Title card */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 120 }}>
        <div
          style={{
            opacity: rise(local, 0.3),
            transform: `translateY(${(1 - rise(local, 0.3)) * 20}px)`,
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: 5,
            color: C.night,
            background: `linear-gradient(90deg, ${C.gold}, ${C.amber})`,
            padding: "8px 22px",
            borderRadius: 999,
          }}
        >
          11TH STD TAMIL · MEMORY POEM
        </div>
        <div
          style={{
            marginTop: 26,
            opacity: rise(local, 0.8),
            transform: `scale(${0.94 + 0.06 * rise(local, 0.8)})`,
            fontFamily: TAMIL,
            fontWeight: 800,
            fontSize: 104,
            lineHeight: 1.4,
            whiteSpace: "nowrap",
            padding: "0 20px",
            background: `linear-gradient(180deg, #FFF1C4 0%, ${C.gold} 45%, ${C.amber} 100%)`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            filter: `drop-shadow(0 0 ${18 + 10 * f}px rgba(255,190,90,0.45))`,
          }}
        >
          தொலைந்து போனவர்கள்
        </div>
        <div
          style={{
            opacity: rise(local, 1.5),
            fontFamily: SANS,
            fontWeight: 500,
            fontSize: 36,
            color: C.cream,
            letterSpacing: 2,
          }}
        >
          (Tholaindhu Ponavargal)
        </div>
        <div
          style={{
            marginTop: 22,
            opacity: rise(local, 2.2),
            transform: `translateY(${(1 - rise(local, 2.2)) * 16}px)`,
            display: "flex",
            alignItems: "center",
            gap: 22,
          }}
        >
          <div style={{ width: 90, height: 2, background: `linear-gradient(90deg, transparent, ${C.amberSoft})` }} />
          <div style={{ fontFamily: TAMIL, fontWeight: 700, fontSize: 46, color: C.amberSoft }}>கவிக்கோ அப்துல் ரகுமான்</div>
          <div style={{ width: 90, height: 2, background: `linear-gradient(270deg, transparent, ${C.amberSoft})` }} />
        </div>
        <div
          style={{
            marginTop: 14,
            opacity: rise(local, 3.0) * 0.85,
            fontFamily: `${SANS}, ${TAMIL}`,
            fontWeight: 500,
            fontSize: 24,
            letterSpacing: 4,
            color: "#cfc6ff",
          }}
        >
          ‘ஏன்’ என்னும் ஒளி · THE LIGHT OF SELF-DISCOVERY
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
