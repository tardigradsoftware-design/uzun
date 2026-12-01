/** VID_016 · e-Devlet'te gizli dava, icra ve borç sorgulama + UETS SMS kalkanı — videoya özel, canlı hareketli çekimler. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, Doc, F, House, Lock, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta, search, table } from '../../tempo/kits';
import { Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';

export const META: TempoMeta = {
  id: 'VID_016',
  title: "e-Devlet'ten Gizli Borç, Dava ve İcra Nasıl Sorgulanır? Aylık Güvenlik Rutini",
  category: 'e-Devlet · Borç ve icra',
  speed: { hookEnd: 'hemen geçelim', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'e-DEVLET', lines: [{ text: 'GİZLİ İCRA' }, { text: 'VAR MI?', tone: 'red' }, { text: 'AYLIK RUTİN', tone: 'gold' }], badge: '3 DAKİKA' },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Envelope: React.FC<{ label?: string; s?: number; color?: string }> = ({ label = 'TEBLİGAT', s = 1, color = '#fff' }) => (
  <div style={{ position: 'relative', width: 220 * s, height: 140 * s, borderRadius: 12 * s, background: color, border: `${5 * s}px solid #2A3352`, overflow: 'hidden' }}>
    <svg width="100%" height="100%" viewBox="0 0 220 140" preserveAspectRatio="none" style={{ position: 'absolute' }}><path d="M0 0 L110 80 L220 0" fill="none" stroke="#2A3352" strokeWidth="6" /></svg>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 10 * s, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 22 * s, color: C.red }}>{label}</div>
  </div>
);
const SevenDays: React.FC<{ t: number; at: number; burn?: number }> = ({ t, at, burn = 1e9 }) => (
  <div style={{ display: 'flex', gap: 12 }}>{Array.from({ length: 7 }, (_, i) => { const on = t >= at + i * 2; const burnt = t >= burn + i * 1.2; return <div key={i} style={{ width: 110, height: 120, borderRadius: 16, background: burnt ? '#2A3352' : on ? '#FDE2E4' : C.panel2, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 40, color: burnt ? '#5E6A94' : C.red, transform: `scale(${on ? Math.min(1.05, Math.max(0, sp(t, at + i * 2, 10))) : 1}) rotate(${burnt ? (i % 2 ? 6 : -6) : 0}deg)` }}>{i + 1}</div>; })}</div>
);

/* ════════ GİRİŞ (1.3x) ════════ */
const OldAddress: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Bob amp={3} style={{ left: 180, top: 320 }}><House style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0', opacity: 0.7 }}><div style={{ position: 'absolute', left: 110, top: 70, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.dim }}>ESKİ</div></House></Bob>
    <Bob amp={3} phase={2} style={{ left: 1240, top: 300 }}><Building label="MUHTARLIK" color="#5E6A94" style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Bob>
    <Flock t={t} at={2} from={[500, 460]} to={[1400, 420]} n={1} kind="note" node={<Envelope />} dur={22} arc={220} />
    <Sfx at={2} name="whoosh" volume={0.3} />
  </AbsoluteFill>; };
