/** VID_010 · Web Tapu İşlem Yapılmaz Beyanı (tapu kilidi) — videoya özel çekimler; her çekim seslendirmedeki ifadeyle başlar. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, Center, Doc, F, House, IdCard, Lock, Mark, Person, Phone, Pop, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, login, midCta, table, typed } from '../../tempo/kits';
import { Label, Stamp } from '../../tempo/props';

export const META: TempoMeta = {
  id: 'VID_010',
  title: 'Web Tapu İşlem Yapılmaz Beyanı Nasıl Konulur? Tapu Dolandırıcılığına Karşı Kilit Rehberi',
  category: 'Tapu · Güvenlik kilidi',
  speed: { hookEnd: 'açık bırakıyor', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'WEB TAPU', lines: [{ text: 'EVİNİ' }, { text: 'KİLİTLE', tone: 'gold' }, { text: 'SAHTE VEKALET', tone: 'red' }], badge: 'ÜCRETSİZ' },
  endAt: 'Ekrandaki videoda',
  brand: 'flat',
};

/* ── bu videoya özel çizimler ── */
const Deed: React.FC<{ style?: React.CSSProperties; s?: number }> = ({ style, s = 1 }) => (
  <div style={{ position: 'absolute', width: 340 * s, height: 440 * s, borderRadius: 14 * s, background: '#FFF6D8', border: `${6 * s}px solid #C9A24A`, boxShadow: '0 20px 50px rgba(15,23,42,0.2)', padding: 26 * s, ...style }}>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 44 * s, color: '#8A5A12', textAlign: 'center' }}>TAPU SENEDİ</div>
    <div style={{ margin: `${20 * s}px auto`, width: 90 * s, height: 90 * s, borderRadius: 99, border: `${6 * s}px solid #C9A24A` }} />
    {[0, 1, 2, 3].map((i) => <div key={i} style={{ marginTop: 16 * s, height: 10 * s, width: `${90 - i * 14}%`, borderRadius: 5, background: '#E4CF95' }} />)}
  </div>
);
const Padlock: React.FC<{ open?: number; s?: number; style?: React.CSSProperties }> = ({ open = 0, s = 1, style }) => (
  <div style={{ position: 'absolute', width: 200 * s, height: 260 * s, ...style }}>
    <div style={{ width: 140 * s, height: 120 * s, margin: '0 auto', border: `${26 * s}px solid ${C.gold}`, borderBottom: 'none', borderRadius: `${90 * s}px ${90 * s}px 0 0`, transform: `translateY(${-open * 50 * s}px)` }} />
    <div style={{ width: 200 * s, height: 150 * s, borderRadius: 24 * s, background: C.gold, display: 'grid', placeItems: 'center' }}><div style={{ width: 30 * s, height: 50 * s, borderRadius: 15 * s, background: '#B87900' }} /></div>
  </div>
);

