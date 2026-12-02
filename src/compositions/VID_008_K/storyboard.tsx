/**
 * VID_008_K · "Servis fişi: ispat yükü satıcıda" — bu videoya özel kurgu:
 * S1 kanca: cihaz vitrini — telefon kıvılcım çakar (ilk kare), laptop ekranı kayar, çamaşır makinesi sarsılıp dumanlanır (söylendikçe)
 * S2 servis etiketi sallanır, teşhis daktiloyla "KULLANICI HATASI", anahtar döner · S3 fiyat etiketi tırmanır + SAKIN ÖDEME
 * S4 6 aylık zaman çizgisi dolar (DAT-34), terazi: İSPAT YÜKÜ ağırlığı satıcı kefesine geçer · S5 kargo kutusu kapanışı: VİDEO+PDF kutuya düşer, kapak kapanır, bant, TESLİM
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst } from '../../tempo/fx';
import { BORDER, Dots, FileTile, HARD, Hl, INK, Ico, NDrop, NStamp, RED, SfxV, TypeTitle, YEL, dropShake, pop } from '../../tempo/note';

export const META: TempoMeta = {
  id: 'VID_008_K', format: 'short', shortLayout: 'note',
  title: "Servis 'Kullanıcı Hatası' Derse Sakın Ödeme!",
  category: 'Kısa · Tüketici', speed: { hookEnd: 'sakın ödeme', hook: 1.3, body: 1.3 },
  thumb: { kicker: 'YETKİLİ SERVİS', lines: [{ text: 'KULLANICI HATASI?' }, { text: 'ÖDEME!', tone: 'red' }], badge: 'KISA' },
};
const Phone: React.FC<{ t: number }> = ({ t }) => <svg width="200" height="320" viewBox="0 0 200 320"><rect x="10" y="10" width="180" height="300" rx="30" fill="#fff" stroke={INK} strokeWidth="8" /><path d="M60 80 L100 140 L80 170 L130 240" fill="none" stroke={INK} strokeWidth="5" />{Math.floor(t / 3) % 3 === 0 && <path d="M120 60 L140 90 L125 92 L150 130" fill="none" stroke={YEL} strokeWidth="8" strokeLinejoin="round" />}</svg>;
const Laptop: React.FC<{ t: number }> = ({ t }) => <svg width="300" height="220" viewBox="0 0 300 220"><rect x="40" y="10" width="220" height="150" rx="12" fill="#2F6BFF" stroke={INK} strokeWidth="8" />{[0, 1, 2].map((i) => <rect key={i} x={60} y={40 + i * 34 + ((t * 7 + i * 20) % 30)} width={140 - i * 30} height="12" fill="#fff" opacity="0.8" />)}<path d="M10 170 H290 L270 205 H30 Z" fill="#fff" stroke={INK} strokeWidth="8" strokeLinejoin="round" /></svg>;
const Washer: React.FC<{ t: number }> = ({ t }) => <svg width="220" height="260" viewBox="0 0 220 260" overflow="visible">{[0, 1].map((i) => { const p = ((t + i * 12) % 24) / 24; return <circle key={i} cx={150 + p * 30} cy={10 - p * 60} r={12 + p * 16} fill="#E6E8EE" stroke={INK} strokeWidth="4" opacity={1 - p} />; })}<g transform={`translate(${Math.sin(t * 2.5) * 4} 0)`}><rect x="10" y="20" width="200" height="230" rx="18" fill="#fff" stroke={INK} strokeWidth="8" /><circle cx="110" cy="145" r="66" fill="#DCE8FF" stroke={INK} strokeWidth="8" /><path d={`M${80 + Math.sin(t / 2) * 10} 150 Q110 ${120 + Math.cos(t / 2) * 10} 140 150`} fill="none" stroke={C.blue} strokeWidth="7" /><circle cx="40" cy="48" r="9" fill={RED} /></g></svg>;

/** S1 · kanca: cihaz vitrini */
const S1: React.FC = () => { const { t, T } = useShot(); const b = T('bilgisayarına'), w = T('beyaz');
  return <AbsoluteFill style={{ transform: dropShake(t, [0, b, w]) }}><Dots />
    <div style={{ position: 'absolute', left: 90, top: 300, transform: `scale(${pop(t, -6)}) rotate(-4deg)` }}><Phone t={t} /></div>
    <div style={{ position: 'absolute', left: 340, top: 560, transform: `scale(${pop(t, b)})` }}><Laptop t={t} /></div>
    <div style={{ position: 'absolute', left: 720, top: 280, transform: `scale(${pop(t, w)})` }}><Washer t={t} /></div>
    <div style={{ position: 'absolute', left: 120, top: 160 }}><Hl t={t} at={0} size={50}>bozuldu!</Hl></div>
    {t < 3 && <AbsoluteFill style={{ background: YEL, opacity: 0.4 * (1 - t / 3) }} />}
    <SfxV at={0} name="impact" volume={0.35} /><SfxV at={b} name="pop" volume={0.35} /><SfxV at={w} name="thud" volume={0.4} /><SfxV at={w + 4} name="alert" volume={0.2} />
  </AbsoluteFill>; };
