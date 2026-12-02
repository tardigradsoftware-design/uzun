/**
 * VID_009_K · "Kira tavanı" — bu videoya özel kurgu:
 * S1 kanca: bacasından duman tüten ev (canlı ikon) ilk karede, ev sahibi balonu yazılır, kira oku ekranın tepesine fırlar (tam ekran sarsıntı)
 * S2 çubuk grafik (DAT-31): istenen zam çubuğu YASAL TAVAN çizgisini kırar · S3 cam tavan: kira oku tavana çarpıp ezilerek geri sekiyor (TYP-55 ezil-uza)
 * S4 5 yıl takvimi dolar, tavana kilit vurulur · S5 posta kutusu kapanışı: KİRA yazılır, VİDEO+PDF mektubu kutuya girer, bayrak kalkar
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst } from '../../tempo/fx';
import { BORDER, Dots, FileTile, HARD, Hl, INK, Ico, MorphCard, NDrop, RED, SfxV, TypeTitle, YEL, dropShake, pop } from '../../tempo/note';

export const META: TempoMeta = {
  id: 'VID_009_K', format: 'short', shortLayout: 'note',
  title: 'Ev Sahibi Fazla Zam İsterse Ödeme! Yasal Kira Tavanı',
  category: 'Kısa · Kira', speed: { hookEnd: 'zorunda değilsin', hook: 1.3, body: 1.3 },
  thumb: { kicker: 'KİRA ZAMMI', lines: [{ text: 'YASAL TAVAN' }, { text: 'TÜFE', tone: 'gold' }], badge: 'KISA' },
};

/** S1 · kanca */
const S1: React.FC = () => { const { t, T } = useShot(); const ar = T('arttı'); const up = r(t, ar, 10, 'cubicIn');
  return <AbsoluteFill style={{ transform: dropShake(t, [ar + 8]) }}><Dots />
    <div style={{ position: 'absolute', left: 90, top: 380, transform: `scale(${pop(t, -6)})` }}>{Ico.house(1.6, t)}</div>
    <div style={{ position: 'absolute', left: 440, top: 250, width: 560, transform: `scale(${pop(t, 0)})`, transformOrigin: '0 100%' }}><div style={{ boxSizing: 'border-box', padding: '28px 32px', background: '#fff', border: BORDER, borderRadius: '30px 30px 30px 6px', boxShadow: HARD }}><TypeTitle t={t} at={2} text="“Çevrede kiralar çok arttı!”" size={50} step={0.8} /></div></div>
    {t >= ar && <svg data-free width="400" height="1100" style={{ position: 'absolute', left: 620, top: 0 }}><path d={`M200 ${980 - up * 940} V980`} stroke={RED} strokeWidth="26" strokeLinecap="round" /><polygon points={`150,${1010 - up * 960} 250,${1010 - up * 960} 200,${930 - up * 960}`} fill={RED} stroke={INK} strokeWidth="6" /></svg>}
    {t >= ar + 8 && t < ar + 11 && <AbsoluteFill style={{ background: RED, opacity: 0.3 }} />}
    <SfxV at={0} name="thud" volume={0.3} /><SfxV at={2} name="type" volume={0.3} /><SfxV at={ar} name="rise" volume={0.35} /><SfxV at={ar + 8} name="impact" volume={0.4} />
  </AbsoluteFill>; };
/** S2 · tavanı kıran çubuk */
const S2: React.FC = () => { const { t, T } = useShot(); const u = T('üstünde'), d = T('değilsin'); const big = r(t, u - 4, 12, 'backOut');
  return <AbsoluteFill style={{ transform: dropShake(t, [u + 8, d]) }}><Dots />
    <MorphCard t={t} at={0} d={10} w={860} h={640} style={{ left: 110, top: 240 }}>
      <Hl t={t} at={2} size={42}>yasal oranın üstünde</Hl>
      <div style={{ position: 'absolute', left: 60, right: 60, bottom: 60, height: 400, borderBottom: BORDER }}>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 230, borderTop: `6px dashed ${C.green}` }}><span style={{ position: 'absolute', right: 0, top: -48, fontFamily: F.d, fontWeight: 900, fontSize: 32, color: C.green }}>YASAL TAVAN</span></div>
        <div style={{ position: 'absolute', left: 90, bottom: 0, width: 200, height: 200 * r(t, 2, 10), background: '#B8F0D8', border: BORDER, borderBottom: 'none', borderRadius: '14px 14px 0 0' }} />
        <div style={{ position: 'absolute', left: 430, bottom: 0, width: 200, height: 380 * big, background: RED, border: BORDER, borderBottom: 'none', borderRadius: '14px 14px 0 0' }} />
      </div>
    </MorphCard>
    <div style={{ position: 'absolute', left: 200, top: 900 }}><NDrop t={t} at={d} text="ÖDEMEK ZORUNDA DEĞİLSİN" bg={C.green} size={44} rot={-3} /></div>
    <SfxV at={2} name="thud" volume={0.3} /><SfxV at={u - 4} name="rise" volume={0.3} /><SfxV at={u + 8} name="tear" volume={0.35} /><SfxV at={d + 6} name="thud" volume={0.4} />
  </AbsoluteFill>; };
