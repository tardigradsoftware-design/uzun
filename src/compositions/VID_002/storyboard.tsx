/** VID_002 · MERSİS güvenlik kilidi — her çekim seslendirmedeki ifadeyle başlar; görseller söyleneni gösterir. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { clamp } from '../../core/timing';
import { BankCard, Bubble, Building, C, Center, Check, CoinFlow, Doc, F, House, IdCard, Lock, Mark, Office, Person, Phone, Pop, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { BODY, NextTag, Screen, WX, ask, btn, chapter, checklist, login, midCta, search, typed } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_002',
  title: 'e-Devlet MERSİS Güvenlik Kilidi Nasıl Açılır? Adına Şirket Açılmasını Önleme Rehberi',
  category: 'e-Devlet · MERSİS kilidi',
  speed: { hookEnd: 'açık bırakıyor', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'e-DEVLET', lines: [{ text: 'ADINA ŞİRKET' }, { text: 'AÇILMASIN', tone: 'gold' }, { text: 'MERSİS KİLİDİ', tone: 'red' }], badge: '1 DAKİKA' },
};

/* ════════ GİRİŞ (1.3x) ════════ */
const Leak: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    {[0, 1, 2].map((i) => { const p = r(t, 4 + i * 3, 8, 'backOut'); return <div key={i} style={{ position: 'absolute', left: 730 + (i - 1) * 260 * p, top: 360 + i * 20 * p, transform: `rotate(${(i - 1) * 14 * p}deg) scale(${0.9})`, opacity: 0.5 + 0.2 * i, filter: 'grayscale(1)' }}><IdCard style={{ position: 'relative' }} /></div>; })}
    <Center><div style={{ position: 'relative', width: 460, height: 290, transform: `scale(${0.8 + 0.2 * r(t, 0, 8)})` }}><IdCard /></div></Center>
    <Slam at={10} text="SIZDI" size={150} color={C.red} style={{ left: 760, top: 150 }} rot={-6} />
    <Sfx at={10} name="stamp" volume={0.35} />
  </AbsoluteFill>; };
const AtHome: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Center><div style={{ position: 'relative', width: 520, height: 460, transform: `scale(${0.85 + 0.15 * r(t, 0, 8)})` }}><House style={{ left: 0, top: 0 }}>
    <Person s={0.8} style={{ left: 130, top: 50 }} /><div style={{ position: 'absolute', left: 60, top: 190, width: 240, height: 40, borderRadius: 14, background: '#C8102E' }} />
  </House></div></Center>
    <Slam at={2} text="SEN EVİNDEYKEN" size={120} style={{ left: 170, top: 90 }} /></AbsoluteFill>; };
