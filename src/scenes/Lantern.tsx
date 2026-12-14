import React from "react";
import { C } from "../theme";
import { flicker } from "./types";

/** A vintage brass lantern; (x, y) is the bottom centre. */
export const Lantern: React.FC<{ x: number; y: number; scale?: number; t: number }> = ({ x, y, scale = 1, t }) => {
  const f = flicker(t);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id="lanFlame" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stopColor="#fffbe8" />
          <stop offset="35%" stopColor={C.gold} />
          <stop offset="100%" stopColor={C.amber} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="brass" x1="0" x2="1">
          <stop offset="0" stopColor="#6b4413" />
          <stop offset="0.45" stopColor="#d9a24a" />
          <stop offset="1" stopColor="#5a3810" />
        </linearGradient>
        <linearGradient id="glass" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffe3a3" stopOpacity={0.35 * f} />
          <stop offset="1" stopColor="#ffb54a" stopOpacity={0.55 * f} />
        </linearGradient>
      </defs>
      {/* outer halo */}
      <circle cx={0} cy={-150} r={260 * (0.92 + 0.08 * f)} fill="url(#lanFlame)" opacity={0.22 * f} />
      {/* base */}
      <rect x={-70} y={-22} width={140} height={22} rx={6} fill="url(#brass)" />
      <rect x={-58} y={-36} width={116} height={16} rx={4} fill="url(#brass)" />
      {/* glass chimney */}
      <path d="M -52 -36 C -70 -110 -70 -180 -40 -240 L 40 -240 C 70 -180 70 -110 52 -36 Z" fill="url(#glass)" stroke="#e8c27a" strokeOpacity={0.5} strokeWidth={2} />
      {/* cage bars */}
      {[-46, -16, 16, 46].map((bx, i) => (
        <path key={i} d={`M ${bx} -36 C ${bx * 1.35} -120 ${bx * 1.35} -170 ${bx * 0.8} -240`} stroke="url(#brass)" strokeWidth={5} fill="none" />
      ))}
      {/* flame */}
      <ellipse cx={0} cy={-120} rx={26 * f} ry={52 * f} fill="url(#lanFlame)" />
      <path d={`M 0 ${-168 - 10 * f} C 14 -140 14 -110 0 -96 C -14 -110 -14 -140 0 ${-168 - 10 * f} Z`} fill="#fff6d0" opacity={0.95} />
      {/* top */}
      <path d="M -50 -240 L 50 -240 L 30 -275 L -30 -275 Z" fill="url(#brass)" />
      <rect x={-12} y={-292} width={24} height={18} rx={4} fill="url(#brass)" />
      <path d="M -26 -292 C -26 -340 26 -340 26 -292" stroke="url(#brass)" strokeWidth={6} fill="none" />
    </g>
  );
};
