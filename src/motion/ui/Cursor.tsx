/** Cursor / touch indicator that travels between targets on cue frames and clicks with a ripple. */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { stackedSpring } from '../../core/springs';

export type CursorKey = { frame: number; x: number; y: number; click?: boolean };
const travel = { stiffness: 120, damping: 20, mass: 1 };

export function cursorAt(frame: number, fps: number, keys: CursorKey[]) {
  if (!keys.length) return { x: 0, y: 0, pressing: 0, ripple: -1 };
  const base = [{ frame: 0, value: keys[0].x }];
  const x = stackedSpring(frame, fps, [...base, ...keys.slice(1).map((k) => ({ frame: k.frame, value: k.x }))], travel);
  const y = stackedSpring(frame, fps, [{ frame: 0, value: keys[0].y }, ...keys.slice(1).map((k) => ({ frame: k.frame, value: k.y }))], travel);
  // click happens ~0.45s after the move starts (arrival)
  let pressing = 0, ripple = -1;
  for (const k of keys) {
    if (!k.click) continue;
    const at = k.frame + Math.round(fps * 0.45);
    const d = frame - at;
    if (d >= 0 && d < fps * 0.6) ripple = d / (fps * 0.6);
    if (d >= -2 && d < 5) pressing = 1 - Math.abs(d - 1) / 4;
  }
  return { x, y, pressing: Math.max(0, pressing), ripple };
}

export const Cursor: React.FC<{ keys: CursorKey[]; mode?: 'mouse' | 'touch'; scale?: number; color?: string; visibleFrom?: number }> = ({ keys, mode = 'mouse', scale = 1, color = '#1F5FD6', visibleFrom = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < visibleFrom) return null;
  const c = cursorAt(frame, fps, keys);
  const fade = Math.min(1, (frame - visibleFrom) / 6);
  return (
    <div style={{ position: 'absolute', left: c.x, top: c.y, pointerEvents: 'none', zIndex: 50, opacity: fade }}>
      {c.ripple >= 0 && <div style={{ position: 'absolute', left: -40 * scale, top: -40 * scale, width: 80 * scale, height: 80 * scale, borderRadius: '50%', border: `${3 * scale}px solid ${color}`, transform: `scale(${0.3 + c.ripple * 1.2})`, opacity: 1 - c.ripple }} />}
      {mode === 'mouse' ? (
        <svg width={30 * scale} height={36 * scale} viewBox="0 0 30 36" style={{ transform: `scale(${1 - c.pressing * 0.15})`, transformOrigin: '4px 4px', filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.3))' }}>
          <path d="M3 2 L3 28 L10 21.5 L14.5 32 L19 30 L14.6 19.8 L24 19.8 Z" fill="#111" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      ) : (
        <div style={{ position: 'absolute', left: -22 * scale, top: -22 * scale, width: 44 * scale, height: 44 * scale, borderRadius: '50%', background: 'rgba(17,17,17,0.28)', border: `${2 * scale}px solid rgba(255,255,255,0.9)`, transform: `scale(${1 - c.pressing * 0.25})`, boxShadow: '0 4px 10px rgba(0,0,0,0.25)' }} />
      )}
    </div>
  );
};