const Company: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Pop at={0} style={{ left: 760, top: 300 }}><div style={{ position: 'relative', width: 420, height: 560 }}><Office style={{ left: 100, top: 180 }} color="#2A3352" /><div style={{ position: 'absolute', left: 40, top: 100, padding: '14px 26px', borderRadius: 14, background: C.gold, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>ŞİRKET A.Ş.</div></div></Pop>
    {t >= 6 && <div style={{ position: 'absolute', left: 1180, top: 420, transform: `scale(${0.5 * r(t, 6, 8, 'backOut')}) rotate(8deg)`, transformOrigin: '0 0' }}><IdCard style={{ position: 'relative' }} /></div>}
    <Slam at={2} text="ADINA ŞİRKET" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const Director: React.FC = () => { const { t, T } = useShot(); const m = T('müdür');
  return <AbsoluteFill>
    <Pop at={0} style={{ left: 300, top: 320 }}><Doc title="BORÇ" color="#FDE2E4" style={{ position: 'relative' }} /></Pop>
    <Pop at={m - 4} style={{ left: 1000, top: 360 }}><div style={{ position: 'relative', width: 240, height: 420 }}><Person s={1.6} color="#2A3352" style={{ left: 30, top: 0 }} /><div style={{ position: 'absolute', left: 40, top: 200, padding: '10px 22px', borderRadius: 12, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>MÜDÜR</div></div></Pop>
    <Slam at={m} text="MÜDÜR ATANABİLİRSİN" size={110} color={C.red} style={{ left: 170, top: 110 }} />
  </AbsoluteFill>; };
const OneMinute: React.FC = () => { const { t, T } = useShot(); const d = T('dakikada'); const k = T('kilitlemek');
  return <AbsoluteFill>
    <Phone head="e-Devlet" style={{ left: 300, top: 160, transform: `scale(${0.85 + 0.15 * r(t, 0, 8)})` }}>
      <Center>{t >= k && <div style={{ position: 'relative', width: 200, height: 240, transform: `scale(${r(t, k, 8, 'backOut')})` }}><Lock /></div>}</Center>
    </Phone>
    {t >= d && <div style={{ position: 'absolute', left: 900, top: 300, fontFamily: F.d, fontWeight: 900, fontSize: 300, lineHeight: 0.9, letterSpacing: '-0.05em', color: C.hi, transform: `scale(${0.6 + 0.4 * r(t, d, 8)})`, transformOrigin: '0 50%' }}>1 DK</div>}
    <Slam at={k} text="TAMAMEN KİLİTLE" size={100} style={{ left: 900, top: 640 }} />
    <Sfx at={k} name="stamp" volume={0.35} />
  </AbsoluteFill>; };
const OneBox: React.FC = () => { const { t, T } = useShot(); const e = T('eksik');
  return <AbsoluteFill>
    <Pop at={0} style={{ left: 420, top: 320 }}><Check on label="ORTAK" s={1.6} /></Pop>
    <Pop at={4} style={{ left: 420, top: 520 }}><Check on={false} bad={t >= e && Math.floor(t / 5) % 2 === 0} label="YETKİLİ" s={1.6} /></Pop>
    <Slam at={e} text="EKSİK!" size={170} color={C.red} style={{ left: 1100, top: 380 }} rot={-6} />
    <Sfx at={e} name="alert" volume={0.35} />
  </AbsoluteFill>; };
const OpenDoor: React.FC = () => { const { t, T } = useShot(); const a = T('açık'); const open = r(t, 4, 14, 'cubicOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 700, top: 220, width: 420, height: 640, background: '#FFF4D6', borderRadius: 12, boxShadow: `0 0 ${80 * open}px rgba(255,197,61,0.8)` }} />
    <div style={{ position: 'absolute', left: 700, top: 220, width: 420, height: 640, background: '#2A3352', borderRadius: 12, transformOrigin: '0% 50%', transform: `perspective(1400px) rotateY(${-open * 70}deg)` }}><div style={{ position: 'absolute', right: 40, top: 320, width: 26, height: 26, borderRadius: 99, background: C.gold }} /></div>
    <Pop at={10} style={{ left: 1180, top: 480 }}><div style={{ position: 'relative', width: 200, height: 360 }}><Person s={1.3} color="#5E6A94" style={{ left: 20, top: 0 }} /><div style={{ position: 'absolute', left: 14, top: 170, padding: '8px 18px', borderRadius: 10, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 30, color: '#fff' }}>MÜDÜR</div></div></Pop>
    <Slam at={a} text="KAPI AÇIK KALIYOR" size={120} color={C.red} style={{ left: 170, top: 90 }} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const EmptyList: React.FC = () => { const { t, T } = useShot(); const b = T('boş');
  return <Screen head="MERSİS · Kısıtlama İşlemleri" keys={[{ t: 0, x: 960, y: 540, z: 1 }, { t: b, x: 960, y: BODY + 200, z: 1.4 }]}>
    <div style={{ position: 'absolute', left: 60, top: 36, fontFamily: F.u, fontWeight: 800, fontSize: 40, color: C.ink }}>Kısıtlama Kayıtlarım</div>
    <div style={{ position: 'absolute', left: 60, top: 110, width: 1180, height: 300, borderRadius: 16, border: '4px dashed #C9CFDF', display: 'grid', placeItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 40, color: '#8A92A8', opacity: r(t, b - 4, 8) }}>Kayıt bulunamadı</div>
  </Screen>; };
const Myth: React.FC = () => { const { T } = useShot();
  return <AbsoluteFill>
    <Person s={1.4} style={{ left: 220, top: 560 }} />
    <Pop at={0} style={{ left: 200, top: 140 }}><Bubble text="“Kimliğim bende duruyor, haberim olmadan kimse şirket açamaz.”" w={880} /></Pop>
    <Pop at={T('avutuyor')} style={{ left: 1200, top: 380 }}><Mark s={160} style={{ position: 'relative' }} /></Pop>
  </AbsoluteFill>; };
const TaxDebt: React.FC = () => { const { t, T } = useShot(); const m = T('milyonluk');
  return <AbsoluteFill>
    <Pop at={0} style={{ left: 200, top: 360 }}><div style={{ position: 'relative', width: 460, height: 290, filter: 'grayscale(1)' }}><IdCard /></div></Pop>
    <div style={{ position: 'absolute', left: 720, top: 480, height: 18, width: 300 * r(t, T('adına') - 6, 10), background: C.red, borderRadius: 9 }} />
    <Pop at={T('adına')} style={{ left: 1060, top: 300 }}><Doc title="VERGİ BORCU" color="#FDE2E4" style={{ position: 'relative' }} /></Pop>
    <Slam at={m} text="MİLYONLUK BORÇ" size={120} color={C.red} style={{ left: 200, top: 110 }} />
    <Sfx at={m} name="impact" volume={0.35} />
  </AbsoluteFill>; };
const TwoBoxes: React.FC = () => { const { t, T } = useShot(); const i = T('iki'); const d = T('doğru');
  return <AbsoluteFill>
    <Pop at={i} style={{ left: 520, top: 360 }}><Check on={t >= d} label="ORTAK" s={1.8} /></Pop>
    <Pop at={i + 4} style={{ left: 1040, top: 360 }}><Check on={t >= d + 6} label="YETKİLİ" s={1.8} /></Pop>
    <Slam at={T('kritik')} text="ASIL KRİTİK NOKTA" size={110} color={C.hi} style={{ left: 300, top: 130 }} />
    <Sfx at={d} name="pop" volume={0.3} /><Sfx at={d + 6} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const NewApp: React.FC = () => { const { t, T } = useShot(); const y = T('Yeni'); const b = T('bas');
  return <Screen head="MERSİS · Kısıtlama İşlemleri" keys={[{ t: 0, x: 960, y: 540, z: 1 }, { t: y - 6, x: 1350, y: BODY + 60, z: 1.6 }]}>
    <div style={{ position: 'absolute', left: 60, top: 36, fontFamily: F.u, fontWeight: 800, fontSize: 40, color: C.ink }}>Kısıtlama Kayıtlarım</div>
    <div style={{ position: 'absolute', right: 60, top: 24 }}><div style={{ ...btn(t >= b, t >= b && t < b + 5), background: t >= b ? '#8E0B16' : C.blue }}>+ Yeni Başvuru</div></div>
    <div style={{ position: 'absolute', left: 60, top: 140, width: 1180, height: 260, borderRadius: 16, border: '4px dashed #C9CFDF', display: 'grid', placeItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 36, color: '#8A92A8' }}>Kayıt bulunamadı</div>
    <Sfx at={b} name="click" volume={0.35} />
  </Screen>; };
const TypeBoxes: React.FC = () => { const { t, T } = useShot(); const o = T('Ortak'); const y = T('Yetkili');
  return <Screen head="Yeni Başvuru" keys={[{ t: 0, x: 960, y: 540, z: 1 }, { t: o - 4, x: 760, y: BODY + 200, z: 1.5 }]}>
    <div style={{ position: 'absolute', left: 80, top: 40, fontFamily: F.u, fontWeight: 800, fontSize: 36, color: C.ink }}>Kısıtlama Türü</div>
    {t >= o - 2 && <Check on={false} label="Ortak" s={1} style={{ position: 'absolute', left: 80, top: 130, transform: `scale(${r(t, o - 2, 8, 'backOut')})`, transformOrigin: '0 50%' }} />}
    {t >= y - 2 && <Check on={false} label="Yetkili" s={1} style={{ position: 'absolute', left: 80, top: 240, transform: `scale(${r(t, y - 2, 8, 'backOut')})`, transformOrigin: '0 50%' }} />}
  </Screen>; };
const Mistake: React.FC = () => { const { t, T } = useShot(); const s1 = T('sadece'); const y = T('yalnızca'); const m = T('müdürü');
  return <AbsoluteFill>
    <Slam at={0} text="EN SIK HATA" size={130} color={C.red} style={{ left: 170, top: 100 }} />
    <Pop at={s1} style={{ left: 260, top: 380 }}><Check on label="ORTAK" s={1.5} /></Pop>
    <Pop at={s1 + 4} style={{ left: 260, top: 560 }}><Check on={false} bad={t >= y} label="YETKİLİ" s={1.5} /></Pop>
    {t >= m - 4 && <Pop at={m - 4} style={{ left: 1100, top: 340 }}><div style={{ position: 'relative', width: 300, height: 460 }}><Person s={1.6} color="#2A3352" style={{ left: 50, top: 0 }} /><div style={{ position: 'absolute', left: 40, top: 200, padding: '10px 22px', borderRadius: 12, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff' }}>MÜDÜR</div></div></Pop>}
    <Sfx at={y} name="alert" volume={0.35} />
  </AbsoluteFill>; };
const BothBoxes: React.FC = () => { const { t, T } = useShot(); const o = T('hem Ortak'); const y = T('Yetkili'); const d = T('Devam');
  return <>
    <Screen head="Yeni Başvuru" keys={[{ t: 0, x: 760, y: BODY + 200, z: 1.5 }, { t: d - 6, x: 900, y: BODY + 380, z: 1.3 }]}>
      <div style={{ position: 'absolute', left: 80, top: 40, fontFamily: F.u, fontWeight: 800, fontSize: 36, color: C.ink }}>Kısıtlama Türü</div>
      <Check on={t >= o + 4} label="Ortak" s={1} style={{ position: 'absolute', left: 80, top: 130 }} />
      <Check on={t >= y + 2} label="Yetkili" s={1} style={{ position: 'absolute', left: 80, top: 240 }} />
      <div style={{ position: 'absolute', left: 80, top: 380 }}><div style={btn(t >= d, t >= d && t < d + 5)}>Devam Et →</div></div>
    </Screen>
    {t >= y + 8 && <div style={{ position: 'absolute', left: 1240, top: 300, transform: `scale(${0.7 * r(t, y + 8, 8, 'backOut')})`, transformOrigin: '0 0' }}><Shield /></div>}
    <Slam at={T('Tam')} text="TAM KALKAN" size={90} color={C.green} style={{ left: 120, top: 50 }} />
    <Sfx at={o + 4} name="pop" volume={0.3} /><Sfx at={y + 2} name="pop" volume={0.3} /><Sfx at={d} name="click" volume={0.35} />
  </>; };
const Confirm: React.FC = () => { const { t, T } = useShot(); const ok = T('okudum'); const b = T('Tamamla');
  return <Screen head="Bilgilendirme ve Onay" keys={[{ t: 0, x: 960, y: 540, z: 1 }, { t: ok - 6, x: 760, y: BODY + 280, z: 1.5 }, { t: b - 6, x: 860, y: BODY + 400, z: 1.4 }]}>
    {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: 'absolute', left: 80, top: 50 + i * 36, height: 16, width: `${80 - (i % 3) * 12}%`, borderRadius: 8, background: '#D5DBE7' }} />)}
    <Check on={t >= ok + 4} label="Okudum, onaylıyorum" s={0.8} style={{ position: 'absolute', left: 80, top: 260 }} />
    <div style={{ position: 'absolute', left: 80, top: 380 }}><div style={btn(t >= b, t >= b && t < b + 5)}>Başvuruyu Tamamla</div></div>
    <Sfx at={ok + 4} name="pop" volume={0.3} /><Sfx at={b} name="click" volume={0.35} />
  </Screen>; };
const Active: React.FC = () => { const { t, T } = useShot(); const n = T('işlem numaranı');
  return <Screen head="Başvuru Sonucu" keys={[{ t: 0, x: 960, y: 540, z: 1 }, { t: 6, x: 860, y: BODY + 160, z: 1.45 }]}>
    <div style={{ position: 'absolute', left: 80, top: 60, display: 'flex', alignItems: 'center', gap: 24, padding: '24px 34px', borderRadius: 18, background: '#DDF6EE', transform: `scale(${r(t, 2, 8, 'backOut')})`, transformOrigin: '0 50%' }}>
      <div style={{ width: 64, height: 64, borderRadius: 99, background: C.teal, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 44, color: '#fff' }}>✓</div>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 48, color: '#0E6B55' }}>Kısıtlama Aktif</div>
    </div>
    {t >= n && <div style={{ position: 'absolute', left: 80, top: 210, fontFamily: F.m, fontSize: 36, color: C.ink }}>İşlem No: {typed('2026-••••-•••• (temsilî)', t, n, n + 14)}</div>}
    <Sfx at={2} name="success" volume={0.3} />
  </Screen>; };
const Registries: React.FC = () => { const { t, T } = useShot(); const h = T('hiçbir');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 120, top: 220, transform: `scale(${0.7 + 0.3 * r(t, 0, 10, 'backOut')})`, transformOrigin: '50% 50%' }}><Shield s={1.3} style={{ position: 'relative' }} /></div>
    {[0, 1, 2, 3].map((i) => <Pop key={i} at={T('ticaret') - 6 + i * 3} style={{ left: 600 + i * 300, top: 380 }}><div style={{ position: 'relative', width: 240, height: 400 }}><Office style={{ left: 10, top: 60 }} color="#5E6A94" />{t >= h + i * 2 && <div style={{ position: 'absolute', left: 60, top: 150, transform: `scale(${0.6 * r(t, h + i * 2, 8, 'backOut')})`, transformOrigin: '0 0' }}><Lock /></div>}</div></Pop>)}
    <Slam at={T('koruma')} text="KORUMA DEVREDE" size={110} color={C.green} style={{ left: 600, top: 110 }} />
    <Sfx at={h} name="stamp" volume={0.3} />
  </AbsoluteFill>; };
const Guides: React.FC = () => { const { t, T } = useShot(); const a = T('ama'); const k = T('tek kartta');
  return <AbsoluteFill>
    {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 180 + i * 40, top: 240 + i * 30, width: 560, height: 640, borderRadius: 20, background: C.panel2, opacity: (1 - r(t, a + i * 3, 10)) * 0.9, transform: `rotate(${-6 + i * 4 - r(t, a + i * 3, 10) * 20}deg) scale(${1 - 0.3 * r(t, a + i * 3, 10)})` }}><div style={{ margin: 40, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.dim }}>REHBER</div></div>)}
    <Slam at={T('asıl')} text="ASIL FARK" size={140} color={C.hi} style={{ left: 820, top: 160 }} />
    {t >= k && <div style={{ position: 'absolute', left: 900, top: 380, width: 640, height: 420, borderRadius: 28, background: C.white, padding: 44, boxShadow: '0 30px 80px rgba(15,23,42,0.2)', transform: `scale(${r(t, k, 10, 'backOut')}) rotate(${3 - 3 * r(t, k, 10)}deg)` }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 50, color: C.ink }}>TEK KART</div>{[0, 1, 2, 3].map((i) => <div key={i} style={{ marginTop: 26, display: 'flex', gap: 18, alignItems: 'center' }}><div style={{ width: 40, height: 40, borderRadius: 10, background: C.teal }} /><div style={{ height: 16, width: 380 - i * 50, borderRadius: 8, background: '#D5D9E2' }} /></div>)}
    </div>}
    <Sfx at={a} name="paper" volume={0.35} /><Sfx at={k} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const UnlockTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="HUKUKİ TUZAK" size={140} color={C.red} style={{ left: 140, top: 110 }} />
    <Pop at={8} style={{ left: 160, top: 360 }}><div style={{ width: 760, padding: '30px 36px', borderRadius: 24, background: C.white, boxShadow: '0 24px 60px rgba(15,23,42,0.18)', display: 'flex', alignItems: 'center', gap: 28 }}>
      <div style={{ position: 'relative', width: 200, height: 240, transform: 'scale(0.6)', transformOrigin: '0 0', marginRight: -80, marginBottom: -96 }}><Lock /></div>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 52, color: C.fg }}>Kilidi nasıl açarsın?</div></div></Pop>
    <Pop at={14} style={{ left: 160, top: 600 }}><div style={{ width: 760, padding: '30px 36px', borderRadius: 24, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 52, color: C.red, transform: `rotate(${Math.sin(t / 10) * 1}deg)` }}>Adına şirket açıldıysa?</div></Pop>
  </AbsoluteFill>; };