/** S2 · servis etiketi */
const S2: React.FC = () => { const { t, T } = useShot(); const k = T('kullanıcı'); const sw = Math.sin(t / 8) * 8;
  return <AbsoluteFill><Dots />
    <svg data-free width="1080" height="300" style={{ position: 'absolute', left: 0, top: 140 }}><line x1="540" y1="0" x2={540 + sw * 6} y2="150" stroke={INK} strokeWidth="6" /></svg>
    <div style={{ position: 'absolute', left: 180, top: 290, width: 720, transformOrigin: '360px -150px', transform: `rotate(${sw}deg) scale(${pop(t, 0)})` }}>
      <div style={{ boxSizing: 'border-box', padding: '40px 46px', background: '#fff', border: BORDER, borderRadius: '40px 40px 30px 30px', boxShadow: HARD }}>
        <div style={{ margin: '0 auto 20px', width: 40, height: 40, borderRadius: 99, border: BORDER }} />
        <div style={{ fontFamily: F.m, fontSize: 30, color: C.dim }}>YETKİLİ SERVİS · TEŞHİS</div>
        <div style={{ marginTop: 14 }}><TypeTitle t={t} at={k} text="KULLANICI HATASI" size={70} color={RED} step={0.9} /></div>
      </div>
    </div>
    <svg width="160" height="160" viewBox="0 0 160 160" style={{ position: 'absolute', left: 780, top: 760, transform: `rotate(${t * 8}deg)` }}><path d="M110 20 a30 30 0 1 0 30 30 l-20 -6 -6 -20 z M95 65 L30 130" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" /></svg>
    <SfxV at={0} name="swish" volume={0.3} /><SfxV at={k} name="type" volume={0.35} /><SfxV at={k + 10} name="type" volume={0.3} />
  </AbsoluteFill>; };
/** S3 · fiyat tırmanışı + SAKIN ÖDEME */
const S3: React.FC = () => { const { t, T } = useShot(); const o = T('ödeme'); const v = Math.round(Math.min(1, t / Math.max(1, o)) * 4800);
  return <AbsoluteFill style={{ transform: dropShake(t, [o]) }}><Dots />
    <div style={{ position: 'absolute', left: 150, top: 300, width: 780, boxSizing: 'border-box', padding: '40px 46px', background: YEL, border: BORDER, borderRadius: '30px 100px 100px 30px', boxShadow: HARD, transform: `rotate(${-3 + Math.sin(t / 10) * 2}deg)` }}>
      <div style={{ fontFamily: F.m, fontSize: 30, color: INK }}>TAMİR ÜCRETİ · temsilî</div>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 140, color: INK }}>{v.toLocaleString('tr-TR')} TL</div>
    </div>
    {[0, 1, 2].map((i) => <div key={i} data-free style={{ position: 'absolute', left: 820 + i * 40, top: 300 - ((t * 4 + i * 30) % 120), fontFamily: F.d, fontWeight: 900, fontSize: 60, color: RED, opacity: 0.8 }}>↑</div>)}
    <div style={{ position: 'absolute', left: 200, top: 720 }}><NStamp t={t} at={o} text="SAKIN ÖDEME" size={80} /></div>
    {[0, 6, 12, 18].map((a) => <SfxV key={a} at={a} name="key" volume={0.2} rate={0.7 + a / 30} />)}<SfxV at={o} name="stamp" volume={0.5} />
  </AbsoluteFill>; };
