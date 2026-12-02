/**
 * VID_010_K · "Tapu kilidi" — bu videoya özel kurgu:
 * S1 kanca: süslü çerçeveli tapu senedi daireden doğar (ilk kare), haritaya ev/arsa iğneleri düşer (DAT-39)
 * S2 sahte vekaletname: hayalet imza kendiliğinden çizilir, kırmızı tarama + SAHTE damgası · S3 60 sn kronometre halkası + senede kilit çakılır (tam ekran sarsıntı)
 * S4 Web Tapu kartı: "İşlem yapılmaz" anahtarı açılır, telefona SMS kodu düşer · S5 karekod kapanışı: TAPU yazılır, karekod taranır, VİDEO+PDF karekoddan fırlar
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Burst } from '../../tempo/fx';
import { BORDER, Dots, FileTile, HARD, Hl, INK, Ico, MorphCard, NDrop, NStamp, NToggle, RED, SfxV, YEL, dropShake, pop } from '../../tempo/note';

export const META: TempoMeta = {
  id: 'VID_010_K', format: 'short', shortLayout: 'note',
  title: 'Tapuna 1 Dakikada Kilit Vur! Sahte Vekalete Karşı',
  category: 'Kısa · Tapu', speed: { hookEnd: 'kilit vurabilirsin', hook: 1.3, body: 1.3 },
  thumb: { kicker: 'WEB TAPU', lines: [{ text: 'TAPUNA' }, { text: 'KİLİT VUR', tone: 'gold' }], badge: 'KISA' },
};
const TKGM = '#7A1F2B';
const Pin: React.FC<{ c: string; label: string }> = ({ c, label }) => <div style={{ textAlign: 'center' }}><svg width="80" height="110" viewBox="0 0 80 110"><path d="M40 106 C40 106 6 62 6 38 A34 34 0 0 1 74 38 C74 62 40 106 40 106 Z" fill={c} stroke={INK} strokeWidth="6" /><circle cx="40" cy="38" r="12" fill="#fff" stroke={INK} strokeWidth="5" /></svg><div style={{ marginTop: 4, padding: '4px 12px', background: '#fff', border: `5px solid ${INK}`, borderRadius: 10, fontFamily: F.d, fontWeight: 900, fontSize: 26, color: INK }}>{label}</div></div>;

/** S1 · kanca: tapu + harita iğneleri */
const S1: React.FC = () => { const { t, T } = useShot(); const e = T('evin'), a = T('arsan');
  const drop = (at: number) => (t < at ? -400 : (1 - Math.min(1, r(t, at, 8, 'backOut'))) * -300);
  return <AbsoluteFill style={{ transform: dropShake(t, [e + 6, a + 6]) }}><Dots />
    <MorphCard t={t} at={-4} d={12} w={860} h={340} from="circle" style={{ left: 110, top: 180 }}>
      <div style={{ position: 'absolute', inset: 18, border: `4px double ${TKGM}`, borderRadius: 18 }} />
      <div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 72, color: TKGM, marginTop: 30 }}>TAPU SENEDİ</div>
      <div style={{ textAlign: 'center', fontFamily: F.m, fontSize: 28, color: C.dim }}>Malik: SEN · ada •• parsel •• (temsilî)</div>
    </MorphCard>
    <div style={{ position: 'absolute', left: 110, top: 580, width: 860, height: 380, background: '#E9F4E3', border: BORDER, borderRadius: 30, boxShadow: HARD, overflow: 'hidden' }}>
      <svg width="860" height="380"><path d="M0 120 H860 M0 260 H860 M200 0 V380 M520 0 V380" stroke="#fff" strokeWidth="26" /><path d="M560 200 h240 v150 h-240z" fill="#F6E7C4" stroke={INK} strokeWidth="5" strokeDasharray="12 10" /></svg>
      <div style={{ position: 'absolute', left: 260, top: 40 + drop(e) }}><Pin c={RED} label="EV" /></div>
      <div style={{ position: 'absolute', left: 620, top: 120 + drop(a) }}><Pin c={YEL} label="ARSA" /></div>
    </div>
    <SfxV at={0} name="paper" volume={0.35} /><SfxV at={e + 6} name="thud" volume={0.35} /><SfxV at={a + 6} name="thud" volume={0.35} />
  </AbsoluteFill>; };