const TwoPaths: React.FC = () => { const { t, T } = useShot(); const h = T('habersiz');
  return <AbsoluteFill>
    <Pop at={T('kendi')} style={{ left: 260, top: 330 }}><div style={{ position: 'relative', width: 420, height: 520 }}><Office style={{ left: 100, top: 160 }} color={C.teal} /><div style={{ position: 'absolute', left: 30, top: 60, padding: '12px 24px', borderRadius: 14, background: C.teal, fontFamily: F.d, fontWeight: 900, fontSize: 38, color: '#fff' }}>KENDİ ŞİRKETİN</div></div></Pop>
    <Pop at={h} style={{ left: 1040, top: 330 }}><div style={{ position: 'relative', width: 460, height: 520 }}><Office style={{ left: 120, top: 160 }} color={C.red} /><div style={{ position: 'absolute', left: 20, top: 60, padding: '12px 24px', borderRadius: 14, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 38, color: '#fff' }}>HABERSİZ ŞİRKET</div></div></Pop>
    <Slam at={T('hangi')} text="HANGİ HAMLE?" size={130} color={C.hi} style={{ left: 560, top: 110 }} />
    {t >= h && <Sfx at={h} name="alert" volume={0.3} />}
  </AbsoluteFill>; };
const Unlock: React.FC = () => { const { t, T } = useShot(); const k = T('Kısıtlamayı'); const b = T('basarak'); const a = T('anında');
  return <>
    <Screen head="MERSİS · Kısıtlama İşlemleri" keys={[{ t: 0, x: 960, y: 540, z: 1 }, { t: k - 6, x: 1300, y: BODY + 120, z: 1.5 }]}>
      <div style={{ position: 'absolute', left: 60, top: 40, display: 'flex', alignItems: 'center', gap: 18, padding: '18px 28px', borderRadius: 16, background: t >= b ? '#F3F5FA' : '#DDF6EE', fontFamily: F.u, fontWeight: 800, fontSize: 40, color: t >= b ? '#8A92A8' : '#0E6B55' }}>{t >= b ? 'Kısıtlama kaldırıldı' : '✓ Kısıtlama Aktif'}</div>
      <div style={{ position: 'absolute', right: 60, top: 120 }}><div style={{ ...btn(t >= b, t >= b && t < b + 5), background: t >= b ? '#8E0B16' : C.red }}>Kısıtlamayı Kaldır</div></div>
    </Screen>
    {t >= a && <Slam at={a} text="KİLİT ANINDA AÇILIR" size={90} color={C.green} style={{ left: 200, top: 860 }} />}
    <Sfx at={b} name="click" volume={0.35} />
  </>; };
