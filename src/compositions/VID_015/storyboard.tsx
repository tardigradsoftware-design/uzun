/** VID_015 · Yapay zekâ ses klonlama dolandırıcılığı ve aile parolası — videoya özel, canlı hareketli çekimler. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Building, C, Doc, F, House, IdCard, Lock, Person, Phone, Sfx, Shield, Slam, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { ask, chapter, checklist, midCta, typed } from '../../tempo/kits';
import { Stamp } from '../../tempo/props';
import { Bob, Burst, Flock, Pop3, Rings, Shine, Spring, Trail, jolt, sp } from '../../tempo/fx';

export const META: TempoMeta = {
  id: 'VID_015',
  title: 'Yapay Zeka Ses ve Görüntü Klonlama Dolandırıcılığından Nasıl Korunulur? Aile Güvenlik Rehberi',
  category: 'Dijital güvenlik · Aile',
  speed: { hookEnd: 'hemen kuralım', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'YAPAY ZEKA', lines: [{ text: 'SESİN' }, { text: 'KOPYALANDI', tone: 'red' }, { text: 'AİLE PAROLASI', tone: 'gold' }], badge: '10 SANİYE' },
  endAt: 'Ekrandaki videoda',
};

/* ── bu videoya özel çizimler ── */
const Wave: React.FC<{ t: number; w?: number; h?: number; color?: string; flat?: boolean; n?: number }> = ({ t, w = 420, h = 140, color = C.blue, flat, n = 28 }) => (
  <div data-free style={{ display: 'flex', alignItems: 'center', gap: w / n / 3, width: w, height: h }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ flex: 1, height: flat ? 6 : 10 + Math.abs(Math.sin(t / 3 + i * 0.7) * Math.cos(i * 0.4)) * (h - 10), borderRadius: 99, background: color }} />)}</div>
);
const Chip: React.FC<{ t: number; s?: number }> = ({ t, s = 1 }) => (
  <div style={{ position: 'relative', width: 240 * s, height: 240 * s, borderRadius: 36 * s, background: '#2A3352', display: 'grid', placeItems: 'center', boxShadow: `0 0 ${30 + Math.sin(t / 3) * 20}px rgba(107,63,209,0.6)` }}>
    {[0, 1, 2, 3].map((k) => <div key={k} style={{ position: 'absolute', [['left', 'right', 'top', 'bottom'][k]]: -24 * s, [k < 2 ? 'top' : 'left']: 40 * s, width: k < 2 ? 24 * s : 160 * s, height: k < 2 ? 160 * s : 24 * s, background: `repeating-linear-gradient(${k < 2 ? 0 : 90}deg, #8A93AD 0 ${10 * s}px, transparent ${10 * s}px ${22 * s}px)` }} />)}
    <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 90 * s, color: C.purple }}>AI</div>
  </div>
);
const Caller: React.FC<{ t: number; name: string; ring?: boolean; style?: React.CSSProperties; children?: React.ReactNode }> = ({ t, name, ring = true, style, children }) => (
  <Phone head={name} style={{ transform: `scale(0.85) rotate(${ring ? Math.sin(t * 2.4) * 3 : 0}deg)`, transformOrigin: '50% 50%', ...style }}>{children}</Phone>
);
const Family: React.FC<{ s?: number; style?: React.CSSProperties }> = ({ s = 1, style }) => (
  <div style={{ position: 'absolute', width: 420 * s, height: 240 * s, ...style }}>
    {[[0, 1.1, '#2A3352'], [110, 1, '#5E6A94'], [230, 0.75, C.hi], [320, 0.65, C.teal]].map(([x, k, c], i) => <Person key={i} s={(k as number) * s} color={c as string} style={{ left: (x as number) * s, top: (240 - 220 * (k as number)) * s }} />)}
  </div>
);

/* ════════ GİRİŞ (1.3x) ════════ */
const ThreeSec: React.FC = () => { const { t } = useShot(); const p = Math.min(1, t / 26);
  return <AbsoluteFill>
    <Bob amp={6} style={{ left: 760, top: 150 }}><Phone head="Profil · Video" style={{ position: 'relative', transform: 'scale(0.9)', transformOrigin: '0 0' }}>
      <div style={{ margin: 20, height: 420, borderRadius: 20, background: 'linear-gradient(160deg, #BFD3F2, #E5ECFF)', display: 'grid', placeItems: 'center' }}><div style={{ width: 0, height: 0, borderLeft: '70px solid rgba(15,23,42,0.7)', borderTop: '44px solid transparent', borderBottom: '44px solid transparent' }} /></div>
      <div style={{ margin: '0 20px', height: 10, borderRadius: 5, background: '#E3E7EF' }}><div style={{ width: `${p * 100}%`, height: '100%', borderRadius: 5, background: C.red }} /></div>
    </Phone></Bob>
    <Pop3 t={t} at={2} text="3 SANİYE" size={150} color={C.red} style={{ left: 170, top: 380 }} />
  </AbsoluteFill>; };