/** S2 · sahte vekaletname */
const S2: React.FC = () => { const { t, T } = useShot(); const s = T('satış'); const sig = r(t, 4, 18, 'linear'); const scan = ((t % 20) / 20);
  return <AbsoluteFill style={{ transform: dropShake(t, [s + 2]) }}><Dots />
    <MorphCard t={t} at={0} d={12} w={760} h={680} from="blob" style={{ left: 160, top: 220 }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 64, color: INK }}>VEKALETNAME</div>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ marginTop: 22, height: 14, borderRadius: 7, background: '#D5DBE7', width: `${90 - i * 12}%` }} />)}
      <svg width="420" height="160" viewBox="0 0 420 160" style={{ position: 'absolute', left: 60, bottom: 60 }}><path d="M10 110 C60 20 90 140 140 60 S220 120 260 50 S340 130 410 40" fill="none" stroke={C.blue} strokeWidth="7" strokeLinecap="round" strokeDasharray="700" strokeDashoffset={700 * (1 - sig)} /></svg>
      <div data-free style={{ position: 'absolute', left: 0, right: 0, top: `${scan * 100}%`, height: 8, background: RED, opacity: 0.6 }} />
    </MorphCard>
    <div style={{ position: 'absolute', left: 420, top: 520 }}><NStamp t={t} at={s + 2} text="SAHTE" size={120} /></div>
    <SfxV at={4} name="paper" volume={0.25} rate={1.3} /><SfxV at={s} name="alert" volume={0.25} /><SfxV at={s + 2} name="stamp" volume={0.5} />
  </AbsoluteFill>; };
/** S3 · 60 sn + kilit çakma */
const S3: React.FC = () => { const { t, T } = useShot(); const k = T('kilit'); const ring = Math.min(1, t / 50);
  return <AbsoluteFill style={{ transform: dropShake(t, [k + 6]) }}><Dots />
    <svg width="420" height="420" viewBox="0 0 420 420" style={{ position: 'absolute', left: 80, top: 260 }}><circle cx="210" cy="220" r="170" fill="#fff" stroke={INK} strokeWidth="10" /><circle cx="210" cy="220" r="150" fill="none" stroke={C.green} strokeWidth="30" strokeDasharray="942" strokeDashoffset={942 * (1 - ring)} transform="rotate(-90 210 220)" /><rect x="180" y="20" width="60" height="30" rx="6" fill={INK} /><text x="210" y="250" textAnchor="middle" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize="90" fill={INK}>{Math.round(ring * 60)}s</text></svg>
    <div style={{ position: 'absolute', left: 560, top: 340, width: 420, height: 300, background: '#fff', border: `5px double ${TKGM}`, outline: BORDER, borderRadius: 18, boxShadow: HARD, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 50, color: TKGM }}>TAPU</div>
    <div style={{ position: 'absolute', left: 680, top: 460, transform: `scale(${pop(t, k)}) translateY(${(1 - Math.min(1, r(t, k, 6))) * -300}px)` }}>{Ico.lock(1.1, C.green, t)}</div>
    <div style={{ position: 'absolute', left: 140, top: 760 }}><Hl t={t} at={2} size={56}>1 dakikada</Hl></div>
    {[0, 6, 12, 18, 24].map((a) => <SfxV key={a} at={a} name="tick" volume={0.25} />)}<SfxV at={k + 6} name="lock" volume={0.55} rate={0.9} /><SfxV at={k + 8} name="vault" volume={0.3} rate={1.3} />
  </AbsoluteFill>; };
/** S4 · Web Tapu + SMS */
const S4: React.FC = () => { const { t, T } = useShot(); const ay = T('ayarı'), sm = T('SMS'), d = T('dokunamıyor');
  return <AbsoluteFill style={{ transform: dropShake(t, [d]) }}><Dots />
    <MorphCard t={t} at={0} d={12} w={860} h={360} style={{ left: 110, top: 180 }} pad={0}>
      <div style={{ height: 90, background: TKGM, borderBottom: BORDER, borderRadius: '24px 24px 0 0', display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: F.d, fontWeight: 900, fontSize: 42, color: '#fff' }}>Web Tapu</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '50px 40px' }}><span style={{ fontFamily: F.d, fontWeight: 900, fontSize: 46, color: INK }}>İşlem Yapılmaz</span><NToggle p={r(t, ay, 7)} /></div>
    </MorphCard>
    <div style={{ position: 'absolute', left: 300, top: 600, width: 480, height: 330, boxSizing: 'border-box', border: `8px solid ${INK}`, borderRadius: 50, background: '#fff', boxShadow: HARD, padding: 26, transform: `scale(${pop(t, sm - 4)})` }}>
      <div style={{ fontFamily: F.m, fontSize: 24, color: C.dim }}>SMS · şimdi</div>
      <div style={{ marginTop: 14, padding: '18px 22px', background: '#EEF1F6', border: `5px solid ${INK}`, borderRadius: '22px 22px 22px 6px', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: INK, transform: `scale(${pop(t, sm)})`, transformOrigin: '0 100%' }}>Onay kodu: ••••</div>
    </div>
    <div style={{ position: 'absolute', left: 120, top: 560 }}><NDrop t={t} at={d} text="KİMSE DOKUNAMAZ" bg={C.green} size={50} rot={-5} /></div>
    <SfxV at={ay} name="click" volume={0.4} /><SfxV at={sm} name="notify" volume={0.35} /><SfxV at={d + 6} name="thud" volume={0.4} />
  </AbsoluteFill>; };
