import React from "react";
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from "remotion";
import "./fonts";
import {INTRO, OUTRO, layout} from "./data";
import {Dip, Grain, Vignette} from "./layers";
import {ChapterScene, Intro, Outro} from "./scenes";
import {s, theme} from "./theme";

const {chapters, outroFrom, total} = layout;

const musicVolume = (f: number) => {
  const pts: [number, number][] = [
    [0, 0], [s(1.5), 0.4], [INTRO, 0.4], [INTRO + s(2), 0.13],
    [outroFrom - s(1), 0.13], [outroFrom + s(1), 0.3], [total - s(1.5), 0.3], [total, 0],
  ];
  return interpolate(f, pts.map((p) => p[0]), pts.map((p) => p[1]), {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
};

export const Main: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: theme.color.bg}}>
    <Sequence durationInFrames={INTRO}>
      <Intro />
    </Sequence>
    {chapters.map((c) => (
      <Sequence key={c.n} from={c.from} durationInFrames={c.frames}>
        <ChapterScene c={c} />
      </Sequence>
    ))}
    <Sequence from={outroFrom} durationInFrames={OUTRO}>
      <Outro />
    </Sequence>

    {/* dips between sections + final fade */}
    <Dip at={INTRO} />
    {chapters.slice(1).map((c) => (
      <Dip key={c.n} at={c.from} />
    ))}
    <Dip at={outroFrom} />
    <Dip at={total} before={20} />

    {/* music bed */}
    <Audio src={staticFile("sfx/drone.wav")} loop volume={musicVolume} />

    {/* top of the stack: grain + vignette */}
    <Grain />
    <Vignette />
  </AbsoluteFill>
);