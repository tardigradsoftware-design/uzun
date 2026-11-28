import React from 'react';
import raw from '../../../videos/VID_001/alignment.json';
import { applySpeed } from '../../sync/speed';
import { totalSec } from '../../sync/timeline';
import { LongVideo, SceneDef } from '../../templates/LongVideo';
import { BOARD, META } from './storyboard';
import * as H from './hook';
import * as A from './scenes1';
import * as B from './scenes2';
import * as Cc from './scenes3';

const MAP: Record<string, React.FC> = { ...A, ...B, ...Cc, ...H } as unknown as Record<string, React.FC>;
const KEYWORDS = { 'e-Devlet': '#93C5FD', SGK: '#93C5FD', BES: '#86EFAC', IBAN: '#FCD34D', zamanaşımı: '#FCA5A5', PTT: '#FCD34D', Takasbank: '#93C5FD' };

const alignment = applySpeed(raw, META.speed);
export const scenes: SceneDef[] = BOARD.map((b) => { const C = MAP[b.id]; if (!C) throw new Error(`sahne bileşeni yok: ${b.id}`); return { ...b, C }; });
export const durationSec = totalSec(alignment);
export const VID_001: React.FC = () => <LongVideo id={META.id} title={META.title} alignment={alignment} scenes={scenes} steps={META.steps} keywords={KEYWORDS} voice="voice/VID_001.mp3" teaser={META.teaser} nextTitle={META.nextTitle} darkScenes={META.darkScenes} />;
export const THUMB = META.thumb;
