/**
 * Post / overlay effects. All are cheap CSS/SVG/canvas so they render reliably on CPU.
 * (GPU shader effects from @remotion/effects live in ShaderFX.tsx and are opt-in.)
 */
import React, { useLayoutEffect, useRef } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { rng } from '../../core/random';
import { alpha } from '../../design/palettes';

/** Film grain: per-frame seeded noise on a low-res canvas, upscaled (cheap, organic). */
export const FilmGrain: React.FC<{ amount?: number; scale?: number; fps?: number }> = ({ amount = 0.06, scale = 2, fps: grainFps = 24 }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const w = Math.ceil(width / scale), h = Math.ceil(height / scale);
  const step = Math.floor((frame * grainFps) / fps); // grain updates at film rate, not render rate
  useLayoutEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d')!;
    const img = ctx.createImageData(w, h);
    const r = rng(step * 7919 + 17);
    for (let i = 0; i < img.data.length; i += 4) { const v = r() * 255; img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 255; }
    ctx.putImageData(img, 0, 0);
  }, [step, w, h]);
  if (amount <= 0) return null;
  return <AbsoluteFill style={{ opacity: amount, mixBlendMode: 'overlay', pointerEvents: 'none' }}><canvas ref={ref} width={w} height={h} style={{ width: '100%', height: '100%', imageRendering: 'pixelated' }} /></AbsoluteFill>;
};

export const Vignette: React.FC<{ amount?: number; color?: string; shape?: 'ellipse' | 'circle' }> = ({ amount = 0.5, color = '#000', shape = 'ellipse' }) =>
  amount <= 0 ? null : <AbsoluteFill style={{ pointerEvents: 'none', background: `radial-gradient(${shape} at 50% 50%, transparent 45%, ${alpha(color, amount)} 100%)` }} />;

/** Volumetric light rays from a point (rotating conic wedges, blurred). */
export const LightRays: React.FC<{ x?: number; y?: number; color?: string; intensity?: number; rays?: number; speed?: number }> = ({ x = 50, y = -10, color = '#FFF4DC', intensity = 0.35, rays = 14, speed = 0.4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rot = (frame / fps) * speed;
  const stops: string[] = [];
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * 360;
    const w = 4 + ((i * 7) % 5) * 2;
    stops.push(`transparent ${a}deg`, `${alpha(color, intensity)} ${a + w / 2}deg`, `transparent ${a + w}deg`);
  }
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen', filter: 'blur(18px)', WebkitMaskImage: `radial-gradient(circle at ${x}% ${y}%, black 0%, transparent 75%)`, maskImage: `radial-gradient(circle at ${x}% ${y}%, black 0%, transparent 75%)` }}>
      <AbsoluteFill style={{ background: `conic-gradient(from ${rot}rad at ${x}% ${y}%, ${stops.join(',')})` }} />
    </AbsoluteFill>
  );
};

/** Soft glow around children (luminous type / UI). */
export const Glow: React.FC<{ children: React.ReactNode; color: string; radius?: number; strength?: number; style?: React.CSSProperties }> = ({ children, color, radius = 24, strength = 0.8, style }) => (
  <div style={{ filter: `drop-shadow(0 0 ${radius * 0.4}px ${alpha(color, strength)}) drop-shadow(0 0 ${radius}px ${alpha(color, strength * 0.6)})`, ...style }}>{children}</div>
);

/** RGB split: offset red/cyan copies with screen blend. `amount` in px. */
export const ChromaticSplit: React.FC<{ children: React.ReactNode; amount: number; angle?: number }> = ({ children, amount, angle = 0 }) => {
  if (amount < 0.3) return <>{children}</>;
  const dx = Math.cos(angle) * amount, dy = Math.sin(angle) * amount;
  return (
    <AbsoluteFill style={{ isolation: 'isolate' }}>
      <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px)`, filter: 'url(#chroma-r)', mixBlendMode: 'screen' }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ transform: `translate(${-dx}px, ${-dy}px)`, filter: 'url(#chroma-gb)', mixBlendMode: 'screen' }}>{children}</AbsoluteFill>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="chroma-r"><feColorMatrix values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" /></filter>
        <filter id="chroma-gb"><feColorMatrix values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" /></filter>
      </svg>
    </AbsoluteFill>
  );
};

export const Scanlines: React.FC<{ opacity?: number; gap?: number }> = ({ opacity = 0.08, gap = 4 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none', opacity, background: `repeating-linear-gradient(0deg, #000 0 1px, transparent 1px ${gap}px)` }} />
);

/** Bokeh circles (out-of-focus foreground lights) for depth. */
export const Bokeh: React.FC<{ count?: number; color?: string; seed?: number; opacity?: number }> = ({ count = 14, color = '#FFE6B0', seed = 3, opacity = 0.25 }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const r = rng(seed);
  const items = Array.from({ length: count }, () => ({ x: r() * width, y: r() * height, s: 40 + r() * 160, v: 0.2 + r(), ph: r() * 6 }));
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen' }}>
      {items.map((b, i) => (
        <div key={i} style={{ position: 'absolute', left: b.x + Math.sin(frame / fps * 0.3 * b.v + b.ph) * 30, top: b.y + Math.cos(frame / fps * 0.25 * b.v + b.ph) * 20, width: b.s, height: b.s, borderRadius: '50%', background: `radial-gradient(circle, ${alpha(color, opacity)} 0%, ${alpha(color, opacity * 0.6)} 55%, transparent 70%)`, filter: 'blur(6px)' }} />
      ))}
    </AbsoluteFill>
  );
};

/** Exposure flash (impact frames). */
export const Flash: React.FC<{ at: number; duration?: number; color?: string; peak?: number }> = ({ at, duration = 8, color = '#fff', peak = 0.85 }) => {
  const frame = useCurrentFrame();
  const t = (frame - at) / duration;
  if (t < 0 || t > 1) return null;
  return <AbsoluteFill style={{ background: color, opacity: peak * Math.pow(1 - t, 2), pointerEvents: 'none', mixBlendMode: 'screen' }} />;
};

/** Camera-style motion blur via temporal supersampling (expensive: samples× render cost). */
export const MotionBlur: React.FC<{ children: React.ReactNode; samples?: number; shutterAngle?: number; enabled?: boolean }> = ({ children, samples = 6, shutterAngle = 180, enabled = true }) =>
  enabled ? <CameraMotionBlur samples={samples} shutterAngle={shutterAngle}>{children}</CameraMotionBlur> : <>{children}</>;
