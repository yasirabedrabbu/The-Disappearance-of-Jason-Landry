import React from "react";
import {display} from "./fonts";
import {theme} from "./theme";

export const Logo: React.FC<{progress: number; frame: number; size?: number}> = ({progress, frame, size = 240}) => {
  const R = 96;
  const C = 2 * Math.PI * R;
  const ticks = Array.from({length: 48});
  return (
    <svg width={size} height={size} viewBox="0 0 240 240" style={{overflow: "visible"}}>
      <g transform={`rotate(${frame * 0.15} 120 120)`} opacity={progress * 0.6}>
        {ticks.map((_, i) => (
          <line key={i} x1={120} y1={8} x2={120} y2={i % 4 === 0 ? 22 : 15} stroke={theme.color.ink} strokeWidth={2} transform={`rotate(${(i * 360) / 48} 120 120)`} />
        ))}
      </g>
      <circle cx={120} cy={120} r={R} fill="rgba(6,8,11,0.55)" stroke={theme.color.amber} strokeWidth={4} strokeDasharray={C} strokeDashoffset={C * (1 - progress)} transform="rotate(-90 120 120)" />
      <circle cx={120} cy={120} r={78} fill="none" stroke={theme.color.ink} strokeOpacity={0.3 * progress} strokeWidth={2} />
      <text x={120} y={150} textAnchor="middle" fontFamily={display} fontSize={96} letterSpacing={4} fill={theme.color.ink} opacity={progress}>UA</text>
    </svg>
  );
};