const Report: React.FC = () => { const { t, T } = useShot(); const i = T('indirip'); const c = T('Cumhuriyet'); const s = T('sahtecilik');
  return <AbsoluteFill>
    <Pop at={T('MERSİS')} style={{ left: 140, top: 300 }}><Doc title="MERSİS ŞİRKET BİLGİLERİ" style={{ position: 'relative' }} /></Pop>
    {t >= i && <div style={{ position: 'absolute', left: 300, top: 760, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.blue, transform: `translateY(${Math.sin(t / 4) * 6}px)` }}>↓ İNDİR</div>}
    <div style={{ position: 'absolute', left: 520, top: 500, height: 16, width: 240 * r(t, c - 8, 10), background: C.fg, borderRadius: 8 }} />
    {t >= c && <Building label="SAVCILIK" style={{ left: 780, top: 280, transform: `scale(${0.8 * r(t, c, 8, 'backOut')})`, transformOrigin: '0 0' }} />}
    <Pop at={s} style={{ left: 1300, top: 300 }}><Doc title="SUÇ DUYURUSU" color="#FFF4D6" style={{ position: 'relative' }} /></Pop>
    <Slam at={T('aynı gün')} text="AYNI GÜN" size={110} color={C.red} style={{ left: 140, top: 110 }} />
    <Sfx at={s} name="stamp" volume={0.35} />
  </AbsoluteFill>; };
