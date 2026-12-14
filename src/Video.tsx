import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BLOCKS, SceneKey } from "./timeline";
import { VIDEO_DURATION } from "./lyrics";
import { Background, Vignette } from "./components/Background";
import { LyricCard } from "./components/LyricCard";
import { IntroScene } from "./scenes/IntroScene";
import { DesireScene } from "./scenes/DesireScene";
import { StageScene } from "./scenes/StageScene";
import { LightScene } from "./scenes/LightScene";
import { RecapScene } from "./scenes/RecapScene";
import { SceneProps } from "./scenes/types";
import "./fonts";

const SCENES: Record<SceneKey, React.FC<SceneProps>> = {
  intro: IntroScene,
  desire: DesireScene,
  stage: StageScene,
  light: LightScene,
  recap: RecapScene,
};

const FADE = 0.8;

export const TholaindhuPonavargal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const master = interpolate(t, [0, 0.8, VIDEO_DURATION - 1.2, VIDEO_DURATION], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#03040f" }}>
      <Audio src={staticFile("tholaindhu-ponavargal.mp3")} />
      <AbsoluteFill style={{ opacity: master }}>
        <Background />
        {BLOCKS.map((b, i) => {
          const isFirst = i === 0;
          const isLast = i === BLOCKS.length - 1;
          if (t < b.start - 0.01 || t > b.end + FADE) return null;
          const opacity = interpolate(
            t,
            [b.start, b.start + FADE, b.end, b.end + FADE],
            [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const Scene = SCENES[b.scene];
          return (
            <AbsoluteFill key={i} style={{ opacity }}>
              <Scene t={t} local={t - b.start} block={b} />
            </AbsoluteFill>
          );
        })}
        <Vignette />
        <LyricCard />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
