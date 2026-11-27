/**
 * Background systems. Backgrounds are slow, low-contrast and never compete with type.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { noise3D } from '@remotion/noise';
import { useTheme } from '../../design/theme';
import { alpha } from '../../design/palettes';
import { ParticleField } from './ParticleField';

export const GridBackground: React.FC<{ size?: number; color?: string; major?: number; drift?: number; fadeEdges?: boolean; draw?: number }> = ({ size = 80, color, major = 4, drift = 0.15, fadeEdges = true, draw = 1 }) => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const c = color ?? t.palette.grid;
  const off = frame * drift;
  const mask = fadeEdges ? 'radial-gradient(ellipse at 50% 50%, black 30%, transparent 80%)' : undefined;
  return (
    <AbsoluteFill style={{ WebkitMaskImage: mask, maskImage: mask, opacity: draw }}>
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(${c} 1px, transparent 1px), linear-gradient(90deg, ${c} 1px, transparent 1px)`, backgroundSize: `${size}px ${size}px`, backgroundPosition: `${off}px ${off}px` }} />
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(${c} 1px, transparent 1px), linear-gradient(90deg, ${c} 1px, transparent 1px)`, backgroundSize: `${size * major}px ${size * major}px`, backgroundPosition: `${off}px ${off}px`, opacity: 1.6 }} />
    </AbsoluteFill>
  );
};

/** Slow drifting soft color fields (mesh-gradient look) driven by noise. */
export const AuroraBackground: React.FC<{ colors?: string[]; intensity?: number; speed?: number; seed?: string }> = ({ colors, intensity = 0.5, speed = 1, seed = 'aurora' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const cs = colors ?? [t.palette.accent, t.palette.accent2, t.palette.highlight];
  const time = (frame / fps) * 0.08 * speed;
  return (
    <AbsoluteFill style={{ background: t.palette.bg, overflow: 'hidden' }}>
      {cs.map((c, i) => {
        const x = 50 + noise3D(seed + i, i * 3.1, 0, time) * 40;
        const y = 50 + noise3D(seed + i, 0, i * 2.7, time) * 35;
        const r = 45 + noise3D(seed + 'r' + i, i, i, time) * 12;
        return <AbsoluteFill key={i} style={{ background: `radial-gradient(circle at ${x}% ${y}%, ${alpha(c, intensity * 0.55)} 0%, transparent ${r}%)`, filter: 'blur(40px)' }} />;
      })}
    </AbsoluteFill>
  );
};

/** Paper texture: warm base + SVG fractal noise fibres (deterministic seed). */
export const PaperBackground: React.FC<{ color?: string; strength?: number }> = ({ color, strength = 0.08 }) => {
  const t = useTheme();
  const id = React.useId().replace(/:/g, '');
  return (
    <AbsoluteFill style={{ background: color ?? t.palette.bg }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: strength, mixBlendMode: 'multiply' }}>
        <filter id={`paper-${id}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="4" /><feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 1.2 -0.1" /></filter>
        <rect width="100%" height="100%" filter={`url(#paper-${id})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const GradientBackground: React.FC<{ from?: string; to?: string; angle?: number; glow?: string }> = ({ from, to, angle = 160, glow }) => {
  const t = useTheme();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(${angle}deg, ${from ?? t.palette.bg} 0%, ${to ?? t.palette.bg2} 100%)` }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 110%, ${alpha(glow ?? t.palette.accent, 0.16)} 0%, transparent 60%)` }} />
    </AbsoluteFill>
  );
};

export const NoiseBackground: React.FC = () => {
  const t = useTheme();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${t.palette.bg2} 0%, ${t.palette.bg} 75%)` }} />
  );
};

/** Chooses the background matching the active style. */
export const StyleBackground: React.FC<{ kind?: ReturnType<typeof useTheme>['background'] }> = ({ kind }) => {
  const t = useTheme();
  const k = kind ?? t.background;
  switch (k) {
    case 'grid': return <AbsoluteFill style={{ background: t.palette.bg }}><GridBackground /></AbsoluteFill>;
    case 'aurora': return <AuroraBackground intensity={0.35} />;
    case 'paper': return <PaperBackground />;
    case 'gradient': return <GradientBackground />;
    case 'noise': return <NoiseBackground />;
    case 'particles': return <AbsoluteFill style={{ background: t.palette.bg }}><ParticleField mode="dust" count={160} color={t.palette.ink} opacity={0.35} size={[0.6, 1.8]} /></AbsoluteFill>;
    default: return <AbsoluteFill style={{ background: t.palette.bg }} />;
  }
};
