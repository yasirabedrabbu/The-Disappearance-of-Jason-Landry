import React from "react";
import {Img, staticFile} from "remotion";

export const Logo: React.FC<{progress: number; frame: number; size?: number}> = ({progress, frame, size = 240}) => (
  <Img
    src={staticFile("logo.svg")}
    width={size}
    height={size}
    style={{opacity: progress, objectFit: "contain", transform: `scale(${0.8 + progress * 0.2}) rotate(${Math.sin(frame / 20) * 0.5}deg)`}}
  />
);