const Instant: React.FC = () => { const { t, T } = useShot(); const s = T('saniye'); const k = T('kaldırana'); const h = T('hiçbir');
  return <AbsoluteFill>
    <Slam at={T('anlıktır')} text="ANLIK" size={240} color={C.green} style={{ left: 170, top: 120 }} />
    {t >= s && <div style={{ position: 'absolute', left: 240, top: 430, width: 200, height: 240, transform: `scale(${r(t, s, 8, 'backOut')})` }}><Lock /></div>}
    {t >= k && <div style={{ position: 'absolute', left: 520, top: 470, fontFamily: F.d, fontWeight: 900, fontSize: 56, lineHeight: 1.1, color: C.fg, opacity: r(t, k, 8) }}>Sen kendi şifrenle<br />kaldırana kadar</div>}
    {[0, 1, 2].map((i) => <Pop key={i} at={h + i * 3} style={{ left: 1150 + i * 220, top: 420 }}><div style={{ position: 'relative', width: 200, height: 360 }}><Office style={{ left: 0, top: 40, transform: 'scale(0.8)' }} color="#8A93AD" /><Mark s={90} style={{ left: 60, top: 0 }} /></div></Pop>)}
    <Sfx at={s} name="stamp" volume={0.3} />
  </AbsoluteFill>; };
