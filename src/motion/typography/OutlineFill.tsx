import React from 'react';
import { useCurrentFrame } from 'remotion';
import { progress } from '../../core/timing';

/** Text drawn as outline first, then flooded with fill from bottom (SVG text, scalable). */
export const OutlineFillText: React.FC<{ text: string; start?: number; drawFrames?: number; fillFrames?: number; fontSize: number; fontFamily: string; fontWeight?: number; color: string; strokeWidth?: number; width: number; height?: number; letterSpacing?: number }> = ({
  text, start = 0, drawFrames = 30, fillFrames = 18, fontSize, fontFamily, fontWeight = 800, color, strokeWidth = 2, width, height, letterSpacing = 0,
}) => {
  const frame = useCurrentFrame();
  const d = progress(frame, start, drawFrames, 'cubicInOut');
  const f = progress(frame, start + drawFrames * 0.7, fillFrames, 'quintOut');
  const h = height ?? fontSize * 1.25;
  const id = `clip-${text.length}-${fontSize}`;
  return (
    <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} style={{ overflow: 'visible' }}>
      <defs>
        <clipPath id={id}><rect x={0} y={h * (1 - f)} width={width} height={h * f + 2} /></clipPath>
      </defs>
      <text x={width / 2} y={h * 0.8} textAnchor="middle" fontSize={fontSize} fontFamily={fontFamily} fontWeight={fontWeight} letterSpacing={letterSpacing}
        fill="none" stroke={color} strokeWidth={strokeWidth} strokeDasharray={fontSize * 12} strokeDashoffset={fontSize * 12 * (1 - d)}>{text}</text>
      <text x={width / 2} y={h * 0.8} textAnchor="middle" fontSize={fontSize} fontFamily={fontFamily} fontWeight={fontWeight} letterSpacing={letterSpacing} fill={color} clipPath={`url(#${id})`}>{text}</text>
    </svg>
  );
};
