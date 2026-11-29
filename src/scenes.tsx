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
    {image: IMG["34"], label: "MISSING PERSON", text: "TEXAS STUDENT STILL MISSING", date: "DECEMBER 14, 2020", x: "6%", y: "14%", r: -6, delay: 8},
    {image: IMG["41"], label: "EVIDENCE", text: "CAR FOUND — DRIVER GONE", date: "CALDWELL COUNTY", x: "69%", y: "17%", r: 5, delay: 18},
    {image: IMG["25"], label: "SEARCH UPDATE", text: "POND SEARCH YIELDS NO CLUES", date: "LULING, TEXAS", x: "8%", y: "68%", r: 4, delay: 28},
  ];
  return (
    <AbsoluteFill>
      <BgMesh />
      <BgImage id={IMG["24"]} dark={0.4} />
      <Grade />
      <AbsoluteFill style={{opacity: out, overflow: "hidden"}}>
        <div style={{position: "absolute", left: 86, top: 62, fontFamily: mono, fontSize: 18, letterSpacing: 5, color: theme.color.amber, opacity: file}}>UNSEALED ARCHIVE / CASE FILE 001</div>
        <div style={{position: "absolute", right: 86, top: 62, fontFamily: mono, fontSize: 16, letterSpacing: 3, color: theme.color.dim, opacity: file}}>DEC 2020 · TEXAS</div>
        {headlines.map((headline) => {
          const a = spring({frame: frame - headline.delay, fps, config: theme.spring.soft});
          return (
            <div key={headline.text} style={{
              position: "absolute", left: headline.x, top: headline.y, width: 430,
              padding: "18px 24px", background: "rgba(239, 228, 198, 0.94)",
              color: "#171512", fontFamily: display, fontSize: 28, letterSpacing: 2,
              lineHeight: 1.1, border: "2px solid #171512", boxShadow: "8px 10px 0 rgba(0,0,0,0.28)",
              opacity: a, transform: `rotate(${headline.r}deg) translateY(${(1 - a) * 80}px) scale(${0.9 + a * 0.1})`,
            }}>
              <div style={{position: "absolute", top: -12, left: 145, width: 140, height: 26, background: "rgba(206, 174, 108, 0.72)", transform: "rotate(-3deg)"}} />
              <Img src={staticFile(`img/${headline.image}.jpg`)} style={{display: "block", width: "100%", height: 112, objectFit: "cover", filter: "grayscale(0.35) contrast(1.15)", marginBottom: 14}} />
              <div style={{fontFamily: mono, fontSize: 14, letterSpacing: 3, color: "#8d1e26", marginBottom: 8}}>{headline.label}</div>
              <div style={{fontFamily: display, fontSize: 27, letterSpacing: 1, fontWeight: 700}}>{headline.text}</div>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: mono, fontSize: 13, letterSpacing: 2, marginTop: 12, paddingTop: 8, borderTop: "1px solid #171512"}}>
                <span>{headline.date}</span>
                <span style={{fontSize: 11, color: "#8d1e26"}}>ARCHIVE COPY</span>
              </div>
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
      <div style={{position: "absolute", bottom: 28, width: "100%", textAlign: "center", fontFamily: body, fontSize: 16, letterSpacing: 1, color: theme.color.dim, opacity: interpolate(frame, [s(2.8), s(3.5)], [0, 0.85], clamp)}}>
        Based on publicly available reports. This film does not imply guilt or assign blame.
      </div>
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
  const orbit = interpolate(frame, [0, 180], [0, 360], {extrapolateLeft: "clamp", extrapolateRight: "extend"});
  return (
    <AbsoluteFill>
      <BgMesh />
      <BgImage id={IMG["15"]} dark={0.55} />
      <Grade />
      <AbsoluteFill style={{justifyContent: "center", alignItems: "center"}}>
        <div style={{position: "absolute", width: 760, height: 760, border: "1px solid rgba(255,179,71,0.22)", borderRadius: "50%", transform: `rotate(${orbit}deg) scale(${0.88 + a(0) * 0.12})`, opacity: a(0)}}>
          <div style={{position: "absolute", top: -7, left: "50%", width: 14, height: 14, borderRadius: "50%", background: theme.color.amber, boxShadow: "0 0 28px 8px rgba(255,179,71,0.4)"}} />
        </div>
        <div style={{position: "relative", width: 1450, padding: "78px 92px", display: "grid", gridTemplateColumns: "310px 1fr", gap: 76, alignItems: "center", background: "rgba(7,9,12,0.9)", border: "2px solid rgba(255,179,71,0.48)", boxShadow: "0 30px 120px rgba(0,0,0,0.7), 0 0 70px rgba(255,179,71,0.1)", opacity: a(0), transform: `translateY(${(1 - a(0)) * 30}px)`}}>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 18}}>
            <Logo progress={a(8)} frame={frame} size={270} />
            <div style={{fontFamily: mono, fontSize: 18, letterSpacing: 5, color: theme.color.amber}}>UNSEALED ARCHIVE</div>
            <div style={{fontFamily: mono, fontSize: 13, letterSpacing: 3, color: theme.color.dim}}>CASE FILE 001 / END OF FILE</div>
          </div>
          <div>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: mono, fontSize: 21, letterSpacing: 7, color: theme.color.amber, opacity: a(16)}}>
              <span>THE CASE REMAINS OPEN</span>
              <span style={{fontSize: 14, letterSpacing: 3, padding: "8px 14px", border: "1px solid rgba(255,179,71,0.55)", borderRadius: 99}}>ACTIVE</span>
            </div>
            <Letters text="STAY CURIOUS." size={138} delay={24} spacing={5} />
            <div style={{fontFamily: body, fontSize: 32, color: theme.color.ink, marginTop: 22, opacity: a(s(1.6))}}>Follow the evidence. Question the silence.</div>
            <div style={{height: 3, marginTop: 28, background: "rgba(239,228,198,0.18)", opacity: a(s(1.9))}}>
              <div style={{height: "100%", width: `${Math.min(100, Math.max(0, (frame - s(1.9)) / s(1.5) * 100))}%`, background: theme.color.amber, boxShadow: "0 0 16px rgba(255,179,71,0.7)"}} />
            </div>
            <div style={{display: "flex", alignItems: "center", gap: 24, marginTop: 36, opacity: a(s(2.6)), transform: `translateX(${(1 - a(s(2.6))) * -24}px)`, transformOrigin: "left center"}}>
              <div style={{position: "relative", width: 108, height: 108, transform: `scale(${pulse})`}}>
                <div style={{position: "absolute", inset: -12, border: "2px solid rgba(255,179,71,0.35)", borderRadius: "50%", transform: `scale(${1 + (pulse - 1) * 8})`, opacity: 0.7}} />
                <div style={{width: 108, height: 108, borderRadius: "50%", background: theme.color.amber, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 50px rgba(255,179,71,0.55)"}}>
                  <svg width="46" height="46" viewBox="0 0 46 46" aria-label="Play">
                    <path d="M17 11L36 23L17 35V11Z" fill={theme.color.bg} />
                  </svg>
                </div>
              </div>
              <div style={{fontFamily: display, fontSize: 48, letterSpacing: 4, color: theme.color.amber}}>SUBSCRIBE · STAY WITH US</div>
            </div>
            <div style={{fontFamily: mono, fontSize: 16, letterSpacing: 4, color: theme.color.dim, marginTop: 24, opacity: a(s(3.2))}}>NEW FILES EVERY WEEK · UNSEALEDARCHIVE</div>
          </div>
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
