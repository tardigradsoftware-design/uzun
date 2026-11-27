/**
 * Photo/illustration scene for researched assets (public/projects/<slug>/assets/...).
 * Treatments avoid the "static image + zoom" cliché: parallax split, duotone, framed reveal, mask wipe.
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell, Kicker, displayStyle, bodyStyle, useEnter } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { progress } from '../core/timing';
import { alpha } from '../design/palettes';
import { Brackets } from '../motion/graphics/Geometry';

export const ImageScene: React.FC<SceneProps<{ src: string; treatment?: 'framed' | 'duotone' | 'fullbleed' | 'split'; title?: string; caption?: string; kicker?: string; credit?: string; focus?: [number, number] }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const { sceneIn } = useSceneTiming();
  const src = props.src.startsWith('http') ? props.src : staticFile(props.src);
  const tr = props.treatment ?? 'framed';
  const reveal = progress(frame, sceneIn, t.f(26), 'expoInOut');
  const z = 1.12 - 0.08 * (frame / durationInFrames);
  const fx = props.focus ?? [0.5, 0.5];
  const title = useEnter(sceneIn + t.f(16), { y: 24 });
  const img = (style: React.CSSProperties) => <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${fx[0] * 100}% ${fx[1] * 100}%`, transform: `scale(${z})`, ...style }} />;
  const textBlock = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: t.u(18), ...title }}>
      {props.kicker && <Kicker text={props.kicker} at={sceneIn} />}
      {props.title && <div style={displayStyle(t, 80)}>{props.title}</div>}
      {props.caption && <div style={bodyStyle(t, 30)}>{props.caption}</div>}
    </div>
  );
  const credit = props.credit && <div style={{ position: 'absolute', right: t.u(30), bottom: t.u(20), fontFamily: `'${t.type.mono}'`, fontSize: t.u(16), color: alpha(t.palette.ink, 0.6) }}>{props.credit}</div>;
  if (tr === 'fullbleed' || tr === 'duotone') {
    return (
      <SceneShell background={false}>
        <AbsoluteFill style={{ clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)` }}>
          {img({ filter: tr === 'duotone' ? 'grayscale(1) contrast(1.15)' : undefined })}
          {tr === 'duotone' && <AbsoluteFill style={{ background: t.palette.accent, mixBlendMode: 'multiply', opacity: 0.75 }} />}
          <AbsoluteFill style={{ background: `linear-gradient(0deg, ${alpha(t.palette.bg, 0.85)} 0%, transparent 55%)` }} />
        </AbsoluteFill>
        <div style={{ position: 'absolute', left: t.u(t.layout.margin), bottom: t.u(t.layout.margin), maxWidth: t.u(1100) }}>{textBlock}</div>
        {credit}
      </SceneShell>
    );
  }
  const fw = tr === 'split' ? width * 0.5 : width * 0.56, fh = tr === 'split' ? height : height * 0.66;
  return (
    <SceneShell>
      <div style={{ display: 'flex', alignItems: 'center', gap: t.u(80), flexDirection: t.vertical ? 'column' : 'row' }}>
        <div style={{ flex: 1 }}>{textBlock}</div>
        <div style={{ position: 'relative', width: fw, height: fh, flex: 'none' }}>
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: t.layout.radius, clipPath: `inset(${(1 - reveal) * 50}% 0 ${(1 - reveal) * 50}% 0)` }}>{img({})}</div>
          <svg width={fw} height={fh} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}><Brackets x={-20} y={-20} w={fw + 40} h={fh + 40} start={sceneIn + t.f(10)} /></svg>
          {credit}
        </div>
      </div>
    </SceneShell>
  );
};