const Sleeping: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 300, top: 600, width: 600, height: 90, borderRadius: 30, background: '#BFD3F2' }} />
    <Person s={1.1} style={{ left: 380, top: 470, transform: 'rotate(-80deg)', transformOrigin: '50% 100%' }} />
    {[0, 1, 2].map((i) => { const y = ((t * 3 + i * 30) % 90); return <div key={i} data-free style={{ position: 'absolute', left: 620 + i * 40 + y * 0.6, top: 440 - y * 2, fontFamily: F.d, fontWeight: 900, fontSize: 40 + i * 12, color: C.blue, opacity: 1 - y / 90 }}>Z</div>; })}
    <div style={{ position: 'absolute', left: 980, top: 300, transform: 'scale(0.85)', transformOrigin: '0 0' }}><SevenDays t={t} at={2} /></div>
    <Pop3 t={t} at={1} text="HABERİN YOK" size={110} color={C.fg} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const Enforced: React.FC = () => { const { t } = useShot(); const hit = r(t, 0, 6, 'cubicIn');
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, 6, 16)}px)` }}>
    <Spring at={0} style={{ left: 640, top: 300 }}><Doc title="İCRA TAKİBİ" style={{ position: 'relative', transform: 'scale(1.2)', transformOrigin: '0 0' }} /></Spring>
    <svg data-free width="300" height="230" viewBox="0 0 130 100" style={{ position: 'absolute', left: 1000, top: 160 + hit * 80, transform: `rotate(${-40 + hit * 40}deg)`, transformOrigin: '100% 100%' }}><rect x="10" y="10" width="70" height="34" rx="8" fill="#8A5A12" /><rect x="70" y="20" width="56" height="12" rx="6" fill="#8A5A12" /></svg>
    <Stamp t={t} at={6} text="KESİNLEŞTİ" size={80} style={{ left: 660, top: 600 }} />
    <Burst t={t} at={6} x={840} y={640} n={16} />
    <Sfx at={6} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const MorningBlock: React.FC = () => { const { t } = useShot(); const sun = r(t, 0, 14, 'cubicOut'); const b = 8;
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, b + 4)}px)` }}>
    <div data-free style={{ position: 'absolute', left: 160, top: 560 - sun * 300, width: 220, height: 220, borderRadius: 999, background: C.gold, boxShadow: '0 0 80px 30px rgba(255,197,61,0.45)' }} />
    <Bob amp={5} style={{ left: 760, top: 150 }}><Phone head="Banka" style={{ position: 'relative', transform: 'scale(0.9)', transformOrigin: '0 0' }}>
      <div style={{ margin: 22, fontFamily: F.u, fontWeight: 800, fontSize: 26, color: C.dim }}>Maaş hesabı</div>
      <div style={{ margin: '0 22px', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: t >= b ? C.red : C.ink }}>{t >= b ? '0,00 TL' : '••.••• TL'}</div>
      {t >= b && <div style={{ margin: 22, padding: 20, borderRadius: 16, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 38, color: C.red, transform: `scale(${Math.max(0, sp(t, b, 10))})` }}>BLOKE</div>}
    </Phone></Bob>
    {t >= b && <Spring at={b} style={{ left: 1190, top: 240 }}><Lock s={0.8} style={{ position: 'relative' }} /></Spring>}
    <Slam at={b + 2} text="BİR SABAH BLOKE" size={100} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={b} name="alert" volume={0.45} />
  </AbsoluteFill>; };
