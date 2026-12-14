import React from "react";
import { AbsoluteFill, random } from "remotion";
import { C } from "../theme";
import { SANS, TAMIL } from "../fonts";
import { SceneProps, flicker, smooth } from "./types";

const curtain = (side: 1 | -1, open: number) => {
  // side: -1 = left, 1 = right. `open` 0..1 pulls the drape outward.
  const inner = 960 + side * (240 + 260 * open);
  const outer = side === -1 ? 0 : 1920;
  return `M ${outer} 0 L ${inner} 0 C ${inner - side * 40} 300 ${inner + side * 30} 560 ${inner - side * 60} 1080 L ${outer} 1080 Z`;
};

/** Lines 5–6: a lone spotlight on an empty mask and drifting script pages —
 *  the ego reciting borrowed lines. */
export const StageScene: React.FC<SceneProps> = ({ t, local, block }) => {
  const open = smooth(local / 1.6);
  const f = flicker(t, 4.2);
  const scriptCue = block.cues.find((c) => c.line === 5);
  const scatter = scriptCue ? smooth((t - scriptCue.start + 0.4) / 2.2) : 0;
  const bob = Math.sin(t * 1.4) * 10;
  const tilt = Math.sin(t * 0.9) * 4;

  const pages = Array.from({ length: 7 }, (_, i) => {
    const a = random(`pa${i}`) * Math.PI * 2;
    const rad = 170 + random(`pr${i}`) * 140;
    const drift = (local * (0.12 + random(`pd${i}`) * 0.1)) % (Math.PI * 2);
    const r = rad * (0.55 + 0.65 * scatter);
    return {
      x: 960 + Math.cos(a + drift) * r * 1.5,
      y: Math.max(285, 380 + Math.sin(a + drift) * r * 0.6),
      rot: (random(`pt${i}`) - 0.5) * 70 + Math.sin(t * 1.2 + i) * 10,
      s: 0.75 + random(`ps${i}`) * 0.4,
    };
  });

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="beam" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#FFF3CF" stopOpacity={0.55 * f} />
            <stop offset="1" stopColor={C.amber} stopOpacity={0.05} />
          </linearGradient>
          <radialGradient id="pool" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFE7B0" stopOpacity={0.55 * f} />
            <stop offset="1" stopColor={C.amber} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="velvet" x1="0" x2="1">
            <stop offset="0" stopColor="#2b0b24" />
            <stop offset="0.25" stopColor="#5a1534" />
            <stop offset="0.5" stopColor="#2a0a22" />
            <stop offset="0.75" stopColor="#4d1230" />
            <stop offset="1" stopColor="#22081c" />
          </linearGradient>
          <linearGradient id="maskG" x1="0" x2="1">
            <stop offset="0" stopColor="#d9c08a" />
            <stop offset="0.5" stopColor="#FFF2CC" />
            <stop offset="1" stopColor="#b8935a" />
          </linearGradient>
        </defs>

        {/* stage floor */}
        <path d="M 0 640 L 1920 640 L 1920 1080 L 0 1080 Z" fill="#0a0614" />
        <path d="M 200 640 L 1720 640" stroke={C.amber} strokeOpacity={0.25} strokeWidth={2} />

        {/* spotlight */}
        <path d="M 900 -20 L 1020 -20 L 1240 660 L 680 660 Z" fill="url(#beam)" opacity={0.55 + 0.45 * open} />
        <ellipse cx={960} cy={650} rx={300} ry={46} fill="url(#pool)" />

        {/* script pages */}
        {pages.map((pg, i) => (
          <g key={i} transform={`translate(${pg.x} ${pg.y}) rotate(${pg.rot}) scale(${pg.s})`} opacity={0.55 + 0.4 * scatter}>
            <rect x={-46} y={-60} width={92} height={120} rx={4} fill="#f4e6c4" />
            <path d="M 18 -60 L 46 -32 L 18 -32 Z" fill="#cbb78c" />
            {[0, 1, 2, 3, 4, 5].map((l) => (
              <line key={l} x1={-34} x2={l % 2 ? 20 : 30} y1={-38 + l * 16} y2={-38 + l * 16} stroke="#6b5838" strokeWidth={3} strokeOpacity={0.55} />
            ))}
          </g>
        ))}

        {/* empty mask */}
        <g transform={`translate(960 ${380 + bob}) rotate(${tilt})`}>
          <ellipse cx={0} cy={260 - bob} rx={120} ry={16} fill="#000" opacity={0.35} />
          <path d="M -120 -130 C -130 -10 -90 120 0 150 C 90 120 130 -10 120 -130 C 60 -160 -60 -160 -120 -130 Z" fill="url(#maskG)" />
          {/* eye holes — nobody behind */}
          <path d="M -78 -40 C -60 -72 -22 -70 -14 -40 C -30 -26 -62 -24 -78 -40 Z" fill="#06040f" />
          <path d="M 78 -40 C 60 -72 22 -70 14 -40 C 30 -26 62 -24 78 -40 Z" fill="#06040f" />
          <path d="M 0 -30 C -8 10 -14 30 0 40 C 14 30 8 10 0 -30" fill="#000" opacity={0.12} />
          <path d="M -44 82 Q 0 110 44 82 Q 0 96 -44 82 Z" fill="#06040f" />
          <path d="M -98 -110 C -100 -40 -76 40 -40 90" stroke="#fff" strokeOpacity={0.35} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M -120 -100 C -170 -90 -190 -60 -200 -30 M 120 -100 C 170 -90 190 -60 200 -30" stroke={C.gold} strokeWidth={3} fill="none" strokeOpacity={0.7} />
        </g>

        {/* curtains + valance */}
        <path d={curtain(-1, open)} fill="url(#velvet)" />
        <path d={curtain(1, open)} fill="url(#velvet)" />
        <path d="M 0 0 L 1920 0 L 1920 70 Q 1680 120 1440 70 Q 1200 120 960 70 Q 720 120 480 70 Q 240 120 0 70 Z" fill="#3e0f2a" />
        <path d="M 0 70 Q 240 120 480 70 Q 720 120 960 70 Q 1200 120 1440 70 Q 1680 120 1920 70" stroke={C.gold} strokeOpacity={0.55} strokeWidth={3} fill="none" />

        <text x={960} y={160} textAnchor="middle" fontFamily={TAMIL} fontWeight={700} fontSize={34} fill={C.amberSoft} opacity={open}>
          நாடக வசனம்
        </text>
        <text x={960} y={193} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={18} letterSpacing={4} fill="#cfc6ff" opacity={0.85 * open}>
          THE EGO’S BORROWED SCRIPT
        </text>
      </svg>
    </AbsoluteFill>
  );
};
