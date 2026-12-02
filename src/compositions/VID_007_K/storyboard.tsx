/**
 * VID_007_K · "Efsane avcısı: istifa = tazminat yok mu?" — bu videoya özel kurgu:
 * S1 kanca: İSTİFA mektubu daireden doğar, "EFSANE" damgası; "yanlış"ta ekran camı çatlar (tam ekran çatlak çizgileri)
 * S2 sarkaç fiyat etiketi (EN PAHALI HATA) + kaybedilen tazminat sayacı · S3 üç tetikleyici karo: geç maaş (takvim kayar), eksik sigorta (ibre düşer, DAT-37), ödenmeyen mesai (saat çılgın döner)
 * S4 ÇIKIŞ kapısı açılır, kıdem çantası bantla peşinden gelir · S5 teslimat zaman çizelgesi kapanışı: yorum alındı → VİDEO+PDF hazırlandı → gönderildi ✓✓
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst } from '../../tempo/fx';
import { BORDER, Dots, FileTile, HARD, Hl, INK, Ico, MorphCard, NDrop, NStamp, RED, SfxV, TypeTitle, YEL, dropShake, pop } from '../../tempo/note';

export const META: TempoMeta = {
  id: 'VID_007_K', format: 'short', shortLayout: 'note',
  title: 'İstifa Edersen de Kıdem Tazminatı Alabilirsin!',
  category: 'Kısa · İş hukuku', speed: { hookEnd: 'yanlış bilgidir', hook: 1.3, body: 1.3 },
  thumb: { kicker: 'KIDEM TAZMİNATI', lines: [{ text: 'İSTİFA ETSEN' }, { text: 'DE ALIRSIN', tone: 'gold' }], badge: 'KISA' },
};

/** S1 · kanca */
const S1: React.FC = () => { const { t, T } = useShot(); const a = T('alamaz'), y = T('sanıyorsan') + 4; const crack = r(t, y, 6);
  return <AbsoluteFill style={{ transform: dropShake(t, [a, y]) }}><Dots />
    <MorphCard t={t} at={-4} d={12} w={760} h={600} from="circle" style={{ left: 160, top: 260 }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 80, color: INK }}>İSTİFA</div>
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ marginTop: 22, height: 14, borderRadius: 7, background: '#D5DBE7', width: `${Math.min(1, Math.max(0, (t - i * 2) / 8)) * (92 - i * 10)}%` }} />)}
      <div style={{ position: 'absolute', right: 50, bottom: 50, fontFamily: F.m, fontSize: 26, color: C.dim }}>imza: ••••</div>
    </MorphCard>
    <div style={{ position: 'absolute', left: 250, top: 680 }}><NStamp t={t} at={a} text="EFSANE" size={110} /></div>
    {crack > 0 && <svg data-free width="1080" height="1100" style={{ position: 'absolute', inset: 0 }}>{['M540 520 L420 300 L380 120 L300 0', 'M540 520 L700 380 L820 330 L1080 280', 'M540 520 L600 720 L560 900 L620 1100', 'M540 520 L330 600 L120 640 L0 720', 'M540 520 L760 640 L1080 760'].map((d, i) => <path key={i} d={d} fill="none" stroke={INK} strokeWidth="6" strokeDasharray="900" strokeDashoffset={900 * (1 - crack)} />)}</svg>}
    {t >= y && t < y + 3 && <AbsoluteFill style={{ background: '#fff', opacity: 0.6 }} />}
    <SfxV at={0} name="paper" volume={0.35} /><SfxV at={a} name="stamp" volume={0.45} /><SfxV at={y} name="tear" volume={0.45} rate={0.8} /><SfxV at={y} name="impact" volume={0.3} />
  </AbsoluteFill>; };
/** S2 · sarkaç etiket + kayıp sayacı */
const S2: React.FC = () => { const { t } = useShot(); const sw = Math.sin(t / 7) * 14 * Math.max(0.3, 1 - t / 60); const v = Math.round(Math.min(1, t / 30) * 240000);
  return <AbsoluteFill><Dots />
    <svg data-free width="1080" height="400" style={{ position: 'absolute', left: 0, top: 140 }}><line x1="540" y1="0" x2={540 + Math.sin((sw * Math.PI) / 180) * 220} y2={220} stroke={INK} strokeWidth="6" /></svg>
    <div style={{ position: 'absolute', left: 300, top: 340, transformOrigin: '240px -200px', transform: `rotate(${sw}deg)` }}><div style={{ width: 480, padding: '30px 34px', boxSizing: 'border-box', background: YEL, border: BORDER, borderRadius: '24px 60px 60px 24px', boxShadow: HARD, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: INK, textAlign: 'center' }}>EN PAHALI<br />HATA</div></div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 120, color: RED }}>−{v.toLocaleString('tr-TR')} TL</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 870, textAlign: 'center', fontFamily: F.m, fontSize: 28, color: C.dim }}>kaçan tazminat · temsilî</div>
    {[0, 7, 14, 21].map((a) => <SfxV key={a} at={a} name="tick" volume={0.18} rate={0.7} />)}<SfxV at={30} name="thud" volume={0.35} />
  </AbsoluteFill>; };
