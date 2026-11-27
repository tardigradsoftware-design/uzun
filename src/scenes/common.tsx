/** Shared scene scaffolding: safe-area layout, kicker labels, display/body text, enter helpers. */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { useTheme } from '../design/theme';
import { StyleBackground } from '../motion/graphics/Backgrounds';
import { Camera } from '../motion/camera/Camera';
import { springStep } from '../core/springs';
import { clamp, progress } from '../core/timing';
import { alpha } from '../design/palettes';
import { upper } from '../motion/typography/split';

export type SceneProps<P = Record<string, any>> = { props: P; text?: string; id: string };

/** Background + gentle continuous camera drift + safe-area container. */
export const SceneShell: React.FC<{ children: React.ReactNode; background?: React.ReactNode | false; drift?: number; bgKind?: any; align?: 'center' | 'start' }> = ({ children, background, drift, bgKind, align = 'center' }) => {
  const t = useTheme();
  const d = drift ?? t.motion.cameraDrift;
  return (
    <AbsoluteFill style={{ background: t.palette.bg, color: t.palette.ink, overflow: 'hidden' }}>
      {background === false ? null : background ?? <StyleBackground kind={bgKind} />}
      <Camera drift={{ from: 1, to: 1 + d }}>
        <AbsoluteFill style={{ padding: t.u(t.layout.margin), paddingBottom: t.vertical ? t.height * 0.26 : t.u(t.layout.margin), display: 'flex', flexDirection: 'column', justifyContent: align === 'center' ? 'center' : 'flex-start' }}>{children}</AbsoluteFill>
      </Camera>
    </AbsoluteFill>
  );
};

export const Kicker: React.FC<{ text: string; at?: number; color?: string; line?: boolean; style?: React.CSSProperties }> = ({ text, at = 0, color, line = true, style }) => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const p = progress(frame, at, t.f(16), 'quintOut');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: t.u(18), fontFamily: `'${t.type.mono}'`, fontSize: t.u(24), letterSpacing: '0.18em', color: color ?? t.palette.accent, fontWeight: 500, opacity: p, ...style }}>
      {line && <span style={{ display: 'inline-block', width: t.u(56) * p, height: 2, background: color ?? t.palette.accent }} />}
      <span style={{ transform: `translateX(${(1 - p) * -16}px)` }}>{upper(text)}</span>
    </div>
  );
};

export const displayStyle = (t: ReturnType<typeof useTheme>, size: number): React.CSSProperties => ({
  fontFamily: `'${t.type.display}'`, fontWeight: t.type.displayWeight, fontSize: t.u(size), lineHeight: 1.02, letterSpacing: `${t.type.displayTracking}em`, color: t.palette.ink,
  textTransform: t.type.uppercaseDisplay ? 'uppercase' : undefined,
});
export const headlineStyle = (t: ReturnType<typeof useTheme>, size: number): React.CSSProperties => ({
  fontFamily: `'${t.type.headline}'`, fontWeight: t.type.headlineWeight, fontSize: t.u(size), lineHeight: 1.12, letterSpacing: '-0.015em', color: t.palette.ink,
});
export const bodyStyle = (t: ReturnType<typeof useTheme>, size = 34): React.CSSProperties => ({
  fontFamily: `'${t.type.body}'`, fontWeight: 400, fontSize: t.u(size), lineHeight: 1.45, color: t.palette.muted,
});

/** Spring-in with optional y offset; returns style. */
export function useEnter(at: number, opts: { y?: number; x?: number; scale?: number; blur?: number } = {}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const p = springStep((frame - at) / fps, t.motion.spring);
  const o = clamp((frame - at) / t.f(8));
  const { y = 40, x = 0, scale = 0, blur = 0 } = opts;
  return { opacity: o, transform: `translate(${(1 - p) * x}px, ${(1 - p) * t.u(y)}px) scale(${1 - scale * (1 - p)})`, filter: blur ? `blur(${(1 - o) * blur}px)` : undefined } as React.CSSProperties;
}

export const Rule: React.FC<{ at?: number; width?: number | string; color?: string; thickness?: number }> = ({ at = 0, width = '100%', color, thickness = 2 }) => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const p = progress(frame, at, t.f(22), 'editorial');
  return <div style={{ width, height: thickness, background: color ?? alpha(t.palette.ink, 0.2), transformOrigin: 'left', transform: `scaleX(${p})` }} />;
};