/** S4 · 6 ay çizgisi + terazi */
const S4: React.FC = () => { const { t, T } = useShot(); const ay = T('ilk'), s = T('satıcı'); const fill = r(t, ay, 18); const tip = r(t, s, 12, 'backOut');
  const ang = -10 + tip * 20;
  return <AbsoluteFill style={{ transform: dropShake(t, [s + 6]) }}><Dots />
    <div style={{ position: 'absolute', left: 100, top: 180, width: 880 }}>
      <div style={{ display: 'flex', gap: 10 }}>{[1, 2, 3, 4, 5, 6].map((m) => <div key={m} style={{ flex: 1, height: 80, border: BORDER, borderRadius: 14, background: fill * 6 >= m ? C.green : '#fff', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: fill * 6 >= m ? '#fff' : INK }}>{m}</div>)}</div>
      <div style={{ marginTop: 10, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: INK, textAlign: 'center' }}>İLK 6 AY</div>
    </div>
    <svg width="900" height="520" viewBox="0 0 900 520" style={{ position: 'absolute', left: 90, top: 440 }}>
      <path d="M450 80 V480 M330 480 H570" stroke={INK} strokeWidth="12" strokeLinecap="round" />
      <g transform={`rotate(${ang} 450 90)`}><line x1="150" y1="90" x2="750" y2="90" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <g transform="translate(150 90)"><line x1="0" y1="0" x2="0" y2="90" stroke={INK} strokeWidth="5" /><rect x="-110" y="90" width="220" height="40" rx="10" fill="#fff" stroke={INK} strokeWidth="7" /><text x="0" y="190" textAnchor="middle" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize="40" fill={INK}>SEN</text></g>
        <g transform="translate(750 90)"><line x1="0" y1="0" x2="0" y2="90" stroke={INK} strokeWidth="5" /><rect x="-110" y="90" width="220" height="40" rx="10" fill="#fff" stroke={INK} strokeWidth="7" /><text x="0" y="190" textAnchor="middle" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize="40" fill={INK}>SATICI</text></g>
        <g transform={`translate(${150 + tip * 600} ${-6 - Math.sin(tip * Math.PI) * 80 + 90 + 30})`}><rect x="-90" y="-60" width="180" height="70" rx="12" fill={RED} stroke={INK} strokeWidth="7" /><text x="0" y="-14" textAnchor="middle" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize="26" fill="#fff">İSPAT YÜKÜ</text></g>
      </g>
    </svg>
    <SfxV at={ay} name="tick" volume={0.25} /><SfxV at={ay + 6} name="tick" volume={0.25} /><SfxV at={ay + 12} name="tick" volume={0.25} /><SfxV at={s} name="swish" volume={0.35} /><SfxV at={s + 8} name="thud" volume={0.5} rate={0.8} />
  </AbsoluteFill>; };
