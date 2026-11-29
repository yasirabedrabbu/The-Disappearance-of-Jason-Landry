import {Easing} from "remotion";

export const FPS = 60;
export const W = 1920;
export const H = 1080;
export const s = (sec: number) => Math.round(sec * FPS);

export const theme = {
  color: {
    bg: "#06080b",
    bg2: "#101821",
    ink: "#f3ede1",
    dim: "#a9b2bb",
    amber: "#ffb347",
    amberDeep: "#c2701a",
    black: "#000",
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.65, 0, 0.35, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
  },
  spring: {
    snappy: {damping: 18, stiffness: 180, mass: 0.8},
    soft: {damping: 22, stiffness: 90, mass: 1},
    pop: {damping: 12, stiffness: 200, mass: 0.7},
  },
  trFrames: 12,
  exitFrames: 10,
} as const;
