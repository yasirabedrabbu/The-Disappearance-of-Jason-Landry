import React from "react";
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Captions} from "./captions";
import {Callouts} from "./callouts";
import {IMG, PlacedChapter} from "./data";
import {body, display, mono} from "./fonts";
import {BgMesh, Grade} from "./layers";
import {Logo} from "./logo";
import {ShotStack} from "./shots";
import {Sfx} from "./sfx";
import {s, theme} from "./theme";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const BgImage: React.FC<{id: string; dark?: number}> = ({id, dark = 0.45}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const kb = interpolate(frame, [0, durationInFrames], [0, 1], {...clamp, easing: theme.ease.inOut});
  return (
    <AbsoluteFill style={{transform: `scale(${1.08 + 0.08 * kb}) translateX(${(kb - 0.5) * -30}px)`}}>
      <Img src={staticFile(`img/${id}.jpg`)} style={{width: "100%", height: "100%", objectFit: "cover", filter: `brightness(${dark}) contrast(1.1) saturate(0.8)`}} />
    </AbsoluteFill>
  );
};

const Letters: React.FC<{text: string; size: number; delay?: number; color?: string; spacing?: number}> = ({text, size, delay = 0, color = theme.color.ink, spacing = 10}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div style={{display: "flex", justifyContent: "center", gap: spacing}}>
      {text.split("").map((ch, i) => {
        const a = spring({frame: frame - delay - i * 2, fps, config: theme.spring.pop});
        return (
          <span key={i} style={{fontFamily: display, fontSize: size, lineHeight: 1, color, opacity: a, transform: `translateY(${(1 - a) * 60}px) scale(${0.9 + 0.1 * a})`, whiteSpace: "pre", display: "inline-block"}}>
            {ch}
          </span>
        );
      })}
    </div>
  );
};

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const ring = interpolate(frame, [0, s(1.1)], [0, 1], {...clamp, easing: theme.ease.out});
  const tag = spring({frame: frame - s(2.0), fps, config: theme.spring.soft});
  const file = spring({frame: frame - s(2.6), fps, config: theme.spring.soft});
  const out = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], {...clamp, easing: theme.ease.in});
  const headlines = [
    {text: "TEXAS STUDENT STILL MISSING", x: "7%", y: "18%", r: -7, delay: 8},
    {text: "CAR FOUND — DRIVER GONE", x: "67%", y: "24%", r: 6, delay: 18},
    {text: "SEARCH CONTINUES IN CALDWELL COUNTY", x: "10%", y: "70%", r: 5, delay: 28},
  ];
  return (
    <AbsoluteFill>
      <BgMesh />
      <BgImage id={IMG["24"]} dark={0.4} />
      <Grade />
      <AbsoluteFill style={{opacity: out, overflow: "hidden"}}>
        {headlines.map((headline) => {
          const a = spring({frame: frame - headline.delay, fps, config: theme.spring.soft});
          return (
            <div key={headline.text} style={{
              position: "absolute", left: headline.x, top: headline.y, width: 520,
              padding: "18px 24px", background: "rgba(239, 228, 198, 0.94)",
              color: "#171512", fontFamily: display, fontSize: 28, letterSpacing: 2,
              lineHeight: 1.1, border: "2px solid #171512", boxShadow: "8px 10px 0 rgba(0,0,0,0.28)",
              opacity: a, transform: `rotate(${headline.r}deg) translateY(${(1 - a) * 80}px) scale(${0.9 + a * 0.1})`,
            }}>
              <div style={{fontFamily: mono, fontSize: 15, letterSpacing: 3, marginBottom: 10, borderBottom: "1px solid #171512", paddingBottom: 8}}>THE DAILY RECORD · 2020</div>
              {headline.text}
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{justifyContent: "center", alignItems: "center", opacity: out}}>
        <div style={{
          position: "absolute", width: 760, height: 610, border: "1px solid rgba(239, 228, 198, 0.3)",
          background: "linear-gradient(145deg, rgba(10,12,15,0.82), rgba(10,12,15,0.42))",
          boxShadow: "0 24px 100px rgba(0,0,0,0.5)", transform: `scale(${0.94 + tag * 0.06})`, opacity: tag,
        }} />
        <div style={{position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 22}}>
          <Logo progress={ring} frame={frame} size={190} />
          <Letters text="UNSEALED ARCHIVE" size={112} delay={s(0.7)} spacing={6} />
          <div style={{fontFamily: mono, fontSize: 24, letterSpacing: 8, color: theme.color.amber, opacity: tag, transform: `translateY(${(1 - tag) * 16}px)`}}>EVIDENCE FIRST · RUMORS LAST</div>
        </div>
      </AbsoluteFill>
      <div style={{position: "absolute", bottom: 78, width: "100%", textAlign: "center", fontFamily: mono, fontSize: 23, letterSpacing: 6, color: theme.color.dim, opacity: file * out}}>CASE FILE 001 · JASON LANDRY</div>
      <Sfx name="hit" at={s(0.75)} volume={0.6} />
      <Sfx name="whoosh" at={s(0.05)} volume={0.3} />
    </AbsoluteFill>
  );
};

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = (d: number) => spring({frame: frame - d, fps, config: theme.spring.soft});
  const pulse = 1 + Math.sin(frame / 9) * 0.025;
  return (
    <AbsoluteFill>
      <BgMesh />
      <BgImage id={IMG["15"]} dark={0.55} />
      <Grade />
      <AbsoluteFill style={{justifyContent: "center", alignItems: "center", gap: 26}}>
        <div style={{opacity: a(0)}}><Logo progress={1} frame={frame} size={150} /></div>
        <div style={{fontFamily: mono, fontSize: 28, letterSpacing: 10, color: theme.color.amber, opacity: a(8), transform: `translateY(${(1 - a(8)) * 16}px)`}}>CASE STATUS</div>
        <Letters text="ACTIVE MISSING PERSON" size={110} delay={14} spacing={5} />
        <Letters text="INVESTIGATION" size={110} delay={34} spacing={5} color={theme.color.amber} />
        <div style={{fontFamily: body, fontWeight: 500, fontSize: 32, color: theme.color.dim, opacity: a(s(1.6)), transform: `translateY(${(1 - a(s(1.6))) * 16}px)`}}>
          Information? Contact the Caldwell County Sheriff's Office.
        </div>
        <div style={{marginTop: 24, padding: "20px 56px", borderRadius: 999, background: theme.color.amber, color: theme.color.bg, fontFamily: display, fontSize: 56, letterSpacing: 5, opacity: a(s(2.6)), transform: `translateY(${(1 - a(s(2.6))) * 30}px) scale(${pulse})`, boxShadow: "0 10px 60px rgba(255,179,71,0.35)"}}>
          SUBSCRIBE · UNSEALED ARCHIVE
        </div>
      </AbsoluteFill>
      <Sfx name="whoosh" at={0} volume={0.3} />
      <Sfx name="hit" at={s(2.6)} volume={0.4} />
    </AbsoluteFill>
  );
};

const ChapterTitle: React.FC<{n: number; title: string}> = ({n, title}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const out = interpolate(frame, [durationInFrames - theme.exitFrames, durationInFrames], [1, 0], {...clamp, easing: theme.ease.in});
  const line = spring({frame, fps, config: theme.spring.soft});
  return (
    <div style={{position: "absolute", left: 96, top: 92, opacity: out}}>
      <div style={{fontFamily: mono, fontSize: 28, letterSpacing: 10, color: theme.color.amber, opacity: line}}>CHAPTER {String(n).padStart(2, "0")}</div>
      <div style={{height: 3, width: 380 * line, background: theme.color.amber, margin: "14px 0 10px"}} />
      <div style={{display: "flex"}}>
        {title.split("").map((ch, i) => {
          const a = spring({frame: frame - 4 - i * 2, fps, config: theme.spring.pop});
          return (
            <span key={i} style={{fontFamily: display, fontSize: 128, lineHeight: 1, letterSpacing: 4, color: theme.color.ink, whiteSpace: "pre", opacity: a, transform: `translateY(${(1 - a) * 50}px)`, textShadow: "0 6px 40px rgba(0,0,0,0.8)"}}>{ch}</span>
          );
        })}
      </div>
    </div>
  );
};

export const ChapterScene: React.FC<{c: PlacedChapter}> = ({c}) => {
  return (
    <AbsoluteFill>
      <BgMesh />
      <ShotStack shots={c.shots} frames={c.frames} />
      <Grade />
      <Callouts items={c.callouts} />
      <Sequence from={6} durationInFrames={s(3.3)}>
        <ChapterTitle n={c.n} title={c.title} />
      </Sequence>
      <Captions file={c.srt} maxSec={c.trimSec} />

      {/* narration, cut at narrationFrames with a short fade */}
      <Sequence durationInFrames={c.narrationFrames}>
        <Audio src={staticFile(c.audio)} volume={(f) => interpolate(f, [c.narrationFrames - 8, c.narrationFrames], [1, 0], clamp)} />
      </Sequence>

      {/* sfx */}
      <Sfx name="whoosh" at={0} volume={0.3} />
      <Sfx name="hit" at={6} volume={0.5} />
      {c.shots.map((sh, i) =>
        i > 0 && sh.tr !== "fade" ? (
          <Sfx key={i} name={sh.tr === "flash" ? "hit" : "whoosh"} at={s(sh.from) - theme.trFrames} volume={sh.tr === "flash" ? 0.3 : 0.28} />
        ) : null,
      )}
    </AbsoluteFill>
  );
};
