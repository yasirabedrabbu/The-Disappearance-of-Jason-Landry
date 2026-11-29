import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {theme} from "./theme";

export const BgMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(60% 70% at ${30 + 10 * Math.sin(t * 0.3)}% ${40 + 8 * Math.cos(t * 0.25)}%, ${theme.color.bg2}, ${theme.color.bg})`,
      }}
    />
  );
};

export const Grade: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: "none"}}>
    <AbsoluteFill style={{background: "linear-gradient(180deg, rgba(8,14,22,0.35) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.62) 100%)"}} />
    <AbsoluteFill style={{background: "rgba(255,150,40,0.07)", mixBlendMode: "soft-light"}} />
    <AbsoluteFill style={{background: "rgba(30,60,90,0.12)", mixBlendMode: "multiply"}} />
  </AbsoluteFill>
);

const NOISE = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.9 0 0 0 -0.25"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>',
)}`;

export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `url("${NOISE}")`,
        backgroundSize: "300px 300px",
        backgroundPosition: `${(frame * 37) % 300}px ${(frame * 91) % 300}px`,
        opacity: 0.1,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    />
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill style={{background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 52%, rgba(0,0,0,0.78) 100%)", pointerEvents: "none"}} />
);

// dip to black around a boundary frame (chapter changes, final fade)
export const Dip: React.FC<{at: number; before?: number; after?: number}> = ({at, before = 10, after = 16}) => {
  const frame = useCurrentFrame();
  const o =
    frame < at
      ? interpolate(frame, [at - before, at], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: theme.ease.in})
      : interpolate(frame, [at, at + after], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: theme.ease.out});
  if (o < 0.001) return null;
  return <AbsoluteFill style={{background: theme.color.black, opacity: o, pointerEvents: "none"}} />;
};