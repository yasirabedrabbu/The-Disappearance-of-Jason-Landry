import React from "react";
import {Audio, Sequence, staticFile} from "remotion";
import {s} from "./theme";

export type SfxName = "whoosh" | "hit" | "tick" | "riser";
const LEN: Record<SfxName, number> = {whoosh: 0.8, hit: 1.4, tick: 0.2, riser: 3.0}; // must match make-sfx.mjs

export const Sfx: React.FC<{name: SfxName; at: number; volume?: number}> = ({name, at, volume = 0.4}) => (
  <Sequence from={at} durationInFrames={s(LEN[name])} layout="none">
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
  </Sequence>
);