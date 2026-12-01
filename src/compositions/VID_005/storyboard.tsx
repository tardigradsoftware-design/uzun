/** VID_005 · İnternet/hat cayma bedeli ödemeden fesih — videoya özel çekimler; her çekim seslendirmedeki ifadeyle başlar. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, Center, CoinFlow, Doc, F, House, Mark, Person, Phone, Pop, Sfx, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta, search, table, typed } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_005',
  title: 'İnternet Cayma Bedeli Ödemeden İptal Nasıl Edilir? e-Devlet Abonelik Fesih Rehberi',
  category: 'Tüketici · Abonelik',
  speed: { hookEnd: 'cihaz faturası kesiliyor', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'İNTERNET / HAT', lines: [{ text: 'CAYMA BEDELİ' }, { text: 'ÖDEME', tone: 'red' }, { text: 'e-DEVLET FESİH', tone: 'gold' }], badge: '24 SAAT' },
  endAt: 'Ekrandaki videoda',
  brand: 'flat',
};

/* ── bu videoya özel çizimler ── */
const Router: React.FC<{ t: number; s?: number; dead?: boolean; style?: React.CSSProperties }> = ({ t, s = 1, dead, style }) => (
  <svg width={420 * s} height={280 * s} viewBox="0 0 420 280" style={{ position: 'absolute', ...style }}>
    <rect x="70" y="0" width="16" height="120" rx="8" fill="#2A3352" transform="rotate(-12 78 120)" />
    <rect x="334" y="0" width="16" height="120" rx="8" fill="#2A3352" transform="rotate(12 342 120)" />
    <rect x="20" y="110" width="380" height="150" rx="28" fill="#FFFFFF" stroke="#2A3352" strokeWidth="10" />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={110 + i * 50} cy="185" r="13" fill={dead ? (i === 0 ? C.red : '#C9CFDF') : Math.floor(t / 3 + i) % 3 ? C.teal : '#9FE3D4'} />)}
  </svg>
);
const Wifi: React.FC<{ s?: number; color?: string; cut?: boolean; style?: React.CSSProperties }> = ({ s = 1, color = C.teal, cut, style }) => (
  <svg width={200 * s} height={170 * s} viewBox="0 0 200 170" style={{ position: 'absolute', ...style }}>
    {[70, 46, 22].map((rr, i) => <path key={i} d={`M${100 - rr * 1.3} ${140 - rr * 0.95} A${rr * 1.6} ${rr * 1.6} 0 0 1 ${100 + rr * 1.3} ${140 - rr * 0.95}`} fill="none" stroke={color} strokeWidth="16" strokeLinecap="round" />)}
    <circle cx="100" cy="148" r="12" fill={color} />
    {cut && <path d="M24 20 L176 160" stroke={C.red} strokeWidth="18" strokeLinecap="round" />}
  </svg>
);
const Gauge: React.FC<{ v: number; s?: number; label: string; promise?: string }> = ({ v, s = 1, label, promise }) => (
  <svg width={380 * s} height={250 * s} viewBox="0 0 380 250">
    <path d="M40 210 A150 150 0 0 1 340 210" fill="none" stroke="#D5DBE7" strokeWidth="28" strokeLinecap="round" />
    <path d="M40 210 A150 150 0 0 1 120 77" fill="none" stroke={C.red} strokeWidth="28" strokeLinecap="round" />
    <path d="M260 77 A150 150 0 0 1 340 210" fill="none" stroke={C.teal} strokeWidth="28" strokeLinecap="round" />
    <line x1="190" y1="210" x2="190" y2="80" stroke="#2A3352" strokeWidth="12" strokeLinecap="round" transform={`rotate(${-90 + v * 180} 190 210)`} />
    <circle cx="190" cy="210" r="20" fill="#2A3352" />
    <text x="190" y="248" textAnchor="middle" fontFamily={F.d} fontWeight="900" fontSize="34" fill={C.fg}>{label}</text>
    {promise && <text x="340" y="40" textAnchor="end" fontFamily={F.u} fontWeight="800" fontSize="24" fill={C.dim}>{promise}</text>}
  </svg>
);
const Stamp: React.FC<{ t: number; at: number; text: string; color?: string; size?: number; rot?: number; style?: React.CSSProperties }> = ({ t, at, text, color = C.red, size = 80, rot = -8, style }) => t < at ? null : (
  <div style={{ position: 'absolute', border: `${size * 0.14}px solid ${color}`, borderRadius: size * 0.18, padding: `${size * 0.06}px ${size * 0.3}px`, fontFamily: F.d, fontWeight: 900, fontSize: size, color, background: 'rgba(255,255,255,0.92)', whiteSpace: 'nowrap', transform: `rotate(${rot}deg) scale(${1.5 - 0.5 * r(t, at, 5, 'cubicOut')})`, opacity: r(t, at, 3), ...style }}>{text}</div>
);
const Bill: React.FC<{ t: number; lines: [string, string, boolean?][]; total: string; style?: React.CSSProperties; strike?: number; w?: number }> = ({ lines, total, style, strike = -1, w = 560 }) => (
  <div style={{ position: 'absolute', width: w, borderRadius: 18, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', padding: '34px 40px', ...style }}>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.ink }}>FATURA</div>
    <div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 20, color: C.dim }}>Örnek Operatör · temsilî</div>
    {lines.map(([a, b, hot], i) => <div key={a} style={{ position: 'relative', marginTop: 20, padding: '10px 14px', borderRadius: 10, background: hot ? '#FDE2E4' : 'transparent', display: 'flex', justifyContent: 'space-between', fontFamily: F.u, fontWeight: 800, fontSize: 32, color: hot ? C.red : C.fg }}>
      <span>{a}</span><span>{b}</span>
      {hot && strike >= 0 && <div style={{ position: 'absolute', left: 8, top: '50%', height: 8, width: `${strike * 96}%`, borderRadius: 4, background: C.green }} />}
    </div>)}
    <div style={{ marginTop: 26, paddingTop: 20, borderTop: '4px dashed #C9CFDF', display: 'flex', justifyContent: 'space-between', fontFamily: F.d, fontWeight: 900, fontSize: 50, color: C.ink }}><span>TOPLAM</span><span>{total}</span></div>
  </div>
);
const tl = (n: number) => `${n.toLocaleString('tr-TR')} TL`;