const Shield3: React.FC = () => { const { t, T } = useShot(); const s = T('SMS');
  return <AbsoluteFill>
    {['DAVA', 'İCRA', 'VERGİ'].map((l, i) => <Spring key={l} at={2 + i * 3} style={{ left: 200 + i * 300, top: 330 }}><div style={{ width: 260, height: 320, borderRadius: 22, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', transform: `rotate(${(i - 1) * 6}deg)`, overflow: 'hidden' }}><div style={{ height: 60, background: C.edv }} /><div style={{ padding: 22, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.ink }}>{l}</div></div></Spring>)}
    {t >= s && <Spring at={s} style={{ left: 1100, top: 240 }}><Shield s={1.3} style={{ position: 'relative' }} /><div style={{ marginTop: 360, padding: '10px 24px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff', whiteSpace: 'nowrap' }}>ÜCRETSİZ SMS</div></Spring>}
    <Pop3 t={t} at={1} text="AYDA BİR KONTROL" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
    <Sfx at={s} name="notify" volume={0.35} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const NewIcra: React.FC = () => { const { t, T } = useShot(); const d = T('dosya içeriğine'); const s = T('7');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 240 }}><Win w={760} h={420} style={{ position: 'relative' }}>
      <div style={{ height: 70, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 26px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>İcra Dosyalarım</div>
      <div style={{ margin: 26, padding: 22, borderRadius: 14, background: '#FDE2E4', display: 'flex', justifyContent: 'space-between', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.red }}><span>2025/••• Esas</span><span>YENİ</span></div>
      {t >= d && <div style={{ margin: '0 26px', padding: 18, borderRadius: 14, background: '#F6F7FB', fontFamily: F.u, fontWeight: 700, fontSize: 26, color: C.fg, transform: `scale(${Math.max(0, sp(t, d, 10))})`, transformOrigin: '0 0' }}>Alacaklı · tutar · evraklar</div>}
    </Win></Spring>
    <Label style={{ left: 170, top: 680 }} />
    <Rings t={t} x={550} y={360} color={C.red} max={120} from={2} />
    {t >= s && <div style={{ position: 'absolute', left: 1000, top: 300 }}><SevenDays t={t} at={s} /></div>}
    {t >= s && <Pop3 t={t} at={s + 4} text="7 GÜN İTİRAZ" size={90} color={C.red} style={{ left: 1000, top: 480 }} />}
    <Sfx at={s} name="alert" volume={0.35} />
  </AbsoluteFill>; };
const CleanMyth: React.FC = () => { const { t, T } = useShot(); const o = T('oysa'); const y = T('yakar');
  return <AbsoluteFill>
    <Bob amp={5} style={{ left: 200, top: 460 }}><Person s={1.4} style={{ position: 'relative' }} /></Bob>
    <Spring at={2} style={{ left: 380, top: 280 }}><div style={{ padding: '22px 34px', borderRadius: 30, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', fontFamily: F.u, fontWeight: 800, fontSize: 44, color: C.fg }}>“Kağıt gelmedi, tertemizim.”</div></Spring>
    {t >= o && <Spring at={o} style={{ left: 1180, top: 260 }}><Building label="MUHTARLIK" color="#5E6A94" style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }} /></Spring>}
    {t >= o && <Flock t={t} at={o + 2} from={[1000, 700]} to={[1330, 420]} n={1} kind="note" node={<Envelope s={0.7} />} dur={14} arc={120} />}
    {t >= o && <div style={{ position: 'absolute', left: 760, top: 640 }}><SevenDays t={t} at={o + 4} burn={y} /></div>}
    <Slam at={y} text="İTİRAZ HAKKI YANAR" size={90} color={C.red} style={{ left: 760, top: 820 }} />
    <Sfx at={y} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Curtain: React.FC = () => { const { t } = useShot(); const open = r(t, 4, 16, 'cubicInOut');
  return <AbsoluteFill>
    {[['MTV', C.blue], ['RADAR', C.red], ['KYK', C.purple]].map(([l, c], i) => <Spring key={l} at={6 + i * 3} style={{ left: 420 + i * 380, top: 400 }}><div style={{ width: 300, height: 260, borderRadius: 24, background: c, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 60, color: '#fff', transform: `translateY(${Math.sin(t / 4 + i) * 8}px)` }}>{l}</div></Spring>)}
    <div style={{ position: 'absolute', left: 300, top: 300, width: 660 * (1 - open), height: 520, background: 'repeating-linear-gradient(90deg, #C8102E 0 40px, #A00D25 40px 80px)' }} />
    <div style={{ position: 'absolute', left: 960 + 660 * open, top: 300, width: 660 * (1 - open), height: 520, background: 'repeating-linear-gradient(90deg, #C8102E 0 40px, #A00D25 40px 80px)' }} />
    <Pop3 t={t} at={1} text="GİZLİ BORÇLAR" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <Sfx at={4} name="swish" volume={0.3} />
  </AbsoluteFill>; };
const AddressCheck: React.FC = () => { const { t, T } = useShot(); const g = T('güncel'); const m = T('muhtara'); const k = T('kanunen'); const y = T('yanar');
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, y)}px)` }}>
    <Bob amp={3} style={{ left: 170, top: 330 }}><House style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0', opacity: 0.6 }}><div style={{ position: 'absolute', left: 110, top: 70, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.dim }}>ESKİ</div></House></Bob>
    <Bob amp={3} phase={2} style={{ left: 1260, top: 330 }}><House style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }}><div style={{ position: 'absolute', left: 100, top: 70, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.green }}>GÜNCEL</div></House></Bob>
    {t >= g && <Spring at={g} style={{ left: 1500, top: 280 }}><div style={{ width: 100, height: 100, borderRadius: 99, background: C.teal, display: 'grid', placeItems: 'center', fontSize: 60, color: '#fff', fontWeight: 900 }}>✓</div></Spring>}
    {t >= m && <Flock t={t} at={m} from={[960, 200]} to={[340, 460]} n={1} kind="note" node={<Envelope s={0.8} />} dur={16} arc={120} />}
    <Stamp t={t} at={k} text="TEBLİĞ EDİLMİŞ SAYILIR" size={54} style={{ left: 300, top: 720 }} />
    <Sfx at={k} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const TearCard: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta'); const tear = r(t, k - 8, 10, 'cubicIn');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 220, top: 320, width: 420, height: 440, borderRadius: 24, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', overflow: 'hidden' }}><div style={{ height: 110, background: C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>HER AY</div><div style={{ display: 'grid', placeItems: 'center', height: 330, fontFamily: F.d, fontWeight: 900, fontSize: 150, color: C.ink }}>1</div></div>
    <div style={{ position: 'absolute', left: 220, top: 320, width: 420, height: 440, borderRadius: 24, background: '#fff', transform: `translate(${tear * 300}px, ${-tear * 200}px) rotate(${tear * 40}deg)`, opacity: 1 - tear, boxShadow: '0 20px 50px rgba(15,23,42,0.16)' }} />
    {t >= k && <Spring at={k} d={16} style={{ left: 760, top: 320 }}><div style={{ width: 880, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>AYLIK RUTİN</div>
      {['Dava · İcra · Vergi sorgula', 'Yerleşim yeri güncel', 'UETS SMS açık'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 36, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 4, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
    </div></Spring>}
    <Sfx at={k - 8} name="paper" volume={0.35} />
  </AbsoluteFill>; };
const SmsTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="OTOMATİK UYARI?" size={110} color={C.hi} style={{ left: 140, top: 170 }} />
    <Bob amp={8} style={{ left: 240, top: 360 }}><Phone head="SMS" style={{ position: 'relative', transform: `scale(0.6) rotate(${Math.sin(t * 2) * 3}deg)`, transformOrigin: '0 0' }}><div style={{ margin: 22, padding: 18, borderRadius: 14, background: '#E5ECFF', fontFamily: F.u, fontWeight: 800, fontSize: 28 }}>Adınıza yeni tebligat</div></Phone></Bob>
    {t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 100, color: C.hi }}>UETS</div></Spring>}
  </AbsoluteFill>; };
const Tired: React.FC = () => { const { t, T } = useShot(); const s = T('SMS');
  return <AbsoluteFill>
    {[0, 1, 2, 3].map((i) => <Bob key={i} amp={6} phase={i} style={{ left: 160 + i * 220, top: 300 + (i % 2) * 60 }}><div style={{ width: 200, height: 260, borderRadius: 18, background: '#fff', boxShadow: '0 12px 30px rgba(15,23,42,0.14)', overflow: 'hidden' }}><div style={{ height: 40, background: C.edv }} /></div></Bob>)}
    <Person s={1.2} color="#8A93AD" style={{ left: 400, top: 600 }} />
    {t >= s && <><Spring at={s} style={{ left: 1260, top: 220 }}><Phone head="SMS" style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }}><div style={{ margin: 22, padding: 18, borderRadius: 14, background: '#E5ECFF', fontFamily: F.u, fontWeight: 800, fontSize: 28 }}>Adınıza evrak açıldı</div></Phone></Spring><Rings t={t} x={1400} y={420} color={C.blue} max={200} from={s} /></>}
    <Slam at={s} text="SANİYESİNDE SMS" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
    <Sfx at={s} name="notify" volume={0.45} />
  </AbsoluteFill>; };
const Uets: React.FC = () => { const { t, T } = useShot(); const k = T('kayıt'); const s = T('SMS bildirimini'); const c = T('cebine'); const on = t >= s + 4;
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 220 }}><Win w={900} h={520} style={{ position: 'relative' }}>
      <div style={{ height: 76, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: '#fff' }}>e-Devlet · PTT Ulusal Elektronik Tebligat Sistemi</div>
      {t >= k && <div style={{ margin: 30, padding: 22, borderRadius: 14, background: '#DDF6EE', fontFamily: F.u, fontWeight: 800, fontSize: 32, color: C.green, transform: `scale(${Math.max(0, sp(t, k, 10))})`, transformOrigin: '0 0' }}>Ücretsiz kayıt tamamlandı ✓</div>}
      {t >= s && <div style={{ margin: '0 30px', display: 'flex', alignItems: 'center', gap: 26, fontFamily: F.u, fontWeight: 800, fontSize: 34, color: C.fg }}><div style={{ width: 120, height: 64, borderRadius: 99, background: on ? C.teal : '#C9CFDF', position: 'relative' }}><div style={{ position: 'absolute', top: 7, left: on ? 63 : 7, width: 50, height: 50, borderRadius: 99, background: '#fff' }} /></div>SMS bildirimi</div>}
    </Win></Spring>
    <Label style={{ left: 170, top: 760 }} />
    <Bob amp={6} style={{ left: 1320, top: 180 }}><Phone head="Mesajlar" style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }}>{t >= c && [0, 1, 2].map((i) => <div key={i} style={{ margin: '16px 20px 0', padding: 16, borderRadius: 14, background: '#E5ECFF', fontFamily: F.u, fontWeight: 800, fontSize: 22, transform: `scale(${Math.max(0, sp(t, c + 4 + i * 5, 10))})`, transformOrigin: '0 0' }}>Yeni resmi tebligat</div>)}</Phone></Bob>
    {t >= c && <Flock t={t} at={c} from={[700, 760]} to={[1460, 420]} n={3} kind="note" node={<Envelope s={0.5} />} every={5} dur={14} arc={160} />}
    <Sfx at={s + 4} name="click" volume={0.4} />{[0, 1, 2].map((i) => <Sfx key={i} at={c + 4 + i * 5} name="notify" volume={0.25} />)}
  </AbsoluteFill>; };
const ThreeMin: React.FC = () => { const { t, T } = useShot(); const d = T('3 dakika'); const u = T('UETS’yi'); const sec = Math.min(180, Math.floor((t - d) * 6));
  return <AbsoluteFill>
    {t >= d && <Spring at={d} style={{ left: 200, top: 300 }}><div style={{ width: 380, height: 380, borderRadius: 999, background: '#fff', border: `16px solid ${C.teal}`, display: 'grid', placeItems: 'center', fontFamily: F.m, fontWeight: 700, fontSize: 90, color: C.ink }}>{Math.floor(Math.max(0, sec) / 60)}:{String(Math.max(0, sec) % 60).padStart(2, '0')}</div></Spring>}
    {['DAVA ✓', 'İCRA ✓', 'VERGİ ✓'].map((l, i) => <Spring key={l} at={d + 4 + i * 4} style={{ left: 700, top: 280 + i * 120 }}><div style={{ padding: '16px 30px', borderRadius: 14, background: '#DDF6EE', fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.green }}>{l}</div></Spring>)}
    {t >= u && <Spring at={u} style={{ left: 1060, top: 280 }}><Shield s={1.2} style={{ position: 'relative' }} /><div style={{ marginTop: 340, fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.green, whiteSpace: 'nowrap' }}>AYNI SANİYE SMS</div></Spring>}
    <Pop3 t={t} at={0} text="TOPLAM 3 DAKİKA" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const p = T('paravan'); const m = T('MERSİS');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 320 }}><Shield s={1} style={{ position: 'relative' }} /></Spring>
    <Burst t={t} at={2} x={300} y={460} n={12} colors={[C.teal, C.gold]} />
    {t >= p && <Spring at={p} style={{ left: 620, top: 280 }}><div style={{ position: 'relative', width: 420, height: 420 }}><Building label="ŞİRKET?" color={C.red} style={{ left: 0, top: 0 }} /><div style={{ position: 'absolute', right: -20, top: 140, width: 40, height: 260, background: '#D9A45A', transform: `rotate(${Math.sin(t / 3) * 6}deg)`, transformOrigin: '50% 100%' }} /></div></Spring>}
    {t >= m && <Spring at={m} style={{ left: 1260, top: 300 }}><Lock s={1.2} style={{ position: 'relative' }} /><div style={{ marginTop: 300, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.green, whiteSpace: 'nowrap' }}>MERSİS KİLİDİ</div></Spring>}
    <Slam at={p} text="PARAVAN ŞİRKET" size={100} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={m} name="click" volume={0.4} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'Eski adresinde', C: OldAddress, sfx: 'whoosh', host: [{ g: 'point', e: 'normal' }] },
  { at: 'habersizken', C: Sleeping, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'icra takibin', C: Enforced, sfx: 'impact', host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'bir sabah', C: MorningBlock, shake: true, host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'Bu sürprizi', C: Shield3, flash: true, uses: ['SMS'], host: [{ g: 'thumbs', e: 'mutlu' }] },
  // ── dava ──
  chapter('İlk kural', { kicker: 'İlk kural', title: 'UYAP dava dosyalarını tara', titleAt: 'UYAP' }),
  search('e-Devlet’e gir', { query: 'Dava Dosyası Sorgulama', type: 'Dava', typeEnd: 'yaz', result: { title: 'Dava Dosyası Sorgulama', org: 'Adalet Bakanlığı', at: 'Adalet' }, click: 'aç' }),
  table('Tarafı olduğun', {
    title: 'Dava Dosyalarım', columns: ['Dosya No', 'Mahkeme', 'Tür', 'Durum'], widths: [22, 34, 22, 22],
    rows: [{ cells: ['2025/•••', '••• Asliye Hukuk', 'Hukuk', { pill: 'Açık', tone: 'warn' }], at: 'hukuk' }],
    cols: [{ col: 0, at: 'dosya numarasını' }, { col: 1, at: 'mahkemesini' }], slam: { text: 'UYAP VATANDAŞ → EVRAK', at: 'UYAP' },
  }),
  // ── icra ──
  chapter('İkinci kritik', { kicker: 'İkinci kritik nokta', title: 'İcra dosyalarını kontrol et', titleAt: 'icra', tone: 'red' }),
  search('Arama çubuğuna İcra', { query: 'İcra Dosyası Sorgulama', type: 'İcra', typeEnd: 'yaz', result: { title: 'İcra Dosyası Sorgulama', org: 'Adalet Bakanlığı' } }),
  { at: 'Adına yeni açılmış', C: NewIcra, uses: ['dosya içeriğine', '7'], host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'Birçok kişi bana', C: CleanMyth, uses: ['oysa', 'yakar'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'yakar', g: 'facepalm', e: 'uzgun' }] },
  { at: 'Şimdi en çok gözden', C: Curtain, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  // ── vergi ──
  chapter('Üçüncü hamle', { kicker: 'Üçüncü hamle', title: 'Gizli vergi, radar ve KYK borçlarına bak', titleAt: 'gizli' }),
  search('Arama çubuğuna Vergi', { query: 'Vergi Borcu Sorgulama', type: 'Vergi', typeEnd: 'yazıp', result: { title: 'Vergi Borcu Sorgulama', org: 'Gelir İdaresi Başkanlığı', at: 'Gelir' }, click: 'aç' }),
  table('Ödemeyi unuttuğun', {
    title: 'Borç Dökümü (temsilî)', columns: ['Tür', 'Tutar', 'Durum'], widths: [44, 28, 28],
    rows: [
      { cells: ['MTV', '•••,•• TL', { pill: 'Ödenmedi', tone: 'warn' }], at: 'MTV' },
      { cells: ['Trafik cezası', '•••,•• TL', { pill: 'Ödenmedi', tone: 'warn' }], at: 'trafik' },
      { cells: ['Köprü geçişi', '•••,•• TL', { pill: 'Ödenmedi', tone: 'warn' }], at: 'köprü' },
    ],
    slam: { text: 'E-HACİZDEN ÖNCE GÖR', at: 'e-haciz' },
  }),
  ask('Sen e-Devlet’ten', { question: 'Bu üç ekranı en son ne zaman kontrol ettin?', hintAt: 'aşağıya' }),
  // ── adres ──
  chapter('Dördüncü detay', { kicker: 'Dördüncü detay', title: 'Yerleşim yeri adresini doğrula', titleAt: 'yerleşim' }),
  { at: 'Yerleşim Yeri Bilgileri', C: AddressCheck, uses: ['güncel', 'muhtara', 'kanunen', 'yanar'], host: [{ g: 'explain' }, { at: 'kanunen', g: 'stop', e: 'ciddi' }] },
  { at: 'Çoğu rehber', C: TearCard, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Aylık güvenlik', {
    title: 'AYLIK GÜVENLİK RUTİNİ',
    items: [
      { text: 'Dava Dosyası Sorgulama', at: 'Aylık' },
      { text: 'İcra Dosyası Sorgulama', at: 'rutinini' },
      { text: 'Vergi Borcu Sorgulama', at: 'üç' },
      { text: 'Yerleşim yeri güncel mi', at: 'sorgulama' },
      { text: 'UETS SMS bildirimi açık', at: 'kontrol' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'SMS KALKANI',
  }),
  midCta('Hak kaybı', { at: 'abone', next: 'SMS KALKANI', Teaser: SmsTeaser }),
  { at: 'Peki her ay', C: Tired, uses: ['SMS'], host: [{ g: 'think', e: 'suphe' }] },
  // ── UETS ──
  chapter('Son hamle', { kicker: 'Son hamle', title: 'UETS ile otomatik uyarı kur', titleAt: 'UETS' }),
  { at: 'e-Devlet’te PTT', C: Uets, uses: ['kayıt', 'SMS bildirimini', 'cebine'], host: [{ g: 'explain' }, { at: 'cebine', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Bu üç kontrol', C: ThreeMin, uses: ['3 dakika', 'UETS’yi'], host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'Adına açılmış gizli', C: Bridge, uses: ['paravan', 'MERSİS'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'paravan', g: 'stop', e: 'saskin' }] },
];
