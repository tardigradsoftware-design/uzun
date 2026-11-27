/** Cinematic opening: kicker → title (char/word reveal) → subtitle; light, particles, slow push. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { SceneProps, SceneShell, Kicker, displayStyle, bodyStyle, useEnter } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { CharReveal } from '../motion/typography/CharReveal';
import { WordReveal } from '../motion/typography/WordReveal';
import { LightRays, Bokeh } from '../motion/effects/Effects';
import { TypeSet } from '../motion/typography/TypeSet';
import { ParticleField } from '../motion/graphics/ParticleField';

export const TitleScene: React.FC<SceneProps<{ title: string; kicker?: string; subtitle?: string; variant?: 'chars' | 'words' | 'mask'; particles?: boolean; rays?: boolean; align?: 'center' | 'left'; emphasis?: string[] }>> = ({ props }) => {
  const t = useTheme();
  const { sceneIn, at } = useSceneTiming();
  const s0 = sceneIn + t.f(6);
  const titleAt = props.title ? at(props.title.split(' ')[0], s0 + t.f(8)) : s0;
  const center = (props.align ?? (t.typo.align === 'center' ? 'center' : 'left')) === 'center';
  const sub = useEnter(titleAt + t.f(26), { y: 20 });
  const size = props.title.length > 28 ? 96 : props.title.length > 16 ? 128 : 168;
  return (
    <SceneShell>
      {props.particles !== false && <ParticleField mode="dust" count={220} color={t.palette.highlight} opacity={0.5} size={[0.6, 2.2]} />}
      {props.rays !== false && t.palette.mode === 'dark' && <LightRays x={50} y={-15} color={t.palette.highlight} intensity={0.18} />}
      {t.palette.mode === 'dark' && <Bokeh count={8} color={t.palette.highlight} opacity={0.12} />}
      <AbsoluteFill style={{ padding: t.u(t.layout.margin), display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: center ? 'center' : 'flex-start', textAlign: center ? 'center' : 'left', gap: t.u(28) }}>
        {props.kicker && <Kicker text={props.kicker} at={s0} line={!center} />}
        <div style={{ ...displayStyle(t, size), maxWidth: t.u(1500) }}>
          <TypeSet text={props.title} start={titleAt} unit={props.variant === 'chars' ? 'char' : undefined} align={center ? 'center' : t.typo.align === 'asymmetric' ? 'asymmetric' : 'left'} emphasis={props.emphasis} lineChars={16} />
        </div>
        {props.subtitle && <div style={{ ...bodyStyle(t, 36), maxWidth: t.u(1100), ...sub }}>{props.subtitle}</div>}
      </AbsoluteFill>
    </SceneShell>
  );
};
