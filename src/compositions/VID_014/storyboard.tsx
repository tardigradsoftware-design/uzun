/** VID_014 · Kredi kartı izinsiz çekim ve ters ibraz (chargeback) — videoya özel, canlı hareketli çekimler. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Doc, F, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, table, typed } from '../../tempo/kits';
import { Flash, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';

export const META: TempoMeta = {
  id: 'VID_014',
  title: 'Kredi Kartı İzinsiz Çekim ve Chargeback (Ters İbraz) Nasıl Yapılır? Adım Adım İade',
  category: 'Bankacılık · Ters ibraz',
  speed: { hookEnd: 'hızlı geri alıyor', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'KREDİ KARTI', lines: [{ text: 'İZİNSİZ ÇEKİM?' }, { text: 'PARANI GERİ AL', tone: 'gold' }, { text: '3D SECURE KURALI', tone: 'red' }], badge: 'TERS İBRAZ', coins: true },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Site: React.FC<{ t: number; style?: React.CSSProperties }> = ({ t, style }) => (
  <div style={{ position: 'absolute', width: 420, height: 320, borderRadius: 20, background: '#2A3352', boxShadow: '0 24px 60px rgba(15,23,42,0.25)', overflow: 'hidden', ...style }}>
    <div style={{ height: 50, background: '#1A2036', display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px' }}>{[C.red, C.gold, C.teal].map((c) => <div key={c} style={{ width: 12, height: 12, borderRadius: 99, background: c }} />)}<div style={{ marginLeft: 10, flex: 1, height: 26, borderRadius: 99, background: '#3A4470', fontFamily: F.m, fontSize: 16, color: '#AEB8CC', padding: '3px 12px' }}>www.?????.???</div></div>
    <div style={{ display: 'grid', placeItems: 'center', height: 270, fontFamily: F.d, fontWeight: 900, fontSize: 130, color: '#FF6B76', transform: `rotate(${Math.sin(t / 4) * 4}deg)` }}>???</div>
  </div>
);
const Card: React.FC<{ s?: number; glow?: boolean; style?: React.CSSProperties }> = ({ s = 0.6, glow, style }) => (
  <div style={{ position: 'absolute', transform: `scale(${s})`, transformOrigin: '0 0', ...style }}><BankCard glow={glow} style={{ position: 'relative' }} /></div>
);

/* ════════ GİRİŞ (1.3x) ════════ */
const Notify: React.FC = () => { const { t } = useShot(); const drop = sp(t, 3, 12);
  return <AbsoluteFill>
    <Rings t={t} x={960} y={540} color={C.red} max={380} from={3} />
    <Bob amp={6} style={{ left: 770, top: 150 }}><Phone head="Bildirim" style={{ position: 'relative', transform: 'scale(0.9)', transformOrigin: '0 0' }}>
      <div style={{ margin: '24px 20px', padding: 22, borderRadius: 18, background: '#FDE2E4', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: C.red, transform: `translateY(${(1 - Math.min(1, drop)) * -140}px) scale(${Math.max(0.01, drop)})` }}>Kartınızdan harcama yapıldı: ••.••• TL</div>
    </Phone></Bob>
    <Sfx at={3} name="notify" volume={0.45} />
  </AbsoluteFill>; };