const CloneVoice: React.FC = () => { const { t } = useShot(); const dup = r(t, 10, 12, 'backOut');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 420 }}><Wave t={t} color={C.blue} /></div>
    <Spring at={2} style={{ left: 840, top: 380 }}><Chip t={t} /></Spring>
    <Flock t={t} at={3} from={[380, 480]} to={[960, 500]} n={5} kind="note" node={<div style={{ width: 14, height: 70, borderRadius: 7, background: C.blue }} />} every={1.2} dur={12} arc={120} />
    {t >= 10 && <div style={{ position: 'absolute', left: 1260, top: 420, transform: `scale(${dup})`, transformOrigin: '0 50%' }}><Wave t={t} color={C.red} w={480} /></div>}
    <Pop3 t={t} at={10} text="BİREBİR KOPYA" size={100} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={3} name="swish" volume={0.3} /><Sfx at={10} name="riser" volume={0.3} />
  </AbsoluteFill>; };
const MomCall: React.FC = () => { const { t, T } = useShot(); const a = T('acil para');
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, a)}px)` }}>
    <Rings t={t} x={500} y={500} color={C.red} max={300} />
    <Caller t={t} name="Oğlum arıyor" style={{ left: 300, top: 150 }}><div style={{ marginTop: 160, display: 'grid', placeItems: 'center' }}><Wave t={t} color={C.red} w={260} h={120} n={18} /></div></Caller>
    <Bob amp={5} style={{ left: 820, top: 560 }}><Person s={1.3} color={C.hi} style={{ position: 'relative' }} /></Bob>
    <div style={{ position: 'absolute', left: 770, top: 480, padding: '8px 18px', borderRadius: 12, background: C.hi, fontFamily: F.u, fontWeight: 800, fontSize: 26, color: '#fff' }}>ANNE</div>
    {t >= a && <><Flock t={t} at={a} from={[960, 620]} to={[1560, 300]} n={7} kind="note" every={1.4} dur={18} arc={200} /><Spring at={a} style={{ left: 1420, top: 200 }}><div style={{ padding: '16px 26px', borderRadius: 16, background: '#FDE2E4', fontFamily: F.m, fontWeight: 700, fontSize: 30, color: C.red }}>TR•• ••••</div></Spring></>}
    <Slam at={a} text="ACİL PARA" size={120} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={0} name="notify" volume={0.35} /><Sfx at={a} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const LockedMind: React.FC = () => { const { t } = useShot(); const shut = r(t, 4, 8, 'backOut');
  return <AbsoluteFill>
    <Rings t={t} x={960} y={520} color={C.red} max={360} n={4} />
    <svg data-free width="420" height="360" viewBox="0 0 120 100" style={{ position: 'absolute', left: 750, top: 300 }}><path d="M30 80 Q8 76 10 54 Q4 34 22 26 Q26 8 48 10 Q60 0 74 10 Q96 8 100 28 Q116 38 108 58 Q112 80 88 82 Z" fill="#F2A7B5" stroke="#B23A50" strokeWidth="3" />{[0, 1, 2].map((k) => <path key={k} d={`M${36 + k * 18} 24 Q${44 + k * 18} 46 ${32 + k * 20} 70`} fill="none" stroke="#B23A50" strokeWidth="3" />)}</svg>
    <div style={{ position: 'absolute', left: 860, top: 230 - (1 - shut) * 60, transform: `scale(${shut})` }}><Lock s={1} style={{ position: 'relative' }} /></div>
    <Pop3 t={t} at={6} text="MANTIK KİLİTLENİR" size={100} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={5} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const FamilyShield: React.FC = () => { const { t, T } = useShot(); const k = T('10'); const left = t < k ? 10 : Math.max(0, 10 - Math.floor((t - k) / 1.5));
  return <AbsoluteFill>
    <Spring at={0} d={16} style={{ left: 560, top: 180 }}><svg width="560" height="640" viewBox="0 0 260 300"><path d="M130 12 L240 52 V140 C240 214 190 262 130 288 C70 262 20 214 20 140 V52 Z" fill="rgba(15,175,147,0.18)" stroke={C.teal} strokeWidth="10" /></svg></Spring>
    <Family s={1} style={{ left: 640, top: 420 }} />
    <div style={{ position: 'absolute', left: 560, top: 180 }}><Shine t={t} at={8} w={560} h={640} r={40} /></div>
    {t >= k && <Spring at={k} style={{ left: 1300, top: 360 }}><div style={{ width: 300, height: 300, borderRadius: 999, background: '#fff', border: `14px solid ${C.hi}`, display: 'grid', placeItems: 'center' }}><div style={{ textAlign: 'center', fontFamily: F.d, fontWeight: 900, color: C.hi }}><div style={{ fontSize: 120, lineHeight: 1 }}>{left}</div><div style={{ fontSize: 30 }}>SANİYE</div></div></div></Spring>}
    <Pop3 t={t} at={2} text="AİLE ZIRHI" size={110} color={C.green} style={{ left: 170, top: 100 }} />
    <Sfx at={0} name="success" volume={0.25} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const SecretWord: React.FC = () => { const { t, T } = useShot(); const w = T('WhatsApp'); const n = T('not uygulamasında'); const p = T('gizli parola');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 400, top: 520, width: 700, height: 40, borderRadius: 20, background: '#8A5A12' }} />
    <Family s={1.1} style={{ left: 480, top: 270 }} />
    {[0, 1, 2].map((i) => <div key={i} data-free style={{ position: 'absolute', left: 560 + i * 140, top: 230 - Math.abs(Math.sin(t / 5 + i)) * 20, padding: '8px 16px', borderRadius: 16, background: '#fff', boxShadow: '0 8px 20px rgba(15,23,42,0.12)', fontFamily: F.m, fontSize: 30, color: C.fg, opacity: 0.4 + 0.6 * Math.abs(Math.sin(t / 6 + i)) }}>•••</div>)}
    {[['GRUP SOHBETİ', w], ['NOT UYGULAMASI', n]].map(([l, a], i) => t < (a as number) ? null : <Spring key={l as string} at={a as number} style={{ left: 1260, top: 220 + i * 180 }}><div style={{ position: 'relative', padding: '22px 34px', borderRadius: 18, background: C.panel2, fontFamily: F.d, fontWeight: 900, fontSize: 38, color: C.dim }}>{l}<svg data-free width="100%" height="100%" style={{ position: 'absolute', left: 0, top: 0 }}><line x1="5%" y1="90%" x2="95%" y2="10%" stroke={C.red} strokeWidth="10" /></svg></div></Spring>)}
    {t >= p && <Spring at={p} style={{ left: 700, top: 640 }}><div style={{ padding: '18px 40px', borderRadius: 999, background: C.gold, fontFamily: F.d, fontWeight: 900, fontSize: 52, color: C.ink }}>GİZLİ PAROLA</div></Spring>}
    <Pop3 t={t} at={1} text="SADECE YÜZ YÜZE" size={100} color={C.hi} style={{ left: 170, top: 90 }} />
    <Sfx at={p} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const AskPassword: React.FC = () => { const { t, T } = useShot(); const s = T('parolayı sor'); const k = T('kapat'); const press = t >= k && t < k + 5;
  return <AbsoluteFill style={{ transform: `translateX(${jolt(t, k)}px)` }}>
    <Caller t={t} name="Oğlum arıyor" ring={t < k} style={{ left: 200, top: 150 }}>
      <div style={{ margin: 20, padding: 20, borderRadius: 16, background: '#FDE2E4', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: C.red }}>“Kaza yaptım, karakoldayım, hemen şu IBAN’a para at!”</div>
      <div style={{ position: 'absolute', left: '50%', bottom: 60, marginLeft: -60, width: 120, height: 120, borderRadius: 999, background: C.red, transform: `scale(${press ? 0.85 : 1})`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 26, color: '#fff' }}>KAPAT</div>
    </Caller>
    {t >= s && <Spring at={s} style={{ left: 760, top: 240 }}><div style={{ padding: '26px 40px', borderRadius: '30px 30px 30px 6px', background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.16)', fontFamily: F.u, fontWeight: 800, fontSize: 52, color: C.fg }}>“Parolamız ne?”</div></Spring>}
    {t >= s + 8 && t < k && <Spring at={s + 8} style={{ left: 820, top: 460 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.dim }}>…sessizlik</div></Spring>}
    <Burst t={t} at={k} x={420} y={680} n={16} colors={[C.red, C.gold]} />
    <Slam at={k} text="SANİYESİNDE KAPAT" size={100} color={C.red} style={{ left: 760, top: 700 }} />
    <Sfx at={s} name="pop" volume={0.3} /><Sfx at={k} name="impact" volume={0.45} />
  </AbsoluteFill>; };
const PanicSound: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 200, top: 380 }}><Wave t={t * 1.8} color={C.red} w={1500} h={300} n={60} /></div>
    {[0, 1, 2].map((i) => { const y = ((t * 4 + i * 50) % 150); return <div key={i} data-free style={{ position: 'absolute', left: 500 + i * 400, top: 330 - y, width: 30, height: 44, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: '#7FB3FF', opacity: 1 - y / 150 }} />; })}
    <Pop3 t={t} at={2} text="PANİK + AĞLAMA" size={110} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={0} name="alert" volume={0.3} />
  </AbsoluteFill>; };
const CallBack: React.FC = () => { const { t, T } = useShot(); const r1 = T('rehberinden'); const g = T('geri ara'); const d = T('doğrula');
  return <AbsoluteFill>
    <Caller t={t} name="Bilinmeyen" ring={false} style={{ left: 160, top: 150, opacity: 1 - r(t, 2, 8) * 0.6 }}><div style={{ marginTop: 200, textAlign: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.red }}>KAPATILDI</div></Caller>
    {t >= r1 && <Spring at={r1} style={{ left: 760, top: 150 }}><Phone head="Rehber" style={{ position: 'relative', transform: 'scale(0.85)', transformOrigin: '0 0' }}>
      {['Ahmet', 'Annem', 'Ayşe', 'Burak'].map((x, i) => <div key={x} style={{ margin: '16px 20px 0', padding: 18, borderRadius: 14, background: i === 1 && t >= g ? '#DDF6EE' : '#F6F7FB', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: C.fg, display: 'flex', justifyContent: 'space-between' }}><span>{x}</span>{i === 1 && <span style={{ color: C.green }}>kayıtlı</span>}</div>)}
    </Phone></Spring>}
    {t >= g && <Trail t={t} at={g} d="M1080 380 Q1260 240 1420 420" color={C.green} w={10} dur={14} />}
    {t >= d && <Spring at={d} style={{ left: 1240, top: 440 }}><div style={{ padding: '18px 34px', borderRadius: 999, background: C.green, fontFamily: F.d, fontWeight: 900, fontSize: 52, color: '#fff' }}>DOĞRULANDI ✓</div></Spring>}
    <Burst t={t} at={d} x={1560} y={480} n={14} colors={[C.teal, C.gold]} />
    <Sfx at={g} name="click" volume={0.4} /><Sfx at={d} name="success" volume={0.3} />
  </AbsoluteFill>; };
const OneAnswer: React.FC = () => { const { t, T } = useShot(); const n = T('net cevap'); const a = T('Aile parolamızı'); const e = T('arıyorum'); const ans = 'Aile parolamızı söyle, yoksa telefonu kapatıp seni kendi numarandan geri arıyorum.';
  return <AbsoluteFill>
    <Caller t={t} name="Panik ses" ring style={{ left: 150, top: 150 }}><div style={{ margin: 20, padding: 18, borderRadius: 14, background: '#FDE2E4', fontFamily: F.u, fontWeight: 800, fontSize: 24, color: C.red }}>“Sakın kimseyi arama, hemen bu IBAN’a para at!”</div><div style={{ marginTop: 40, display: 'grid', placeItems: 'center' }}><Wave t={t} color={C.red} w={260} h={100} n={18} /></div></Caller>
    {t >= n - 4 && <Spring at={n - 4} d={12} origin="0% 0%" style={{ left: 640, top: 260 }}><div style={{ width: 1060, padding: '34px 44px', borderRadius: 24, background: '#fff', borderLeft: `14px solid ${C.green}`, boxShadow: '0 24px 60px rgba(15,23,42,0.18)' }}>
      <div style={{ fontFamily: F.u, fontWeight: 800, fontSize: 30, letterSpacing: '0.06em', color: C.green }}>TEK NET CEVABIN</div>
      <div style={{ marginTop: 14, fontFamily: F.u, fontWeight: 700, fontSize: 48, lineHeight: 1.3, color: C.fg }}>{typed(ans, t, a, e + 6)}</div>
    </div></Spring>}
    <Stamp t={t} at={e} text="PAROLA YOKSA KAPAT" color={C.green} size={52} style={{ left: 760, top: 720 }} />
    <Sfx at={e} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const RecorderTrap: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Spring at={0} style={{ left: 760, top: 300 }}><svg width="400" height="480" viewBox="0 0 100 120"><rect x="30" y="6" width="40" height="66" rx="20" fill="#2A3352" /><path d="M18 50 Q18 86 50 86 Q82 86 82 50" fill="none" stroke="#2A3352" strokeWidth="6" /><rect x="46" y="86" width="8" height="20" fill="#2A3352" /><rect x="30" y="104" width="40" height="8" rx="4" fill="#2A3352" /></svg></Spring>
    <div data-free style={{ position: 'absolute', left: 1120, top: 300, width: 40, height: 40, borderRadius: 99, background: C.red, opacity: Math.floor(t / 6) % 2 ? 0.3 : 1 }} />
    <div style={{ position: 'absolute', left: 1170, top: 296, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.red }}>KAYIT</div>
    <Pop3 t={t} at={2} text="SES TOPLAMA TUZAĞI" size={100} color={C.red} style={{ left: 170, top: 100 }} />
    <Sfx at={0} name="alert" volume={0.3} />
  </AbsoluteFill>; };
const SilentCall: React.FC = () => { const { t, T } = useShot(); const a = T('alo'); const k = T('kapat'); const c = T('ses klonlama');
  return <AbsoluteFill>
    <Caller t={t} name="Bilinmeyen numara" ring={t < k} style={{ left: 150, top: 150 }}><div style={{ marginTop: 180, display: 'grid', placeItems: 'center' }}><Wave t={t} flat color="#9AA6C0" w={260} h={60} n={18} /></div><div style={{ textAlign: 'center', marginTop: 20, fontFamily: F.u, fontWeight: 800, fontSize: 26, color: C.dim }}>…ses yok</div></Caller>
    {t >= a && t < k + 4 && ['“Alo?”', '“Evet”', '“Onaylıyorum”'].map((w, i) => <Flock key={w} t={t} at={a + i * 3} from={[560, 420 + i * 80]} to={[1380, 520]} n={1} kind="note" node={<div style={{ padding: '14px 24px', borderRadius: 20, background: '#fff', boxShadow: '0 10px 24px rgba(15,23,42,0.14)', fontFamily: F.u, fontWeight: 800, fontSize: 34, color: C.fg }}>{w}</div>} dur={16} arc={120} />)}
    <Bob amp={4} style={{ left: 1300, top: 440 }}><div style={{ width: 220, height: 160, borderRadius: 20, background: '#2A3352', display: 'grid', placeItems: 'center' }}><div style={{ display: 'flex', gap: 30 }}>{[0, 1].map((i) => <div key={i} style={{ width: 54, height: 54, borderRadius: 99, border: '8px solid #8A93AD', transform: `rotate(${t * 10}deg)`, borderTopColor: C.red }} />)}</div></div></Bob>
    {t >= k && <div style={{ position: 'absolute', left: 140, top: 120, fontFamily: F.d, fontWeight: 900, fontSize: 90, color: C.red, transform: `scale(${Math.max(0, sp(t, k, 10))})`, transformOrigin: '0 50%' }}>KONUŞMA, KAPAT</div>}
    {t >= c && <Spring at={c} style={{ left: 1580, top: 220 }}><Chip t={t} s={0.6} /></Spring>}
    <Sfx at={k} name="impact" volume={0.4} />
  </AbsoluteFill>; };
const Privacy: React.FC = () => { const { t, T } = useShot(); const g = T('Gizli Hesap'); const q = T('toplanamasın'); const nets = ['Instagram', 'TikTok', 'Facebook'];
  return <AbsoluteFill>
    {nets.map((n, i) => { const f = r(t, g + i * 3, 10, 'cubicInOut'); const back = f > 0.5; return <div key={n} style={{ position: 'absolute', left: 170 + i * 420, top: 260, width: 360, height: 420, transform: `perspective(1200px) rotateY(${f * 180}deg)` }}>
      {!back ? <div style={{ position: 'absolute', inset: 0, borderRadius: 28, background: '#fff', boxShadow: '0 20px 50px rgba(15,23,42,0.14)', padding: 30 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.ink }}>{n}</div><div style={{ marginTop: 20, fontFamily: F.u, fontWeight: 800, fontSize: 26, color: C.red }}>Herkese açık</div><div style={{ marginTop: 20, height: 200, borderRadius: 16, background: '#E5ECFF' }} /></div>
        : <div style={{ position: 'absolute', inset: 0, borderRadius: 28, background: '#DDF6EE', transform: 'rotateY(180deg)', display: 'grid', placeItems: 'center' }}><div style={{ position: 'relative', width: 200, height: 240 }}><Lock style={{ left: 0, top: 0 }} /></div><div style={{ position: 'absolute', bottom: 40, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: C.green }}>GİZLİ HESAP</div></div>}
    </div>; })}
    {t >= q && Array.from({ length: 8 }, (_, i) => { const p = ((t - q) / 16 + i / 8) % 1; return <div key={i} data-free style={{ position: 'absolute', left: 1500 - p * 200, top: 300 + i * 50, fontFamily: F.m, fontWeight: 700, fontSize: 28, color: C.red, opacity: 1 - p }}>{p > 0.7 ? '✕' : '0101'}</div>; })}
    <Pop3 t={t} at={1} text="PROFİLLERİ KİLİTLE" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
    {nets.map((n, i) => <Sfx key={n} at={g + i * 3} name="click" volume={0.3} />)}
  </AbsoluteFill>; };
const ShieldCard: React.FC = () => { const { t, T } = useShot(); const a = T('asıl'); const k = T('tek kartta');
  return <AbsoluteFill>
    <Slam at={a} text="ASIL FARK" size={140} color={C.hi} style={{ left: 170, top: 100 }} />
    <Bob amp={8} style={{ left: 200, top: 360 }}><Shield s={1.4} style={{ position: 'relative' }} /></Bob>
    {t >= k && <Spring at={k} d={16} style={{ left: 760, top: 320 }}><div style={{ width: 880, borderRadius: 28, background: '#fff', padding: 44, borderTop: `14px solid ${C.gold}`, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, color: C.ink }}>AİLE KORUMA KARTI</div>
      {['Yüz yüze parola', 'Kapat → kendi numarasından geri ara', 'Profiller gizli'].map((l, i) => <div key={l} style={{ marginTop: 22, display: 'flex', gap: 18, alignItems: 'center', fontFamily: F.u, fontWeight: 700, fontSize: 36, transform: `scale(${Math.max(0, sp(t, k + 8 + i * 4, 10))})`, transformOrigin: '0 50%' }}><div style={{ width: 42, height: 42, borderRadius: 10, background: C.teal, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 900 }}>✓</div>{l}</div>)}
    </div></Spring>}
    <Sfx at={k} name="pop" volume={0.35} />
  </AbsoluteFill>; };
const FiveMinTeaser: React.FC = () => { const { t } = useShot(); const s = Math.max(0, 300 - Math.floor(t * 2));
  return <AbsoluteFill>
    <Slam at={0} text="PARA GİTTİYSE?" size={120} color={C.red} style={{ left: 140, top: 170 }} />
    <div style={{ position: 'absolute', left: 200, top: 400, padding: '30px 50px', borderRadius: 30, background: '#fff', boxShadow: '0 24px 60px rgba(15,23,42,0.16)', fontFamily: F.m, fontWeight: 700, fontSize: 140, color: C.red }}>{Math.floor(s / 60)}:{String(s % 60).padStart(2, '0')}</div>
    {t >= 12 && <Spring at={12} style={{ left: 1040, top: 330 }}><div style={{ width: 540, height: 420, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: C.hi }}>ACİL HAMLE</div></Spring>}
  </AbsoluteFill>; };
const Gone: React.FC = () => { const { t, T } = useShot(); const d = T('5 dakikada');
  return <AbsoluteFill>
    <Flock t={t} at={0} from={[300, 700]} to={[1500, 300]} n={6} kind="note" every={1.6} dur={20} arc={200} />
    {t >= d && <Spring at={d} style={{ left: 760, top: 380 }}><div style={{ width: 360, height: 360, borderRadius: 999, background: '#fff', border: `16px solid ${C.red}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 110, color: C.red }}>5 DK</div></Spring>}
    <Pop3 t={t} at={d + 4} text="İLK 5 DAKİKA" size={100} color={C.hi} style={{ left: 170, top: 100 }} />
  </AbsoluteFill>; };