/* ════════ GİRİŞ (1.3x) ════════ */
const CancelTap: React.FC = () => { const { t, T } = useShot(); const k = T('kapatmak'); const tap = k + 4;
  return <AbsoluteFill>
    <Router t={t} s={1.3} dead={t >= tap + 4} style={{ left: 170, top: 400 }} />
    <Phone head="Operatör" style={{ left: 1100, top: 150, transform: 'scale(0.9)', transformOrigin: '0 0' }}>
      <div style={{ padding: 30, fontFamily: F.u, fontWeight: 700, fontSize: 28, color: C.dim }}>Aboneliğim</div>
      <div style={{ margin: '20px 30px', padding: '26px 0', borderRadius: 18, textAlign: 'center', background: C.red, fontFamily: F.u, fontWeight: 900, fontSize: 30, color: '#fff', transform: `scale(${t >= tap && t < tap + 4 ? 0.9 : 1})` }}>ABONELİĞİ İPTAL ET</div>
    </Phone>
    {t >= k && t < tap + 8 && <div style={{ position: 'absolute', left: 1300, top: 520 - r(t, k, 4) * 80, width: 70, height: 70, borderRadius: 99, background: 'rgba(15,23,42,0.25)', border: '6px solid #fff', transform: `scale(${t >= tap ? 0.7 : 1})` }} />}
    <Slam at={k} text="İPTAL ETMEK İSTEDİN" size={110} color={C.fg} style={{ left: 170, top: 110 }} />
    <Sfx at={tap} name="click" volume={0.4} />
  </AbsoluteFill>; };
