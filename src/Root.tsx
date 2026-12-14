import React from "react";
import { Composition } from "remotion";
import { TholaindhuPonavargal } from "./Video";
import { FPS, VIDEO_DURATION } from "./lyrics";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="TholaindhuPonavargal"
    component={TholaindhuPonavargal}
    width={1920}
    height={1080}
    fps={FPS}
    durationInFrames={Math.ceil(VIDEO_DURATION * FPS)}
  />
);