const Emergency: React.FC = () => { const { t, T } = useShot(); const b = T('banka dolandırıcılık'); const k = T('bloke'); const s = T('savcılığa'); const sec = Math.max(0, 300 - Math.floor(t * 2));
  return <AbsoluteFill style={{ transform: `translateY(${jolt(t, k)}px)` }}>
    <div style={{ position: 'absolute', left: 170, top: 120, padding: '14px 30px', borderRadius: 20, background: '#FDE2E4', fontFamily: F.m, fontWeight: 700, fontSize: 70, color: C.red }}>{Math.floor(sec / 60)}:{String(sec % 60).padStart(2, '0')}</div>
    {t >= b && <Spring at={b} style={{ left: 170, top: 280 }}><Phone head="Banka · Dolandırıcılık hattı" style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }}><div style={{ marginTop: 160, display: 'grid', placeItems: 'center' }}><Wave t={t} color={C.teal} w={240} h={100} n={16} /></div></Phone></Spring>}
    {t >= k && <Spring at={k} style={{ left: 700, top: 300 }}><div style={{ position: 'relative', width: 460, padding: 34, borderRadius: 24, background: '#2A3352', fontFamily: F.m, fontWeight: 700, fontSize: 36, color: '#fff' }}>Karşı hesap<br />TR•• •••• ••••<div style={{ position: 'absolute', right: -40, top: -50 }}><Lock s={0.6} style={{ position: 'relative' }} /></div></div></Spring>}
    <Stamp t={t} at={k + 4} text="BLOKE" size={70} style={{ left: 760, top: 520 }} />
    {t >= s && <Spring at={s} style={{ left: 1300, top: 300 }}><Building label="SAVCILIK" color="#2A3352" style={{ position: 'relative', transform: 'scale(0.8)', transformOrigin: '0 0' }} /></Spring>}
    {t >= s && <Flock t={t} at={s + 2} from={[1100, 700]} to={[1460, 420]} n={1} kind="note" node={<Doc title="SUÇ DUYURUSU" style={{ position: 'relative', transform: 'scale(0.4)', transformOrigin: '0 0' }} />} dur={14} arc={120} />}
    <Sfx at={k + 4} name="stamp" volume={0.45} /><Sfx at={s} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const InstantGuard: React.FC = () => { const { t, T } = useShot(); const d = T('dakika'); const s = T('10 saniyede');
  return <AbsoluteFill>
    <Phone head="Aile grubu" style={{ left: 170, top: 150, transform: 'scale(0.85)', transformOrigin: '0 0' }}>
      <div style={{ margin: '24px 20px 0 70px', padding: 20, borderRadius: '22px 22px 6px 22px', background: '#DDF6EE', fontFamily: F.u, fontWeight: 800, fontSize: 26, color: C.fg, transform: `scale(${Math.max(0, sp(t, d, 12))})`, transformOrigin: '100% 0' }}>Parolamızı yüz yüze belirledik ✓</div>
    </Phone>
    <Bob amp={6} style={{ left: 860, top: 260 }}><Shield s={1.5} style={{ position: 'relative' }} /></Bob>
    {t >= s && [0, 1, 2, 3].map((i) => { const p = r(t, s + i * 3, 10, 'cubicIn'); const bounce = p >= 1 ? r(t, s + i * 3 + 10, 10) : 0; return <div key={i} data-free style={{ position: 'absolute', left: 1640 - p * 400 + bounce * 200, top: 260 + i * 110 - bounce * 80, padding: '10px 18px', borderRadius: 14, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 26, color: C.red, opacity: 1 - bounce }}>KLON SES</div>; })}
    {t >= s && Array.from({ length: 4 }, (_, i) => <Burst key={i} t={t} at={s + i * 3 + 10} x={1240} y={300 + i * 110} n={8} reach={100} colors={[C.red, C.gold]} />)}
    <Pop3 t={t} at={s} text="İLK 10 SANİYEDE" size={100} color={C.green} style={{ left: 760, top: 820 }} />
  </AbsoluteFill>; };
