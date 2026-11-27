import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { SceneProps, SceneShell, Kicker, headlineStyle, useEnter } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { WorldMap } from '../motion/infographics/WorldMap';

/** Geographic scene: countries light up / pins drop / arcs connect, each on its spoken name. */
export const MapScene: React.FC<SceneProps<{ title?: string; kicker?: string; projection?: 'flat' | 'globe'; highlight?: Array<{ name: string; cue?: string; color?: string }>; pins?: Array<{ lon: number; lat: number; label?: string; cue?: string }>; arcs?: Array<{ from: [number, number]; to: [number, number]; cue?: string }>; focus?: { lon: number; lat: number; scale: number; cue?: string } }>> = ({ props }) => {
  const t = useTheme();
  const { width, height } = useVideoConfig();
  const { sceneIn, at } = useSceneTiming();
  const title = useEnter(sceneIn, { y: 20 });
  const projection = props.projection ?? (t.vertical ? 'globe' : 'flat');
  const W = t.vertical ? width * 0.94 : width * (projection === 'globe' ? 0.6 : 0.92), H = t.vertical ? width * 0.94 : height * (projection === 'globe' ? 0.86 : 0.78);
  return (
    <SceneShell>
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: projection === 'globe' && !t.vertical ? 'flex-end' : 'center', paddingRight: projection === 'globe' && !t.vertical ? t.u(80) : 0, paddingTop: t.u(60) }}>
        <WorldMap width={W} height={H} projection={projection} start={sceneIn} spin={projection === 'globe' ? 4 : 0}
          highlight={props.highlight?.map((h) => ({ ...h, at: at(h.cue ?? h.name, sceneIn + t.f(20)) }))}
          pins={props.pins?.map((p) => ({ ...p, at: at(p.cue ?? p.label, sceneIn + t.f(24)) }))}
          arcs={props.arcs?.map((a) => ({ ...a, at: at(a.cue, sceneIn + t.f(30)) }))}
          focus={props.focus ? { ...props.focus, at: at(props.focus.cue, sceneIn + t.f(10)) } : undefined} />
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: t.u(t.layout.margin), top: t.u(t.layout.margin), maxWidth: t.u(700), ...title }}>
        {props.kicker && <Kicker text={props.kicker} at={sceneIn} style={{ marginBottom: t.u(16) }} />}
        {props.title && <div style={headlineStyle(t, 58)}>{props.title}</div>}
      </div>
    </SceneShell>
  );
};
