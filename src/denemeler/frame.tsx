/**
 * Stil denemeleri: VID_001'in ilk sahneleri (giriş → ilk bölüm → giriş formu → arama) her stilin kendi bileşenleriyle.
 * Zamanlama ve ses gerçek videoyla aynıdır; yalnızca görsel dil değişir.
 */
import React, { useMemo } from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import raw from '../../videos/VID_001/alignment.json';
import { loadBrandFonts } from '../themes/fonts';
import { useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { applySpeed } from '../sync/speed';
import { buildCues } from '../sync/captions';
import { SceneProvider } from '../sync/scene';
import { type Word, timeScenes } from '../sync/timeline';
import { META } from '../compositions/VID_001/storyboard';

loadBrandFonts();

export type HookP = { kicker?: string; lines: Array<{ text: string; at: string; style?: 'ink' | 'red' | 'block' | 'strike' }> };
export type BolumP = { kicker: string; title: string };
export type FormP = { title: string; fields: Array<{ label: string; value: string; at: string; mono?: boolean }>; submit: { label: string; at: string } };
export type AramaP = { query: string; type: string; typeEnd: string; results: Array<{ title: string; org?: string }>; resultsAt: string; click: string };
export type StyleKit = {
  Bg: React.FC;
  Hook: React.FC<HookP>;
  Bolum: React.FC<BolumP>;
  Form: React.FC<FormP>;
  Arama: React.FC<AramaP>;
  Caption: React.FC<{ words: Word[]; now: number }>;
  /** sahne girişi: p 0→1 */
  enter: (p: number, k: number) => React.CSSProperties;
};

type Entry = { id: string; from: string; title: string; kind: 'Hook' | 'Bolum' | 'Form' | 'Arama'; props: any };
const BOARD: Entry[] = [
  { id: 'S01', from: 'Şu an', title: 'Kanca', kind: 'Hook', props: { kicker: 'e-Devlet · şu an', lines: [
    { text: 'Adına bekleyen para', at: 'adına bekleyen' }, { text: 'Zamanaşımına uğrayıp', at: 'zamanaşımına' },
    { text: 'devlete devredilmek üzere', at: 'devlete', style: 'red' }, { text: 'Paran olabilir', at: 'paran olabilir', style: 'block' }] } },
  { id: 'S02', from: 'Üstelik çoğu', title: 'Yanılgı', kind: 'Hook', props: { kicker: 'Çoğu kişi', lines: [
    { text: 'Tek bir ekrana bakıp çıkıyor', at: 'tek bir', style: 'strike' }, { text: 'Büyük birikimler', at: 'asıl büyük' },
    { text: 'Eski banka hesapları', at: 'eski banka' }, { text: 'İçeride kalıyor', at: 'içeride', style: 'red' }] } },
  { id: 'S03', from: 'Şimdi üç', title: 'Vaat', kind: 'Hook', props: { lines: [
    { text: 'Üç farklı kaynak', at: 'üç farklı' }, { text: 'Tek seferde tara', at: 'tek seferde' }, { text: 'Kendi IBAN’ına çek', at: 'kendi IBAN’ına', style: 'block' }] } },
  { id: 'S04', from: 'İlk hamle', title: 'Bölüm', kind: 'Bolum', props: { kicker: 'İlk hamle', title: 'SGK şahıs ödemelerini kontrol et' } },
  { id: 'S05', from: 'Tarayıcıdan veya', title: 'Giriş', kind: 'Form', props: { title: 'Giriş', fields: [
    { label: 'T.C. Kimlik No', value: '•••••••••••', at: 'T.C. kimlik', mono: true }, { label: 'e-Devlet Şifresi', value: '••••••••', at: 'şifrenle', mono: true }],
    submit: { label: 'Giriş Yap', at: 'giriş yap' } } },
  { id: 'S06', from: 'Üstteki arama', title: 'Arama', kind: 'Arama', props: { query: 'Şahıs Ödemeleri Sorgulama', type: 'Şahıs Ödemeleri', typeEnd: 'yaz',
    results: [{ title: 'Şahıs Ödemeleri Sorgulama', org: 'Sosyal Güvenlik Kurumu' }], resultsAt: 'Sosyal Güvenlik', click: 'hizmete tıkla' } },
  { id: 'S07', from: 'Açılan tabloda', title: 'son', kind: 'Arama', props: {} },
];

const al = applySpeed(raw, META.speed);
const timed = timeScenes(al, BOARD);
/** deneme S07 başlamadan biter */
export const DENEME_SEC = timed[6].startSec + 0.4;
const ENTER = 12;

const Shell: React.FC<{ kit: StyleKit; k: number; children: React.ReactNode }> = ({ kit, k, children }) => {
  const t = useTick(); const p = k === 0 ? 1 : clamp(t / ENTER);
  return <AbsoluteFill style={kit.enter(p, k)}><kit.Bg />{children}</AbsoluteFill>;
};

export function makeDeneme(kit: StyleKit): React.FC {
  const C: React.FC = () => {
    const { fps } = useVideoConfig(); const now = useCurrentFrame() / fps;
    const cues = useMemo(() => buildCues(al.words), []);
    const scenes = timed.slice(0, 6);
    const cur = scenes.findIndex((s) => now >= s.startSec && now < s.endSec);
    const cue = cues.find((q) => now >= q.start && now < q.end);
    const lead = Math.round((ENTER / 30) * fps * 0.5);
    return (
      <AbsoluteFill lang="tr">
        {scenes.map((s, k) => {
          const b = BOARD[k]; const Comp = kit[b.kind] as React.FC<any>;
          const from = k === 0 ? 0 : Math.round(s.startSec * fps) - lead;
          const to = Math.round((k === 5 ? DENEME_SEC : s.endSec) * fps) + lead;
          return (
            <Sequence key={s.id} name={`${s.id} · ${b.kind}`} from={from} durationInFrames={Math.max(1, to - from)}>
              <SceneProvider id={s.id} words={al.words} w0={s.w0} w1={s.w1} seqStartSec={from / fps}>
                <Shell kit={kit} k={k}><Comp {...b.props} /></Shell>
              </SceneProvider>
            </Sequence>
          );
        })}
        {cue && cur >= 4 && <kit.Caption words={al.words.slice(cue.i0, cue.i1 + 1)} now={now} />}
        <Audio src={staticFile('voice/VID_001.mp3')} />
      </AbsoluteFill>
    );
  };
  return C;
}
