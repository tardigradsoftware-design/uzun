/** VID_018 · Adına kayıtlı telefon hatları: sorgula, kapattır, kendini akla — videoya özel, canlı hareketli çekimler. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, Doc, F, House, IdCard, Lock, Person, Phone, Sfx, Shield, Slam, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search, table, typed } from '../../tempo/kits';
import { Flash, Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';

export const META: TempoMeta = {
  id: 'VID_018',
  title: "e-Devlet'ten Adıma Kayıtlı Telefon Hatları Nasıl Sorgulanır ve İzinsiz Hat Nasıl Kapatılır?",
  category: 'e-Devlet · Hat güvenliği',
  speed: { hookEnd: 'yapman şart', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'e-DEVLET', lines: [{ text: 'ADINA HAT' }, { text: 'AÇILMIŞ OLABİLİR', tone: 'red' }, { text: 'HEMEN SORGULA', tone: 'gold' }], badge: 'BTK' },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Sim: React.FC<{ s?: number; color?: string; label?: string }> = ({ s = 1, color = C.gold, label }) => (
  <div style={{ position: 'relative', width: 220 * s, height: 300 * s, borderRadius: `${20 * s}px ${70 * s}px ${20 * s}px ${20 * s}px`, background: '#fff', border: `${8 * s}px solid #2A3352`, boxShadow: '0 16px 40px rgba(15,23,42,0.2)' }}>
    <div style={{ position: 'absolute', left: 40 * s, top: 90 * s, width: 124 * s, height: 110 * s, borderRadius: 16 * s, background: color, backgroundImage: 'linear-gradient(90deg, transparent 48%, rgba(0,0,0,0.25) 48%, rgba(0,0,0,0.25) 52%, transparent 52%), linear-gradient(0deg, transparent 48%, rgba(0,0,0,0.25) 48%, rgba(0,0,0,0.25) 52%, transparent 52%)' }} />
    {label && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 20 * s, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 30 * s, color: C.red }}>{label}</div>}
  </div>
);
const Sig: React.FC<{ d: string; color?: string; p?: number }> = ({ d, color = '#1F3FA8', p = 1 }) => (
  <svg width="300" height="100" viewBox="0 0 300 100"><path d={d} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" pathLength={1000} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - p)} /></svg>
);

/* ════════ GİRİŞ (1.3x) ════════ */
const Leak: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 500, top: 330 }}><IdCard style={{ position: 'relative' }} /></Spring>
    {Array.from({ length: 16 }, (_, i) => { const p = ((t / 22) + i / 16) % 1; return <div key={i} data-free style={{ position: 'absolute', left: 980 + p * 640, top: 360 + Math.sin(p * 8 + i) * 120 + (i % 4) * 30, fontFamily: F.m, fontWeight: 700, fontSize: 30, color: C.red, opacity: 1 - p }}>{['T.C.', '•••', '1', '0'][i % 4]}</div>; })}
    <Pop3 t={t} at={2} text="SIZDIRILAN KİMLİK" size={100} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={0} name="alert" volume={0.3} />
  </AbsoluteFill>; };
const NewLine: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Rings t={t} x={960} y={520} color={C.red} max={300} from={2} />
    <Spring at={0} d={14} style={{ left: 850, top: 370 }}><Sim label="ADINA" /></Spring>
    <Pop3 t={t} at={4} text="TEK BİR HAT" size={120} color={C.fg} style={{ left: 170, top: 100 }} />
    <Sfx at={0} name="pop" volume={0.4} />
  </AbsoluteFill>; };
