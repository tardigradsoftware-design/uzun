/** Storyboard verisinden video kompozisyonu üretir. */
import React from 'react';
import { LongVideo, SceneDef } from '../templates/LongVideo';
import { applySpeed } from '../sync/speed';
import { totalSec, type Alignment } from '../sync/timeline';
import { LIB, ThemeProvider } from './scenes';
import { BoardEntry, Meta, resolveBoard } from './board';

const DEFAULT_KEYWORDS = { 'e-Devlet': '#93C5FD', SGK: '#93C5FD', IBAN: '#FCD34D', iade: '#86EFAC', itiraz: '#FCA5A5', ücretsiz: '#86EFAC', dolandırıcı: '#FCA5A5' };

export function makeVideo(meta: Meta, board: BoardEntry[], raw: Alignment) {
  const alignment = applySpeed(raw, meta.speed);
  const resolved = resolveBoard(meta, board);
  const scenes: SceneDef[] = resolved.map((b) => {
    const Comp = (LIB as Record<string, React.FC<any>>)[b.type];
    if (!Comp) throw new Error(`${meta.id}/${b.id}: bilinmeyen sahne tipi ${b.type}`);
    const C: React.FC = () => <ThemeProvider value={{ ...meta.accent, mode: meta.theme ?? 'dark' }}><Comp {...b.props} /></ThemeProvider>;
    C.displayName = `${meta.id}_${b.id}`;
    return { ...b, C, subtitle: b.type === 'Montage' ? 'off' : undefined, cam: b.type === 'Montage' || b.type === 'Hook' || b.type === 'Poster' || b.type === 'NextVideo' ? 'none' : ['Search', 'Table', 'Form', 'Phone'].includes(b.type) ? 'soft' : 'beat' } as SceneDef;
  });
  const darkScenes = resolved.filter((b) => b.type === 'Hook' || b.type === 'Montage').map((b) => b.id);
  const Component: React.FC = () => <LongVideo id={meta.id} title={meta.title} alignment={alignment} scenes={scenes} steps={meta.steps} keywords={{ ...DEFAULT_KEYWORDS, ...meta.keywords }} voice={`voice/${meta.id}.mp3`} teaser={meta.teaser} nextTitle={meta.nextTitle} darkScenes={meta.theme === 'light' ? [] : darkScenes} light={meta.theme === 'light'} />;
  return { id: meta.id, Component, durationSec: totalSec(alignment), thumb: meta.thumb };
}
