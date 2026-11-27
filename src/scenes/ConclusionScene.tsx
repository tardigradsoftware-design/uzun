/** Closing: recap keywords stack, final line, quiet end card with a mark. Ends on a hold with micro-breath. */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell, displayStyle, bodyStyle, useEnter } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { springStep } from '../core/springs';
import { progress, clamp } from '../core/timing';
import { ParticleField } from '../motion/graphics/ParticleField';
import { alpha } from '../design/palettes';
import { TypeSet } from '../motion/typography/TypeSet';
import { Compose } from '../motion/typography/Compose';

export const ConclusionScene: React.FC<SceneProps<{ keywords?: string[]; line: string; signoff?: string; cue?: string }>> = ({ props }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const kws = props.keywords ?? [];
  const lineAt = at(props.cue ?? props.line.split(' ')[0], sceneIn + t.f(10) + kws.length * t.f(8));
  const line = useEnter(lineAt, { y: 30, blur: 10 });
  const sign = useEnter(Math.max(lineAt + t.f(30), durationInFrames - t.f(60)), { y: 12 });
  const breath = 1 + 0.008 * Math.sin((frame / fps) * Math.PI * 0.5);
  const fadeOut = 1 - progress(frame, durationInFrames - t.f(14), t.f(14), 'cubicIn');
  return (
    <SceneShell>
      <ParticleField mode="rise" count={140} color={t.palette.highlight} opacity={0.4} size={[0.6, 2]} />
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: t.u(40), transform: `scale(${breath})`, opacity: fadeOut }}>
        {kws.length > 0 && (
          <div style={{ display: 'flex', gap: t.u(26), flexWrap: 'wrap', justifyContent: 'center' }}>
            {kws.map((k, i) => {
              const s = springStep((frame - sceneIn - t.f(6) - i * t.f(8)) / fps, t.motion.spring);
              const dim = frame > lineAt ? 0.45 : 1;
              return <span key={k} style={{ fontFamily: `'${t.type.mono}'`, fontSize: t.u(30), letterSpacing: '0.12em', padding: `${t.u(10)}px ${t.u(22)}px`, border: `1.5px solid ${alpha(t.palette.accent, 0.6)}`, borderRadius: 999, color: t.palette.accent, opacity: clamp(s * 2) * dim, transform: `translateY(${(1 - s) * 30}px)` }}>{k}</span>;
            })}
          </div>
        )}
        <TypeSet text={props.line} start={lineAt} style={{ ...displayStyle(t, props.line.length > 40 ? 84 : 112), maxWidth: t.u(1500) }} />
        {props.signoff && <div style={{ ...bodyStyle(t, 30), letterSpacing: '0.08em', ...sign }}>{props.signoff}</div>}
      </AbsoluteFill>
    </SceneShell>
  );
};