/** S3 · üç tetikleyici */
const S3: React.FC = () => { const { t, T } = useShot(); const g = T('geç'), s = T('sigortan'), m = T('mesain');
  const tile = (at: number, x: number, y: number, title: string, child: React.ReactNode, color: string) => <div style={{ position: 'absolute', left: x, top: y, width: 420, transform: `scale(${pop(t, at)}) translateY(${Math.sin((t + x) / 15) * 4}px)` }}><div style={{ boxSizing: 'border-box', padding: 24, background: '#fff', border: BORDER, borderRadius: 30, boxShadow: HARD }}><div style={{ height: 180, display: 'grid', placeItems: 'center' }}>{child}</div><div style={{ marginTop: 10, padding: '8px 14px', background: color, border: `5px solid ${INK}`, borderRadius: 12, fontFamily: F.d, fontWeight: 900, fontSize: 34, color: '#fff', textAlign: 'center' }}>{title}</div></div></div>;
  const day = 1 + Math.floor(Math.max(0, t - g) / 2) % 30;
  return <AbsoluteFill><Dots />
    {tile(g, 90, 200, 'GEÇ MAAŞ', <div style={{ width: 150, border: BORDER, borderRadius: 14, overflow: 'hidden', textAlign: 'center' }}><div style={{ background: RED, color: '#fff', fontFamily: F.d, fontWeight: 900, fontSize: 26, padding: 6 }}>MAAŞ GÜNÜ</div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: INK }}>{day}</div></div>, RED)}
    {tile(s, 570, 200, 'EKSİK SİGORTA', <svg width="220" height="140" viewBox="0 0 220 140"><path d="M20 120 A90 90 0 0 1 200 120" fill="none" stroke="#E2E7F1" strokeWidth="22" /><path d="M20 120 A90 90 0 0 1 200 120" fill="none" stroke={C.green} strokeWidth="22" strokeDasharray="283" strokeDashoffset={283 * (1 - Math.max(0.2, 1 - r(t, s, 14) * 0.75))} /><line x1="110" y1="120" x2={110 + Math.cos(Math.PI * (1 - Math.max(0.2, 1 - r(t, s, 14) * 0.75))) * 80} y2={120 - Math.sin(Math.PI * (1 - Math.max(0.2, 1 - r(t, s, 14) * 0.75))) * 80} stroke={INK} strokeWidth="8" strokeLinecap="round" /></svg>, C.blue)}
    {tile(m, 330, 620, 'ÖDENMEYEN MESAİ', <svg width="160" height="160" viewBox="0 0 160 160"><circle cx="80" cy="80" r="66" fill="#fff" stroke={INK} strokeWidth="8" /><line x1="80" y1="80" x2={80 + Math.sin(t / 2) * 50} y2={80 - Math.cos(t / 2) * 50} stroke={RED} strokeWidth="8" strokeLinecap="round" /><line x1="80" y1="80" x2={80 + Math.sin(t / 24) * 34} y2={80 - Math.cos(t / 24) * 34} stroke={INK} strokeWidth="8" strokeLinecap="round" /></svg>, C.purple)}
    <SfxV at={g} name="flip" volume={0.35} /><SfxV at={s} name="flip" volume={0.35} /><SfxV at={s + 6} name="alert" volume={0.2} /><SfxV at={m} name="flip" volume={0.35} />{[0, 3, 6, 9].map((a) => <SfxV key={a} at={m + a} name="tick" volume={0.2} rate={1.5} />)}
  </AbsoluteFill>; };
/** S4 · çıkış kapısı + kıdem çantası */
const S4: React.FC = () => { const { t, T } = useShot(); const k = T('tüm'); const open = r(t, 2, 12); const bag = r(t, k - 6, 20, 'cubicOut');
  return <AbsoluteFill style={{ transform: dropShake(t, [k + 4]) }}><Dots />
    <div style={{ position: 'absolute', left: 640, top: 200, width: 300, height: 120, padding: '10px 0', boxSizing: 'border-box', textAlign: 'center', background: C.green, border: BORDER, borderRadius: 16, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: '#fff' }}>ÇIKIŞ</div>
    <div style={{ position: 'absolute', left: 640, top: 340, width: 300, height: 520, background: '#E3F6EE', border: BORDER }} />
    <div style={{ position: 'absolute', left: 640, top: 340, width: 300, height: 520, background: '#fff', border: BORDER, transformOrigin: '0 50%', transform: `perspective(900px) rotateY(${-open * 70}deg)` }}><div style={{ position: 'absolute', right: 30, top: 250, width: 22, height: 22, borderRadius: 99, background: INK }} /></div>
    <div style={{ position: 'absolute', left: 100, top: 250 }}><Hl t={t} at={0} size={44}>kendi isteğinle</Hl></div>
    <div style={{ position: 'absolute', left: 60, top: 870, width: 960, height: 26, background: '#D5DBE7', border: `5px solid ${INK}`, borderRadius: 13, overflow: 'hidden' }}>{Array.from({ length: 20 }, (_, i) => <div key={i} style={{ position: 'absolute', left: ((i * 60 + t * 6) % 1000) - 30, top: 0, width: 20, height: 26, background: '#B3B9C6' }} />)}</div>
    <div style={{ position: 'absolute', left: 80 + bag * 560, top: 680, transform: `scale(${pop(t, k - 6)})` }}><svg width="200" height="180" viewBox="0 0 200 180"><path d="M70 40 V20 H130 V40" fill="none" stroke={INK} strokeWidth="8" /><rect x="10" y="40" width="180" height="130" rx="16" fill="#8A5A12" stroke={INK} strokeWidth="8" /><text x="100" y="118" textAnchor="middle" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize="32" fill="#fff">KIDEM</text></svg></div>
    <div style={{ position: 'absolute', left: 130, top: 500 }}><NDrop t={t} at={k} text="TAMAMI SENİN" bg={C.green} size={54} rot={-5} /></div>
    <SfxV at={2} name="flip" volume={0.3} rate={0.7} /><SfxV at={k - 6} name="swish" volume={0.3} /><SfxV at={k + 6} name="cash" volume={0.35} />
  </AbsoluteFill>; };