const PenaltyBill: React.FC = () => { const { t } = useShot(); const drop = r(t, 0, 8, 'backOut'); const n = Math.round(4850 * r(t, 4, 16, 'cubicOut'));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 1020, top: 160, transform: `scale(${0.4 + 0.6 * drop}) rotate(${4 - drop * 4}deg)`, transformOrigin: '50% 50%' }}>
      <div style={{ width: 640, padding: '40px 46px', borderRadius: 20, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.22)' }}>
        <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.dim }}>ERKEN İPTAL</div>
        <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.ink }}>CAYMA BEDELİ</div>
        <div style={{ marginTop: 30, fontFamily: F.d, fontWeight: 900, fontSize: 130, color: C.red, letterSpacing: '-0.03em' }}>{tl(n)}</div>
        <div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 22, color: C.dim, textAlign: 'right' }}>temsilî</div>
      </div>
    </div>
    <svg width="1920" height="1080" style={{ position: 'absolute' }}>{Array.from({ length: 9 }, (_, i) => { const p = r(t, 8 + i * 0.6, 6); return <ellipse key={i} cx={80 + i * 110} cy={760 + Math.sin(i) * 20} rx={60} ry={30} fill="none" stroke="#8A93AD" strokeWidth="16" opacity={p} transform={`rotate(${i % 2 ? 20 : -20} ${80 + i * 110} 760)`} />; })}</svg>
    <Slam at={2} text="BİNLERCE LİRA" size={130} color={C.red} style={{ left: 120, top: 300 }} rot={-3} />
    <Sfx at={0} name="paper" volume={0.3} /><Sfx at={4} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const StopSign: React.FC = () => { const { t } = useShot(); const p = r(t, 2, 8, 'backOut');
  return <AbsoluteFill>
    <Center><div style={{ transform: `scale(${0.4 + 0.6 * p}) rotate(${(1 - p) * -90}deg)` }}>
      <svg width="560" height="560" viewBox="0 0 100 100"><polygon points="30,2 70,2 98,30 98,70 70,98 30,98 2,70 2,30" fill={C.red} stroke="#fff" strokeWidth="4" /><text x="50" y="62" textAnchor="middle" fontFamily={F.d} fontWeight="900" fontSize="32" fill="#fff">DUR</text></svg>
    </div></Center>
    <Sfx at={2} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const LawBook: React.FC = () => { const { t, T } = useShot(); const drop = r(t, 0, 7, 'cubicIn'); const g = T('Tüketici');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 660, top: 200, transform: `scale(${0.4 + 0.6 * drop})`, width: 600, height: 720, borderRadius: 24, background: C.edv, boxShadow: `0 30px 80px rgba(15,23,42,0.25)${t >= g ? `, 0 0 0 ${10 * r(t, g, 8)}px ${C.gold}` : ''}`, padding: 50 }}>
      <div style={{ position: 'absolute', left: 30, top: 0, bottom: 0, width: 16, background: 'rgba(0,0,0,0.18)' }} />
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 200, color: '#fff', letterSpacing: '-0.04em', marginTop: 90, textAlign: 'center' }}>6502</div>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 52, color: '#fff', textAlign: 'center', opacity: r(t, g, 6) }}>TÜKETİCİ KANUNU</div>
    </div>
    <Sfx at={7} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const HoldLine: React.FC = () => { const { t, T } = useShot(); const d = T('tek dakika'); const sec = Math.min(2832, Math.floor(t * 40)); const mm = String(Math.floor(sec / 60)).padStart(2, '0'), ss = String(sec % 60).padStart(2, '0');
  return <AbsoluteFill>
    <svg width="360" height="360" viewBox="0 0 100 100" style={{ position: 'absolute', left: 300, top: 300 }}><path d="M14 58 V48 A36 36 0 0 1 86 48 V58" fill="none" stroke="#2A3352" strokeWidth="8" /><rect x="6" y="52" width="18" height="30" rx="6" fill="#2A3352" /><rect x="76" y="52" width="18" height="30" rx="6" fill="#2A3352" /><path d="M85 80 Q80 94 58 94" fill="none" stroke="#2A3352" strokeWidth="5" /></svg>
    {[0, 1, 2].map((i) => { const y = ((t * 4 + i * 40) % 120); return <div key={i} style={{ position: 'absolute', left: 700 + i * 60, top: 380 - y, fontSize: 70, color: C.purple, opacity: 1 - y / 120 }}>♪</div>; })}
    <div style={{ position: 'absolute', left: 900, top: 380, padding: '20px 40px', borderRadius: 24, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.16)', fontFamily: F.m, fontWeight: 700, fontSize: 130, color: C.fg }}>{mm}:{ss}</div>
    {t >= d && <svg width="760" height="260" style={{ position: 'absolute', left: 880, top: 340 }}><path d={`M20 230 L${20 + 720 * r(t, d, 6)} ${230 - 200 * r(t, d, 6)}`} stroke={C.red} strokeWidth="22" strokeLinecap="round" /></svg>}
    <Slam at={d} text="TEK DAKİKA BİLE YOK" size={100} color={C.red} style={{ left: 170, top: 110 }} />
    <Sfx at={d} name="impact" volume={0.35} />
  </AbsoluteFill>; };
const ExitDoor: React.FC = () => { const { t, T } = useShot(); const walk = r(t, 6, 22, 'cubicInOut'); const y = T('resmi');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 1100, top: 200, width: 460, height: 640, borderRadius: '20px 20px 0 0', background: '#FFF6D8', border: '14px solid #2A3352', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 432, height: 626, background: C.green, transformOrigin: '0 50%', transform: `perspective(900px) rotateY(${-r(t, 2, 10) * 70}deg)` }} />
    </div>
    <div style={{ position: 'absolute', left: 1180, top: 110, padding: '10px 34px', borderRadius: 12, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 56, color: '#fff' }}>ÇIKIŞ →</div>
    <Person s={1.6} color="#2A3352" style={{ left: 520 + walk * 760, top: 500, opacity: 1 - r(t, 24, 6) }} />
    {[0, 1, 2, 3].map((i) => { const f = r(t, 4, 14, 'cubicOut'); return <div key={i} style={{ position: 'absolute', left: 560 + i * 40 - f * (120 - i * 80), top: 560 + f * (i % 2 ? -160 : 180), width: 56, height: 30, borderRadius: 99, border: '10px solid #8A93AD', transform: `rotate(${f * 200 * (i % 2 ? 1 : -1)}deg)`, opacity: 1 - f * 0.6 }} />; })}
    <Slam at={1} text="CEZASIZ ÇIKIŞ" size={130} color={C.green} style={{ left: 170, top: 100 }} />
    {t >= y && <div style={{ position: 'absolute', left: 170, top: 880, height: 18, width: 1380 * r(t, y, 14), borderRadius: 9, background: `repeating-linear-gradient(90deg, ${C.green} 0 60px, transparent 60px 90px)` }} />}
    <Sfx at={4} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const ModemTrap: React.FC = () => { const { t, T } = useShot(); const snap = T('tuzağını'); const c = r(t, snap, 4, 'cubicIn');
  return <AbsoluteFill>
    <svg width="1000" height="420" viewBox="0 0 1000 420" style={{ position: 'absolute', left: 460, top: 520 }}>
      <ellipse cx="500" cy="300" rx="380" ry="60" fill="#C9CFDF" />
      <g transform={`rotate(${-70 * (1 - c)} 500 300)`}><path d="M500 300 L140 300 Q160 200 220 200 L500 300 Z" fill="#8A93AD" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${200 + i * 60} 300 l26 -50 l26 50 Z`} fill="#5E6A94" />)}</g>
      <g transform={`rotate(${70 * (1 - c)} 500 300)`}><path d="M500 300 L860 300 Q840 200 780 200 L500 300 Z" fill="#8A93AD" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${540 + i * 60} 300 l26 -50 l26 50 Z`} fill="#5E6A94" />)}</g>
    </svg>
    <Router t={t} s={1.1} style={{ left: 730, top: 300 + c * 40 }} />
    <Slam at={snap} text="MODEM TUZAĞI" size={140} color={C.red} style={{ left: 170, top: 110 }} />
    <Sfx at={snap} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const MonthsLater: React.FC = () => { const { t, T } = useShot(); const c = T('cihaz'); const months = ['OCAK', 'ŞUBAT', 'MART', 'NİSAN', 'MAYIS', 'HAZİRAN']; const m = Math.min(months.length - 1, Math.floor(t / 3));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 200, top: 300, width: 420, height: 440, borderRadius: 28, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.2)', overflow: 'hidden' }}>
      <div style={{ height: 120, background: C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: '#fff' }}>{months[m]}</div>
      <div style={{ display: 'grid', placeItems: 'center', height: 320, fontFamily: F.d, fontWeight: 900, fontSize: 150, color: C.ink }}>+{m + 1} AY</div>
    </div>
    {t >= c && <div style={{ position: 'absolute', left: 820, top: 220, transform: `rotate(${-6 + 6 * r(t, c, 8)}deg) scale(${1.3 - 0.3 * r(t, c, 6, 'cubicOut')})`, transformOrigin: '50% 50%' }}><Bill t={t} lines={[['Modem bedeli', '•••• TL', true], ['Gecikme', '•• TL']]} total="temsilî" /></div>}
    <Stamp t={t} at={c + 4} text="CİHAZ FATURASI" size={64} style={{ left: 860, top: 640 }} />
    <Slam at={0} text="AYLAR SONRA" size={120} color={C.red} style={{ left: 170, top: 110 }} />
    <Sfx at={c} name="impact" volume={0.4} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const Reason: React.FC<{ n: number; t: number }> = ({ n, t }) => <div style={{ position: 'absolute', left: 170, top: 100, display: 'flex', gap: 18, alignItems: 'center' }}>
  {[1, 2, 3].map((i) => <div key={i} style={{ width: 90, height: 90, borderRadius: 99, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 52, background: i === n ? C.hi : i < n ? C.teal : C.panel2, color: i <= n ? '#fff' : C.dim, transform: `scale(${i === n ? 0.7 + 0.3 * r(t, 0, 8, 'backOut') : 1})` }}>{i < n ? '✓' : i}</div>)}
  <div style={{ marginLeft: 20, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.fg }}>YASAL GEREKÇE</div>
</div>;
const Contract12: React.FC = () => { const { t, T } = useShot(); const a = T('12'); const fill = Math.min(24, Math.floor(r(t, 2, 40, 'linear') * 24) + 1);
  return <AbsoluteFill>
    <Reason n={1} t={t} />
    <Doc title="TAAHHÜT SÖZLEŞMESİ" style={{ left: 170, top: 300 }} />
    <div style={{ position: 'absolute', left: 620, top: 420, width: 1100, display: 'flex', gap: 8 }}>{Array.from({ length: 24 }, (_, i) => <div key={i} style={{ flex: 1, height: 120, borderRadius: 8, background: i < fill ? (i < 12 ? C.blue : C.teal) : C.panel2 }} />)}</div>
    <div style={{ position: 'absolute', left: 620 + 1100 / 2 - 4, top: 390, width: 8, height: 180, background: C.ink }} />
    <div style={{ position: 'absolute', left: 620 + 1100 / 2 - 60, top: 580, fontFamily: F.d, fontWeight: 900, fontSize: 50, color: C.ink }}>12. AY</div>
    {t >= a && <Pop at={a} style={{ left: 900, top: 660 }}><div style={{ padding: '18px 34px', borderRadius: 18, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 58, color: '#fff' }}>12 AYDAN UZUN ✓</div></Pop>}
  </AbsoluteFill>; };
