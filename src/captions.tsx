import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {body} from "./fonts";
import {useSrt} from "./srt";
import {theme} from "./theme";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

export const Captions: React.FC<{file: string; maxSec?: number}> = ({file, maxSec}) => {
  const cues = useSrt(file, maxSec);
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cue = cues.find((c) => t >= c.start - 0.08 && t < c.end + 0.2);
  if (!cue) return null;

  const words = cue.text.split(" ");
  const total = words.reduce((a, w) => a + w.length + 2, 0);
  let acc = 0;
  const bounds = words.map((w) => {
    const a = acc / total;
    acc += w.length + 2;
    return [a, acc / total] as const;
  });
  const prog = interpolate(t, [cue.start, cue.end], [0, 1], clamp);
  const local = frame - Math.floor((cue.start - 0.08) * fps);
  const out = interpolate(t, [cue.end, cue.end + 0.2], [1, 0], clamp);

  return (
    <AbsoluteFill style={{justifyContent: "flex-end", alignItems: "center", paddingBottom: 84, opacity: out}}>
      <div style={{maxWidth: 1560, textAlign: "center", fontFamily: body, fontWeight: 700, fontSize: 50, lineHeight: "66px", textWrap: "balance" as never}}>
        {words.map((w, i) => {
          const a = spring({frame: local - i * 2, fps, config: theme.spring.snappy});
          const active = prog >= bounds[i][0] && prog < bounds[i][1];
          const past = prog >= bounds[i][1];
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                marginRight: 14,
                opacity: a * (active || past ? 1 : 0.55),
                transform: `translateY(${(1 - a) * 18}px) scale(${active ? 1.06 : 1})`,
                color: active ? theme.color.amber : theme.color.ink,
                textShadow: "0 2px 14px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,0.9)",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};