const Suspect: React.FC = () => { const { t, T } = useShot(); const b = T('bahis');
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, 6, 16)}px)` }}>
    <Spring at={0} style={{ left: 560, top: 220 }}><div style={{ position: 'relative', width: 800, height: 600, borderRadius: 24, background: '#E8B970' }}><div style={{ position: 'absolute', left: 30, top: -40, width: 260, height: 60, borderRadius: '16px 16px 0 0', background: '#D9A45A' }} /><div style={{ position: 'absolute', left: 60, top: 60, fontFamily: F.d, fontWeight: 900, fontSize: 50, color: '#6E470E' }}>SORUŞTURMA DOSYASI</div><Person s={1.4} color="#5E6A94" style={{ left: 320, top: 200 }} /></div></Spring>
    <Stamp t={t} at={6} text="ŞÜPHELİ" size={110} style={{ left: 700, top: 560 }} />
    {t >= b && <Spring at={b} style={{ left: 1420, top: 260 }}><div style={{ padding: '16px 26px', borderRadius: 16, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 34, color: C.red }}>YASA DIŞI BAHİS</div></Spring>}
    <Sfx at={6} name="stamp" volume={0.5} />
  </AbsoluteFill>; };
const ShopOnly: React.FC = () => { const { t, T } = useShot(); const y = T('yetmez'); const shut = r(t, 4, 10, 'cubicIn');
  return <AbsoluteFill>
    <Bob amp={3} style={{ left: 260, top: 300 }}><Building label="BAYİ" color={C.blue} style={{ position: 'relative' }} /></Bob>
    <div style={{ position: 'absolute', left: 340, top: 470, width: 260, height: 200 * shut, background: 'repeating-linear-gradient(0deg, #8A93AD 0 16px, #6E789A 16px 32px)' }} />
    <Spring at={8} style={{ left: 1000, top: 320 }}><Doc title="ESKİ KAYITLAR" style={{ position: 'relative' }} /></Spring>
    {t >= y && <div style={{ position: 'absolute', left: 980, top: 760, fontFamily: F.d, fontWeight: 900, fontSize: 110, color: C.red, transform: `rotate(-5deg) scale(${Math.max(0, sp(t, y, 10))})` }}>✕ YETMEZ</div>}
    <Sfx at={4} name="paper" volume={0.3} /><Sfx at={y} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Cleared: React.FC = () => { const { t, T } = useShot(); const h = T('hukuki'); const hit = r(t, h, 6, 'cubicIn');
  return <AbsoluteFill>
    <svg data-free width="320" height="240" viewBox="0 0 130 100" style={{ position: 'absolute', left: 600, top: 200 + hit * 80, transform: `rotate(${-40 + hit * 40}deg)`, transformOrigin: '100% 100%' }}><rect x="10" y="10" width="70" height="34" rx="8" fill="#8A5A12" /><rect x="70" y="20" width="56" height="12" rx="6" fill="#8A5A12" /></svg>
    {t >= h + 6 && <Spring at={h + 6} style={{ left: 1100, top: 260 }}><Shield s={1.4} style={{ position: 'relative' }} /></Spring>}
    <Burst t={t} at={h + 6} x={1280} y={460} n={16} colors={[C.teal, C.gold]} />
    <Pop3 t={t} at={h + 6} text="KENDİNİ AKLA" size={110} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={h + 6} name="impact" volume={0.4} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const SignatureAnswer: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const i = T('İmza bana'); const e = T('alın'); const ans = 'İmza bana ait değil, ıslak imzalı sözleşme örneğini çıkarın ve kapatma talebimi yazılı kayda alın.';
  return <AbsoluteFill>
    <Bob amp={4} style={{ left: 150, top: 120 }}><Person s={1} color={C.blue} style={{ position: 'relative' }} /></Bob>
    <Spring at={2} style={{ left: 320, top: 100 }}><div style={{ width: 960, padding: '24px 34px', borderRadius: 30, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', fontFamily: F.u, fontWeight: 700, fontSize: 40, color: C.fg }}>“Hat yıllar önce açılmış, borcu ödenmeden kapatamayız.”</div></Spring>
    <div style={{ position: 'absolute', left: 1340, top: 280, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 22, color: C.dim }}>SENİN İMZAN</div><Sig d="M10 70 C60 10, 90 90, 140 40 S220 20, 290 50" p={r(t, 4, 14)} />
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.red }}>≠</div>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 22, color: C.dim }}>SÖZLEŞMEDEKİ</div><Sig d="M10 40 L60 80 L110 20 L160 80 L210 30 L290 60" color={C.red} p={r(t, 10, 14)} />
    </div>
    {t >= n - 4 && <Spring at={n - 4} d={12} origin="0% 0%" style={{ left: 200, top: 420 }}><div style={{ width: 1080, padding: '30px 40px', borderRadius: 24, background: '#fff', borderLeft: `14px solid ${C.green}`, boxShadow: '0 24px 60px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 28, letterSpacing: '0.06em', color: C.green }}>SENİN NET CEVABIN</div>
      <div style={{ marginTop: 12, fontFamily: F.u, fontWeight: 700, fontSize: 42, lineHeight: 1.3, color: C.fg }}>{typed(ans, t, i, e + 6)}</div>
    </div></Spring>}
    <Stamp t={t} at={e} text="YAZILI KAYIT" color={C.green} size={54} style={{ left: 1000, top: 800 }} />
    <Sfx at={e} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const SameDay: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <svg data-free width="300" height="300" viewBox="0 0 100 100" style={{ position: 'absolute', left: 300, top: 360 }}><circle cx="50" cy="50" r="44" fill="#fff" stroke="#2A3352" strokeWidth="6" /><line x1="50" y1="50" x2="50" y2="20" stroke="#2A3352" strokeWidth="6" strokeLinecap="round" transform={`rotate(${t * 2} 50 50)`} /><line x1="50" y1="50" x2="50" y2="12" stroke={C.red} strokeWidth="3" strokeLinecap="round" transform={`rotate(${t * 24} 50 50)`} /></svg>
    <Trail t={t} at={4} d="M620 520 Q900 300 1200 500" color={C.hi} w={10} dur={16} />
    <Bob amp={4} style={{ left: 1200, top: 320 }}><Building label="ANA BAYİ" color={C.blue} style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Bob>
    <Pop3 t={t} at={2} text="AYNI GÜN" size={130} color={C.hi} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const CancelLine: React.FC = () => { const { t, T } = useShot(); const g = T('ekran görüntüsünü'); const n = T('nüfus'); const i = T('iptal ettir'); const b = T('iptal belgesini'); const cut = r(t, i, 8, 'cubicIn');
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, i + 6)}px)` }}>
    <Phone head="Mobil hatlar" style={{ left: 150, top: 150, transform: 'scale(0.8)', transformOrigin: '0 0' }}>{['0 5•• •• 12', '0 5•• •• 47'].map((x, k) => <div key={x} style={{ margin: '18px 20px 0', padding: 18, borderRadius: 14, background: k === 1 ? '#FDE2E4' : '#F6F7FB', fontFamily: F.m, fontWeight: 700, fontSize: 26, color: k === 1 ? C.red : C.fg }}>{x}{k === 1 ? '  ?' : ''}</div>)}</Phone>
    <Rings t={t} x={330} y={390} color={C.red} max={90} from={1} />
    <Flash t={t} at={g} />
    {t >= n && <Spring at={n} style={{ left: 560, top: 260 }}><IdCard style={{ position: 'relative', transform: 'scale(0.6)', transformOrigin: '0 0' }} /></Spring>}
    {t >= i - 4 && <div style={{ position: 'absolute', left: 900, top: 300 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, clipPath: 'inset(0 50% 0 0)', transform: `translate(${-cut * 40}px, ${cut * 30}px) rotate(${-cut * 14}deg)` }}><Sim /></div>
      <div style={{ position: 'absolute', left: 0, top: 0, clipPath: 'inset(0 0 0 50%)', transform: `translate(${cut * 40}px, ${cut * 30}px) rotate(${cut * 14}deg)` }}><Sim /></div>
    </div>}
    <Burst t={t} at={i + 6} x={1010} y={450} n={14} />
    {t >= b && <Spring at={b} style={{ left: 1260, top: 220 }}><div style={{ width: 460, padding: 30, borderRadius: 16, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.18)', fontFamily: F.u, fontWeight: 800, fontSize: 28, color: C.fg }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 36 }}>İPTAL BELGESİ</div>{['Tarih: ••.••.2025', 'Saat: ••:••', 'İmza / kaşe ✓'].map((x, k) => <div key={x} style={{ marginTop: 12, transform: `scale(${Math.max(0, sp(t, b + 4 + k * 4, 10))})`, transformOrigin: '0 50%' }}>{x}</div>)}</div></Spring>}
    <Sfx at={g} name="click" volume={0.45} /><Sfx at={i + 6} name="impact" volume={0.4} /><Sfx at={b} name="paper" volume={0.3} />
  </AbsoluteFill>; };
const SimCard: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <Bob amp={10} rot={4} style={{ left: 240, top: 380 }}><Sim s={1.3} color={C.teal} /></Bob>
    {t >= k && <Spring at={k} d={16} style={{ left: 760, top: 320 }}><div style={{ width: 880, borderRadius: '28px 90px 28px 28px', background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>HAT GÜVENLİĞİ KARTI</div>
      {['Mobil + sabit hat sorgula', 'Aynı gün bayide iptal + belge', 'BTK şikayeti + savcılık'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 36, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 4, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
    </div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const CrimeTeaser: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Slam at={0} text="HAT SUÇTA KULLANILDIYSA?" size={90} color={C.red} style={{ left: 140, top: 170 }} />
    <Bob amp={8} style={{ left: 240, top: 380 }}><Sim s={1} label="?" /></Bob>
    {t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.hi }}>AKLAN</div></Spring>}
  </AbsoluteFill>; };
const UsedInCrime: React.FC = () => { const { t, T } = useShot(); const d = T('dolandırıcılıkta');
  return <AbsoluteFill>
    <Bob amp={6} style={{ left: 300, top: 360 }}><Sim s={1} label="ADINA" /></Bob>
    {t >= d && <Trail t={t} at={d} d="M560 520 Q900 300 1200 480" color={C.red} w={10} dur={14} />}
    {t >= d + 8 && <Spring at={d + 8} style={{ left: 1200, top: 330 }}><Doc title="DOLANDIRICILIK DOSYASI" style={{ position: 'relative' }} color="#FDE2E4" /></Spring>}
    <Pop3 t={t} at={d + 10} text="NASIL AKLANIRSIN?" size={96} color={C.hi} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const Prosecutor: React.FC = () => { const { t, T } = useShot(); const b = T('Başsavcılığı’na'); const s = T('suç duyurusunda'); const n = T('dosya numaranı');
  return <AbsoluteFill>
    {t >= b && <Spring at={b} style={{ left: 1160, top: 240 }}><Building label="BAŞSAVCILIK" color="#2A3352" style={{ position: 'relative' }} /></Spring>}
    <Flock t={t} at={b + 2} from={[300, 700]} to={[1360, 420]} n={3} kind="note" node={<div style={{ width: 100, height: 130, borderRadius: 10, background: '#fff', border: '4px solid #2A3352' }} />} every={2.4} dur={18} arc={240} />
    {t >= s && <Spring at={s} style={{ left: 200, top: 280 }}><Doc title="SUÇ DUYURUSU" style={{ position: 'relative' }} /></Spring>}
    {t >= n && <Spring at={n} style={{ left: 600, top: 640 }}><div style={{ padding: '18px 34px', borderRadius: 16, background: C.purple, fontFamily: F.m, fontWeight: 700, fontSize: 40, color: '#fff' }}>Dosya No: 2025/•••• ✓</div></Spring>}
    <Sfx at={s} name="paper" volume={0.35} /><Sfx at={n} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const g = T('birkaç gün'); const o = T('ömür boyu'); const prog = t >= o ? 0.5 + 0.5 * r(t, o, 22) : t >= g ? 0.5 * r(t, g, 18) : 0;
  return <AbsoluteFill>
    <Pop3 t={t} at={0} text="SÜREÇ TAKVİMİ" size={110} color={C.hi} style={{ left: 170, top: 100 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400, height: 20, borderRadius: 10, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1400 * prog, height: 20, borderRadius: 10, background: C.teal }} />
    {t >= g && <Spring at={g} style={{ left: 260, top: 600 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.blue }}>BİRKAÇ GÜN</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Bayi itirazı + BTK ile hat kapanır</div></Spring>}
    {t >= o && <Spring at={o} style={{ left: 980, top: 560 }}><div style={{ display: 'flex', gap: 24, alignItems: 'center' }}><Shield s={0.6} style={{ position: 'relative' }} /><div><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.green }}>ÖMÜR BOYU</div><div style={{ fontFamily: F.u, fontWeight: 700, fontSize: 30, color: C.dim }}>Savcılık tutanağı seni aklar</div></div></div></Spring>}
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const m = T('tapulu');
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 200, top: 340 }}><Sim s={0.9} color={C.teal} label="✓" /></Spring>
    <Burst t={t} at={2} x={300} y={480} n={12} colors={[C.teal, C.gold]} />
    {t >= m && <Spring at={m} style={{ left: 760, top: 300 }}><House style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Spring>}
    {t >= m + 8 && <Spring at={m + 8} style={{ left: 900, top: 220 }}><Lock s={0.8} style={{ position: 'relative' }} /></Spring>}
    <Slam at={m + 8} text="TAPU KİLİDİ" size={100} color={C.hi} style={{ left: 1260, top: 420 }} />
    <Sfx at={m + 8} name="click" volume={0.4} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'Sızdırılan kimlik', C: Leak, sfx: 'whoosh', host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'tek bir telefon', C: NewLine, sfx: 'impact', host: [{ g: 'point', e: 'ciddi' }] },
  { at: 'bir sabah', C: Suspect, shake: true, uses: ['bahis'], host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'Üstelik tanımadığın', C: ShopOnly, uses: ['yetmez'], host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }] },
  { at: 'kendini geçmiş', C: Cleared, flash: true, uses: ['hukuki'], host: [{ g: 'thumbs', e: 'mutlu' }] },
  // ── mobil hat ──
  chapter('İlk aşamada', { kicker: 'İlk aşamada', title: 'e-Devlet’ten tüm mobil hatlarını listele', titleAt: 'mobil' }),
  search('e-Devlet’e giriş', { query: 'Mobil Hat Sorgulama', type: 'Mobil', typeEnd: 'yaz', result: { title: 'Mobil Hat Sorgulama', org: 'Bilgi Teknolojileri ve İletişim Kurumu (BTK)', at: 'Bilgi' }, click: 'tıkla' }),
  table('Türkiye’deki tüm', {
    title: 'Adıma Kayıtlı Mobil Hatlar', columns: ['Operatör', 'Numara', 'Tür'], widths: [34, 36, 30],
    rows: [
      { cells: ['Örnek Operatör', '0 5•• ••• •• 12', 'Faturalı'], at: 'faturalı' },
      { cells: ['Temsilî GSM', '0 5•• ••• •• 47', { pill: 'Tanımıyorum?', tone: 'danger' }], at: 'faturasız' },
    ],
    focus: { row: 1, at: 'tek ekranda' }, slam: { text: 'TEK EKRANDA', at: 'tek ekranda' },
  }),
  // ── sabit hat ──
  chapter('Ardından', { kicker: 'Ardından', title: 'Sabit hat ve internet aboneliklerini kontrol et', titleAt: 'sabit' }),
  search('Arama çubuğuna Sabit', { query: 'Sabit Hat Sorgulama', type: 'Sabit', typeEnd: 'yazarak', result: { title: 'Sabit Hat Sorgulama', org: 'BTK', at: 'ev telefonu' } }),
  { at: 'Bayi görevlisi', C: SignatureAnswer, caption: false, uses: ['net cevap', 'İmza bana', 'alın'], host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] },
  { at: 'Şimdi aynı gün', C: SameDay, sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] },
  // ── bayi ──
  chapter('Hemen peşinden', { kicker: 'Hemen peşinden', title: 'Tanımadığın hat varsa aynı gün kapattır', titleAt: 'tanımadığın' }),
  { at: 'Listede kullanmadığın', C: CancelLine, uses: ['ekran görüntüsünü', 'nüfus', 'iptal ettir', 'iptal belgesini'], host: [{ g: 'explain' }, { at: 'iptal ettir', g: 'slam', e: 'ciddi' }, { at: 'iptal belgesini', g: 'thumbs', e: 'mutlu' }] },
  ask('Sen e-Devlet mobil', { question: 'Mobil hat sorgulamada adını bilmediğin eski bir numarayla karşılaştın mı?', hintAt: 'aşağıya' }),
  // ── BTK ──
  chapter('Kritik kontrol', { kicker: 'Kritik kontrol', title: 'BTK resmi şikayet kaydı aç', titleAt: 'BTK', tone: 'red' }),
  form('e-Devlet’te BTK', {
    title: 'BTK Tüketici Şikayet Bildirimi',
    fields: [
      { label: 'Konu', value: 'İzinsiz hat açılışı · operatör ve bayi', at: 'izinsiz' },
      { label: 'Ekler', value: 'Ekran görüntüsü + iptal belgesi', at: 'ekran' },
    ],
    save: { label: 'Şikayet Oluştur', at: 'oluştur' }, success: 'Şikayet kaydedildi',
  }),
  { at: 'Çoğu rehber', C: SimCard, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Kontrol ve iptal', {
    title: 'BTK HAT GÜVENLİĞİ KARTI',
    items: [
      { text: 'Mobil Hat Sorgulama', at: 'Kontrol' },
      { text: 'Sabit Hat Sorgulama', at: 'iptal' },
      { text: 'Aynı gün bayide iptal + belge', at: 'sırasını' },
      { text: 'BTK şikayeti', at: 'BTK' },
      { text: 'Savcılığa bildirim', at: 'hat güvenliği' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'KENDİNİ AKLA',
  }),
  midCta('Tek bir hak', { at: 'abone', next: 'KENDİNİ AKLA', Teaser: CrimeTeaser }),
  { at: 'Peki o hat', C: UsedInCrime, uses: ['dolandırıcılıkta'], host: [{ g: 'think', e: 'suphe' }] },
  // ── savcılık ──
  chapter('Ve son olarak', { kicker: 'Ve son olarak', title: 'Savcılık bildirimi ile kendini akla', titleAt: 'savcılık' }),
  { at: 'O hat kapatılmadan', C: Prosecutor, uses: ['Başsavcılığı’na', 'suç duyurusunda', 'dosya numaranı'], host: [{ g: 'explain', e: 'ciddi' }, { at: 'dosya numaranı', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Süreç takvimi', C: Timeline, uses: ['birkaç gün', 'ömür boyu'], host: [{ g: 'explain' }] },
  { at: 'Adına kayıtlı gizli', C: Bridge, uses: ['tapulu'], host: [{ g: 'thumbs', e: 'mutlu' }] },
];