/** S5 · karekod kapanışı */
const S5: React.FC = () => { const { t, T } = useShot(); const g = T('göndereyim'); const scan = Math.min(1, Math.max(0, (t - 8) / Math.max(1, g - 8))); const burst = (at: number) => Math.min(1, Math.max(0, (t - at) / 12));
  const word = 'TAPU'.slice(0, Math.max(0, Math.min(4, Math.floor((t - 2) / 2))));
  return <AbsoluteFill><Dots />
    <div style={{ position: 'absolute', left: 110, top: 150, width: 860, boxSizing: 'border-box', padding: '20px 30px', background: '#fff', border: BORDER, borderRadius: 26, boxShadow: HARD, display: 'flex', alignItems: 'center', gap: 18 }}>{Ico.user(1)}<span style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: INK }}>{word}<span style={{ color: RED, opacity: Math.floor(t / 4) % 2 }}>|</span></span></div>
    <div style={{ position: 'absolute', left: 340, top: 380, width: 400, height: 400, boxSizing: 'border-box', padding: 30, background: '#fff', border: BORDER, borderRadius: 30, boxShadow: HARD, transform: `scale(${pop(t, 4)})` }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(9,1fr)', gap: 4, width: '100%', height: '100%' }}>{Array.from({ length: 81 }, (_, i) => { const x = i % 9, y = Math.floor(i / 9); const corner = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5); return <div key={i} style={{ background: corner ? (x % 2 === 0 && y % 2 === 0 ? INK : (x === 1 || x === 7) && (y === 1 || y === 7) ? '#fff' : INK) : (i * 13 + 7) % 5 < 2 ? INK : '#fff', borderRadius: 3 }} />; })}</div>
      {t < g + 4 && <div data-free style={{ position: 'absolute', left: 20, right: 20, top: 20 + scan * 340, height: 10, background: RED, boxShadow: `0 0 24px ${RED}` }} />}
    </div>
    {t >= g + 4 && <div style={{ position: 'absolute', left: 340 - burst(g + 4) * 250, top: 500 + burst(g + 4) * 260, transform: `scale(${0.4 + burst(g + 4) * 0.5}) rotate(-6deg)`, transformOrigin: '0 0' }}><FileTile kind="VİDEO" t={t} /></div>}
    {t >= g + 6 && <div style={{ position: 'absolute', left: 560 + burst(g + 6) * 220, top: 500 + burst(g + 6) * 260, transform: `scale(${0.4 + burst(g + 6) * 0.5}) rotate(6deg)`, transformOrigin: '0 0' }}><FileTile kind="PDF" t={t} /></div>}
    {t >= g + 4 && <div style={{ position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center' }}><span style={{ padding: '12px 26px', background: C.green, border: BORDER, borderRadius: 16, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>TARANDI ✓</span></div>}
    <Burst t={t} at={g + 4} x={540} y={580} n={16} colors={[YEL, RED, C.green]} />
    <SfxV at={2} name="type" volume={0.25} /><SfxV at={8} name="rise" volume={0.2} /><SfxV at={g + 4} name="pop" volume={0.35} /><SfxV at={g + 8} name="sent" volume={0.4} rate={1} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'Adına kayıtlı', C: S1, sfx: null, uses: ['evin', 'arsan'], host: [{ g: 'point', e: 'normal', place: 'stage' }] },
  { at: 'sahte vekaletle', C: S2, uses: ['satış'], host: [{ g: 'stop', e: 'saskin', place: 'stage' }] },
  { at: 'bir dakikada', C: S3, uses: ['kilit'], host: [{ g: 'slam', e: 'ciddi', place: 'stage' }] },
  { at: 'Web Tapu', C: S4, uses: ['ayarı', 'SMS', 'dokunamıyor'], host: [{ g: 'explain', e: 'mutlu', place: 'stage' }] },
  { at: 'Yorumlara TAPU', C: S5, sfx: null, uses: ['göndereyim'], host: [{ g: 'pointDown', e: 'mutlu', place: 'stage' }, { at: 'göndereyim', g: 'celebrate', e: 'mutlu', place: 'stage' }] },
];
