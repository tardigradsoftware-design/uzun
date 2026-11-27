/** 3D hero scenes (React Three Fiber): particle globe, floating solids, extruded 3D title. */
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import { SceneProps, SceneShell, displayStyle, bodyStyle, Kicker, useEnter } from './common';
import { useTheme } from '../design/theme';
import { useSceneTiming } from '../engine/wordContext';
import { ThreeStage, ParticleSphere, FloatingSolids, ExtrudedText } from '../motion/three/ThreeScenes';
import { loadOpentype, textToShapes } from '../motion/three/glyphShapes';
import manifest from '../design/fonts.generated.json';
import { progress } from '../core/timing';

const Text3D: React.FC<{ text: string; family: string; color: string; at: number }> = ({ text, family, color, at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [shapes, setShapes] = useState<THREE.Shape[] | null>(null);
  const [handle] = useState(() => delayRender('3D glyphs'));
  useEffect(() => {
    const faces = manifest.faces.filter((f) => f.family === family && f.woff && f.style === 'normal');
    const urls = ['latin', 'latin-ext'].map((s) => faces.find((f) => f.subset === s)?.woff).filter(Boolean) as string[];
    Promise.all(urls.map((u) => loadOpentype(staticFile(u))))
      .then((fonts) => { setShapes(textToShapes(text, fonts, 1)); continueRender(handle); })
      .catch((e) => { console.error(e); continueRender(handle); });
  }, [text, family, handle]);
  if (!shapes) return null;
  const p = progress(frame, at, 50, 'expoOut');
  const w = text.length * 0.62;
  const s = Math.min(0.012, 7 / Math.max(1, w * 100));
  return <ExtrudedText shapes={shapes} color={color} depth={22} scale={s} rotation={[Math.PI + (1 - p) * -0.9, (1 - p) * 0.6 + Math.sin(frame / fps * 0.4) * 0.12, 0]} position={[0, 0, (1 - p) * -6]} />;
};

export const ThreeDScene: React.FC<SceneProps<{ kind: 'globe' | 'solids' | 'text3d'; title?: string; caption?: string; kicker?: string; text3d?: string; cue?: string }>> = ({ props }) => {
  const t = useTheme();
  const { sceneIn, at } = useSceneTiming();
  const cue = at(props.cue, sceneIn);
  const title = useEnter(sceneIn + t.f(14), { y: 24, blur: 8 });
  const glyphFamily = manifest.faces.some((f) => f.family === t.type.display && f.woff) ? t.type.display : 'Archivo Black';
  return (
    <SceneShell drift={0}>
      <AbsoluteFill>
        <ThreeStage camera={{ position: [0, 0, 9], fov: 40 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[4, 5, 6]} intensity={1.8} />
          <directionalLight position={[-5, -3, -2]} intensity={0.7} color={t.palette.accent2} />
          {props.kind === 'globe' && <ParticleSphere color={t.palette.accent} assembleAt={cue} assembleFrames={t.f(70)} />}
          {props.kind === 'solids' && <FloatingSolids colors={[t.palette.accent, t.palette.accent2, t.palette.ink]} />}
          {props.kind === 'text3d' && <Text3D text={props.text3d ?? props.title ?? ''} family={glyphFamily} color={t.palette.ink} at={cue} />}
        </ThreeStage>
      </AbsoluteFill>
      {props.kind !== 'text3d' && (props.title || props.caption) && (
        <div style={{ position: 'absolute', left: t.u(t.layout.margin), bottom: t.u(t.layout.margin), maxWidth: t.u(900) }}>
          {props.kicker && <Kicker text={props.kicker} at={sceneIn} style={{ marginBottom: t.u(16) }} />}
          {props.title && <div style={{ ...displayStyle(t, 90), ...title }}>{props.title}</div>}
          {props.caption && <div style={{ ...bodyStyle(t, 30), marginTop: t.u(16), ...title }}>{props.caption}</div>}
        </div>
      )}
      {props.kind === 'text3d' && props.caption && <div style={{ position: 'absolute', bottom: t.u(t.layout.margin), left: 0, right: 0, textAlign: 'center', ...bodyStyle(t, 34), ...title }}>{props.caption}</div>}
    </SceneShell>
  );
};