/* ════════ GİRİŞ (1.3x) ════════ */
const Drawer: React.FC = () => { const { t } = useShot(); const o = r(t, 2, 10, 'cubicOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 560, top: 420, width: 800, height: 380, borderRadius: 20, background: '#8A5A12' }} />
    <div style={{ position: 'absolute', left: 620, top: 300 + o * 80, width: 680, height: 300, overflow: 'hidden' }}><Deed s={0.65} style={{ left: 230, top: 20, transform: 'rotate(-4deg)' }} /></div>
    <div style={{ position: 'absolute', left: 540, top: 560 + o * 120, width: 840, height: 200, borderRadius: 18, background: '#A8732A', boxShadow: '0 20px 40px rgba(15,23,42,0.25)' }}><div style={{ margin: '80px auto 0', width: 160, height: 30, borderRadius: 15, background: '#6E470E' }} /></div>
    <Sfx at={2} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const FakePOA: React.FC = () => { const { t } = useShot(); const g = Math.floor(t / 2) % 4 === 0 ? 8 : 0;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 660, top: 200, transform: `translateX(${g}px) scale(${0.6 + 0.4 * r(t, 0, 8, 'backOut')})` }}><Doc title="VEKALETNAME" style={{ position: 'relative', transform: 'scale(1.4)', transformOrigin: '0 0' }} /></div>
    <Stamp t={t} at={4} text="SAHTE" size={110} style={{ left: 700, top: 460 }} />
    <Sfx at={4} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const SoldSign: React.FC = () => { const { t } = useShot(); const s = r(t, 2, 10, 'backOut');
  return <AbsoluteFill>
    <House style={{ left: 300, top: 300 }} />
    <div style={{ position: 'absolute', left: 1000, top: 280, transformOrigin: '50% 0', transform: `rotate(${Math.sin(t / 3) * 6}deg) scale(${s})` }}>
      <div style={{ width: 520, padding: '30px 0', borderRadius: 18, background: C.red, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 90, color: '#fff' }}>SATILIYOR!</div>
      <div style={{ textAlign: 'center', marginTop: 10, fontFamily: F.u, fontWeight: 800, fontSize: 34, color: C.red }}>senin haberin olmadan</div>
    </div>
    <Sfx at={2} name="alert" volume={0.35} />
  </AbsoluteFill>; };
const OneMinute: React.FC = () => { const { t } = useShot(); const sweep = Math.min(1, t / 26);
  return <AbsoluteFill>
    <Win w={760} h={460} style={{ left: 200, top: 300 }}>
      <div style={{ margin: 30, padding: '16px 24px', borderRadius: 999, background: '#F6F7FB', display: 'flex', gap: 14, alignItems: 'center', fontFamily: F.m, fontSize: 30, color: C.fg }}><svg width="26" height="30" viewBox="0 0 26 30"><rect x="2" y="12" width="22" height="16" rx="4" fill={C.green} /><path d="M7 12 V8 A6 6 0 0 1 19 8 V12" fill="none" stroke={C.green} strokeWidth="4" /></svg>Web Tapu</div>
      <div style={{ margin: '0 30px', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.ink }}>Güvenlik kilidi</div>
    </Win>
    <svg width="380" height="380" viewBox="0 0 100 100" style={{ position: 'absolute', left: 1160, top: 320 }}><circle cx="50" cy="50" r="42" fill="#fff" stroke="#E3E7EF" strokeWidth="10" /><circle cx="50" cy="50" r="42" fill="none" stroke={C.teal} strokeWidth="10" strokeDasharray={`${264 * sweep} 264`} transform="rotate(-90 50 50)" /><text x="50" y="58" textAnchor="middle" fontFamily={F.d} fontWeight="900" fontSize="22" fill={C.fg}>1 DK</text></svg>
    <Sfx at={0} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const LockOn: React.FC = () => { const { t } = useShot(); const drop = r(t, 2, 8, 'backOut');
  return <AbsoluteFill>
    <House style={{ left: 700, top: 360 }} />
    <Padlock s={1.2} style={{ left: 840, top: 200 + (1 - drop) * -40, transform: `scale(${drop})` }} />
    <div style={{ position: 'absolute', left: 1300, top: 300, padding: '18px 34px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 70, color: '#fff', transform: `scale(${r(t, 6, 8, 'backOut')})` }}>0 TL</div>
    <Slam at={2} text="ÜCRETSİZ KİLİT" size={130} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={4} name="click" volume={0.45} />
  </AbsoluteFill>; };
const OpenShares: React.FC = () => { const { t, T } = useShot(); const h = T('hisseli'); const items = [['EV', true], ['ARSA', false], ['HİSSELİ', false], ['DÜKKAN', false]] as const;
  return <AbsoluteFill>
    {items.map(([l, locked], i) => <div key={l} style={{ position: 'absolute', left: 170 + i * 420, top: 380, width: 360, height: 360, borderRadius: 26, background: '#fff', boxShadow: t >= h && !locked ? `0 0 0 8px ${C.red}, 0 20px 50px rgba(229,48,61,0.3)` : '0 20px 50px rgba(15,23,42,0.14)', transform: `scale(${r(t, i * 1.5, 8, 'backOut')})` }}>
      <div style={{ position: 'relative', height: 240 }}>{locked ? <Padlock s={0.7} style={{ left: 110, top: 40 }} /> : <Padlock open={1} s={0.7} style={{ left: 110, top: 60, filter: 'grayscale(1)', opacity: 0.5 }} />}</div>
      <div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 50, color: locked ? C.green : C.red }}>{l}</div>
    </div>)}
    <Slam at={h} text="HİSSELİLER AÇIK" size={120} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={h} name="alert" volume={0.4} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const Address: React.FC = () => { const { t, T } = useShot(); const a = T('webtapu');
  return <AbsoluteFill>
    <Win w={1300} h={560} style={{ left: 310, top: 220 }}>
      <div style={{ margin: 40, padding: '24px 34px', borderRadius: 999, border: `4px solid ${C.blue}`, display: 'flex', gap: 20, alignItems: 'center', fontFamily: F.m, fontSize: 48, color: C.fg }}><svg width="34" height="40" viewBox="0 0 26 30"><rect x="2" y="12" width="22" height="16" rx="4" fill={C.green} /><path d="M7 12 V8 A6 6 0 0 1 19 8 V12" fill="none" stroke={C.green} strokeWidth="4" /></svg>{typed('webtapu.tkgm.gov.tr', t, a - 2, a + 16)}</div>
      {t >= a + 18 && <div style={{ margin: '0 40px', fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.ink, opacity: r(t, a + 18, 8) }}>Web Tapu</div>}
    </Win>
    <Label style={{ left: 310, top: 800 }} />
    <Sfx at={a} name="key" volume={0.3} />
  </AbsoluteFill>; };
const SafeMyth: React.FC = () => { const { t, T } = useShot(); const k = T('kasamda'); const o = T('oysa'); const kz = T('korumaz'); const slide = r(t, o, 18, 'cubicInOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 200, top: 280, width: 480, height: 520, borderRadius: 28, background: '#5E6A94' }}>
      <div style={{ position: 'absolute', inset: 30, borderRadius: 18, background: '#3A4470', overflow: 'hidden' }}>{t >= k && <Deed s={0.7} style={{ left: 90, top: 60 }} />}</div>
      <div style={{ position: 'absolute', right: -20, top: 220, width: 60, height: 60, borderRadius: 99, background: C.gold }} />
    </div>
    {t >= o && <><div style={{ position: 'absolute', left: 1500 - slide * 600, top: 300, transform: 'scale(0.8)', transformOrigin: '0 0' }}><Doc title="SAHTE VEKALET" style={{ position: 'relative' }} color="#FDE2E4" /></div><Building label="TAPU MÜDÜRLÜĞÜ" color="#2A3352" style={{ left: 1300, top: 380, transform: 'scale(0.75)', transformOrigin: '100% 100%' }} /></>}
    <Stamp t={t} at={kz} text="SENİ KORUMAZ" size={74} style={{ left: 300, top: 820 }} />
    <Sfx at={o} name="whoosh" volume={0.3} /><Sfx at={kz} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const SelectAll: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 300, top: 260, display: 'flex', flexDirection: 'column', gap: 26 }}>{['Ev', 'Dükkan', 'Arsa', 'Hisseli tapu'].map((l, i) => { const on = t >= 4 + i * 4; return <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 26, transform: `scale(${r(t, i * 2, 8, 'backOut')})`, transformOrigin: '0 50%' }}><div style={{ width: 90, height: 90, borderRadius: 18, border: `8px solid ${on ? C.teal : '#8A93AD'}`, background: on ? C.teal : '#fff', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 64, color: '#fff' }}>{on ? '✓' : ''}</div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.fg }}>{l}</div></div>; })}</div>
    <Slam at={2} text="TÜMÜNÜ SEÇ" size={110} color={C.hi} style={{ left: 1000, top: 420 }} />
    {[0, 1, 2, 3].map((i) => <Sfx key={i} at={4 + i * 4} name="click" volume={0.3} />)}
  </AbsoluteFill>; };