const NextUp: React.FC = () => { const { t, T } = useShot(); const k = T('kilitledin'); const u = T('unutulmuş');
  return <AbsoluteFill>
    {t < u - 4 && <div style={{ position: 'absolute', left: 200, top: 300, transform: `scale(${r(t, 0, 10, 'backOut')})` }}><Shield s={1.2} style={{ position: 'relative' }} /></div>}
    <Slam at={k} text="KİLİTLEDİN" size={130} color={C.green} style={{ left: 560, top: 360 }} />
    {t >= u - 4 && <>
      <Slam at={u - 4} text="UNUTULMUŞ PARALAR" size={120} color={C.hi} style={{ left: 170, top: 110 }} />
      <CoinFlow t={t} at={u} from={[400, 700]} to={[1300, 600]} n={10} arc={220} every={1.4} />
      <div style={{ position: 'absolute', left: 1150, top: 480, transform: `scale(${0.6 * r(t, u, 8, 'backOut')})`, transformOrigin: '0 0' }}><BankCard glow /></div>
    </>}
    <Sfx at={u - 4} name="cash" volume={0.3} />
  </AbsoluteFill>; };
const WatchNext: React.FC = () => { const { t, T } = useShot(); const u = T('üç');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 300, width: 922, height: 518, borderRadius: 18, background: C.white, boxShadow: '0 24px 60px rgba(15,23,42,0.18)', display: 'grid', placeItems: 'center', transform: `scale(${0.7 + 0.3 * r(t, 0, 10)})`, opacity: r(t, 0, 6) }}>
      <div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 64, lineHeight: 1.05, color: C.fg }}>SIRADAKİ REHBER<div style={{ marginTop: 18, fontFamily: F.u, fontWeight: 700, fontSize: 36, color: C.dim }}>Unutulmuş paraları hesabına çek</div></div>
    </div>
    {t >= u && <div style={{ display: 'flex', gap: 24, position: 'absolute', left: 1180, top: 160 }}>{['SGK', 'BES', 'BANKA'].map((x, i) => <div key={x} style={{ padding: '14px 26px', borderRadius: 16, background: [C.edv, C.purple, C.green][i], fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff', transform: `scale(${r(t, u + i * 3, 8, 'backOut')})` }}>{x}</div>)}</div>}
    <Slam at={T('oradan')} text="ORADAN DEVAM ET" size={64} color={C.hi} style={{ left: 1180, top: 270 }} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'Sızdırılan', C: Leak, sfx: 'impact', shake: true, host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'sen evinde', C: AtHome, host: [{ g: 'shrug', e: 'normal' }] },
  { at: 'adına şirket', C: Company, sfx: 'whoosh', host: [{ g: 'point', e: 'saskin' }] },
  { at: 'ya da borçlu', C: Director, sfx: 'impact', shake: true, uses: ['müdür'], host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'e-Devlet’ten bu', C: OneMinute, uses: ['dakikada', 'kilitlemek'], host: [{ g: 'thumbs', e: 'mutlu' }] },
  { at: 'ama tek', C: OneBox, uses: ['eksik'], host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'şirket müdürü yapılma', C: OpenDoor, sfx: 'riser', uses: ['açık'], host: [{ g: 'shrug', e: 'saskin', place: 'cornerL', flip: false }] },
  // ── giriş ──
  chapter('Öncelikle', { kicker: 'Öncelikle', title: 'e-Devlet’e güvenli giriş yap', titleAt: 'güvenli' }),
  login('T.C. kimlik', { id: 'T.C.', pass: 'şifrenle', submit: 'giriş' }),
  // ── MERSİS kısıtlama ──
  chapter('Bunun yanında', { kicker: 'Bunun yanında', title: 'MERSİS kısıtlama hizmetini aç', titleAt: 'MERSİS' }),
  search('Ana sayfadaki', { query: 'Ortak Yetkili Kısıtlama', type: 'Ortak', typeEnd: 'yaz', result: { title: 'Ortak veya Yetkili Olunmasına Yönelik Kısıtlama İşlemleri (MERSİS)', org: 'Ticaret Bakanlığı', at: 'Ticaret' }, click: 'tıkla' }),
  { at: 'Ekranda daha önce', C: EmptyList, uses: ['boş'], host: [{ g: 'explain' }] },
  { at: 'Birçok kişi', C: Myth, uses: ['avutuyor'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'avutuyor', g: 'facepalm' }] },
  { at: 'oysa', C: TaxDebt, uses: ['milyonluk', 'adına'], host: [{ g: 'stop', e: 'ciddi' }, { at: 'milyonluk', g: 'slam', e: 'ciddi' }] },
  { at: 'Şimdi asıl', C: TwoBoxes, uses: ['iki', 'doğru', 'kritik'], host: [{ g: 'explain', e: 'mutlu' }] },
  // ── iki kutucuk ──
  chapter('Gelelim asıl', { kicker: 'Gelelim asıl kısma', title: 'İki kutucuğu birden işaretle', titleAt: 'iki', tone: 'red' }),
  { at: 'Sağ üst', C: NewApp, uses: ['Yeni', 'bas'], host: [{ g: 'point' }, { at: 'bas', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Karşına Kısıtlama', C: TypeBoxes, uses: ['Ortak', 'Yetkili'], host: [{ g: 'point', e: 'normal' }] },
  { at: 'Burada en sık', C: Mistake, sfx: 'impact', shake: true, uses: ['sadece', 'yalnızca', 'müdürü'], host: [{ g: 'stop', e: 'ciddi' }, { at: 'müdürü', g: 'facepalm', e: 'uzgun' }] },
  { at: 'Tam kalkan', C: BothBoxes, uses: ['hem Ortak', 'Yetkili', 'Devam', 'Tam'], host: [{ g: 'explain', e: 'mutlu' }, { at: 'birden', g: 'thumbs', e: 'mutlu' }] },
  { ...ask('Sen de daha önce', { question: 'Otel, spor salonu ya da kargoya not düşmeden kimlik fotokopisi verdin mi?', hintAt: 'Aşağıya' }) },
  // ── onay ──
  chapter('Bir diğer', { kicker: 'Bir diğer önemli nokta', title: 'Bilgilendirmeyi onayla, kilidi aktif et', titleAt: 'bilgilendirmeyi' }),
  { at: 'Açılan son', C: Confirm, uses: ['okudum', 'Tamamla'], host: [{ g: 'point' }, { at: 'Tamamla', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Ekranda yeşil', C: Active, sfx: 'success', uses: ['işlem numaranı'], host: [{ g: 'celebrate', e: 'mutlu' }] },
  { at: 'koruma saniyesinde', C: Registries, uses: ['hiçbir', 'ticaret', 'koruma'], host: [{ g: 'thumbs', e: 'goz-kirp' }] },
  { at: 'Çoğu rehber', C: Guides, uses: ['ama', 'tek kartta', 'asıl'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('İşlem adımlarını', {
    title: 'MERSİS GÜVENLİK KARTI',
    items: [
      { text: 'e-Devlet’e güvenli giriş', at: 'İşlem' },
      { text: 'Ortak Yetkili Kısıtlama ara', sub: 'MERSİS', at: 'adımlarını' },
      { text: 'Yeni Başvuru', at: 'unutmamak' },
      { text: 'Ortak + Yetkili birlikte', at: 'MERSİS' },
      { text: 'Onayla → Kısıtlama Aktif', at: 'kontrol' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'KİLİDİ AÇMAK',
  }),
  midCta('Yarın karşına', { at: 'abone', next: 'ŞİRKET KURARSAN', Teaser: UnlockTeaser }),
  { at: 'Peki ileride', C: TwoPaths, uses: ['kendi', 'habersiz', 'hangi'], host: [{ g: 'think', e: 'suphe' }, { at: 'hangi', g: 'shrug', e: 'saskin' }] },
  // ── son ──
  chapter('Son olarak', { kicker: 'Son olarak', title: 'Kendi şirketini kurarsan ya da adın bir şirkette çıktıysa', titleAt: 'ileride' }),
  { at: 'Kendi işini', C: Unlock, uses: ['Kısıtlamayı', 'basarak', 'anında'], host: [{ g: 'point' }, { at: 'anında', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Eğer şu an', C: Report, uses: ['indirip', 'Cumhuriyet', 'sahtecilik', 'MERSİS', 'aynı gün'], host: [{ g: 'stop', e: 'ciddi' }, { at: 'sahtecilik', g: 'slam', e: 'ciddi' }] },
  { at: 'İşlem takvimi', C: Instant, uses: ['saniye', 'kaldırana', 'hiçbir', 'anlıktır'], host: [{ g: 'explain' }, { at: 'hiçbir', g: 'stop', e: 'ciddi' }] },
  { at: 'Kimlik bilgilerini', C: NextUp, sfx: 'swish', uses: ['kilitledin', 'unutulmuş'], host: [{ g: 'celebrate', e: 'mutlu' }, { at: 'unutulmuş', g: 'point', e: 'saskin' }] },
  { at: 'Ekrandaki videoda', C: WatchNext, uses: ['üç', 'oradan'], host: [{ g: 'pointDown', e: 'mutlu', place: 'side', flip: true }, { at: 'oradan', g: 'wave', e: 'mutlu', place: 'side', flip: false }] },
];
