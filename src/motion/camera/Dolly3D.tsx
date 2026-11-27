import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { keyframes } from '../../core/timing';

/**
 * True CSS-3D stage: children placed with `z` in px; camera dollies along z and orbits.
 * Use for depth reveals (cards in space, layered type, "fly-through" title sequences).
 */
export const Stage3D: React.FC<{ children: React.ReactNode; perspective?: number; camZ?: [number[], number[]]; orbitY?: [number[], number[]]; orbitX?: [number[], number[]] }> = ({
  children, perspective = 1400, camZ, orbitY, orbitX,
}) => {
  const frame = useCurrentFrame();
  const z = camZ ? keyframes(frame, camZ[0], camZ[1], 'cinematic') : 0;
  const ry = orbitY ? keyframes(frame, orbitY[0], orbitY[1], 'sineInOut') : 0;
  const rx = orbitX ? keyframes(frame, orbitX[0], orbitX[1], 'sineInOut') : 0;
  return (
    <AbsoluteFill style={{ perspective, perspectiveOrigin: '50% 50%' }}>
      <AbsoluteFill style={{ transformStyle: 'preserve-3d', transform: `translateZ(${z}px) rotateX(${rx}deg) rotateY(${ry}deg)` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Plane3D: React.FC<{ x?: number; y?: number; z?: number; rx?: number; ry?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x = 0, y = 0, z = 0, rx = 0, ry = 0, children, style }) => (
  <AbsoluteFill style={{ transformStyle: 'preserve-3d', transform: `translate3d(${x}px, ${y}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...style }}>{children}</AbsoluteFill>
);