/** S3 · cam tavana çarpan ok */
const S3: React.FC = () => { const { t, T } = useShot(); const tf = T('TÜFE'); const cyc = (t % 24) / 24; const y = 820 - Math.sin(cyc * Math.PI) * 420; const hit = cyc > 0.42 && cyc < 0.58;
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 70, top: 300, width: 940, height: 30, background: 'linear-gradient(90deg,#DDF3FF,#fff,#DDF3FF)', border: BORDER, borderRadius: 10 }} />
    <div style={{ position: 'absolute', left: 70, top: 160, width: 940, textAlign: 'center' }}><div style={{ display: 'inline-block', padding: '12px 26px', background: '#fff', border: BORDER, borderRadius: 18, boxShadow: `8px 8px 0 ${INK}`, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: INK, transform: `scale(${pop(t, tf)})` }}>TAVAN = 12 AYLIK TÜFE ORT.</div></div>
    <div style={{ position: 'absolute', left: 440, top: y - 120, width: 200, height: 240, transformOrigin: '50% 0', transform: `scale(${hit ? 1.25 : 0.95}, ${hit ? 0.7 : 1.05})` }}><svg width="200" height="240" viewBox="0 0 200 240"><polygon points="100,10 190,100 140,100 140,230 60,230 60,100 10,100" fill={RED} stroke={INK} strokeWidth="8" strokeLinejoin="round" /><text x="100" y="190" textAnchor="middle" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize="34" fill="#fff">KİRA</text></svg></div>
    {hit && <div data-free style={{ position: 'absolute', left: 380, top: 280, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: INK }}>✕</div>}
    {[0, 24, 48].map((a) => <SfxV key={a} at={a + 11} name="thud" volume={0.35} rate={1.2} />)}<SfxV at={tf} name="pop" volume={0.3} />
  </AbsoluteFill>; };
/** S4 · 5 yıl + kilit */
const S4: React.FC = () => { const { t, T } = useShot(); const k = T('kuruş');
  return <AbsoluteFill style={{ transform: dropShake(t, [k]) }}><Dots />
    <div style={{ position: 'absolute', left: 90, top: 200, display: 'flex', gap: 18 }}>{[1, 2, 3, 4, 5].map((y) => { const on = t >= y * 4; return <div key={y} style={{ width: 166, height: 190, border: BORDER, borderRadius: 18, background: on ? '#E3F6EE' : '#fff', boxShadow: on ? `8px 8px 0 ${INK}` : 'none', display: 'grid', placeItems: 'center', transform: `scale(${pop(t, y * 4 - 4, 8)})` }}><div style={{ textAlign: 'center' }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 80, color: on ? C.green : INK }}>{y}</div><div style={{ fontFamily: F.m, fontSize: 24, color: C.dim }}>YIL</div></div></div>; })}</div>
    <div style={{ position: 'absolute', left: 70, top: 520, width: 940, height: 26, background: INK, borderRadius: 13 }} />
    <div style={{ position: 'absolute', left: 440, top: 420, transform: `scale(${pop(t, 22)}) translateY(${(1 - Math.min(1, r(t, 22, 6))) * -200}px)` }}>{Ico.lock(1.1, C.green, t)}</div>
    <div style={{ position: 'absolute', left: 150, top: 800 }}><NDrop t={t} at={k} text="TEK KURUŞ FAZLA YOK" size={50} rot={-4} /></div>
    {[1, 2, 3, 4, 5].map((y) => <SfxV key={y} at={y * 4} name="flip" volume={0.25} />)}<SfxV at={28} name="lock" volume={0.45} rate={1} /><SfxV at={k + 6} name="thud" volume={0.35} />
  </AbsoluteFill>; };