const MoveNoSignal: React.FC = () => { const { t, T } = useShot(); const m = T('taşınıyorsan'); const drive = r(t, 2, 26, 'cubicInOut');
  return <AbsoluteFill>
    <Reason n={2} t={t} />
    <House style={{ left: 120, top: 340, transform: 'scale(0.7)', transformOrigin: '0 0' }}><Wifi s={0.8} style={{ left: 100, top: 40 }} /></House>
    <House style={{ left: 1300, top: 340, transform: 'scale(0.7)', transformOrigin: '0 0' }}>{t >= m && <Wifi s={0.8} color="#9AA6C0" cut style={{ left: 100, top: 40, opacity: r(t, m, 5) }} />}</House>
    <div style={{ position: 'absolute', left: 140, top: 720, width: 1640, height: 14, borderRadius: 7, background: '#C9CFDF' }} />
    <svg width="260" height="150" viewBox="0 0 260 150" style={{ position: 'absolute', left: 420 + drive * 760, top: 590 }}><rect x="0" y="10" width="170" height="100" rx="12" fill={C.gold} /><path d="M170 40 H220 L255 75 V110 H170 Z" fill="#2A3352" /><circle cx="50" cy="120" r="24" fill="#2A3352" /><circle cx="200" cy="120" r="24" fill="#2A3352" /></svg>
    {t >= m && <Pop at={m} style={{ left: 1240, top: 780 }}><div style={{ padding: '12px 26px', borderRadius: 14, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 42, color: '#fff' }}>ALTYAPI YOK</div></Pop>}
    <Sfx at={2} name="whoosh" volume={0.25} />
  </AbsoluteFill>; };
