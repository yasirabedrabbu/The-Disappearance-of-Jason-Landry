import React from "react";
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Callout} from "./data";
import {body, display, mono} from "./fonts";
import {Sfx} from "./sfx";
import {s, theme} from "./theme";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const useExit = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return interpolate(frame, [durationInFrames - theme.exitFrames, durationInFrames], [1, 0], {...clamp, easing: theme.ease.in});
};

const Tag: React.FC<{title: string; sub?: string}> = ({title, sub}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const out = useExit();
  const inn = spring({frame, fps, config: theme.spring.snappy});
  const bar = spring({frame, fps, config: theme.spring.soft});
  const subIn = spring({frame: frame - 6, fps, config: theme.spring.snappy});
  return (
    <div style={{position: "absolute", left: 96, bottom: 330, opacity: out, transform: `translateX(${(1 - inn) * -40 + Math.sin(frame / 40) * 2}px)`}}>
      <div style={{position: "relative", padding: "16px 140px 18px 30px", background: "linear-gradient(90deg, rgba(6,8,11,0.82), rgba(6,8,11,0))"}}>
        <div style={{position: "absolute", left: 0, top: 0, bottom: 0, width: 6, background: theme.color.amber, transformOrigin: "top", transform: `scaleY(${bar})`}} />
        <div style={{overflow: "hidden", height: 74}}>
          <div style={{fontFamily: display, fontSize: 68, letterSpacing: 3, lineHeight: "74px", color: theme.color.ink, transform: `translateY(${(1 - inn) * 80}px)`, opacity: inn}}>{title}</div>
        </div>
        {sub && (
          <div style={{fontFamily: body, fontWeight: 500, fontSize: 28, color: theme.color.dim, maxWidth: 1100, marginTop: 4, opacity: subIn, transform: `translateY(${(1 - subIn) * 14}px)`}}>{sub}</div>
        )}
      </div>
    </div>
  );
};

const Big: React.FC<{lines: string[]; kicker?: string}> = ({lines, kicker}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const out = useExit();
  const inn = spring({frame, fps, config: theme.spring.soft});
  const maxChars = Math.max(...lines.map((l) => l.length));
  const size = Math.min(160, 1500 / (maxChars * 0.42), 520 / lines.length / 0.95);
  return (
    <AbsoluteFill style={{justifyContent: "center", alignItems: "center", opacity: out}}>
      <AbsoluteFill style={{background: "radial-gradient(ellipse at center, rgba(0,0,0,0.6), rgba(0,0,0,0.25) 70%)", opacity: inn}} />
      <div style={{position: "relative", textAlign: "center", transform: `scale(${1 + Math.sin(frame / 50) * 0.004})`}}>
        {kicker && (
          <div style={{fontFamily: mono, fontSize: 30, letterSpacing: 8, color: theme.color.amber, marginBottom: 22, opacity: inn}}>{kicker}</div>
        )}
        {lines.map((l, i) => {
          const a = spring({frame: frame - i * 6, fps, config: theme.spring.pop});
          const last = i === lines.length - 1;
          return (
            <div key={i} style={{overflow: "hidden", height: size * 0.98}}>
              <div style={{fontFamily: display, fontSize: size, lineHeight: `${size * 0.98}px`, letterSpacing: 4, color: last ? theme.color.amber : theme.color.ink, opacity: a, transform: `translateY(${(1 - a) * size}px)`, textShadow: "0 6px 40px rgba(0,0,0,0.8)"}}>{l}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Stat: React.FC<{value: number; suffix?: string; label: string; sub?: string}> = ({value, suffix, label, sub}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const out = useExit();
  const inn = spring({frame, fps, config: theme.spring.snappy});
  const n = Math.round(interpolate(frame, [4, 50], [0, value], {...clamp, easing: theme.ease.out}));
  return (
    <div style={{position: "absolute", right: 120, top: 300, textAlign: "right", opacity: out * inn, transform: `translateX(${(1 - inn) * 60}px)`}}>
      <div style={{fontFamily: display, color: theme.color.amber, lineHeight: 1, textShadow: "0 6px 40px rgba(0,0,0,0.8)"}}>
        <span style={{fontSize: 260}}>{n}</span>
        <span style={{fontSize: 100}}>{suffix}</span>
      </div>
      <div style={{fontFamily: display, fontSize: 64, letterSpacing: 4, color: theme.color.ink}}>{label}</div>
      {sub && <div style={{fontFamily: mono, fontSize: 26, color: theme.color.dim, marginTop: 6}}>{sub}</div>}
    </div>
  );
};

export const Callouts: React.FC<{items: Callout[]}> = ({items}) => (
  <>
    {items.map((c, i) => (
      <React.Fragment key={i}>
        <Sequence from={s(c.t)} durationInFrames={s(c.d)}>
          {c.kind === "tag" && <Tag title={c.title} sub={c.sub} />}
          {c.kind === "big" && <Big lines={c.lines} kicker={c.kicker} />}
          {c.kind === "stat" && <Stat value={c.value} suffix={c.suffix} label={c.label} sub={c.sub} />}
        </Sequence>
        <Sfx name={c.kind === "tag" ? "tick" : "hit"} at={s(c.t)} volume={c.kind === "tag" ? 0.28 : 0.5} />
      </React.Fragment>
    ))}
  </>
);