const Ledger: React.FC = () => { const { t, T } = useShot(); const a = T('anında'); const u = T('ücretsiz'); const open = r(t, 0, 12, 'cubicOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 360, top: 220, width: 1200, height: 620, perspective: 2000 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 600, height: 620, borderRadius: '20px 0 0 20px', background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', padding: 50, transformOrigin: '100% 50%', transform: `rotateY(${(1 - open) * 80}deg)` }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#8A5A12' }}>TAPU KÜTÜĞÜ</div>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ marginTop: 28, height: 14, width: `${90 - i * 10}%`, borderRadius: 7, background: '#E4CF95' }} />)}</div>
      <div style={{ position: 'absolute', left: 600, top: 0, width: 600, height: 620, borderRadius: '0 20px 20px 0', background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', padding: 50 }}><div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 32, color: C.dim }}>Beyanlar hanesi</div></div>
    </div>
    <Stamp t={t} at={a} text="İŞLEM YAPILMAZ" color={C.green} size={70} rot={-6} style={{ left: 1000, top: 440 }} />
    {t >= u && <div style={{ position: 'absolute', left: 1040, top: 660, padding: '14px 30px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 50, color: '#fff', transform: `scale(${r(t, u, 8, 'backOut')})` }}>ÜCRETSİZ</div>}
    <Sfx at={a} name="stamp" volume={0.45} /><Sfx at={u} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const PathCard: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const steps = ['Web Tapu', 'Beyan İşlemleri', 'İşlem Yapılmaz', 'SMS onay'];
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    {steps.map((s, i) => { const fold = r(t, k, 12, 'cubicInOut'); return <div key={s} style={{ position: 'absolute', left: 170 + i * 400 * (1 - fold) + fold * 420, top: 360 + fold * (i * 80), width: 340, padding: '24px 0', borderRadius: 18, textAlign: 'center', background: [C.blue, C.purple, C.edv, C.teal][i], fontFamily: F.d, fontWeight: 900, fontSize: 38, color: '#fff', transform: `scale(${r(t, i * 3, 8, 'backOut')})`, opacity: 1 - fold }}>{s}</div>; })}
    {t >= k + 8 && <div style={{ position: 'absolute', left: 520, top: 320, width: 880, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', transform: `scale(${r(t, k + 8, 10, 'backOut')})` }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>TAPU KİLİDİ KARTI</div>
      {['e-Devlet ile Web Tapu girişi', 'Beyan İşlemleri → İşlem Yapılmaz', 'Hisseliler dahil · SMS onay'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 36, opacity: r(t, k + 12 + i * 4, 6) }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
    </div>}
    <Sfx at={k} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const SellTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="KENDİN SATARSAN?" size={110} color={C.hi} style={{ left: 140, top: 170 }} />
    <House style={{ left: 160, top: 380, transform: 'scale(0.8)', transformOrigin: '0 0' }} />
    <Padlock s={0.8} style={{ left: 340, top: 340, transform: `rotate(${Math.sin(t / 6) * 6}deg)` }} />
    {t >= 12 && <div style={{ position: 'absolute', left: 1040, top: 330, width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', transform: `scale(${r(t, 12, 9, 'backOut')})` }}><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, color: C.hi }}><div style={{ fontSize: 80 }}>KİLİDİ</div><div style={{ fontSize: 80 }}>KALDIR</div></div></div>}
  </AbsoluteFill>; };
const WantSell: React.FC = () => { const { t, T } = useShot(); const s = T('satmak'); const k = T('kaldıracaksın');
  return <AbsoluteFill>
    <Person s={1.3} style={{ left: 220, top: 500 }} />
    <House style={{ left: 620, top: 340, transform: 'scale(0.9)', transformOrigin: '0 0' }} />
    <Padlock s={0.9} style={{ left: 780, top: 240 }} />
    {t >= s && <div style={{ position: 'absolute', left: 1180, top: 300, padding: '20px 40px', borderRadius: 16, background: C.blue, fontFamily: F.d, fontWeight: 900, fontSize: 70, color: '#fff', transform: `scale(${r(t, s, 8, 'backOut')})` }}>SATILIK</div>}
    <Slam at={k} text="KİLİT NASIL KALKAR?" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const Blocked: React.FC = () => { const { t, T } = useShot(); const n = T('noterden'); const ops = [['SATIŞ', T('satış')], ['DEVİR', T('devir')], ['İPOTEK', T('ipotek')]] as const; const hit = r(t, n + 4, 10, 'cubicIn'); const bounce = r(t, n + 14, 10, 'cubicOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 820, top: 240 }}><Shield s={1.4} style={{ position: 'relative' }} /></div>
    {t >= n && <div style={{ position: 'absolute', left: 170 + hit * 420 - bounce * 300, top: 300 + bounce * 120, transform: `rotate(${-bounce * 30}deg) scale(0.8)`, transformOrigin: '0 0' }}><Doc title="NOTER VEKALETİ" style={{ position: 'relative' }} /></div>}
    <div style={{ position: 'absolute', left: 1240, top: 260, display: 'flex', flexDirection: 'column', gap: 26 }}>{ops.map(([l, a]) => t < a ? null : <div key={l} style={{ display: 'flex', gap: 20, alignItems: 'center', transform: `scale(${r(t, a, 8, 'backOut')})`, transformOrigin: '0 50%' }}><div style={{ width: 80, height: 80, borderRadius: 99, background: C.red, display: 'grid', placeItems: 'center', color: '#fff', fontSize: 50, fontWeight: 900 }}>✕</div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.fg }}>{l}</div></div>)}</div>
    <Sfx at={n + 14} name="impact" volume={0.45} />{ops.map(([l, a]) => <Sfx key={l} at={a} name="pop" volume={0.25} />)}
  </AbsoluteFill>; };
const Unlock: React.FC = () => { const { t, T } = useShot(); const m = T('tapu müdürlüğüne'); const b = T('Beyan Kaldırma'); const d = T('dakikalar'); const open = r(t, d, 10, 'backOut');
  return <AbsoluteFill>
    {t >= m && <><Building label="TAPU MÜDÜRLÜĞÜ" color="#2A3352" style={{ left: 170, top: 200, transform: `scale(${0.75 * r(t, m, 8, 'backOut')})`, transformOrigin: '0 0' }} /><div style={{ position: 'absolute', left: 200, top: 540, transform: `scale(${0.6 * r(t, m + 4, 8, 'backOut')})`, transformOrigin: '0 0' }}><IdCard style={{ position: 'relative' }} /></div></>}
    <div style={{ position: 'absolute', left: 620, top: 300, fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.dim, opacity: t >= b ? 1 : 0 }}>YA DA</div>
    {t >= b && <Win w={620} h={300} style={{ left: 940, top: 200, transform: `scale(${r(t, b, 8, 'backOut')})`, transformOrigin: '0 0' }}><div style={{ height: 70, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 26px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>Web Tapu</div><div style={{ margin: 34, display: 'inline-block', padding: '18px 34px', borderRadius: 14, background: C.blue, fontFamily: F.u, fontWeight: 800, fontSize: 34, color: '#fff' }}>Beyan Kaldırma</div></Win>}
    {t >= d && <Padlock open={open} s={0.9} style={{ left: 1200, top: 560 }} />}
    <Slam at={d} text="DAKİKALAR İÇİNDE" size={90} color={C.green} style={{ left: 620, top: 820 }} />
    <Sfx at={d} name="click" volume={0.45} />
  </AbsoluteFill>; };
const Instant: React.FC = () => { const { t, T } = useShot(); const s = T('saniye'); const h = T('hiçbir vekaletle');
  return <AbsoluteFill>
    <Phone head="SMS" style={{ left: 170, top: 150, transform: 'scale(0.8)', transformOrigin: '0 0' }}>
      <div style={{ margin: 22, padding: 22, borderRadius: 16, background: '#F6F7FB', fontFamily: F.m, fontSize: 30, color: C.fg }}>Kod: ••••••</div>
    </Phone>
    {t >= s && <div style={{ position: 'absolute', left: 680, top: 280, fontFamily: F.d, fontWeight: 900, fontSize: 220, color: C.hi, transform: `scale(${r(t, s, 6, 'backOut')})` }}>0 SN</div>}
    {t >= s + 6 && <Stamp t={t} at={s + 6} text="RESMİ ŞERH" color={C.green} size={70} style={{ left: 720, top: 560 }} />}
    {t >= h && <div style={{ position: 'absolute', left: 1360, top: 240, transform: `scale(${r(t, h, 8, 'backOut')})` }}><Shield s={1.1} style={{ position: 'relative' }} /></div>}
    <Slam at={0} text="İŞLEM TAKVİMİ: ANLIK" size={90} color={C.hi} style={{ left: 680, top: 110 }} />
    <Sfx at={s + 6} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const k = T('kimlik'); const sr = T('şirket'); const v = T('vergi borcu'); const g = k >= 0 && t >= k && Math.floor(t / 2) % 3 === 0 ? 10 : 0;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 330, transform: `scale(${0.75 - r(t, k, 10) * 0.2})`, transformOrigin: '0 0' }}><House style={{ position: 'relative' }}><Mark ok s={100} style={{ left: 130, top: 60 }} /></House></div>
    {t >= k && <div style={{ position: 'absolute', left: 620, top: 320, transform: `translateX(${g}px) scale(${0.7 * r(t, k, 8, 'backOut')})`, transformOrigin: '0 0' }}><IdCard style={{ position: 'relative' }} /></div>}
    {t >= sr && <Building label="ŞİRKET" color={C.red} style={{ left: 1140, top: 280, transform: `scale(${0.8 * r(t, sr, 8, 'backOut')})`, transformOrigin: '50% 100%' }} />}
    <Stamp t={t} at={v} text="SAHTE · VERGİ BORCU" size={56} style={{ left: 900, top: 720 }} />
    <Slam at={k} text="SIRADA: ŞİRKET KİLİDİ" size={86} color={C.hi} style={{ left: 170, top: 110 }} />
    <Sfx at={k} name="alert" volume={0.3} /><Sfx at={v} name="stamp" volume={0.4} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş (her vurguda yeni çekim) ──
  { at: 'Tapu senedin', C: Drawer, sfx: 'impact', host: [{ g: 'point', e: 'normal' }] },
  { at: 'sahte bir', C: FakePOA, shake: true, host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'satış işlemi', C: SoldSign, sfx: 'riser', host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'Web Tapu üzerinden', C: OneMinute, sfx: 'whoosh', host: [{ g: 'explain', e: 'mutlu' }] },
  { at: 'ücretsiz güvenlik', C: LockOn, flash: true, host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'ama çoğu', C: OpenShares, uses: ['hisseli'], host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }] },
  // ── giriş ──
  chapter('İlk kural', { kicker: 'İlk kural', title: 'Web Tapu portalına giriş yap', titleAt: 'Web Tapu' }),
  { at: 'Tarayıcından', C: Address, uses: ['webtapu'], host: [{ g: 'point' }] },
  login('Ana ekranda', { id: 'T.C.', pass: 'şifrenle', submit: 'oturum' }),
  // ── menü ──
  chapter('İkinci kritik', { kicker: 'İkinci kritik nokta', title: 'Beyan İşlemleri menüsünü bul', titleAt: 'Beyan' }),
  table('Açılan panelin', {
    brand: 'Web Tapu', title: 'Menü', columns: ['Menü', 'Alt seçenek'], widths: [45, 55],
    rows: [
      { cells: ['Beyan İşlemleri', '—'], at: 'Beyan' },
      { cells: ['Beyan İşlemleri', { pill: 'İşlem Yapılmaz Beyan Tesisi', tone: 'info' }], at: 'İşlem Yapılmaz' },
    ],
    focus: { row: 1, at: 'sekmesine' },
  }),
  { at: 'Çoğu mülk sahibi', C: SafeMyth, uses: ['kasamda', 'oysa', 'korumaz'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'korumaz', g: 'stop', e: 'ciddi' }] },
  { at: 'Şimdi koruma', C: SelectAll, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  // ── seçim ──
  chapter('Üçüncü hamle', { kicker: 'Üçüncü hamle', title: 'Koruma altına alacağın taşınmazları seç', titleAt: 'taşınmazları' }),
  table('Karşına Türkiye', {
    brand: 'Web Tapu', title: 'Adıma Kayıtlı Taşınmazlar', columns: ['Seç', 'Tür', 'İl / İlçe', 'Pay'], widths: [12, 28, 34, 26],
    rows: [
      { cells: ['☐', 'Ev', '••• / •••', 'Tam'], at: 'ev' },
      { cells: ['☐', 'Dükkan', '••• / •••', 'Tam'], at: 'dükkan' },
      { cells: ['☐', 'Arsa', '••• / •••', { pill: 'Hisseli', tone: 'warn' }], at: 'hisseli' },
    ],
    cols: [{ col: 0, at: 'kutucuğu' }], focus: { row: 2, at: 'her biri' }, slam: { text: 'HER BİRİNİ SEÇ → BEYAN KOY', at: 'Beyan Koy' },
  }),
  ask('Senin veya ailende', { question: 'Ailende tapu güvenlik kilidini daha önce açan var mı? İlk kez mi duyuyorsun?', hintAt: 'aşağıya' }),
  // ── SMS ──
  chapter('Dördüncü detay', { kicker: 'Dördüncü detay', title: 'SMS doğrulamasıyla kilidi mühürle', titleAt: 'SMS' }),
  form('e-Devlet sisteminde', {
    brand: 'Web Tapu', title: 'SMS Doğrulama',
    fields: [{ label: 'Tek kullanımlık kod', value: '•  •  •  •  •  •', at: 'kodunu' }],
    save: { label: 'Onayla', at: 'Onayla' }, success: 'İşlem Yapılmaz Beyanı işlendi',
  }),
  { at: 'Tapu kütüğüne', C: Ledger, uses: ['anında', 'ücretsiz'], host: [{ g: 'celebrate', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: PathCard, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Menü yolunu', {
    title: 'WEB TAPU KİLİDİ KARTI',
    items: [
      { text: 'webtapu.tkgm.gov.tr · e-Devlet ile giriş', at: 'Menü' },
      { text: 'Beyan İşlemleri', at: 'yolunu' },
      { text: 'İşlem Yapılmaz Beyan Tesisi', at: 'Web Tapu' },
      { text: 'Hisseliler dahil hepsini seç', at: 'güvenlik' },
      { text: 'SMS kodu → Onayla', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'KİLİDİ KALDIRMAK',
  }),
  midCta('Haklarını tek tek', { at: 'abone', next: 'KİLİDİ KALDIRMAK', Teaser: SellTeaser }),
  { at: 'Peki bu kilit', C: WantSell, uses: ['satmak', 'kaldıracaksın'], host: [{ g: 'think', e: 'suphe' }] },
  // ── kilidin çalışması ──
  chapter('Son hamle', { kicker: 'Son hamle', title: 'Kilit nasıl çalışır, nasıl kaldırılır', titleAt: 'kilidin' }),
  { at: 'Kilit aktifken', C: Blocked, uses: ['noterden', 'satış', 'devir', 'ipotek'], host: [{ g: 'explain' }, { at: 'ipotek', g: 'slam', e: 'ciddi' }] },
  { at: 'İleride mülkünü', C: Unlock, uses: ['tapu müdürlüğüne', 'Beyan Kaldırma', 'dakikalar'], host: [{ g: 'explain' }, { at: 'dakikalar', g: 'thumbs', e: 'mutlu' }] },
  { at: 'İşlem takvimi', C: Instant, uses: ['saniye', 'hiçbir vekaletle'], host: [{ g: 'point', e: 'mutlu' }] },
  { at: 'Tapulu mülkünü', C: Bridge, uses: ['kimlik', 'şirket', 'vergi borcu'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'kimlik', g: 'point', e: 'saskin' }] },
];
