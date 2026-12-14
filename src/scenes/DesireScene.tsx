import React from "react";
import { AbsoluteFill, random } from "remotion";
import { C } from "../theme";
import { SANS, TAMIL } from "../fonts";
import { SceneProps, clamp01, smooth } from "./types";

const GLASS =
  "M -150 -210 C -150 -70 -14 -46 -14 0 C -14 46 -150 70 -150 210 L 150 210 C 150 70 14 46 14 0 C 14 -46 150 -70 150 -210 Z";

const CUP =
  "M -130 -340 L 130 -340 C 130 -205 84 -150 22 -128 L 22 -62 C 22 -44 70 -36 74 -14 L 74 0 L -74 0 L -74 -14 C -70 -36 -22 -44 -22 -62 L -22 -128 C -84 -150 -130 -205 -130 -340 Z";

/** Lines 1–4: an hourglass draining grain by grain, and a hollow trophy
 *  whose shadow of defeat grows long across the floor. */
export const DesireScene: React.FC<SceneProps> = ({ t, local, block }) => {
  const dur = Math.max(1, block.end - block.start);
  const p = clamp01(local / dur);

  const winCue = block.cues.find((c) => c.line >= 2);
  const trophyFocus = winCue ? smooth((t - winCue.start + 0.6) / 1.4) : 0;
  const hgFocus = 1 - 0.55 * trophyFocus;
  const shadowLen = 0.5 + 2.1 * trophyFocus;

  const topLevel = -175 + 165 * p; // sand surface y in top bulb
  const pile = 30 + 120 * p; // height of bottom mound
  const floor = 600;

  const grains = Array.from({ length: 26 }, (_, i) => {
    const speed = 1.1 + random(`gs${i}`) * 0.6;
    const ph = (local * speed + random(`gp${i}`)) % 1;
    return { y: 4 + ph * (206 - pile - 4), x: (random(`gx${i}`) - 0.5) * 6, r: 1.6 + random(`gr${i}`) * 1.4 };
  });

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="dsWarm" cx="0.5" cy="0.4" r="0.6">
            <stop offset="0" stopColor={C.amber} stopOpacity={0.28} />
            <stop offset="1" stopColor={C.amber} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="sand" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#FFE09A" />
            <stop offset="1" stopColor="#D99A3E" />
          </linearGradient>
          <linearGradient id="wood" x1="0" x2="1">
            <stop offset="0" stopColor="#3a2112" />
            <stop offset="0.5" stopColor="#8a5a2b" />
            <stop offset="1" stopColor="#2e190c" />
          </linearGradient>
          <linearGradient id="gold" x1="0" x2="1">
            <stop offset="0" stopColor="#7a4e0e" />
            <stop offset="0.35" stopColor="#FFE08A" />
            <stop offset="0.55" stopColor={C.gold} />
            <stop offset="1" stopColor="#6b420a" />
          </linearGradient>
          <linearGradient id="shadowFade" x1="1" x2="0">
            <stop offset="0" stopColor="#000" stopOpacity={1} />
            <stop offset="1" stopColor="#000" stopOpacity={0} />
          </linearGradient>
          <clipPath id="glassClip">
            <path d={GLASS} />
          </clipPath>
          <filter id="soft">
            <feGaussianBlur stdDeviation={6} />
          </filter>
        </defs>

        {/* floor */}
        <rect x={0} y={floor} width={1920} height={480} fill="#05061a" opacity={0.65} />
        <line x1={0} y1={floor} x2={1920} y2={floor} stroke={C.amber} strokeOpacity={0.18} strokeWidth={2} />

        {/* ── Hourglass ── */}
        <g opacity={0.45 + 0.55 * hgFocus}>
          <ellipse cx={620} cy={370} rx={330} ry={300} fill="url(#dsWarm)" />
          <g transform="translate(620 370)">
            <ellipse cx={0} cy={232} rx={190} ry={16} fill="#000" opacity={0.55} />
            <g clipPath="url(#glassClip)">
              <rect x={-160} y={-215} width={320} height={430} fill="#9fb0ff" opacity={0.06} />
              <rect x={-160} y={topLevel} width={320} height={-topLevel} fill="url(#sand)" />
              <path d={`M -160 212 L -160 ${212 - pile * 0.25} Q 0 ${212 - pile * 1.25} 160 ${212 - pile * 0.25} L 160 212 Z`} fill="url(#sand)" />
              <rect x={-2.5} y={0} width={5} height={212 - pile} fill={C.gold} opacity={0.9} />
              {grains.map((g, i) => (
                <circle key={i} cx={g.x} cy={g.y} r={g.r} fill="#FFE6A8" />
              ))}
            </g>
            <path d={GLASS} fill="none" stroke="#e8f0ff" strokeOpacity={0.5} strokeWidth={3} />
            <path d="M -110 -190 C -112 -110 -60 -70 -30 -40" stroke="#fff" strokeOpacity={0.25} strokeWidth={6} fill="none" strokeLinecap="round" />
            <rect x={-185} y={-238} width={370} height={30} rx={8} fill="url(#wood)" />
            <rect x={-185} y={208} width={370} height={30} rx={8} fill="url(#wood)" />
            {[-170, 170].map((px) => (
              <rect key={px} x={px - 7} y={-210} width={14} height={420} rx={5} fill="url(#wood)" />
            ))}
          </g>
          <text x={620} y={72} textAnchor="middle" fontFamily={TAMIL} fontWeight={700} fontSize={34} fill={C.amberSoft}>
            அணுஅணுவாய்
          </text>
          <text x={620} y={104} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={18} letterSpacing={4} fill="#cfc6ff" opacity={0.85}>
            GRAIN BY GRAIN
          </text>
        </g>

        {/* ── Trophy & its long shadow ── */}
        <g opacity={0.5 + 0.5 * (0.35 + 0.65 * trophyFocus)}>
          <g transform={`translate(1330 ${floor}) matrix(1 0 ${shadowLen} -0.24 0 0)`} opacity={0.4 + 0.6 * trophyFocus}>
            <g filter="url(#soft)">
              <path transform="translate(0 -40)" d={CUP} fill="url(#shadowFade)" />
              <rect x={-100} y={-40} width={200} height={40} fill="#000" opacity={0.7} />
            </g>
          </g>
          <g transform={`translate(1330 ${floor})`}>
            <circle cx={0} cy={-250} r={300} fill="url(#dsWarm)" opacity={0.6 + 0.4 * trophyFocus} />
            <rect x={-100} y={-40} width={200} height={40} rx={4} fill="#2a1a10" />
            <rect x={-86} y={-34} width={172} height={10} fill="url(#gold)" opacity={0.6} />
            <g transform="translate(0 -40)">
              <path d="M -124 -300 C -230 -300 -210 -170 -60 -150" stroke="url(#gold)" strokeWidth={16} fill="none" />
              <path d="M 124 -300 C 230 -300 210 -170 60 -150" stroke="url(#gold)" strokeWidth={16} fill="none" />
              <path d={CUP} fill="url(#gold)" />
              {/* hollow interior */}
              <ellipse cx={0} cy={-340} rx={130} ry={24} fill="#06061a" stroke="#FFE08A" strokeWidth={4} />
              <ellipse cx={0} cy={-336} rx={104} ry={14} fill="#000" opacity={0.85} />
              {/* hairline crack */}
              <path d="M 40 -320 L 26 -280 L 46 -250 L 30 -205 L 42 -176" stroke="#3a2205" strokeWidth={3} fill="none" opacity={0.4 + 0.6 * trophyFocus} />
              <path d="M -90 -320 C -88 -240 -60 -190 -30 -160" stroke="#fff" strokeOpacity={0.35} strokeWidth={8} fill="none" strokeLinecap="round" />
            </g>
          </g>
          <text x={1330} y={72} textAnchor="middle" fontFamily={TAMIL} fontWeight={700} fontSize={34} fill={C.amberSoft}>
            வெற்றியிலே தோல்வி
          </text>
          <text x={1330} y={104} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={18} letterSpacing={4} fill="#cfc6ff" opacity={0.85}>
            THE HOLLOW VICTORY
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
