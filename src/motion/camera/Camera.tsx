/**
 * Virtual camera for 2D/2.5D compositions.
 *
 * Principles (from studio practice):
 *  - Shots enter already moving and keep drifting; the camera never fully stops on a held frame.
 *  - Continuity: a scene should start at the zoom where the previous ended (pass `from`).
 *  - Camera moves are keyed, eased or sprung — never random drift, never shake unless motivated.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { stackedSpring, SpringConfig, SPRINGS } from '../../core/springs';
import { keyframes } from '../../core/timing';
import { EaseName } from '../../core/easing';

export type CameraKey = { frame: number; x?: number; y?: number; zoom?: number; rotate?: number; tiltX?: number; tiltY?: number };
export type CameraState = Required<Omit<CameraKey, 'frame'>>;

const DEFAULT: CameraState = { x: 0, y: 0, zoom: 1, rotate: 0, tiltX: 0, tiltY: 0 };

export function cameraAt(frame: number, fps: number, keys: CameraKey[], mode: 'spring' | EaseName = 'emphasized', spring: SpringConfig = SPRINGS.heavy): CameraState {
  if (keys.length === 0) return DEFAULT;
  const props: (keyof CameraState)[] = ['x', 'y', 'zoom', 'rotate', 'tiltX', 'tiltY'];
  const out = { ...DEFAULT };
  for (const p of props) {
    const ks = keys.filter((k) => k[p] !== undefined);
    if (ks.length === 0) continue;
    if (ks.length === 1) { out[p] = ks[0][p] as number; continue; }
    out[p] = mode === 'spring'
      ? stackedSpring(frame, fps, ks.map((k) => ({ frame: k.frame, value: k[p] as number })), spring)
      : keyframes(frame, ks.map((k) => k.frame), ks.map((k) => k[p] as number), mode);
  }
  return out;
}

const CameraCtx = React.createContext<CameraState>(DEFAULT);
export const useCamera = () => React.useContext(CameraCtx);

/** Wraps content in a camera transform. Children can read the camera via useCamera() for parallax. */
export const Camera: React.FC<{ keys?: CameraKey[]; mode?: 'spring' | EaseName; children: React.ReactNode; perspective?: number; style?: React.CSSProperties; drift?: { from: number; to: number } }> = ({
  keys = [], mode = 'emphasized', children, perspective = 1800, style, drift,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  let cam = cameraAt(frame, fps, keys, mode);
  if (drift) {
    // continuous push across the whole sequence (linear-ish so it never "lands")
    const z = drift.from + (drift.to - drift.from) * (frame / Math.max(1, durationInFrames - 1));
    cam = { ...cam, zoom: cam.zoom * z };
  }
  return (
    <CameraCtx.Provider value={cam}>
      <AbsoluteFill style={{ perspective, overflow: 'hidden', ...style }}>
        <AbsoluteFill style={{ transform: `rotateX(${cam.tiltX}deg) rotateY(${cam.tiltY}deg) scale(${cam.zoom}) translate(${-cam.x}px, ${-cam.y}px) rotate(${cam.rotate}deg)`, transformOrigin: '50% 50%' }}>
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
    </CameraCtx.Provider>
  );
};

/**
 * Parallax layer: depth 0 = locked to camera (UI/foreground HUD), 1 = moves with world,
 * >1 foreground (moves faster), <1 background (slower). Counter-transforms the camera.
 */
export const ParallaxLayer: React.FC<{ depth: number; children: React.ReactNode; style?: React.CSSProperties; blurByDepth?: boolean; focusDepth?: number }> = ({ depth, children, style, blurByDepth = false, focusDepth = 1 }) => {
  const cam = useCamera();
  const k = 1 - depth;
  const zoomComp = Math.pow(cam.zoom, k);
  const blur = blurByDepth ? Math.abs(depth - focusDepth) * 6 : 0;
  return (
    <AbsoluteFill style={{ transform: `translate(${cam.x * k}px, ${cam.y * k}px) scale(${1 / zoomComp})`, filter: blur > 0.2 ? `blur(${blur}px)` : undefined, ...style }}>
      {children}
    </AbsoluteFill>
  );
};

/** Rack focus: blur that moves between two layers over a window. */
export function rackFocus(frame: number, start: number, dur: number, maxBlur = 10) {
  const t = Math.min(1, Math.max(0, (frame - start) / dur));
  const e = t * t * (3 - 2 * t);
  return { near: e * maxBlur, far: (1 - e) * maxBlur };
}
