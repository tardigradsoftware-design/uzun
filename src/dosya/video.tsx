/**
 * Vaka Dosyası şablonu: kâğıt zemin → sahneler (kâğıt kaydırma / sayfa çevirme) → dosya künyesi → altyazı → ses → bitiş ekranı.
 * Adım numarası, ilerleme çubuğu, rozet, konfeti yok.
 */
import React, { useMemo } from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadBrandFonts } from '../themes/fonts';
import { useTick } from '../animations/motion';
import { clamp } from '../core/timing';
import { EASE } from '../core/easing';
import { applySpeed } from '../sync/speed';
import { buildCues } from '../sync/captions';
import { SceneProvider } from '../sync/scene';
import { type Alignment, OUTRO_SEC, TAIL_SEC, timeScenes, totalSec } from '../sync/timeline';
import { type DosyaEntry, type DosyaMeta, type Gecis, NO_CAPTION, resolveDosya } from './board';
import { Paper, Sfx } from './kit';
import { SCENES } from './scenes';
import { FONT, P } from './theme';

loadBrandFonts();

const ENTER = 12; // giriş geçişi (tik)

/** Sahne girişi: yeni kâğıt sağdan kayar (page: hafif eğimle, sayfa sesiyle). Ekran dışındaki sahnelerde çok yavaş itme. */
const SceneShell: React.FC<{ enter: Gecis; push: boolean; children: React.ReactNode }> = ({ enter, push, children }) => {
  const t = useTick(); const p = enter === 'cut' ? 1 : EASE.quartOut(clamp(t / ENTER));
  const x = (1 - p) * 1920; const r = enter === 'page' ? (1 - p) * 4 : 0;
  const z = push ? 1 + clamp(t / 600) * 0.025 : 1;
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px) rotate(${r}deg)`, transformOrigin: '0% 100%', boxShadow: p < 1 ? '-30px 0 60px rgba(22,19,15,0.28)' : 'none' }}>
      <Paper />
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: '30% 45%' }}>{children}</AbsoluteFill>
      {enter !== 'cut' && <Sfx at={0} name={enter === 'page' ? 'paper' : 'swish'} volume={enter === 'page' ? 0.22 : 0.1} />}
    </AbsoluteFill>
  );
};

/** Dosya künyesi: sol üst dosya no + bölüm, sağ üst kategori, sol kırmızı marj çizgisi. */
const Kunye: React.FC<{ no: string; category: string; section?: string }> = ({ no, category, section }) => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <div style={{ position: 'absolute', left: 150, top: 0, bottom: 0, width: 3, background: P.red, opacity: 0.55 }} />
    <div style={{ position: 'absolute', left: 210, top: 64, display: 'flex', gap: 26, alignItems: 'baseline', fontFamily: FONT.mono, fontSize: 22, letterSpacing: '0.14em', textTransform: 'uppercase', color: P.muted }}>
      <span style={{ color: P.ink }}>Dosya № {no}</span>
      {section && <span>§ {section}</span>}
    </div>
    <div style={{ position: 'absolute', right: 110, top: 64, fontFamily: FONT.mono, fontSize: 22, letterSpacing: '0.14em', textTransform: 'uppercase', color: P.muted }}>{category}</div>
  </AbsoluteFill>
);

/** Altyazı: alt ortada mürekkep şerit; söylenen kelime fosforlu. */
const Altyazi: React.FC<{ al: Alignment; nowSec: number }> = ({ al, nowSec }) => {
  const cues = useMemo(() => buildCues(al.words), [al]);
  const c = cues.find((q) => nowSec >= q.start && nowSec < q.end);
  if (!c) return null;
  const ws = al.words.slice(c.i0, c.i1 + 1);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 54, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
      <div style={{ maxWidth: 1500, background: P.ink, color: P.paper, fontFamily: FONT.ui, fontWeight: 560, fontSize: 42, lineHeight: 1.25, padding: '12px 28px 14px', borderRadius: 4, textAlign: 'center' }}>
        {ws.map((w, i) => <span key={i} style={{ color: nowSec >= w.start && nowSec < w.end + 0.05 ? '#F6CF48' : P.paper }}>{w.text}{i < ws.length - 1 ? ' ' : ''}</span>)}
      </div>
    </div>
  );
};

/** Bitiş ekranı (son 10 sn): yalnızca YouTube öğe alanları; içleri boş, YouTube doldurur. */
const Bitis: React.FC = () => {
  const t = useTick(); const p = EASE.quartOut(clamp(t / 16));
  return (
    <AbsoluteFill>
      <Paper />
      <div style={{ position: 'absolute', left: 170, top: 196, fontFamily: FONT.mono, fontSize: 26, letterSpacing: '0.16em', textTransform: 'uppercase', color: P.muted, opacity: p }}>Sıradaki dosya</div>
      <div style={{ position: 'absolute', left: 170, top: 300, width: 922, height: 518, border: `3px dashed ${P.rule}`, borderRadius: 6, opacity: p, transform: `translateY(${(1 - p) * 30}px)` }} />
      <div style={{ position: 'absolute', left: 1290, top: 338, width: 441, height: 441, borderRadius: 999, border: `3px dashed ${P.rule}`, opacity: p, transform: `scale(${0.9 + 0.1 * p})` }} />
      <div style={{ position: 'absolute', left: 1290, width: 441, top: 820, textAlign: 'center', fontFamily: FONT.mono, fontSize: 24, letterSpacing: '0.16em', textTransform: 'uppercase', color: P.red, opacity: p }}>Abone ol</div>
    </AbsoluteFill>
  );
};

export function makeDosya(meta: DosyaMeta, board: DosyaEntry[], raw: Alignment) {
  const al = applySpeed(raw, meta.speed);
  const resolved = resolveDosya(board);
  for (const b of resolved) if (!(b.type in SCENES)) throw new Error(`${meta.id}/${b.id}: bilinmeyen sahne tipi ${b.type}`);
  const no = meta.id.replace('VID_', '');

  const Component: React.FC = () => {
    const { fps } = useVideoConfig(); const f = useCurrentFrame(); const now = f / fps;
    const timed = useMemo(() => timeScenes(al, resolved), []);
    const cur = timed.findIndex((s) => now >= s.startSec && now < s.endSec);
    const section = [...resolved.slice(0, cur + 1)].reverse().find((b) => b.type === 'Bolum')?.props.title as string | undefined;
    const narEnd = al.durationSec + TAIL_SEC;
    const lead = Math.round((ENTER / 30) * fps * 0.5);
    return (
      <AbsoluteFill lang="tr" style={{ background: P.paper }}>
        {timed.map((s, k) => {
          const b = resolved[k]; const Comp = SCENES[b.type] as React.FC<any>;
          const from = k === 0 ? 0 : Math.round(s.startSec * fps) - lead;
          const to = Math.round(s.endSec * fps) + (k < timed.length - 1 ? lead : 0);
          return (
            <Sequence key={s.id} name={`${s.id} · ${b.type} · ${s.title}`} from={from} durationInFrames={Math.max(1, to - from)}>
              <SceneProvider id={s.id} words={al.words} w0={s.w0} w1={s.w1} seqStartSec={from / fps}>
                <SceneShell enter={b.enter} push={b.type !== 'Ekran'}><Comp {...b.props} /></SceneShell>
              </SceneProvider>
            </Sequence>
          );
        })}
        {now < narEnd && <Kunye no={no} category={meta.category} section={section} />}
        {now < narEnd && cur >= 0 && !NO_CAPTION.includes(resolved[cur].type) && <Altyazi al={al} nowSec={now} />}
        <Sequence from={Math.round(narEnd * fps)} durationInFrames={Math.round(OUTRO_SEC * fps)}><Bitis /></Sequence>
        <Audio src={staticFile(`voice/${meta.id}.mp3`)} />
      </AbsoluteFill>
    );
  };
  return { id: meta.id, Component, durationSec: totalSec(al), thumb: meta.thumb };
}
