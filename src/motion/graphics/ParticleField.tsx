/**
 * Deterministic particle systems on <canvas>. Each particle's state is an analytic function of
 * time (seeded initial conditions + closed-form motion), so frames can render in any order.
 */
import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { noise3D } from '@remotion/noise';
import { rng } from '../../core/random';

export type ParticleMode = 'drift' | 'dust' | 'converge' | 'explode' | 'flow' | 'rise' | 'orbit' | 'stars';

export const ParticleField: React.FC<{
  count?: number; mode?: ParticleMode; color?: string; colors?: string[]; size?: [number, number]; speed?: number; seed?: number;
  /** for converge/explode: target point (0..1) */ focus?: [number, number];
  /** 0..1 progress for converge/explode (if omitted, uses frame/duration) */ t?: number;
  opacity?: number; glow?: number; style?: React.CSSProperties; depth?: boolean;
}> = ({ count = 400, mode = 'drift', color = '#ffffff', colors, size = [1, 3], speed = 1, seed = 1, focus = [0.5, 0.5], t, opacity = 1, glow = 0, style, depth = true }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  const { width, height, fps, durationInFrames } = useVideoConfig();
  const parts = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: count }, () => ({
      x: r(), y: r(), z: r(), s: size[0] + r() * (size[1] - size[0]), a: r() * Math.PI * 2, v: 0.3 + r() * 0.7, c: colors ? colors[Math.floor(r() * colors.length)] : color, ph: r() * 10,
    }));
  }, [count, seed, size[0], size[1], colors?.join(), color]);

  useLayoutEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d')!;
    ctx.clearRect(0, 0, width, height);
    const time = (frame / fps) * speed;
    const prog = t ?? frame / Math.max(1, durationInFrames - 1);
    if (glow > 0) { ctx.shadowBlur = glow; }
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      let x = p.x * width, y = p.y * height, al = 1, s = p.s * (depth ? 0.5 + p.z : 1);
      switch (mode) {
        case 'drift': {
          x = ((p.x + time * 0.01 * p.v * (depth ? p.z + 0.3 : 1)) % 1) * width;
          y = p.y * height + Math.sin(time * 0.5 + p.ph) * 20 * p.z;
          al = 0.3 + 0.7 * p.z; break;
        }
        case 'dust': {
          const nx = noise3D('dx' + seed, p.x * 3, p.y * 3, time * 0.05);
          const ny = noise3D('dy' + seed, p.x * 3, p.y * 3, time * 0.05);
          x = (p.x + nx * 0.05) * width; y = (p.y + ny * 0.05) * height;
          al = (0.5 + 0.5 * Math.sin(time * 1.5 + p.ph)) * (0.3 + 0.7 * p.z); break;
        }
        case 'flow': {
          let fx = p.x, fy = p.y;
          for (let k = 0; k < 6; k++) {
            const ang = noise3D('flow' + seed, fx * 2, fy * 2, time * 0.03) * Math.PI * 2;
            fx += Math.cos(ang) * 0.004 * (time * 2 % 30); fy += Math.sin(ang) * 0.004 * (time * 2 % 30);
          }
          x = (((fx % 1) + 1) % 1) * width; y = (((fy % 1) + 1) % 1) * height; al = 0.6 * p.z + 0.2; break;
        }
        case 'rise': {
          y = ((((p.y - time * 0.03 * p.v) % 1) + 1) % 1) * height; x = p.x * width + Math.sin(time + p.ph) * 12; al = Math.sin((y / height) * Math.PI) * (0.4 + 0.6 * p.z); break;
        }
        case 'converge': {
          const e = 1 - Math.pow(1 - Math.min(1, Math.max(0, prog)), 3);
          const tx = focus[0] * width + Math.cos(p.a) * 6 * p.z, ty = focus[1] * height + Math.sin(p.a) * 6 * p.z;
          x = x + (tx - x) * e; y = y + (ty - y) * e; al = 0.4 + 0.6 * e; break;
        }
        case 'explode': {
          const e = 1 - Math.pow(1 - Math.min(1, Math.max(0, prog)), 4);
          const dist = (0.1 + p.v) * Math.max(width, height) * 0.7;
          x = focus[0] * width + Math.cos(p.a) * dist * e; y = focus[1] * height + Math.sin(p.a) * dist * e + 200 * e * e * p.z;
          al = 1 - e * 0.9; break;
        }
        case 'orbit': {
          const R = (0.15 + p.z * 0.35) * Math.min(width, height);
          const ang = p.a + time * 0.3 * p.v * (p.ph > 5 ? 1 : -1);
          x = focus[0] * width + Math.cos(ang) * R * 1.6; y = focus[1] * height + Math.sin(ang) * R * 0.55; al = 0.25 + 0.75 * (Math.sin(ang) * 0.5 + 0.5); break;
        }
        case 'stars': {
          const z = ((p.z - time * 0.05 * p.v) % 1 + 1) % 1;
          const k = 1 / (0.05 + z);
          x = width / 2 + (p.x - 0.5) * width * k * 0.25; y = height / 2 + (p.y - 0.5) * height * k * 0.25; s = p.s * k * 0.15; al = Math.min(1, (1 - z) * 1.5); break;
        }
      }
      if (x < -20 || y < -20 || x > width + 20 || y > height + 20) continue;
      ctx.globalAlpha = Math.max(0, Math.min(1, al * opacity));
      ctx.fillStyle = p.c; if (glow > 0) ctx.shadowColor = p.c;
      ctx.beginPath(); ctx.arc(x, y, Math.max(0.3, s), 0, Math.PI * 2); ctx.fill();
    }
  }, [frame, parts, width, height, fps, mode, speed, t, opacity, glow, durationInFrames, focus[0], focus[1], seed, depth]);

  return <AbsoluteFill style={style}><canvas ref={ref} width={width} height={height} style={{ width: '100%', height: '100%' }} /></AbsoluteFill>;
};