/** S5 · posta kutusu kapanışı */
const S5: React.FC = () => { const { t, T } = useShot(); const h = T('hesaplama'), g = T('göndereyim'); const ins = r(t, g, 12, 'cubicIn'); const flag = r(t, g + 12, 8, 'backOut');
  const word = 'KİRA'.slice(0, Math.max(0, Math.min(4, Math.floor((t - 2) / 2))));
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 110, top: 150, width: 860, boxSizing: 'border-box', padding: '20px 30px', background: '#fff', border: BORDER, borderRadius: 26, boxShadow: HARD, display: 'flex', alignItems: 'center', gap: 18 }}>{Ico.user(1)}<span style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: INK }}>{word}<span style={{ color: RED, opacity: Math.floor(t / 4) % 2 }}>|</span></span></div>
    <div style={{ position: 'absolute', left: 120 + ins * 380, top: 380 + ins * 240, width: 480, transform: `scale(${pop(t, h) * (1 - ins * 0.6)}) rotate(${-4 + ins * 10}deg)`, transformOrigin: '0 0', opacity: 1 - ins * 0.9 }}>
      <div style={{ boxSizing: 'border-box', padding: 24, background: '#FFF6DA', border: BORDER, borderRadius: 18, boxShadow: HARD, display: 'flex', gap: 16 }}><div style={{ transform: 'scale(0.75)', transformOrigin: '0 0', width: 200 }}><FileTile kind="VİDEO" t={t} /></div><div style={{ transform: 'scale(0.75)', transformOrigin: '0 0', width: 200 }}><FileTile kind="PDF" t={t} /></div></div>
    </div>
    <svg width="420" height="520" viewBox="0 0 420 520" style={{ position: 'absolute', left: 560, top: 470 }}><rect x="190" y="240" width="40" height="270" fill="#8A5A12" stroke={INK} strokeWidth="7" /><path d="M40 120 Q40 40 140 40 H300 Q380 40 380 120 V260 H40 Z" fill={RED} stroke={INK} strokeWidth="8" /><rect x="90" y="150" width="200" height="22" rx="11" fill={INK} /><g transform={`rotate(${-90 + flag * 90} 360 160)`}><rect x="356" y="60" width="10" height="100" fill={INK} /><rect x="356" y="60" width="54" height="36" fill={YEL} stroke={INK} strokeWidth="5" /></g></svg>
    {t >= g + 14 && <div style={{ position: 'absolute', left: 130, top: 860, padding: '16px 28px', background: C.green, border: BORDER, borderRadius: 18, boxShadow: `8px 8px 0 ${INK}`, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff', transform: `scale(${pop(t, g + 14)})` }}>REHBER GELDİ ✓</div>}
    <Burst t={t} at={g + 14} x={760} y={560} n={14} colors={[YEL, RED, C.green]} />
    <SfxV at={2} name="type" volume={0.25} /><SfxV at={h} name="pop" volume={0.3} /><SfxV at={g} name="paper" volume={0.35} /><SfxV at={g + 12} name="click" volume={0.4} /><SfxV at={g + 14} name="sent" volume={0.4} rate={1} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Ev sahibin', C: S1, sfx: null, uses: ['arttı'], host: [{ g: 'shrug', e: 'saskin', place: 'stage' }] },
  { at: 'senden yasal', C: S2, uses: ['üstünde', 'değilsin'], host: [{ g: 'stop', e: 'ciddi', place: 'stage' }] },
  { at: 'Kanundaki kesin', C: S3, uses: ['TÜFE'], host: [{ g: 'explain', e: 'mutlu', place: 'stage' }] },
  { at: '5 yıl', C: S4, uses: ['kuruş'], host: [{ g: 'thumbs', e: 'mutlu', place: 'stage' }] },
  { at: 'Yorumlara KİRA', C: S5, sfx: null, uses: ['hesaplama', 'göndereyim'], host: [{ g: 'pointDown', e: 'mutlu', place: 'stage' }, { at: 'göndereyim', g: 'celebrate', e: 'mutlu', place: 'stage' }] },
];