const SpeedDrop: React.FC = () => { const { t, T } = useShot(); const k = T('kopma'); const a = T('ayıbı'); const drop = r(t, 6, 14, 'cubicOut'); const jit = t >= k ? Math.sin(t * 1.7) * 0.04 : 0; const v = 0.92 - drop * 0.82 + jit;
  return <AbsoluteFill>
    <Reason n={3} t={t} />
    <div style={{ position: 'absolute', left: 200, top: 300 }}><Gauge v={v} s={1.6} label={`${Math.max(3, Math.round(v * 100))} Mbps`} promise="Vaat: 100 Mbps" /></div>
    <Wifi s={1.3} color={t >= k && Math.floor(t / 3) % 2 ? '#C9CFDF' : C.teal} style={{ left: 1100, top: 320 }} />
    {t >= k && <Pop at={k} style={{ left: 1040, top: 580 }}><div style={{ padding: '12px 26px', borderRadius: 14, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 46, color: C.red }}>SÜREKLİ KOPMA</div></Pop>}
    <Stamp t={t} at={a} text="HİZMET AYIBI" size={84} style={{ left: 980, top: 720 }} />
    <Sfx at={6} name="riser" volume={0.2} /><Sfx at={a} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const ZeroPenalty: React.FC = () => { const { t } = useShot(); const n = Math.round(4850 * (1 - r(t, 6, 16, 'cubicInOut')));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 320, display: 'flex', gap: 30 }}>{['12+ AY', 'ALTYAPI YOK', 'HİZMET AYIBI'].map((x, i) => <div key={x} style={{ padding: '16px 28px', borderRadius: 16, background: [C.blue, C.purple, C.red][i], fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff', transform: `scale(${r(t, i * 2, 8, 'backOut')})` }}>{x}</div>)}</div>
    <div style={{ position: 'absolute', left: 170, top: 470, fontFamily: F.u, fontWeight: 800, fontSize: 36, color: C.dim }}>Cayma bedeli</div>
    <div style={{ position: 'absolute', left: 170, top: 520, fontFamily: F.d, fontWeight: 900, fontSize: 220, letterSpacing: '-0.04em', color: n === 0 ? C.green : C.red }}>{tl(n)}</div>
    <Slam at={2} text="TEK KURUŞ ÖDEMEDEN" size={110} color={C.green} style={{ left: 170, top: 110 }} />
    <Sfx at={22} name="success" volume={0.3} />
  </AbsoluteFill>; };
const VerbalVanish: React.FC = () => { const { t, T } = useShot(); const g = T('geçersizdir'); const said = ['“İnternetim kopuyor!”', '“Defalarca aradım!”', '“Hız çok düşük!”', '“İptal istiyorum!”'];
  return <AbsoluteFill>
    <Person s={1.4} style={{ left: 200, top: 560 }} />
    {said.map((s, i) => { const a = i * 3; const up = r(t, a, 30, 'linear'); return t < a ? null : <div key={s} style={{ position: 'absolute', left: 420 + (i % 2) * 380, top: 460 - up * 300 - i * 30, padding: '20px 32px', borderRadius: 30, background: '#fff', boxShadow: '0 16px 40px rgba(15,23,42,0.14)', fontFamily: F.u, fontWeight: 800, fontSize: 40, color: C.fg, opacity: Math.max(0, 1 - up * 1.1), filter: `blur(${up * 6}px)` }}>{s}</div>; })}
    <Stamp t={t} at={g} text="SÖZLÜ = GEÇERSİZ" size={80} style={{ left: 700, top: 560 }} />
    <Sfx at={g} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const ResidenceProof: React.FC = () => { const { t, T } = useShot(); const i = T('indir'); const a = T('altyapı'); const g = T('görüntüsünü'); const dl = r(t, i - 4, 14, 'cubicInOut');
  return <AbsoluteFill>
    <Win w={820} h={520} style={{ left: 120, top: 200 }}>
      <div style={{ height: 76, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>e-Devlet · Yerleşim Yeri Belgesi</div>
      <div style={{ margin: 36, fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.fg }}>Belge oluşturuluyor…</div>
      <div style={{ margin: '0 36px', height: 26, borderRadius: 13, background: '#E3E7EF', overflow: 'hidden' }}><div style={{ height: '100%', width: `${dl * 100}%`, background: C.teal }} /></div>
      {dl >= 1 && <div style={{ margin: 36, display: 'inline-flex', gap: 16, alignItems: 'center', padding: '14px 24px', borderRadius: 14, background: '#E5ECFF', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#2846A8' }}>PDF indirildi ✓</div>}
    </Win>
    <div style={{ position: 'absolute', left: 120, top: 740, fontFamily: F.u, fontWeight: 700, fontSize: 22, letterSpacing: '0.08em', color: C.dim }}>TEMSİLİ EĞİTİM EKRANI · HUKUK NOTU</div>
    {t >= a && <Phone head="Operatör" style={{ left: 1080, top: 150, transform: `scale(${0.85 * r(t, a, 8, 'backOut')})`, transformOrigin: '50% 0' }}>
      <div style={{ padding: 26, fontFamily: F.u, fontWeight: 700, fontSize: 26, color: C.dim }}>Altyapı sorgulama</div>
      <div style={{ margin: '0 22px', padding: 22, borderRadius: 16, background: '#F6F7FB', fontFamily: F.m, fontSize: 24, color: C.fg }}>Yeni adres: ••••</div>
      <div style={{ margin: 22, padding: 22, borderRadius: 16, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.red }}>Bu adreste hizmet verilemiyor ✕</div>
    </Phone>}
    {t >= g && t < g + 6 && <AbsoluteFill style={{ background: '#fff', opacity: 1 - r(t, g, 6) }} />}
    {t >= g && <Mark ok s={120} style={{ left: 1420, top: 120, transform: `scale(${r(t, g, 8, 'backOut')})` }} />}
    <Sfx at={i} name="pop" volume={0.3} /><Sfx at={g} name="click" volume={0.45} />
  </AbsoluteFill>; };
const SpeedEvidence: React.FC = () => { const { t, T } = useShot(); const days = [T('farklı'), T('üç kez'), T('tarihli')]; const a = T('arıza'); const k = T('klasörde'); const fly = r(t, k, 14, 'cubicInOut');
  return <AbsoluteFill>
    {days.map((d, i) => t < d ? null : <div key={i} style={{ position: 'absolute', left: 150 + i * 430 + fly * (1360 - 150 - i * 430), top: 200 + fly * 260, width: 380, padding: 24, borderRadius: 22, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', transform: `scale(${r(t, d, 8, 'backOut') * (1 - fly * 0.6)})`, opacity: 1 - fly * 0.8 }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 36, color: C.ink }}>{['PAZARTESİ', 'ÇARŞAMBA', 'CUMARTESİ'][i]}</div>
      <div style={{ fontFamily: F.m, fontSize: 20, color: C.dim }}>••.••.2025 · 21:{10 + i * 7}</div>
      <Gauge v={0.12 + i * 0.03} s={0.85} label={`${8 + i * 2} Mbps`} />
    </div>)}
    {t >= a && ['ARIZA #•••41', 'ARIZA #•••87'].map((x, i) => <div key={x} style={{ position: 'absolute', left: 300 + i * 420 + fly * (1060 - i * 420), top: 640 + fly * -40, padding: '14px 26px', borderRadius: 14, background: C.edv, fontFamily: F.m, fontWeight: 700, fontSize: 34, color: '#fff', transform: `scale(${r(t, a + i * 3, 8, 'backOut') * (1 - fly * 0.6)})`, opacity: 1 - fly * 0.8 }}>{x}</div>)}
    <div style={{ position: 'absolute', left: 1360, top: 520, width: 380, height: 300, borderRadius: 24, background: C.gold, transform: `scale(${t >= k - 6 ? r(t, k - 6, 8, 'backOut') : 0})` }}><div style={{ position: 'absolute', left: 24, top: -36, width: 160, height: 50, borderRadius: '14px 14px 0 0', background: '#E5A800' }} /><div style={{ position: 'absolute', left: 28, bottom: 26, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>KANIT DOSYASI</div></div>
    {days.map((d, i) => <Sfx key={i} at={d} name="pop" volume={0.25} />)}<Sfx at={k} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const RepCall: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const h = T('Hizmet ayıplı'); const e = T('tutun'); const rec = T('kayıt'); const ans = 'Hizmet ayıplı olduğu için e-Devlet üzerinden fesih hakkımı kullanıyorum, görüşmeyi kayıt altında tutun.';
  return <AbsoluteFill>
    <Phone head="Müşteri Hizmetleri" style={{ left: 150, top: 150, transform: 'scale(0.9)', transformOrigin: '0 0' }}>
      <div style={{ textAlign: 'center', marginTop: 40, fontFamily: F.m, fontSize: 44, color: C.fg }}>{`0${Math.floor(t / 30 / 60 + 4)}:${String(Math.floor(t / 30 + 12) % 60).padStart(2, '0')}`}</div>
      <div style={{ margin: '30px 22px', padding: 22, borderRadius: 16, background: '#F6F7FB', fontFamily: F.u, fontWeight: 700, fontSize: 26, lineHeight: 1.3, color: C.fg, opacity: r(t, 2, 6) }}>“Taahhüdün bitmedi, binlerce lira cayma bedeli çıkmadan iptal edemeyiz.”</div>
    </Phone>
    {t >= n - 4 && <div style={{ position: 'absolute', left: 620, top: 230, width: 1100, padding: '34px 44px', borderRadius: 24, background: '#fff', borderLeft: `14px solid ${C.green}`, boxShadow: '0 24px 60px rgba(15,23,42,0.18)', transform: `scale(${0.8 + 0.2 * r(t, n - 4, 8)})`, transformOrigin: '0 0' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 14, fontFamily: F.u, fontWeight: 700, fontSize: 46, lineHeight: 1.3, color: C.fg }}>{typed(ans, t, h, e + 6)}</div>
    </div>}
    {t >= rec && <div style={{ position: 'absolute', left: 640, top: 140, display: 'flex', gap: 14, alignItems: 'center', padding: '10px 22px', borderRadius: 99, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 36, color: C.red }}><div style={{ width: 26, height: 26, borderRadius: 99, background: C.red, opacity: Math.floor(t / 8) % 2 ? 0.3 : 1 }} />KAYIT</div>}
    <Stamp t={t} at={e} text="NET CEVAP" color={C.green} size={64} style={{ left: 1280, top: 700 }} />
    <Sfx at={e} name="stamp" volume={0.35} />
  </AbsoluteFill>; };
const Bypass: React.FC = () => { const { t, T } = useShot(); const a = T('aşan'); const e = T('e-Devlet'); const arc = r(t, a, 14, 'cubicInOut');
  return <AbsoluteFill>
    {Array.from({ length: 8 }, (_, i) => <Person key={i} s={0.8} color={i === 7 ? C.hi : '#8A93AD'} style={{ left: 200 + i * 110, top: 560 }} />)}
    <div style={{ position: 'absolute', left: 200, top: 440, padding: '10px 24px', borderRadius: 12, background: '#2A3352', fontFamily: F.m, fontWeight: 700, fontSize: 34, color: '#fff' }}>Sıranız: 47 · Bekleme 38 dk</div>
    <svg width="1920" height="1080" style={{ position: 'absolute' }}><path d="M1000 600 Q1200 220 1430 470" fill="none" stroke={C.hi} strokeWidth="18" strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - arc)} /></svg>
    {t >= e - 4 && <div style={{ position: 'absolute', left: 1340, top: 440, width: 360, height: 240, borderRadius: 26, background: C.edv, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: '#fff', transform: `scale(${r(t, e - 4, 8, 'backOut')})` }}>e-DEVLET</div>}
    <Slam at={a} text="ÇAĞRI MERKEZİNİ AŞ" size={110} color={C.hi} style={{ left: 170, top: 110 }} />
    <Sfx at={a} name="whoosh" volume={0.35} />
  </AbsoluteFill>; };
const MeterStop: React.FC = () => { const { t, T } = useShot(); const h = T('24'); const s = T('durdurup'); const amt = t < s ? Math.floor(t * 3.3) : Math.floor(s * 3.3); const ring = t >= h ? r(t, h, 30, 'linear') : 0;
  return <AbsoluteFill>
    <Stamp t={t} at={0} text="RESMİ BİLDİRİM" color={C.green} size={70} rot={-5} style={{ left: 170, top: 120 }} />
    <svg width="440" height="440" viewBox="0 0 100 100" style={{ position: 'absolute', left: 200, top: 340 }}><circle cx="50" cy="50" r="42" fill="#fff" stroke="#E3E7EF" strokeWidth="10" /><circle cx="50" cy="50" r="42" fill="none" stroke={C.hi} strokeWidth="10" strokeDasharray={`${264 * ring} 264`} transform="rotate(-90 50 50)" strokeLinecap="round" /><text x="50" y="58" textAnchor="middle" fontFamily={F.d} fontWeight="900" fontSize="24" fill={C.fg}>24 SA</text></svg>
    <div style={{ position: 'absolute', left: 900, top: 360, width: 760, padding: '34px 44px', borderRadius: 26, background: '#2A3352' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#AEB8CC' }}>ÜCRETLENDİRME</div>
      <div style={{ fontFamily: F.m, fontWeight: 700, fontSize: 110, color: t >= s ? C.teal : C.gold }}>₺ {String(amt).padStart(4, '0')}</div>
      {t >= s && <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 56, color: C.teal, transform: `scale(${r(t, s, 8, 'backOut')})`, transformOrigin: '0 50%' }}>DURDU ■</div>}
    </div>
    <Sfx at={0} name="stamp" volume={0.4} /><Sfx at={s} name="success" volume={0.3} />
  </AbsoluteFill>; };
const ModemReturn: React.FC = () => { const { t, T } = useShot(); const b = T('yetkili'); const sn = T('seri'); const isl = T('ıslak'); const y = T('yoksa'); const mv = r(t, 4, b - 4 > 6 ? b - 4 : 10, 'cubicInOut');
  return <AbsoluteFill>
    <Router t={t} s={0.6} style={{ left: 160 + mv * 620, top: 260 }} />
    <div style={{ position: 'absolute', left: 170 + mv * 620, top: 440, width: 230, height: 120, borderRadius: 14, background: '#2A3352', display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 32, color: '#fff' }}>TV KUTUSU</div>
    <Building label="YETKİLİ BAYİ" color={C.purple} style={{ left: 760, top: 180, transform: `scale(${0.7 * r(t, b - 4, 8, 'backOut')})`, transformOrigin: '50% 100%' }} />
    {t >= sn - 2 && <div style={{ position: 'absolute', left: 1240, top: 180, width: 520, padding: 34, borderRadius: 18, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.18)', transform: `scale(${r(t, sn - 2, 8, 'backOut')})`, transformOrigin: '0 0' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.ink }}>TESLİM FİŞİ</div>
      <div style={{ marginTop: 18, padding: '10px 14px', borderRadius: 10, fontFamily: F.m, fontSize: 32, color: C.fg, background: t >= sn + 4 ? '#FFF1CC' : 'transparent' }}>Seri No: SN-••••••</div>
      <div style={{ marginTop: 14, fontFamily: F.u, fontWeight: 700, fontSize: 26, color: C.dim }}>Teslim alan (imza):</div>
      <svg width="440" height="110" viewBox="0 0 440 110"><path d="M10 80 C60 10, 90 100, 140 50 S220 20, 250 70 S330 90, 420 30" fill="none" stroke="#1F3FA8" strokeWidth="7" strokeLinecap="round" strokeDasharray="700" strokeDashoffset={700 * (1 - r(t, isl, 16, 'cubicInOut'))} /></svg>
    </div>}
    {t >= y && <div style={{ position: 'absolute', left: 1140, top: 640, opacity: 0.95, transform: `scale(${r(t, y, 8, 'backOut')})` }}><div style={{ padding: '22px 34px', borderRadius: 18, background: '#FDE2E4', border: `6px dashed ${C.red}`, fontFamily: F.d, fontWeight: 900, fontSize: 42, color: C.red }}>YOKSA: CİHAZ BEDELİ</div></div>}
    <Sfx at={b} name="pop" volume={0.3} /><Sfx at={isl} name="paper" volume={0.3} /><Sfx at={y} name="alert" volume={0.35} />
  </AbsoluteFill>; };
const Condense: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const sq = r(t, 2, a - 2 > 6 ? a - 2 : 10, 'cubicInOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 220, top: 160 + sq * 300, width: 500, height: 760 * (1 - sq * 0.8), borderRadius: 18, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.15)', overflow: 'hidden', opacity: 1 - r(t, k, 6) }}>
      {Array.from({ length: 22 }, (_, i) => <div key={i} style={{ margin: '18px 30px 0', height: 12, width: `${90 - (i % 4) * 15}%`, borderRadius: 6, background: '#D5DBE7' }} />)}
    </div>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 820, top: 140 }} />
    {t >= k && <div style={{ position: 'absolute', left: 820, top: 360, width: 780, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', transform: `scale(${r(t, k, 10, 'backOut')})`, transformOrigin: '0 0' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>CAYMA BEDELİ KARTI</div>
      {['3 yasal gerekçe', 'Kanıt dosyası', 'e-Devlet fesih + teslim fişi'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 36, opacity: r(t, k + 6 + i * 4, 6) }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
    </div>}
    <Sfx at={2} name="swish" volume={0.25} /><Sfx at={k} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const BillTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="FATURADA CEZA?" size={120} color={C.red} style={{ left: 140, top: 170 }} />
    <div style={{ position: 'absolute', left: 160, top: 360, transform: `rotate(${Math.sin(t / 10) * 2}deg)` }}><Bill t={t} lines={[['İnternet', '••• TL'], ['Cayma bedeli', '•••• TL', Math.floor(t / 8) % 2 === 0]]} total="?" w={620} /></div>
    {t >= 12 && <div style={{ position: 'absolute', left: 1040, top: 330, width: 540, height: 440, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', transform: `scale(${r(t, 12, 9, 'backOut')})` }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.hi }}>B PLANI</div></div>}
  </AbsoluteFill>; };
const StillCharged: React.FC = () => { const { t, T } = useShot(); const c = T('cayma'); const s = T('sildireceksin');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 280 }}><Doc title="FESİH KAYDI" style={{ position: 'relative' }} /></div>
    <Stamp t={t} at={2} text="FESİH ✓" color={C.green} size={60} style={{ left: 220, top: 520 }} />
    {t >= c - 4 && <div style={{ position: 'absolute', left: 560, top: 220 + (1 - r(t, c - 4, 8, 'cubicOut')) * 400 }}><Bill t={t} lines={[['İnternet', '••• TL'], ['Cayma bedeli', '•••• TL', t >= c]]} total="temsilî" /></div>}
    {t >= s && <svg width="200" height="120" viewBox="0 0 200 120" style={{ position: 'absolute', left: 1180, top: 420 + Math.sin(t / 2) * 20, transform: `rotate(${-20 + Math.sin(t / 3) * 10}deg)` }}><rect x="10" y="20" width="180" height="80" rx="16" fill="#F2A7B5" /><rect x="10" y="20" width="70" height="80" rx="16" fill={C.blue} /></svg>}
    <Slam at={s} text="NASIL SİLDİRİRSİN?" size={100} color={C.hi} style={{ left: 1180, top: 600 }} />
    <Sfx at={c} name="alert" volume={0.35} />
  </AbsoluteFill>; };
const Erase: React.FC = () => { const { t, T } = useShot(); const i = T('iptalini'); const u = T('ücretsiz'); const s = T('silinir'); const er = r(t, i, 14, 'cubicInOut'); const tot = Math.round(4850 * (1 - r(t, s, 14, 'cubicOut')));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 200, top: 220 }}><Bill t={t} lines={[['İnternet', '••• TL'], ['Cayma bedeli', '4.850 TL', true]]} total={tl(tot)} strike={er} w={680} /></div>
    {t >= i && er < 1 && <svg width="200" height="120" viewBox="0 0 200 120" style={{ position: 'absolute', left: 230 + er * 560, top: 380 + Math.sin(t * 1.5) * 14 }}><rect x="10" y="20" width="180" height="80" rx="16" fill="#F2A7B5" /><rect x="10" y="20" width="70" height="80" rx="16" fill={C.blue} /></svg>}
    {t >= u && <div style={{ position: 'absolute', left: 1080, top: 260, padding: '22px 40px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 70, color: '#fff', transform: `scale(${r(t, u, 8, 'backOut')})` }}>ÜCRETSİZ</div>}
    <Slam at={s} text="CEZA SİLİNİR" size={120} color={C.green} style={{ left: 1040, top: 470 }} />
    <Sfx at={i} name="swish" volume={0.3} /><Sfx at={u} name="pop" volume={0.3} /><Sfx at={s} name="success" volume={0.35} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const h = T('24'); const c = T('cihaz'); const z = T('sıfır'); const prog = t >= c ? 0.5 + 0.5 * r(t, c, 24) : t >= h ? 0.5 * r(t, h, 20) : 0;
  return <AbsoluteFill>
    <Slam at={0} text="SÜREÇ TAKVİMİ" size={120} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400, height: 20, borderRadius: 10, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400 * prog, height: 20, borderRadius: 10, background: C.teal }} />
    {t >= h && <Pop at={h} style={{ left: 300, top: 290 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.green }}>24 SAAT</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>e-Devlet onayından sonra ücretlendirme durur</div></Pop>}
    {t >= c && <Pop at={c} style={{ left: 900, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.blue }}>CİHAZ İADESİ</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Teslim fişiyle tamamlanır</div></Pop>}
    <Stamp t={t} at={z} text="0 TL · DOSYA KAPANDI" color={C.green} size={56} style={{ left: 900, top: 800 }} />
    <Sfx at={z} name="stamp" volume={0.35} />
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const b = T('bankaların'); const h = T('hayat'); const a = T('aynı');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 330, transform: `scale(${1 - r(t, b, 10) * 0.35})`, transformOrigin: '0 0' }}><Router t={t} s={1} /><Mark ok s={110} style={{ left: 300, top: -20 }} /></div>
    {t >= b && <Building label="BANKA" color="#2A3352" style={{ left: 800, top: 260, transform: `scale(${0.8 * r(t, b, 8, 'backOut')})`, transformOrigin: '50% 100%' }} />}
    {t >= h && <div style={{ position: 'absolute', left: 1280, top: 240, transform: `scale(${r(t, h, 8, 'backOut')})` }}><svg width="300" height="260" viewBox="0 0 120 104"><path d="M10 60 Q60 -10 110 60 Z" fill={C.red} /><path d="M60 60 V92 Q60 100 52 100" fill="none" stroke="#2A3352" strokeWidth="6" strokeLinecap="round" /></svg><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.red, whiteSpace: 'nowrap' }}>HAYAT SİGORTASI</div></div>}
    {t >= a && <CoinFlow t={t} at={a} from={[1000, 520]} to={[400, 820]} n={8} arc={160} />}
    <Slam at={a} text="AYNI NETLİKLE GERİ AL" size={90} color={C.hi} style={{ left: 170, top: 110 }} />
    <Sfx at={a} name="cash" volume={0.3} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş (her vurguda yeni çekim) ──
  { at: 'İnternetini veya', C: CancelTap, sfx: 'impact', uses: ['kapatmak'], host: [{ g: 'point', e: 'normal' }] },
  { at: 'binlerce', C: PenaltyBill, shake: true, sfx: 'impact', host: [{ g: 'facepalm', e: 'saskin' }] },
  { at: 'koyuyorlarsa dur', C: StopSign, flash: true, host: [{ g: 'stop', e: 'ciddi' }] },
  { at: '6502 sayılı', C: LawBook, uses: ['Tüketici'], host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'çağrı merkeziyle', C: HoldLine, uses: ['tek dakika'], host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'cezasız çıkış', C: ExitDoor, sfx: 'whoosh', uses: ['resmi'], host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'ama modem', C: ModemTrap, uses: ['tuzağını'], host: [{ g: 'stop', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'aylar sonra', C: MonthsLater, shake: true, sfx: 'riser', uses: ['cihaz'], host: [{ g: 'facepalm', e: 'uzgun' }] },
  // ── üç gerekçe ──
  chapter('İlk nokta', { kicker: 'İlk nokta', title: 'Cezasız çıkış hakkı veren üç yasal gerekçe', titleAt: 'cezasız' }),
  { at: 'Taahhüt sözleşmen', C: Contract12, sfx: 'swish', uses: ['12'], host: [{ g: 'explain' }] },
  { at: 'operatörün altyapısının', C: MoveNoSignal, sfx: 'swish', uses: ['taşınıyorsan'], host: [{ g: 'point' }] },
  { at: 'sözleşmede vaat', C: SpeedDrop, sfx: 'swish', uses: ['kopma', 'ayıbı'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'ayıbı', g: 'point', e: 'ciddi' }] },
  { at: 'kanunen tek kuruş', C: ZeroPenalty, flash: true, sfx: 'impact', host: [{ g: 'celebrate', e: 'mutlu' }] },
  // ── kanıt dosyası ──
  chapter('İkinci nokta', { kicker: 'İkinci nokta', title: 'Reddedilemez kanıt dosyanı hazırla', titleAt: 'reddedilemez' }),
  { at: 'Sözlü şikayetler', C: VerbalVanish, uses: ['geçersizdir'], host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'Taşınıyorsan', C: ResidenceProof, uses: ['indir', 'altyapı', 'görüntüsünü'], host: [{ g: 'explain' }, { at: 'görüntüsünü', g: 'thumbs', e: 'goz-kirp' }] },
  { at: 'Hız veya kopma', C: SpeedEvidence, uses: ['farklı', 'üç kez', 'tarihli', 'arıza', 'klasörde'], host: [{ g: 'explain' }, { at: 'klasörde', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Müşteri temsilcisi', C: RepCall, caption: false, uses: ['net cevap', 'Hizmet ayıplı', 'kayıt', 'tutun'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'net cevap', g: 'point', e: 'ciddi' }] },
  { at: 'Şimdi çağrı merkezini', C: Bypass, uses: ['aşan', 'e-Devlet'], host: [{ g: 'point', e: 'mutlu' }] },
  // ── e-Devlet fesih ──
  chapter('Üçüncü nokta', { kicker: 'Üçüncü nokta', title: 'Aramadan e-Devlet’ten resmi fesih başlat', titleAt: 'müşteri' }),
  search('e-Devlet’e gir', { query: 'Abonelik Fesih Başvurusu', type: 'Abonelik', typeEnd: 'yaz', result: { title: 'Abonelik Fesih Başvurusu', org: 'Bilgi Teknolojileri ve İletişim Kurumu (BTK)', at: 'BTK' }, click: 'aç' }),
  table('Listeden internet', {
    title: 'Aboneliklerim', columns: ['Operatör', 'Hizmet', 'Abone No', 'İşlem'], widths: [26, 22, 26, 26],
    rows: [{ cells: ['Örnek Operatör', 'İnternet', '••••••', { pill: 'Fesih Başvurusu Yap', tone: 'danger' }], at: 'operatörünü' }],
    focus: { row: 0, at: 'Fesih' }, slam: { text: 'GEREKÇENİ SEÇ → ONAYLA', at: 'gerekçeni' },
  }),
  { at: 'Bu işlem resmi', C: MeterStop, sfx: 'impact', uses: ['24', 'durdurup'], host: [{ g: 'explain' }, { at: 'durdurup', g: 'thumbs', e: 'mutlu' }] },
  ask('Senin internet', { question: 'Operatörün iptal etmek istediğinde senden de yüksek cayma bedeli istedi mi?', hintAt: 'aşağıya' }),
  // ── modem ──
  chapter('Dördüncü nokta', { kicker: 'Dördüncü nokta', title: 'Modem iadesi tuzağını engelle', titleAt: 'modem', tone: 'red' }),
  { at: 'Kiralık modem', C: ModemReturn, uses: ['yetkili', 'seri', 'ıslak', 'yoksa'], host: [{ g: 'explain' }, { at: 'yoksa', g: 'stop', e: 'ciddi' }] },
  { at: 'Çoğu rehber', C: Condense, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Fesih adımlarını', {
    title: 'CAYMA BEDELİ KONTROL KARTI',
    items: [
      { text: 'Gerekçen: taahhüt / altyapı / ayıp', at: 'Fesih' },
      { text: 'Kanıt: belge, hız testleri, arıza no', at: 'adımlarını' },
      { text: 'e-Devlet: Abonelik Fesih Başvurusu', at: '24' },
      { text: '24 saat: ücretlendirme durur', at: 'kuralını' },
      { text: 'Modem teslim fişi', at: 'kontrol' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'B PLANI',
  }),
  midCta('Haklarını tek tek', { at: 'abone', next: 'B PLANI', Teaser: BillTeaser }),
  { at: 'Peki resmi fesih', C: StillCharged, uses: ['cayma', 'sildireceksin'], host: [{ g: 'think', e: 'suphe' }] },
  // ── B planı ──
  chapter('Son nokta', { kicker: 'Son nokta', title: 'Son faturaya yine de yansırsa: B planı', titleAt: 'son faturaya' }),
  search('Fatura PDF’ini', { query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'Tüketici', typeEnd: 'ekranından', result: { title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı', at: 'vergi' } }),
  { at: 'haksız cayma bedelinin', C: Erase, uses: ['iptalini', 'ücretsiz', 'silinir'], host: [{ g: 'explain' }, { at: 'silinir', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['24', 'cihaz', 'sıfır'], host: [{ g: 'explain' }, { at: 'sıfır', g: 'thumbs', e: 'mutlu' }] },
  { at: 'İnternet operatörünün', C: Bridge, uses: ['bankaların', 'hayat', 'aynı'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'bankaların', g: 'point', e: 'saskin' }] },
];
