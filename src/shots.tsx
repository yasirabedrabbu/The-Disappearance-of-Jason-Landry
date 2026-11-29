import React from "react";
import {AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Shot, Tr} from "./data";
import {s, theme} from "./theme";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const DIRS: [number, number][] = [[-1, -0.4], [1, 0.3], [-0.3, 1], [0.4, -1]];

export const ShotLayer: React.FC<{id: string; index: number; tr: Tr}> = ({id, index, tr}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const T = index === 0 ? 18 : theme.trFrames;
  const p = interpolate(frame, [0, T], [0, 1], {...clamp, easing: theme.ease.out});
  const kb = interpolate(frame, [0, durationInFrames], [0, 1], {...clamp, easing: theme.ease.inOut});
  const [dx, dy] = DIRS[index % 4];

  let opacity = p;
  let trScale = 1 + 0.03 * (1 - p);
  let x = 0;
  let blur = 0;
  if (index > 0 && tr === "slide") {
    opacity = interpolate(p, [0, 0.35], [0, 1], clamp);
    trScale = 1;
    x = (1 - p) * 120;
  } else if (index > 0 && tr === "zoom") {
    trScale = 1 + 0.18 * (1 - p);
    blur = (1 - p) * 12;
  } else if (index > 0 && tr === "flash") {
    opacity = 1;
    trScale = 1.02;
  }

  const scale = (1.06 + 0.07 * kb) * (1 + 0.003 * Math.sin(frame / 38)) * trScale;
  const flash = index > 0 && tr === "flash" ? interpolate(frame, [0, 3, 12], [0.85, 0.5, 0], clamp) : 0;

  return (
    <AbsoluteFill style={{opacity}}>
      <AbsoluteFill style={{transform: `translate(${x + dx * 30 * (kb - 0.5)}px, ${dy * 18 * (kb - 0.5)}px) scale(${scale})`, willChange: "transform"}}>
        <Img
          src={staticFile(`img/${id}.jpg`)}
          style={{width: "100%", height: "100%", objectFit: "cover", filter: `brightness(0.92) contrast(1.06) saturate(0.9) blur(${blur}px)`}}
        />
      </AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{background: "#fff", opacity: flash}} />}
    </AbsoluteFill>
  );
};

// each shot starts trFrames early so it dissolves over the previous one
export const ShotStack: React.FC<{shots: Shot[]; frames: number}> = ({shots, frames}) => (
  <>
    {shots.map((sh, i) => {
      const start = s(sh.from) - (i > 0 ? theme.trFrames : 0);
      const end = i < shots.length - 1 ? s(shots[i + 1].from) : frames;
      return (
        <Sequence key={`${sh.id}-${i}`} from={start} durationInFrames={end - start}>
          <ShotLayer id={sh.id} index={i} tr={sh.tr} />
        </Sequence>
      );
    })}
  </>
);