/** S5 · teslimat zaman çizelgesi kapanışı */
const S5: React.FC = () => { const { t, T } = useShot(); const h = T('haklı'), g = T('göndereyim');
  const steps = [['Yorumun alındı', 6], ['Rehber hazırlandı', h], ['Gönderildi ✓✓', g + 10]] as const; const word = 'TAZMİNAT'.slice(0, Math.max(0, Math.min(8, Math.floor((t - 1) / 1.2))));
  const lineH = Math.min(1, Math.max(0, (t - 6) / Math.max(1, g + 10 - 6)));
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 110, top: 150, width: 860, boxSizing: 'border-box', padding: '20px 30px', background: '#fff', border: BORDER, borderRadius: 26, boxShadow: HARD, display: 'flex', alignItems: 'center', gap: 18 }}>{Ico.user(1)}<span style={{ fontFamily: F.d, fontWeight: 900, fontSize: 66, color: INK }}>{word}<span style={{ color: RED, opacity: Math.floor(t / 4) % 2 }}>|</span></span></div>
    <div style={{ position: 'absolute', left: 150, top: 380, width: 10, height: 560, background: '#E2E7F1', borderRadius: 5 }}><div style={{ width: 10, height: `${lineH * 100}%`, background: C.green, borderRadius: 5 }} /></div>
    {steps.map(([l, at], i) => { const on = t >= at; return <div key={l} style={{ position: 'absolute', left: 120, top: 360 + i * 260, display: 'flex', alignItems: 'center', gap: 30 }}>
      <div style={{ width: 70, height: 70, borderRadius: 99, background: on ? C.green : '#fff', border: BORDER, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 36, color: '#fff', transform: `scale(${on ? pop(t, at, 8) : 1})` }}>{on ? '✓' : ''}</div>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 52, color: on ? INK : '#B3B9C6' }}>{l}</div>
    </div>; })}
    <div style={{ position: 'absolute', left: 250, top: 700, display: 'flex', gap: 30 }}><div style={{ transform: `scale(${pop(t, h + 2) * 0.75}) rotate(-3deg)`, transformOrigin: '0 0' }}><FileTile kind="VİDEO" t={t} /></div><div style={{ transform: `scale(${pop(t, h + 6) * 0.75}) rotate(3deg)`, transformOrigin: '0 0' }}><FileTile kind="PDF" t={t} /></div></div>
    <Burst t={t} at={g + 10} x={200} y={880} n={14} colors={[YEL, RED, C.green]} />
    <SfxV at={1} name="type" volume={0.25} /><SfxV at={6} name="click" volume={0.3} /><SfxV at={h} name="click" volume={0.3} /><SfxV at={h + 2} name="pop" volume={0.3} /><SfxV at={h + 6} name="pop" volume={0.3} /><SfxV at={g + 10} name="sent" volume={0.4} rate={1} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'İstifa eden', C: S1, sfx: null, uses: ['alamaz', 'sanıyorsan'], host: [{ g: 'stop', e: 'saskin', place: 'stage' }] },
  { at: 'bu en pahalı', C: S2, host: [{ g: 'facepalm', e: 'uzgun', place: 'stage' }] },
  { at: 'Maaşın geç', C: S3, uses: ['geç', 'sigortan', 'mesain'], host: [{ g: 'explain', e: 'ciddi', place: 'stage' }] },
  { at: 'kendi isteğinle', C: S4, uses: ['tüm'], host: [{ g: 'celebrate', e: 'mutlu', place: 'stage' }] },
  { at: 'Yorumlara TAZMİNAT', C: S5, sfx: null, uses: ['haklı', 'göndereyim'], host: [{ g: 'pointDown', e: 'mutlu', place: 'stage' }, { at: 'göndereyim', g: 'thumbs', e: 'goz-kirp', place: 'stage' }] },
];
