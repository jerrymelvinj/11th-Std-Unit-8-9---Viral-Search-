import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";

const MOTES = Array.from({ length: 70 }, (_, i) => ({
  x: random(`mx${i}`) * 1920,
  y: random(`my${i}`) * 1080,
  r: 0.8 + random(`mr${i}`) * 2.2,
  speed: 4 + random(`ms${i}`) * 14,
  phase: random(`mp${i}`) * Math.PI * 2,
  warm: random(`mw${i}`) > 0.45,
}));

/** Midnight-indigo sky with slowly drifting lantern-dust. */
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 90% 70% at 50% 35%, ${C.indigo} 0%, ${C.indigoDeep} 55%, ${C.night} 100%)`,
      }}
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {MOTES.map((m, i) => {
          const y = (((m.y - t * m.speed) % 1080) + 1080) % 1080;
          const x = m.x + Math.sin(t * 0.4 + m.phase) * 18;
          const tw = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.3 + m.phase));
          return (
            <circle key={i} cx={x} cy={y} r={m.r} fill={m.warm ? C.amberSoft : "#b9c2ff"} opacity={tw} />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background: "radial-gradient(ellipse 75% 70% at 50% 45%, rgba(0,0,0,0) 55%, rgba(2,3,12,0.78) 100%)",
      pointerEvents: "none",
    }}
  />
);
