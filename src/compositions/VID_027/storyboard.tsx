/** VID_027 · Maaş / emekli hesabı haciz blokesi — İİK 83 sınırları, kanıt, icra dairesi, 7 gün şikayet. Yüksek tempo + efekt kataloğu. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BankCard, Building, C, Coin, Doc, F, Lock, Person, Phone, Sfx, Shield, Slam, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta } from '../../tempo/kits';
import { Label, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';
import { CalFlip, Loupe, Odometer, Ring, Scramble, Scrubber, SplitFlap, StrikeReplace, Typing, WordSpot, crash } from '../../tempo/fx2';

export const META: TempoMeta = {
  id: 'VID_027',
  title: 'Maaş ve Emekli Hesabı Haciz Blokesi Nasıl Kaldırılır? Yasal Sınırlar ve Şikayet Rehberi',
  category: 'İcra hukuku · Maaş haczi',
  speed: { hookEnd: 'geçersiz sayılıyor', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'MAAŞ HESABI BLOKESİ', lines: [{ text: 'TAMAMI BLOKE?' }, { text: 'İİK 83 YASAKLAR', tone: 'gold' }, { text: '7 GÜNDE KALDIR', tone: 'red' }], badge: 'İİK 83' },
  endAt: 'Ekrandaki videoda',
};

const UYAP = '#1D3A6E';
const BANK = '#2A3352';
/* ── bu videoya özel çizimler ── */
const Frost: React.FC<{ p: number; w: number; h: number }> = ({ p, w, h }) => <div style={{ position: 'absolute', inset: 0, width: w, height: h, borderRadius: 26, background: `linear-gradient(135deg, rgba(186,220,255,${0.75 * p}), rgba(255,255,255,${0.55 * p}))`, border: `4px solid rgba(47,107,255,${0.6 * p})` }} />;
const Clause: React.FC<{ s?: number; style?: React.CSSProperties; mark?: boolean }> = ({ s = 1, style, mark }) => (
  <div style={{ position: 'absolute', width: 640 * s, padding: 34 * s, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.2)', borderTop: `${12 * s}px solid ${BANK}`, ...style }}>
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 34 * s, color: C.ink }}>KREDİ SÖZLEŞMESİ</div>
    {[0, 1, 2, 3].map((i) => <div key={i} style={{ marginTop: 14 * s, height: 9 * s, width: `${92 - i * 10}%`, borderRadius: 5, background: '#D5DBE7' }} />)}
    <div style={{ marginTop: 18 * s, padding: `${8 * s}px ${12 * s}px`, background: mark ? '#FFE9A8' : 'transparent', fontFamily: F.m, fontWeight: 700, fontSize: 20 * s, color: C.fg }}>md. 14: emekli maaşı bloke onayı</div>
  </div>
);

/* ════════ GİRİŞ ════════ */
const Frozen: React.FC = () => { const { t } = useShot(); const p = r(t, 6, 10);
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 260, top: 300 }}><BankCard style={{ position: 'relative' }} /><Frost p={p} w={560} h={350} /></div>
    <Odometer t={t} at={0} value={0} size={150} color={C.red} suffix="TL" style={{ left: 1020, top: 330 }} />
    <div style={{ position: 'absolute', left: 1020, top: 520, fontFamily: F.u, fontWeight: 800, fontSize: 34, color: C.dim }}>kullanılabilir bakiye · temsilî</div>
    <Spring at={6} style={{ left: 700, top: 220 }}><Lock s={0.9} style={{ position: 'relative' }} /></Spring>
    <Sfx at={6} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Pension: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Bob amp={6} style={{ left: 330, top: 300 }}><Person s={1.3} color="#5E6A94" /></Bob>
    <Flock t={t} at={0} from={[1500, 200]} to={[900, 520]} n={5} kind="coin" dur={14} every={3} />
    <Spring at={10} style={{ left: 1000, top: 380 }}><Lock s={1} style={{ position: 'relative' }} /></Spring>
    <Pop3 t={t} at={2} text="EMEKLİ AYLIĞI" size={110} color={C.hi} style={{ left: 820, top: 120 }} />
    <Sfx at={10} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Unlawful: React.FC = () => { const { t } = useShot(); const c = crash(t, 0);
  return <AbsoluteFill style={{ transform: `translateX(${c.x}px)` }}><Rings t={t} x={960} y={540} color={C.red} max={260} /><Stamp t={t} at={0} text="HUKUKA AYKIRI" size={120} style={{ left: 480, top: 420 }} /><Sfx at={0} name="stamp" volume={0.5} /></AbsoluteFill>; };