const Drain: React.FC = () => { const { t, T } = useShot(); const b = T('binlerce');
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, b, 14)}px)` }}>
    <Card s={0.7} style={{ left: 200, top: 380 }} />
    <Site t={t} style={{ left: 1260, top: 240 }} />
    <Flock t={t} at={2} from={[400, 500]} to={[1460, 400]} n={9} kind="note" every={1.6} dur={20} arc={260} />
    <Pop3 t={t} at={b} text="BİNLERCE LİRA" size={110} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={2} name="whoosh" volume={0.3} /><Sfx at={b} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const Waiting: React.FC = () => { const { t, T } = useShot(); const y = T('yetmez'); const sec = Math.floor(t * 30);
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 300, top: 420 }}><Person s={1.5} style={{ position: 'relative' }} /></Bob>
    <div style={{ position: 'absolute', left: 760, top: 340, padding: '24px 40px', borderRadius: 24, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', fontFamily: F.m, fontWeight: 700, fontSize: 110, color: C.fg }}>{String(Math.floor(sec / 60)).padStart(2, '0')}:{String(sec % 60).padStart(2, '0')}</div>
    {[0, 1, 2].map((i) => { const k = ((t * 3 + i * 40) % 120); return <div key={i} data-free style={{ position: 'absolute', left: 1300 + i * 50, top: 360 - k, fontSize: 64, color: C.purple, opacity: 1 - k / 120 }}>♪</div>; })}
    {t >= y && <div style={{ position: 'absolute', left: 740, top: 560, fontFamily: F.d, fontWeight: 900, fontSize: 130, color: C.red, transform: `rotate(-6deg) scale(${Math.max(0, sp(t, y, 10))})` }}>✕ YETMEZ</div>}
    <Sfx at={y} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Reverse: React.FC = () => { const { t, T } = useShot(); const a = T('aylarca'); const spin = t * 8;
  return <AbsoluteFill>
    <Card s={0.7} glow style={{ left: 200, top: 380 }} />
    <Site t={t} style={{ left: 1260, top: 240 }} />
    <svg data-free width="300" height="300" viewBox="0 0 100 100" style={{ position: 'absolute', left: 810, top: 360, transform: `rotate(${-spin}deg)` }}><path d="M80 50 A30 30 0 1 1 65 24" fill="none" stroke={C.hi} strokeWidth="10" strokeLinecap="round" /><path d="M58 12 L72 26 L54 32 Z" fill={C.hi} /></svg>
    <Flock t={t} at={2} from={[1460, 400]} to={[400, 500]} n={8} kind="note" every={1.6} dur={20} arc={220} />
    <Pop3 t={t} at={1} text="TERS İBRAZ" size={130} color={C.hi} style={{ left: 170, top: 100 }} />
    {t >= a && Array.from({ length: 5 }, (_, i) => { const p = r(t, a + i * 2, 16); return <div key={i} data-free style={{ position: 'absolute', left: 900 + p * 500, top: 760 - p * 300 + i * 10, width: 120, height: 130, borderRadius: 14, background: '#fff', border: `5px solid ${C.red}`, transform: `rotate(${p * 160}deg)`, opacity: 1 - p, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 30, color: C.red }}>AY</div>; })}
    <Slam at={a} text="AYLARCA SÜRÜNÜR" size={90} color={C.red} style={{ left: 170, top: 820 }} />
    <Sfx at={2} name="swish" volume={0.3} /><Sfx at={a} name="paper" volume={0.35} />
  </AbsoluteFill>; };
const ThreeD: React.FC = () => { const { t, T } = useShot(); const h = T('hızlı');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 240, top: 280 }}><div style={{ position: 'relative' }}><Shield s={1.5} style={{ position: 'relative' }} /><div style={{ position: 'absolute', left: 0, top: 130, width: 390, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: '#fff' }}>3D</div></div></Spring>
    {t >= h && Array.from({ length: 6 }, (_, i) => { const p = ((t - h) / 10 + i / 6) % 1; return <div key={i} data-free style={{ position: 'absolute', left: 700 + p * 900, top: 360 + i * 60, width: 200 + (i % 3) * 80, height: 10, borderRadius: 5, background: C.teal, opacity: 1 - p }} />; })}
    <Pop3 t={t} at={2} text="3D SECURE KURALI" size={100} color={C.hi} style={{ left: 700, top: 200 }} />
    <Slam at={h} text="ÇOK DAHA HIZLI" size={120} color={C.green} style={{ left: 700, top: 760 }} />
    <Sfx at={h} name="riser" volume={0.35} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const CardCut: React.FC = () => { const { t } = useShot(); const cut = r(t, 4, 8, 'cubicIn');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 560, top: 300, width: 560, height: 350, clipPath: 'inset(0 50% 0 0)', transform: `translate(${-cut * 60}px, ${cut * 30}px) rotate(${-cut * 12}deg)` }}><BankCard style={{ position: 'relative' }} /></div>
    <div style={{ position: 'absolute', left: 560, top: 300, width: 560, height: 350, clipPath: 'inset(0 0 0 50%)', transform: `translate(${cut * 60}px, ${cut * 30}px) rotate(${cut * 12}deg)` }}><BankCard style={{ position: 'relative' }} /></div>
    <svg data-free width="200" height="200" viewBox="0 0 100 100" style={{ position: 'absolute', left: 740, top: 140 + cut * 300 }}><circle cx="30" cy="20" r="14" fill="none" stroke="#2A3352" strokeWidth="8" /><circle cx="70" cy="20" r="14" fill="none" stroke="#2A3352" strokeWidth="8" /><path d={`M38 30 L${50 + Math.sin(t * 2) * 6} 90 M62 30 L${50 - Math.sin(t * 2) * 6} 90`} stroke="#8A93AD" strokeWidth="8" strokeLinecap="round" /></svg>
    <Flock t={t} at={0} from={[840, 480]} to={[1600, 260]} n={3} kind="note" every={1.4} dur={16} arc={120} />
    <Burst t={t} at={10} x={840} y={480} n={14} colors={[C.red, C.blue, C.gold]} />
    <Pop3 t={t} at={10} text="ART ARDA ÇEKİM BİTTİ" size={90} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={8} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const ProvToPeriod: React.FC = () => { const { t, T } = useShot(); const d = T('Dönem İçi'); const h = T('Harcama İtirazı'); const e = T('e-postasına'); const mv = r(t, d - 4, 14, 'cubicInOut');
  return <AbsoluteFill>
    {[['PROVİZYON', 200], ['DÖNEM İÇİ', 1000]].map(([l, x]) => <div key={l as string} style={{ position: 'absolute', left: x as number, top: 220, width: 700, height: 360, borderRadius: 24, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.14)' }}><div style={{ padding: '20px 30px', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.dim }}>{l}</div></div>)}
    <div style={{ position: 'absolute', left: 240 + mv * 800, top: 320, width: 620, padding: '22px 28px', borderRadius: 16, background: '#FDE2E4', fontFamily: F.u, fontWeight: 800, fontSize: 32, color: C.red, display: 'flex', justifyContent: 'space-between', boxShadow: '0 10px 24px rgba(15,23,42,0.12)' }}><span>www.?????.???</span><span>-••.••• TL</span></div>
    {t >= h && <Spring at={h} style={{ left: 1000, top: 640 }}><div style={{ padding: '18px 34px', borderRadius: 16, background: C.blue, fontFamily: F.u, fontWeight: 900, fontSize: 36, color: '#fff' }}>Harcama İtirazı</div></Spring>}
    {t >= e && <Flock t={t} at={e} from={[600, 760]} to={[1500, 760]} n={1} kind="note" node={<svg width="120" height="96" viewBox="0 0 100 80"><path d="M2 40 L98 2 L60 78 L48 50 Z" fill="#fff" stroke={C.fg} strokeWidth="4" strokeLinejoin="round" /></svg>} dur={18} arc={160} />}
    <Sfx at={d} name="swish" volume={0.3} /><Sfx at={h} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const RecordAnswer: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const i = T('İşlem 3D Secure'); const e = T('alın'); const ans = 'İşlem 3D Secure SMS onayım olmadan gerçekleşmiştir, harcama itirazımı yazılı olarak kayıt altına alın.';
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 150, top: 120 }}><Person s={1} color="#5E6A94" style={{ position: 'relative' }} /></Bob>
    <Spring at={2} style={{ left: 320, top: 110 }}><div style={{ width: 980, padding: '26px 36px', borderRadius: 30, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', fontFamily: F.u, fontWeight: 700, fontSize: 42, color: C.fg }}>“Kart şifrenizle işlem yapılmış, iade çıkmaz.”</div></Spring>
    {t >= n - 4 && <Spring at={n - 4} d={12} origin="0% 0%" style={{ left: 260, top: 420 }}><div style={{ width: 1240, padding: '34px 44px', borderRadius: 24, background: '#fff', borderLeft: `14px solid ${C.green}`, boxShadow: '0 24px 60px rgba(15,23,42,0.18)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN <div style={{ display: 'flex', gap: 4, alignItems: 'center', height: 40 }}>{Array.from({ length: 14 }, (_, k) => <div key={k} style={{ width: 6, height: 10 + Math.abs(Math.sin(t / 2 + k)) * 28, borderRadius: 3, background: C.green }} />)}</div></div>
      <div style={{ marginTop: 14, fontFamily: F.u, fontWeight: 700, fontSize: 46, lineHeight: 1.3, color: C.fg }}>{typed(ans, t, i, e + 6)}</div>
    </div></Spring>}
    <Stamp t={t} at={e} text="KAYIT ALTINDA" color={C.green} size={56} style={{ left: 1180, top: 350 }} />
    <Sfx at={e} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const PenRule: React.FC = () => { const { t } = useShot(); const w = r(t, 4, 20, 'cubicInOut');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 400, top: 200 }}><div style={{ width: 1100, height: 640, borderRadius: 20, background: '#fff', boxShadow: '0 30px 80px rgba(15,23,42,0.18)', padding: 50 }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>HARCAMA İTİRAZ DİLEKÇESİ</div>
      {[0, 1].map((i) => <div key={i} style={{ marginTop: 30, height: 16, width: `${80 - i * 15}%`, borderRadius: 8, background: '#D5DBE7' }} />)}
      <div style={{ marginTop: 40, height: 80, width: `${w * 90}%`, borderRadius: 12, background: 'rgba(255,197,61,0.55)', display: 'flex', alignItems: 'center', padding: '0 20px', fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.ink, overflow: 'hidden', whiteSpace: 'nowrap' }}>3D SECURE KURALI…</div>
    </div></Spring>
    <svg data-free width="80" height="320" viewBox="0 0 70 300" style={{ position: 'absolute', left: 470 + w * 880, top: 420, transform: 'rotate(30deg)' }}><rect x="10" y="0" width="50" height="230" rx="12" fill="#2A3352" /><path d="M10 230 L60 230 L35 300 Z" fill={C.gold} /></svg>
    <Pop3 t={t} at={1} text="KRİTİK KURAL" size={100} color={C.hi} style={{ left: 170, top: 90 }} />
    <Sfx at={4} name="paper" volume={0.3} />
  </AbsoluteFill>; };
const NoOtp: React.FC = () => { const { t, T } = useShot(); const y = T('Yargıtay'); const b = T('bankaya'); const v = T('vurgula'); const hit = r(t, y, 6, 'cubicIn'); const tilt = t >= b ? -14 * Math.min(1.1, sp(t, b, 14)) : 0;
  return <AbsoluteFill>
    <Phone head="SMS" style={{ left: 150, top: 150, transform: 'scale(0.8)', transformOrigin: '0 0' }}>
      <div style={{ marginTop: 120, textAlign: 'center', fontFamily: F.m, fontWeight: 700, fontSize: 60, color: '#9AA6C0' }}>{'• '.repeat(1 + Math.floor(t / 4) % 3)}</div>
      <div style={{ textAlign: 'center', fontFamily: F.u, fontWeight: 800, fontSize: 24, color: C.red }}>Şifre gelmedi</div>
    </Phone>
    <Flock t={t} at={0} from={[300, 820]} to={[700, 300]} n={3} kind="note" every={2} dur={16} arc={120} />
    {t >= y && <svg data-free width="300" height="220" viewBox="0 0 130 100" style={{ position: 'absolute', left: 760, top: 140 + hit * 80, transform: `rotate(${-40 + hit * 40}deg)`, transformOrigin: '100% 100%' }}><rect x="10" y="10" width="70" height="34" rx="8" fill="#8A5A12" /><rect x="70" y="20" width="56" height="12" rx="6" fill="#8A5A12" /></svg>}
    {t >= y && <div style={{ position: 'absolute', left: 760, top: 420, padding: '10px 24px', borderRadius: 12, background: '#2A3352', fontFamily: F.d, fontWeight: 900, fontSize: 36, color: '#fff' }}>YARGITAY</div>}
    {t >= b && <div style={{ position: 'absolute', left: 1180, top: 300, width: 600, height: 16, borderRadius: 8, background: '#2A3352', transform: `rotate(${tilt}deg)` }}>
      <div style={{ position: 'absolute', left: -60, top: 20, transform: `rotate(${-tilt}deg)`, padding: '12px 20px', borderRadius: 14, background: '#DDF6EE', fontFamily: F.d, fontWeight: 900, fontSize: 30, color: C.green }}>SEN</div>
      <div style={{ position: 'absolute', right: -60, top: 20, transform: `rotate(${-tilt}deg)`, padding: '12px 20px', borderRadius: 14, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 30, color: C.red }}>BANKA · ZAAF</div>
    </div>}
    <Slam at={v} text="AÇIKÇA VURGULA" size={100} color={C.hi} style={{ left: 760, top: 760 }} />
    <Sfx at={y + 6} name="impact" volume={0.45} /><Sfx at={b} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const Window120: React.FC = () => { const { t, T } = useShot(); const d = T('120'); const f = T('30'); const fill = r(t, d - 2, 20, 'cubicOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 200, top: 440, width: 1500, height: 90, borderRadius: 45, background: C.panel2, overflow: 'hidden' }}><div style={{ height: '100%', width: `${fill * 100}%`, background: 'linear-gradient(90deg, #0FAF93 0%, #0FAF93 25%, #9AA6C0 25%)' }} /></div>
    {t >= d && <Spring at={d} style={{ left: 1500, top: 300 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.fg }}>120 GÜN</div></Spring>}
    {t >= f && <><Spring at={f} style={{ left: 260, top: 280 }}><div style={{ padding: '16px 30px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 50, color: '#fff' }}>İLK 30 GÜN = HIZLI</div></Spring><Rings t={t} x={575} y={485} color={C.green} max={160} from={f} /></>}
    <Pop3 t={t} at={1} text="SÜREYİ KAÇIRMA" size={110} color={C.red} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 560, fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Uluslararası kart kurallarına göre genellikle</div>
    <Sfx at={f} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const FlipCard: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const f = r(t, k, 14, 'cubicInOut'); const back = f > 0.5;
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 560, top: 320, width: 800, height: 500, transform: `perspective(1600px) rotateY(${f * 180}deg)`, transformStyle: 'preserve-3d' }}>
      {!back ? <div style={{ position: 'absolute', inset: 0, borderRadius: 40, background: `linear-gradient(135deg, ${C.blue}, #1B3FA8)`, padding: 50, transform: `translateY(${Math.sin(t / 8) * 8}px)` }}><div style={{ width: 120, height: 88, borderRadius: 14, background: C.gold }} /><div style={{ marginTop: 120, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: '#fff' }}>TERS İBRAZ</div></div>
        : <div style={{ position: 'absolute', inset: 0, borderRadius: 40, background: '#fff', padding: 50, transform: 'rotateY(180deg)', boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
          <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>TERS İBRAZ KARTI</div>
          {['Kartı kalıcı iptal et', 'İtirazda 3D Secure vurgusu', 'İlk 30 gün · ret → TBB'].map((l, i) => <div key={l} style={{ marginTop: 26, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 38, transform: `scale(${Math.max(0, sp(t, k + 14 + i * 4, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
        </div>}
    </div>
    <Sfx at={k} name="swish" volume={0.35} />
  </AbsoluteFill>; };
const RejectTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="BANKA REDDEDERSE?" size={110} color={C.red} style={{ left: 140, top: 170 }} />
    <Bob amp={8} style={{ left: 200, top: 380 }}><Doc title="İTİRAZ" style={{ position: 'relative' }} /></Bob>
    <Stamp t={t} at={4} text="RET" size={70} style={{ left: 260, top: 560 }} />
    {t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.hi, textAlign: 'center' }}>ÜST<br />HAKEM</div></Spring>}
  </AbsoluteFill>; };
const Ladder: React.FC = () => { const { t, T } = useShot(); const u = T('ücretsiz');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 360 }}><Doc title="İTİRAZ" style={{ position: 'relative' }} /></Spring>
    <Stamp t={t} at={3} text="RET" size={70} style={{ left: 250, top: 560 }} />
    <svg data-free width="500" height="560" viewBox="0 0 500 560" style={{ position: 'absolute', left: 680, top: 300 }}><path d="M80 560 L260 0 M220 560 L400 0" stroke="#8A93AD" strokeWidth="14" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${80 + i * 30 + 10} ${520 - i * 90} L${220 + i * 30 + 10} ${520 - i * 90}`} stroke="#8A93AD" strokeWidth="12" opacity={r(t, 4 + i * 2, 6)} />)}</svg>
    <Bob amp={5} style={{ left: 1260, top: 200 }}><Building label="ÜST HAKEM" color={C.purple} style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Bob>
    <Slam at={u} text="ÜCRETSİZ?" size={110} color={C.hi} style={{ left: 1200, top: 600 }} />
  </AbsoluteFill>; };
const ToTbb: React.FC = () => { const { t, T } = useShot(); const d = [['İTİRAZ FORMU', T('itiraz formu')], ['EKSTRE', T('ekstre')], ['SAVCILIK TUTANAĞI', T('savcılık')]] as const; const tb = T('Türkiye'); const p = T('paranı geri');
  return <AbsoluteFill>
    {d.map(([l, a], i) => t < a ? null : <Spring key={l} at={a} style={{ left: 170, top: 220 + i * 150 }}><div style={{ padding: '20px 30px', borderRadius: 16, background: [C.blue, C.purple, C.edv][i], fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>{l}</div></Spring>)}
    {t >= tb && <Spring at={tb} style={{ left: 1200, top: 260 }}><Building label="TBB HAKEM HEYETİ" color={C.purple} style={{ position: 'relative' }} /></Spring>}
    {t >= tb && <Flock t={t} at={tb + 4} from={[600, 400]} to={[1400, 400]} n={3} kind="note" node={<div style={{ width: 90, height: 116, borderRadius: 10, background: '#fff', border: '4px solid #2A3352' }} />} every={2} dur={16} arc={160} />}
    {t >= p && <><Card s={0.55} glow style={{ left: 300, top: 720 }} /><Flock t={t} at={p} from={[1400, 500]} to={[460, 800]} n={8} kind="note" every={1.4} dur={20} arc={220} /></>}
    <Slam at={p} text="PARAN GERİ" size={110} color={C.green} style={{ left: 760, top: 760 }} />
    <Sfx at={tb} name="pop" volume={0.3} /><Sfx at={p} name="cash" volume={0.4} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const a = T('30 ila 45'); const b = T('60 ila 90'); const prog = t >= b ? 0.5 + 0.5 * r(t, b, 22) : t >= a ? 0.5 * r(t, a, 18) : 0;
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400, height: 20, borderRadius: 10, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400 * prog, height: 20, borderRadius: 10, background: C.teal }} />
    <Card s={0.2} style={{ left: 200 + 1400 * prog - 56, top: 470 }} />
    {t >= a && <Spring at={a} style={{ left: 260, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.blue }}>30–45 GÜN</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Banka incelemesi (genellikle)</div></Spring>}
    {t >= b && <Spring at={b} style={{ left: 980, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.green }}>60–90 GÜN</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>TBB Hakem Heyeti, bağlayıcı (ortalama)</div></Spring>}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const e = T('ekstreni'); const y = T('10 yıla'); const roll = r(t, e, 20, 'cubicOut');
  return <AbsoluteFill>
    <Card s={0.6} glow style={{ left: 170, top: 330 }} />
    <Burst t={t} at={2} x={340} y={430} n={12} colors={[C.teal, C.gold]} />
    {t >= e && <div style={{ position: 'absolute', left: 620, top: 240, width: 520, height: 560 * roll, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.18)', padding: '24px 30px' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.ink }}>EKSTRE</div>
      {['Market', 'Akaryakıt', 'Yıllık üyelik aidatı'].map((x, i) => <div key={x} style={{ marginTop: 20, padding: '10px 14px', borderRadius: 10, background: i === 2 ? '#FDE2E4' : 'transparent', display: 'flex', justifyContent: 'space-between', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: i === 2 ? C.red : C.fg }}><span>{x}</span><span>••• TL</span></div>)}
    </div>}
    {t >= y && <Pop3 t={t} at={y} text="10 YIL" size={150} color={C.hi} style={{ left: 1220, top: 360 }} />}
    {t >= y && <Flock t={t} at={y + 4} from={[880, 600]} to={[1500, 820]} n={6} kind="note" every={1.6} dur={18} arc={160} />}
    <Sfx at={y} name="cash" volume={0.35} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'Telefonuna bir bildirim', C: Notify, sfx: 'impact', host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'Hiç girmediğin', C: Drain, shake: true, uses: ['binlerce'], host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'Panikle sadece', C: Waiting, uses: ['yetmez'], host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'ters ibraz', C: Reverse, flash: true, uses: ['aylarca'], host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'Özellikle 3D Secure', C: ThreeD, sfx: 'riser', uses: ['hızlı'], host: [{ g: 'thumbs', e: 'goz-kirp' }] },
  // ── kartı kapat ──
  chapter('Öncelikle', { kicker: 'Öncelikle', title: 'Kartı saniyeler içinde kalıcı kapat', titleAt: 'kartı' }),
  table('Bilgin dışında', {
    brand: 'Mobil Şube', title: 'Kartlarım · Kart Ayarları', columns: ['Seçenek', 'Durum'], widths: [60, 40],
    rows: [
      { cells: ['İnternet alışverişine kapat', { pill: 'Yetmez', tone: 'warn' }], at: 'internete' },
      { cells: ['Kayıp / Çalıntı (kalıcı iptal)', { pill: 'Seç', tone: 'danger' }], at: 'Kayıp' },
      { cells: ['Yeni kart talebi', { pill: 'Talep et', tone: 'ok' }], at: 'yeni kart' },
    ],
    focus: { row: 1, at: 'kalıcı' },
  }),
  { at: 'böylece art arda', C: CardCut, sfx: 'impact', host: [{ g: 'slam', e: 'ciddi' }] },
  // ── itiraz formu ──
  chapter('Bunun yanında', { kicker: 'Bunun yanında', title: 'İşlem dönem içine düşünce itiraz formu aç', titleAt: 'dönem' }),
  { at: 'Harcama provizyondan', C: ProvToPeriod, uses: ['Dönem İçi', 'Harcama İtirazı', 'e-postasına'], host: [{ g: 'explain' }] },
  form('Gerekçe kutusunda', {
    brand: 'Mobil Şube', title: 'Harcama İtirazı · Gerekçe',
    fields: [
      { label: 'Haberin olmayan işlem', value: 'Kart bilgim dışında harcama yapıldı', at: 'Kart bilgim' },
      { label: 'Ürün gelmediyse', value: 'Mal veya hizmet teslim edilmedi', at: 'Mal veya' },
    ],
    save: { label: 'Gönder', at: 'işaretle' }, success: 'İtiraz kaydedildi',
  }),
  { at: 'Banka temsilcisi', C: RecordAnswer, caption: false, uses: ['net cevap', 'İşlem 3D Secure', 'alın'], host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] },
  { at: 'Şimdi dilekçeye', C: PenRule, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  // ── 3D secure ──
  chapter('Gelelim asıl', { kicker: 'Gelelim asıl kısma', title: '3D Secure kuralını dilekçeye mutlaka yaz', titleAt: '3D', tone: 'red' }),
  { at: 'Telefonuna 3D Secure', C: NoOtp, uses: ['Yargıtay', 'bankaya', 'vurgula'], host: [{ g: 'explain' }, { at: 'vurgula', g: 'point', e: 'ciddi' }] },
  ask('Senin veya bir', { question: 'Senin ya da bir yakınının kartından habersiz çekim yapıldı mı? Banka ne kadar sürede iade etti?', hintAt: 'aşağıya' }),
  // ── süre ──
  chapter('Bir diğer önemli', { kicker: 'Bir diğer önemli nokta', title: 'Süreyi kaçırma', titleAt: 'süreyi' }),
  { at: 'Ters ibraz başvurusu', C: Window120, uses: ['120', '30'], host: [{ g: 'explain' }, { at: '30', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: FlipCard, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Acil müdahale', {
    title: 'TERS İBRAZ KONTROL KARTI',
    items: [
      { text: 'Kayıp/Çalıntı ile kalıcı iptal', at: 'Acil' },
      { text: 'Dönem içine düşünce itiraz', at: 'müdahale' },
      { text: 'Doğru gerekçeyi seç', at: 'sırasını' },
      { text: '3D Secure yok → yaz', at: 'ters ibraz' },
      { text: 'İlk 30 gün içinde başvur', at: 'kontrol' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'B PLANI',
  }),
  midCta('Bu tür acil', { at: 'abone', next: 'B PLANI', Teaser: RejectTeaser }),
  { at: 'Peki banka harcama', C: Ladder, uses: ['ücretsiz'], host: [{ g: 'think', e: 'suphe' }] },
  // ── B planı ──
  chapter('Son olarak', { kicker: 'Son olarak', title: 'Banka reddederse B planı', titleAt: 'banka' }),
  { at: 'Banka itirazına', C: ToTbb, uses: ['itiraz formu', 'ekstre', 'savcılık', 'Türkiye', 'paranı geri'], host: [{ g: 'explain' }, { at: 'paranı geri', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['30 ila 45', '60 ila 90'], host: [{ g: 'explain' }] },
  { at: 'Kredi kartındaki izinsiz', C: Bridge, uses: ['ekstreni', '10 yıla'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'ekstreni', g: 'point', e: 'saskin' }] },
];
