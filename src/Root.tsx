/** Her video ayrı composition. fps input props ile değişir (30 → 60 fps; 4K = scale 2). */
import React from 'react';
import { Composition, Still } from 'remotion';
import { Thumbnail } from './dosya/Thumbnail';
import { VIDEOS } from './registry';
import { DENEMELER, DENEME_SEC } from './denemeler';
import { TEMPO_SEC, Tempo } from './denemeler/tempo';

export const RemotionRoot: React.FC = () => (
  <>
    {VIDEOS.map((v) => (
      <Composition key={v.id} id={v.id.replace(/_/g, '-')} component={v.Component} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(v.durationSec * 30)}
        defaultProps={{ fps: 30 }}
        calculateMetadata={({ props }) => { const fps = Number((props as { fps?: number }).fps) || 30; return { fps, durationInFrames: Math.ceil(v.durationSec * fps) }; }} />
    ))}
    {VIDEOS.map((v) => <Still key={v.id + 't'} id={`${v.id.replace(/_/g, '-')}-thumb`} component={Thumbnail} width={1920} height={1080} defaultProps={{ spec: v.thumb, id: v.id }} />)}
    {Object.entries(DENEMELER).map(([k, C]) => <Composition key={k} id={`DENEME-${k}`} component={C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(DENEME_SEC * 30)} />)}
    <Composition id="DENEME-tempo" component={Tempo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(TEMPO_SEC * 30)} />
  </>
);