const Laws: React.FC = () => { const { t, T } = useShot(); const k = T('5510');
  return <AbsoluteFill>
    <SplitFlap t={t} at={0} from="İİK 00" to="İİK 83" size={150} style={{ left: 260, top: 330 }} />
    {t >= k && <SplitFlap t={t} at={k} from="0000" to="5510" size={150} color={C.hi} style={{ left: 1060, top: 330 }} />}
    <Pop3 t={t} at={k + 6} text="YASAKLAR" size={110} color={C.red} style={{ left: 640, top: 640 }} />
    <Sfx at={k + 6} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const LoanTrap: React.FC = () => { const { t } = useShot(); const doc = <Clause mark />; // CMP-68
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 220, top: 240, transform: `rotate(${-3 + Math.sin(t / 9) * 1}deg)` }}>{doc}</div>
    <Loupe x={1260} y={520} r={190} zoom={1.8} ox={220} oy={180}>{doc}</Loupe>
    <Sfx at={0} name="paper" volume={0.35} />
  </AbsoluteFill>; };
const Void: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, 8)}px)` }}><StrikeReplace t={t} at={4} from="BLOKE ONAYI" to="GEÇERSİZ" size={140} style={{ left: 240, top: 300 }} /><Spring at={10} style={{ left: 760, top: 620 }}><div style={{ padding: '16px 34px', borderRadius: 999, background: C.ink, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>YARGITAY</div></Spring><Sfx at={8} name="impact" volume={0.45} /></AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const Quarter: React.FC = () => { const { t, T } = useShot(); const q = T('dörtte biri'); const i = T('işverene'); // DAT-31
  return <AbsoluteFill>
    <Ring p={t >= q ? 0.25 * r(t, q, 16) : 0} size={420} color={C.red} label="%25" sub="EN FAZLA" style={{ left: 260, top: 300 }} />
    <div style={{ position: 'absolute', left: 260, top: 760, width: 420, textAlign: 'center', fontFamily: F.u, fontWeight: 800, fontSize: 34, color: C.green }}>%75 SENİN</div>
    {t >= i && <Spring at={i} style={{ left: 1220, top: 300 }}><Building label="İŞVEREN" color={BANK} style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>}
    {t >= i && <Flock t={t} at={i + 4} from={[760, 420]} to={[1300, 420]} n={1} kind="note" node={<Doc title="MAAŞ HACZİ" style={{ position: 'relative', transform: 'scale(0.45)', transformOrigin: '0 0' }} />} dur={14} arc={140} />}
  </AbsoluteFill>; };
const Exceptions: React.FC = () => { const { t, T } = useShot(); const a = [T('nafaka'), T('SGK prim'), T('muvafakat')]; const k = T('tek kuruş');
  return <AbsoluteFill>
    <Bob amp={6} style={{ left: 240, top: 300 }}><Person s={1.1} color="#5E6A94" /></Bob>
    <div style={{ position: 'absolute', left: 640, top: 240, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 32, letterSpacing: '0.06em', color: C.dim }}>TEK İSTİSNALAR</div>
      {['Nafaka borcu', 'SGK prim borcu', 'Takipten sonra yazılı açık rıza'].map((l, i) => t < a[i] ? null : <Spring key={l} at={a[i]} origin="0% 50%" style={{ position: 'relative' }}><div style={{ padding: '18px 30px', borderRadius: 16, background: '#fff', borderLeft: `12px solid ${C.hi}`, boxShadow: '0 12px 30px rgba(15,23,42,0.12)', fontFamily: F.u, fontWeight: 800, fontSize: 40, color: C.fg }}>{l}</div></Spring>)}
    </div>
    {t >= k && <Spring at={k} style={{ left: 1380, top: 520 }}><Shield s={1.1} style={{ position: 'relative' }} /></Spring>}
    <Pop3 t={t} at={k} text="TEK KURUŞ YOK" size={80} color={C.green} style={{ left: 640, top: 800 }} />
    {a.map((x, i) => <Sfx key={i} at={x} name="pop" volume={0.3} />)}
  </AbsoluteFill>; };
const Notice: React.FC = () => { const { t, T } = useShot(); const a = T('ayırt etmeden'); const b = T('tamamını'); // DAT-39 Route
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 170, top: 330 }}><Building label="İCRA DAİRESİ" color={UYAP} style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>
    <Trail t={t} at={4} d="M520 480 Q900 200 1300 460" color={C.red} w={10} dur={16} />
    <Flock t={t} at={4} from={[520, 470]} to={[1300, 450]} n={1} kind="note" node={<div style={{ padding: '12px 22px', borderRadius: 12, background: '#fff', border: `5px solid ${C.red}`, fontFamily: F.m, fontWeight: 700, fontSize: 40, color: C.red }}><Scramble t={t} at={4} text="89/1" size={40} color={C.red} /></div>} dur={16} arc={180} />
    {t >= a && <div style={{ position: 'absolute', left: 1240, top: 560, transform: 'scale(0.7)', transformOrigin: '0 0' }}><BankCard style={{ position: 'relative' }} /><Frost p={t >= b ? r(t, b, 10) : 0.3} w={560} h={350} /></div>}
    {t >= b && <Spring at={b} style={{ left: 1430, top: 420 }}><Lock s={0.8} style={{ position: 'relative' }} /></Spring>}
    <Sfx at={b} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Evidence: React.FC = () => { const { t, T } = useShot(); const a = T('son üç ayın'); const b = T('maaş bordronu'); const c = T('Emekli Aylık');
  return <AbsoluteFill>
    <Phone head="Mobil bankacılık" style={{ left: 170, top: 120, transform: 'scale(0.82)', transformOrigin: '0 0' }}>
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>{['Maaş · Ay 1', 'Maaş · Ay 2', 'Maaş · Ay 3'].map((l, i) => <div key={l} style={{ padding: '16px 18px', borderRadius: 12, background: t >= a + i * 3 ? '#E5F6F1' : '#F2F4F8', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: C.fg, display: 'flex', justifyContent: 'space-between' }}>{l}<span style={{ color: C.green }}>{t >= a + i * 3 ? 'PDF ✓' : ''}</span></div>)}</div>
    </Phone>
    {t >= b && <Spring at={b} style={{ left: 720, top: 300 }}><Doc title="MAAŞ BORDROSU" style={{ position: 'relative', transform: 'scale(0.8) rotate(-4deg)', transformOrigin: '0 0' }} /></Spring>}
    {t >= c && <Spring at={c} style={{ left: 1150, top: 260 }}><Win w={600} h={440} style={{ position: 'relative' }}><div style={{ height: 64, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: '#fff' }}>e-Devlet · Emekli Aylık Bilgisi</div><div style={{ padding: 26, fontFamily: F.m, fontSize: 26, color: C.fg, lineHeight: 1.7 }}>Ad Soyad: •••• ••••<br />Aylık: ••.••• TL<br />Banka: Örnek Banka</div></Win></Spring>}
    <Label style={{ left: 1150, top: 720 }} />
    {[a, b, c].map((x, i) => <Sfx key={i} at={x} name="click" volume={0.28} />)}
  </AbsoluteFill>; };
const BranchSays: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Spring at={0} style={{ left: 200, top: 300 }}><Building label="BANKA ŞUBESİ" color={BANK} style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Spring><div style={{ position: 'absolute', left: 660, top: 330 }}><Typing t={t} at={2} text="“İcra yazısı geldi, maaş hesabının tamamını dondurduk. Biz açamayız.”" size={50} w={1100} /></div><Sfx at={0} name="notify" volume={0.35} /></AbsoluteFill>; };
const NetAnswer: React.FC = () => { const { t, T } = useShot(); const e = T('sunuyorum'); const ans = 'İİK madde 83 gereği maaşın dörtte üçüne ve emekli aylığına rızam olmadan bloke konulamaz, icra dairesine resmi yazıyı sunuyorum.';
  return <AbsoluteFill>
    <Spring at={0} d={12} origin="0% 0%" style={{ left: 200, top: 260 }}><div style={{ width: 1300, padding: '40px 50px', borderRadius: 28, background: '#fff', borderLeft: `16px solid ${C.green}`, boxShadow: '0 30px 80px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 800, fontSize: 54, lineHeight: 1.3 }}><WordSpot t={t} at={0} end={e + 4} text={ans} /></div>
    </div></Spring>
    <Stamp t={t} at={e} text="İİK 83" color={C.green} size={70} style={{ left: 1300, top: 790 }} />
    <Sfx at={e} name="stamp" volume={0.45} />
  </AbsoluteFill>; };
const ToOffice: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Pop3 t={t} at={0} text="DİLEKÇE ZAMANI" size={120} color={C.hi} style={{ left: 170, top: 120 }} /><Flock t={t} at={4} from={[300, 600]} to={[1300, 480]} n={1} kind="note" node={<Doc title="DİLEKÇE" style={{ position: 'relative', transform: 'scale(0.5)', transformOrigin: '0 0' }} />} dur={16} arc={160} /><Spring at={2} style={{ left: 1260, top: 380 }}><Building label="İCRA DAİRESİ" color={UYAP} style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }} /></Spring><Sfx at={4} name="whoosh" volume={0.3} /></AbsoluteFill>; };
const UyapRequest: React.FC = () => { const { t, T } = useShot(); const st = [['İlgili icra dosyası', T('ilgili dosyaya')], ['Bloke IBAN: TR•• •••• (maaş hesabı)', T('bloke konulan')], ['Ek: dekont + bordro', T('belgeleyerek')], ['Talep: haksız bloke derhal kaldırılsın', T('derhal')]] as const;
  return <AbsoluteFill>
    <Win w={1300} h={600} style={{ left: 310, top: 190 }}>
      <div style={{ height: 76, background: UYAP, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>UYAP Vatandaş · Bloke kaldırma talebi</div>
      <div style={{ margin: 30, display: 'flex', flexDirection: 'column', gap: 18 }}>{st.map(([l, a]) => <div key={l} style={{ padding: '18px 24px', borderRadius: 14, background: t >= a ? '#E5ECFF' : '#F6F7FB', color: t >= a ? UYAP : '#9AA6C0', fontFamily: F.u, fontWeight: 800, fontSize: 32 }}>{l}{t >= a ? '  ✓' : ''}</div>)}</div>
    </Win>
    <Label style={{ left: 310, top: 820 }} />
    {st.map(([l, a]) => <Sfx key={l} at={a} name="click" volume={0.25} />)}
  </AbsoluteFill>; };
const Court: React.FC = () => { const { t, T } = useShot(); const m = T('İcra Hukuk'); const h = T('Haczedilemezlik'); const i = T('iadesine');
  return <AbsoluteFill>
    <CalFlip t={t} at={0} labels={['1', '2', '3', '4', '5', '6', '7']} every={3} head="GÜN" style={{ left: 170, top: 300 }} />
    {t >= m && <Spring at={m} style={{ left: 620, top: 260 }}><Building label="İCRA HUKUK MAH." color={C.ink} style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>}
    {t >= h && <Spring at={h} style={{ left: 1100, top: 300 }}><Doc title="HACZEDİLEMEZLİK ŞİKAYETİ" style={{ position: 'relative', transform: 'scale(0.75) rotate(3deg)', transformOrigin: '0 0' }} /></Spring>}
    {t >= i && <Flock t={t} at={i} from={[900, 300]} to={[1500, 820]} n={5} kind="coin" dur={14} every={3} />}
    <Burst t={t} at={i} x={1400} y={760} n={12} colors={[C.teal, C.gold]} />
    <Sfx at={i} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const CardTip: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 440, transform: 'scale(0.6) rotate(-6deg)', transformOrigin: '0 0' }}><BankCard style={{ position: 'relative' }} /></div>
    {t >= k && <Spring at={k} d={16} style={{ left: 760, top: 320 }}><div style={{ position: 'relative', width: 900, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>BLOKE KALDIRMA KARTI</div>
      {['Maaşın en fazla %25’i', 'Emekli aylığı: rızasız haciz yok', 'Dilekçe → 7 gün şikayet'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 34, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 3, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
      <Shine t={t} at={k + 20} w={900} h={360} r={28} />
    </div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const TrapTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Slam at={0} text="SÖZLEŞME TUZAĞI" size={110} color={C.hi} style={{ left: 140, top: 170 }} /><Bob amp={6} style={{ left: 200, top: 400 }}><Clause s={0.7} mark style={{ position: 'relative' }} /></Bob>{t >= 12 && <Spring at={12} style={{ left: 1040, top: 360 }}><div style={{ width: 540, height: 380, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.hi }}>İPTAL YOLU</div></Spring>}</AbsoluteFill>; };
const Question: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill><Clause mark style={{ left: 260, top: 280, transform: `rotate(${Math.sin(t / 8) * 2}deg)` }} /><Pop3 t={t} at={4} text="NASIL İPTAL?" size={110} color={C.hi} style={{ left: 1040, top: 440 }} /></AbsoluteFill>; };
const Torn: React.FC = () => { const { t, T } = useShot(); const y = T('Yargıtay'); const m = T('aynı mahkemeden'); const p = t >= y ? r(t, y, 12) : 0;
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 240, top: 280, clipPath: 'polygon(0 0, 52% 0, 46% 100%, 0 100%)', transform: `translateX(${-p * 60}px) rotate(${-p * 6}deg)` }}><Clause mark style={{ position: 'relative' }} /></div>
    <div style={{ position: 'absolute', left: 240, top: 280, clipPath: 'polygon(52% 0, 100% 0, 100% 100%, 46% 100%)', transform: `translateX(${p * 60}px) rotate(${p * 6}deg)` }}><Clause mark style={{ position: 'relative' }} /></div>
    <Stamp t={t} at={y} text="GEÇERSİZ" size={90} style={{ left: 380, top: 720 }} />
    {t >= m && <Spring at={m} style={{ left: 1160, top: 300 }}><Building label="BLOKE KALDIRILIR" color={C.green} style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>}
    <Sfx at={y} name="paper" volume={0.4} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const a = T('1 ila 3'); const b = T('reddedilirse'); const c = T('kesin olarak'); const p = t >= c ? 1 : t >= b ? 0.6 : t >= a ? 0.3 : 0;
  return <AbsoluteFill><Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} /><Scrubber p={p} w={1400} marks={[{ at: 0.3, label: '1–3 İŞ GÜNÜ', color: UYAP }, { at: 0.6, label: 'RET → 7 GÜN', color: C.red }, { at: 1, label: 'BLOKE KALKAR', color: C.green }]} style={{ left: 260, top: 440 }} /></AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const o = T('ödeme emri'); const d = T('durdurabilirsin');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 200, top: 360, transform: 'scale(0.7)', transformOrigin: '0 0' }}><BankCard style={{ position: 'relative' }} /></div>
    {t >= o && <Flock t={t} at={o} from={[1700, 160]} to={[1000, 400]} n={1} kind="note" node={<Doc title="ÖDEME EMRİ" style={{ position: 'relative', transform: 'scale(0.5)', transformOrigin: '0 0' }} />} dur={14} arc={120} />}
    {t >= d && <Spring at={d} style={{ left: 760, top: 300 }}><Shield s={1.3} style={{ position: 'relative' }} /></Spring>}
    {t >= d && <Spring at={d + 4} style={{ left: 1120, top: 640 }}><div style={{ padding: '20px 34px', borderRadius: 999, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 48, color: '#fff' }}>7 GÜNDE DURDUR</div></Spring>}
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  { at: 'İcra yüzünden', C: Frozen, sfx: 'impact', host: [{ g: 'facepalm', e: 'saskin' }] },
  { at: 'emekli aylığına', C: Pension, host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'hukuka aykırıdır', C: Unlawful, flash: true, shake: true, host: [{ g: 'slam', e: 'ciddi' }] },
  { at: 'İcra İflas', C: Laws, uses: ['5510'], host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'hatta kredi', C: LoanTrap, host: [{ g: 'think', e: 'suphe', place: 'cornerL', flip: false }] },
  { at: 'Yargıtay kararıyla', C: Void, flash: true, host: [{ g: 'thumbs', e: 'goz-kirp' }] },
  chapter('Başlangıçta', { kicker: 'Başlangıçta', title: 'Haciz sınırlarını kesin bil', titleAt: 'sınırlarını' }),
  { at: 'Çalışan maaşının', C: Quarter, uses: ['dörtte biri', 'işverene'], host: [{ g: 'explain', e: 'ciddi' }] },
  { at: 'Emekli maaşına ise', C: Exceptions, uses: ['nafaka', 'SGK prim', 'muvafakat', 'tek kuruş'], host: [{ g: 'explain' }, { at: 'tek kuruş', g: 'stop', e: 'ciddi' }] },
  chapter('Devamında', { kicker: 'Devamında', title: 'Blokenin nedenini bil, kanıt topla', titleAt: 'kanıt', tone: 'red' }),
  { at: 'İcra dairesi bankalara', C: Notice, uses: ['ayırt etmeden', 'tamamını'], host: [{ g: 'point', e: 'suphe' }] },
  { at: 'Hemen mobil', C: Evidence, panel: true, uses: ['son üç ayın', 'maaş bordronu', 'Emekli Aylık'], host: [{ g: 'explain', place: 'corner' }] },
  { at: 'Banka şubesi', C: BranchSays, caption: false, host: [{ g: 'shrug', e: 'suphe', place: 'corner' }] },
  { at: 'İİK madde 83 gereği', C: NetAnswer, caption: false, uses: ['sunuyorum'], host: [{ g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi icra dairesine', C: ToOffice, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  chapter('Bundan sonra', { kicker: 'Bundan sonra', title: 'İcra dairesine bloke kaldırma dilekçesi', titleAt: 'dilekçesi' }),
  { at: 'Belgelerinle birlikte', C: UyapRequest, panel: true, uses: ['ilgili dosyaya', 'bloke konulan', 'belgeleyerek', 'derhal'], host: [{ g: 'explain' }, { at: 'derhal', g: 'thumbs', e: 'mutlu' }] },
  ask('Senin de maaş', { question: 'Maaş hesabına ya da emekli aylığına yasal sınırı aşan tam bloke konuldu mu?', hintAt: 'aşağıya' }),
  chapter('Unutmaman gereken', { kicker: 'Unutmaman gereken nokta', title: '7 günde İcra Hukuk Mahkemesi', titleAt: 'mahkemeye', tone: 'red' }),
  { at: 'Blokeyi öğrendiğin', C: Court, uses: ['İcra Hukuk', 'Haczedilemezlik', 'iadesine'], host: [{ g: 'explain', e: 'ciddi' }, { at: 'iadesine', g: 'celebrate', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: CardTip, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('7 gün şikayet', {
    title: 'BLOKE KALDIRMA KARTI',
    items: [
      { text: 'Maaş en fazla %25 · emekli rızasız 0', at: '7 gün' },
      { text: 'Dekont + bordro + Emekli Aylık Bilgisi', at: 'belgeleri' },
      { text: 'İcra dairesine bloke kaldırma dilekçesi', at: 'unutmamak' },
      { text: '7 gün içinde Haczedilemezlik Şikayeti', at: 'bloke kaldırma' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'SÖZLEŞME TUZAĞI',
  }),
  midCta('Yarın karşına', { at: 'abone', next: 'SÖZLEŞME TUZAĞI', Teaser: TrapTeaser }),
  { at: 'Peki bankanın', C: Question, host: [{ g: 'think', e: 'suphe' }] },
  chapter('Kapanışta', { kicker: 'Kapanışta', title: 'Kredi sözleşmesi tuzağını boz', titleAt: 'tuzağını' }),
  { at: 'Kredi çekerken bankanın', C: Torn, uses: ['Yargıtay', 'aynı mahkemeden'], host: [{ g: 'slam', e: 'ciddi' }, { at: 'aynı mahkemeden', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['1 ila 3', 'reddedilirse', 'kesin olarak'], host: [{ g: 'explain' }] },
  { at: 'Maaş ve emekli hesabındaki', C: Bridge, uses: ['ödeme emri', 'durdurabilirsin'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'ödeme emri', g: 'point', e: 'goz-kirp' }] },
];
