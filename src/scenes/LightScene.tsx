import React from "react";
import { AbsoluteFill, random } from "remotion";
import { C } from "../theme";
import { SANS, TAMIL } from "../fonts";
import { SceneProps, smooth } from "./types";

/** Lines 7–8: a golden beam born from the word “ஏன்?” pierces the dark and
 *  rests on a calm, self-aware figure. */
export const LightScene: React.FC<SceneProps> = ({ t, local, block }) => {
  const appear = smooth(local / 1.4);
  const beamGrow = smooth((local - 0.5) / 1.6);
  // Brighter each time line 8 (“...ஒளியில் உனைத் தொடு”) is sung.
  const touch = block.cues
    .filter((c) => c.line === 7)
    .reduce((m, c) => Math.max(m, smooth((t - c.start + 0.3) / 1.2) * (t < c.end + 1.5 ? 1 : 0.75)), 0);
  const pulse = 0.9 + 0.1 * Math.sin(t * 2.2);

  const rays = Array.from({ length: 18 }, (_, i) => ({
    a: (i / 18) * 360 + t * 6,
    len: 260 + random(`rl${i}`) * 180,
    w: 10 + random(`rw${i}`) * 16,
  }));
  const motes = Array.from({ length: 40 }, (_, i) => {
    const sp = 18 + random(`ls${i}`) * 30;
    const y = 720 - ((local * sp + random(`ly${i}`) * 560) % 560);
    const spread = ((720 - y) / 560) * 0.6 + 0.4;
    return { x: 960 + (random(`lx${i}`) - 0.5) * 360 * (1.2 - spread * 0.5), y, r: 1.2 + random(`lr${i}`) * 2.4 };
  });

  const halo = 0.25 + 0.75 * touch;

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="whyGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFF6D6" stopOpacity={0.9} />
            <stop offset="0.35" stopColor={C.gold} stopOpacity={0.45} />
            <stop offset="1" stopColor={C.amber} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="lBeam" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#FFF3C8" stopOpacity={0.75} />
            <stop offset="0.7" stopColor={C.gold} stopOpacity={0.28} />
            <stop offset="1" stopColor={C.amber} stopOpacity={0.08} />
          </linearGradient>
          <linearGradient id="ray" x1="0" x2="1">
            <stop offset="0" stopColor={C.gold} stopOpacity={0.5} />
            <stop offset="1" stopColor={C.gold} stopOpacity={0} />
          </linearGradient>
          <radialGradient id="figHalo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFF1C2" stopOpacity={0.75} />
            <stop offset="1" stopColor={C.amber} stopOpacity={0} />
          </radialGradient>
          <clipPath id="beamClip">
            <rect x={0} y={0} width={1920} height={230 + 520 * beamGrow} />
          </clipPath>
          <filter id="glowF" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={9} result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* darker sky for contrast */}
        <rect width={1920} height={1080} fill="#02030d" opacity={0.45} />

        {/* rays around ஏன்? */}
        <g transform="translate(960 230)" opacity={appear * pulse}>
          {rays.map((r, i) => (
            <g key={i} transform={`rotate(${r.a})`}>
              <path d={`M 90 ${-r.w / 2} L ${r.len} 0 L 90 ${r.w / 2} Z`} fill="url(#ray)" />
            </g>
          ))}
          <circle r={230} fill="url(#whyGlow)" opacity={0.75} />
        </g>

        {/* beam to the figure */}
        <g clipPath="url(#beamClip)">
          <path d="M 880 260 L 1040 260 L 1210 735 L 710 735 Z" fill="url(#lBeam)" opacity={0.5 + 0.5 * touch} />
          <path d="M 935 260 L 985 260 L 1050 735 L 870 735 Z" fill="#FFF8E0" opacity={0.12 + 0.18 * touch} />
        </g>

        {/* motes rising in the beam */}
        {motes.map((m, i) => (
          <circle key={i} cx={m.x} cy={m.y} r={m.r} fill="#FFF1C2" opacity={beamGrow * (0.3 + 0.5 * touch)} />
        ))}

        {/* floor glow + figure */}
        <ellipse cx={960} cy={735} rx={330 + 80 * touch} ry={40} fill="url(#figHalo)" opacity={0.4 + 0.6 * touch} />
        <circle cx={960} cy={600} r={150} fill="url(#figHalo)" opacity={halo * 0.7} />
        <g transform="translate(960 735)" opacity={0.3 + 0.7 * beamGrow}>
          {/* calm seated figure in meditation: outline pass, then fill pass */}
          {[true, false].map((outline) => {
            const common = outline
              ? { fill: "none", stroke: C.gold, strokeOpacity: 0.35 + 0.65 * touch, strokeWidth: 7, strokeLinejoin: "round" as const }
              : { fill: "#0a0820" };
            return (
              <g key={String(outline)}>
                {/* crossed legs */}
                <path d="M -175 0 C -180 -40 -130 -62 -60 -60 L 60 -60 C 130 -62 180 -40 175 0 Z" {...common} />
                {/* torso */}
                <path d="M -58 -58 C -64 -110 -78 -170 -66 -196 C -54 -214 -30 -220 0 -220 C 30 -220 54 -214 66 -196 C 78 -170 64 -110 58 -58 Z" {...common} />
                {/* arms resting on knees */}
                <path d="M -64 -192 C -104 -170 -118 -110 -122 -52 L -100 -50 C -94 -100 -86 -140 -60 -160 Z" {...common} />
                <path d="M 64 -192 C 104 -170 118 -110 122 -52 L 100 -50 C 94 -100 86 -140 60 -160 Z" {...common} />
                {/* neck + head */}
                <rect x={-14} y={-240} width={28} height={30} {...common} />
                <ellipse cx={0} cy={-268} rx={32} ry={38} {...common} />
              </g>
            );
          })}
        </g>

        {/* the word ஏன்? */}
        <g opacity={appear} transform={`translate(960 230) scale(${0.85 + 0.15 * appear})`}>
          <text
            x={0}
            y={52}
            textAnchor="middle"
            fontFamily={TAMIL}
            fontWeight={800}
            fontSize={170}
            fill={C.gold}
            filter="url(#glowF)"
          >
            ஏன்?
          </text>
        </g>

        <text x={1500} y={430} textAnchor="middle" fontFamily={TAMIL} fontWeight={700} fontSize={32} fill={C.amberSoft} opacity={appear * 0.9}>
          ஏன் என்னும் ஒளி
        </text>
        <text x={1500} y={462} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={17} letterSpacing={4} fill="#cfc6ff" opacity={appear * 0.8}>
          THE LIGHT OF “WHY?”
        </text>
        <text x={420} y={430} textAnchor="middle" fontFamily={TAMIL} fontWeight={700} fontSize={32} fill={C.amberSoft} opacity={touch * 0.9}>
          உனைத் தொடு
        </text>
        <text x={420} y={462} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={17} letterSpacing={4} fill="#cfc6ff" opacity={touch * 0.8}>
          TOUCH YOUR TRUE SELF
        </text>
      </svg>
    </AbsoluteFill>
  );
};