/** S5 · kargo kutusu kapanışı */
const S5: React.FC = () => { const { t, T } = useShot(); const sf = T('sıfır'), g = T('göndereyim'); const close = r(t, g - 2, 10); const tape = r(t, g + 8, 8); const out = r(t, g + 18, 14, 'cubicIn');
  const word = 'SERVİS'.slice(0, Math.max(0, Math.min(6, Math.floor((t - 2) / 1.6))));
  const fall = (at: number) => Math.min(1, Math.max(0, (t - at) / 10));
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 110, top: 150, width: 860, boxSizing: 'border-box', padding: '20px 30px', background: '#fff', border: BORDER, borderRadius: 26, boxShadow: HARD, display: 'flex', alignItems: 'center', gap: 18 }}>{Ico.user(1)}<span style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: INK }}>{word}<span style={{ color: RED, opacity: Math.floor(t / 4) % 2 }}>|</span></span></div>
    <div data-free style={{ position: 'absolute', left: 190, top: 380, width: 700, height: 560, transform: `translateX(${out * 900}px) rotate(${out * 10}deg)` }}>
      {t >= sf && <div style={{ position: 'absolute', left: 90, top: -200 + fall(sf) * 300, transform: 'scale(0.8) rotate(-6deg)', opacity: 1 - close }}><FileTile kind="VİDEO" t={t} /></div>}
      {t >= sf + 6 && <div style={{ position: 'absolute', left: 360, top: -200 + fall(sf + 6) * 300, transform: 'scale(0.8) rotate(6deg)', opacity: 1 - close }}><FileTile kind="PDF" t={t} /></div>}
      <div style={{ position: 'absolute', left: 0, top: 220, width: 700, height: 340, background: '#D9A867', border: BORDER, borderRadius: 14, boxShadow: HARD }} />
      <div style={{ position: 'absolute', left: 0, top: 220, width: 350, height: 120, background: '#C9934E', border: BORDER, transformOrigin: '0 0', transform: `perspective(900px) rotateX(${(1 - close) * 150}deg)` }} />
      <div style={{ position: 'absolute', left: 350, top: 220, width: 350, height: 120, background: '#C9934E', border: BORDER, transformOrigin: '100% 0', transform: `perspective(900px) rotateX(${(1 - close) * 150}deg)` }} />
      {tape > 0 && <div style={{ position: 'absolute', left: 300, top: 214, width: 100, height: 140 * tape, background: YEL, border: `5px solid ${INK}` }} />}
      <div style={{ position: 'absolute', left: 200, top: 400 }}><NStamp t={t} at={g + 12} text="TESLİM" color={C.green} size={70} /></div>
    </div>
    <Burst t={t} at={g + 18} x={780} y={620} n={14} colors={[YEL, RED, C.green]} />
    <SfxV at={2} name="type" volume={0.25} /><SfxV at={sf + 6} name="thud" volume={0.3} /><SfxV at={sf + 12} name="thud" volume={0.3} /><SfxV at={g - 2} name="flip" volume={0.35} /><SfxV at={g + 8} name="tear" volume={0.3} rate={1.4} /><SfxV at={g + 12} name="stamp" volume={0.4} /><SfxV at={g + 18} name="sent" volume={0.4} rate={1} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Bozulan telefonuna', C: S1, sfx: null, uses: ['bilgisayarına', 'beyaz'], host: [{ g: 'facepalm', e: 'saskin', place: 'stage' }] },
  { at: 'yetkili servis', C: S2, uses: ['kullanıcı'], host: [{ g: 'shrug', e: 'suphe', place: 'stage' }] },
  { at: 'senden yüksek', C: S3, uses: ['ödeme'], host: [{ g: 'stop', e: 'ciddi', place: 'stage' }] },
  { at: 'Kanuna göre', C: S4, uses: ['ilk', 'satıcı'], host: [{ g: 'point', e: 'mutlu', place: 'stage' }] },
  { at: 'Yorumlara SERVİS', C: S5, sfx: null, uses: ['sıfır', 'göndereyim'], host: [{ g: 'pointDown', e: 'mutlu', place: 'stage' }, { at: 'göndereyim', g: 'celebrate', e: 'mutlu', place: 'stage' }] },
];