const Bridge: React.FC = () => { const { t, T } = useShot(); const k = T('kimlik'); const m = T('mülklerine');
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 330, transform: `scale(${0.8 - r(t, k, 10) * 0.2})`, transformOrigin: '0 0' }}><Family s={0.9} style={{ left: 0, top: 0 }} /></div>
    <Burst t={t} at={2} x={360} y={420} n={12} colors={[C.teal, C.gold]} />
    {t >= k && <Spring at={k} style={{ left: 640, top: 340 }}><IdCard style={{ position: 'relative', transform: 'scale(0.7)', transformOrigin: '0 0' }} /></Spring>}
    {t >= m && <Spring at={m} style={{ left: 1160, top: 300 }}><House style={{ position: 'relative', transform: 'scale(0.75)', transformOrigin: '0 0' }} /></Spring>}
    {t >= m + 10 && <Spring at={m + 10} style={{ left: 1300, top: 220 }}><Lock s={0.8} style={{ position: 'relative' }} /></Spring>}
    <Slam at={m + 10} text="TAPU KİLİDİ" size={90} color={C.hi} style={{ left: 170, top: 110 }} />
    <Sfx at={m + 10} name="click" volume={0.4} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'Sosyal medyadaki', C: ThreeSec, sfx: 'whoosh', host: [{ g: 'point', e: 'normal' }] },
  { at: 'sesini yapay', C: CloneVoice, host: [{ g: 'stop', e: 'saskin' }] },
  { at: 'anneni veya', C: MomCall, shake: true, uses: ['acil para'], host: [{ g: 'facepalm', e: 'uzgun' }] },
  { at: 'Panik anında', C: LockedMind, sfx: 'impact', host: [{ g: 'shrug', e: 'saskin', place: 'cornerL', flip: false }] },
  { at: 'aileni bu tuzağa', C: FamilyShield, flash: true, uses: ['10'], host: [{ g: 'thumbs', e: 'mutlu' }] },
  // ── parola ──
  chapter('Başlangıçta', { kicker: 'Başlangıçta', title: 'Aile içi gizli güvenlik parolası oluştur', titleAt: 'aile' }),
  { at: 'Eşin', C: SecretWord, uses: ['WhatsApp', 'not uygulamasında', 'gizli parola'], host: [{ g: 'explain' }, { at: 'gizli parola', g: 'thumbs', e: 'goz-kirp' }] },
  { at: 'Biri seni arayıp', C: AskPassword, uses: ['parolayı sor', 'kapat'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'kapat', g: 'slam', e: 'ciddi' }] },
  // ── geri arama ──
  chapter('Devamında', { kicker: 'Devamında', title: 'Mutlaka geri arama kuralını uygula', titleAt: 'geri' }),
  { at: 'Dolandırıcılar panik', C: PanicSound, host: [{ g: 'stop', e: 'ciddi' }] },
  { at: 'Gelen aramayı kapat', C: CallBack, uses: ['rehberinden', 'geri ara', 'doğrula'], host: [{ g: 'explain' }, { at: 'doğrula', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Telefondaki panik', C: OneAnswer, caption: false, uses: ['net cevap', 'Aile parolamızı', 'arıyorum'], host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'cornerL', flip: false }] },
  { at: 'Şimdi ses örneği', C: RecorderTrap, sfx: 'swish', host: [{ g: 'point', e: 'ciddi' }] },
  // ── ses örneği ──
  chapter('Bundan sonra', { kicker: 'Bundan sonra', title: 'Bilinmeyen aramalarda ses örneği verme', titleAt: 'ses' }),
  { at: 'Tanımadığın bir numara', C: SilentCall, uses: ['alo', 'kapat', 'ses klonlama'], host: [{ g: 'think', e: 'suphe' }, { at: 'kapat', g: 'stop', e: 'ciddi' }] },
  ask('Sizi veya ailenizden', { question: 'Ailenden birini polis, savcı ya da akraba sesiyle arayıp acil para isteyen oldu mu?', hintAt: 'aşağıya' }),
  // ── profiller ──
  chapter('Unutmaman gereken', { kicker: 'Unutmaman gereken nokta', title: 'Sosyal medya profillerini ve ses gizliliğini kilitle', titleAt: 'sosyal', tone: 'red' }),
  { at: 'Aile bireylerinin', C: Privacy, uses: ['Gizli Hesap', 'toplanamasın'], host: [{ g: 'explain' }, { at: 'toplanamasın', g: 'thumbs', e: 'mutlu' }] },
  { at: 'Çoğu rehber', C: ShieldCard, uses: ['asıl', 'tek kartta'], host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] },
  checklist('Aile grubunda', {
    title: 'YAPAY ZEKA KORUMA PROTOKOLÜ',
    items: [
      { text: 'Yüz yüze aile parolası', at: 'Aile' },
      { text: 'Parolayı sor, yoksa kapat', at: 'grubunda' },
      { text: 'Kendi numarasından geri ara', at: 'paylaşmak' },
      { text: 'Bilinmeyene "evet" deme', at: 'yapay' },
      { text: 'Profilleri gizliye al', at: 'protokolünün' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'İLK 5 DAKİKA',
  }),
  midCta('Haklarını tek tek', { at: 'abone', next: 'İLK 5 DAKİKA', Teaser: FiveMinTeaser }),
  { at: 'Peki tüm önlemlere', C: Gone, uses: ['5 dakikada'], host: [{ g: 'think', e: 'suphe' }] },
  // ── acil hamle ──
  chapter('Kapanışta', { kicker: 'Kapanışta', title: 'Biri tuzağa düştüyse acil hamle', titleAt: 'tuzağa' }),
  { at: 'Para gönderildiyse', C: Emergency, uses: ['banka dolandırıcılık', 'bloke', 'savcılığa'], host: [{ g: 'explain', e: 'ciddi' }, { at: 'bloke', g: 'slam', e: 'ciddi' }] },
  { at: 'Koruma anında', C: InstantGuard, uses: ['dakika', '10 saniyede'], host: [{ g: 'celebrate', e: 'mutlu' }] },
  { at: 'Aileni yapay', C: Bridge, uses: ['kimlik', 'mülklerine'], host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'kimlik', g: 'stop', e: 'saskin' }] },
];
