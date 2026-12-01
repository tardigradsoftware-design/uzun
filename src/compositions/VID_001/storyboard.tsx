/** VID_001 · Tempo — her çekim seslendirmedeki ifadeyle başlar (≈1 sn kesme girişte); görseller söyleneni gösterir. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { clamp } from '../../core/timing';
import { EASE } from '../../core/easing';
import { BankCard, Bubble, Building, C, Calendar, Center, Coin, CoinFlow, Doc, F, Hourglass, IdCard, Lock, Mark, Office, Person, Phone, Pop, Sfx, Slam, SrcCard, Stack, Win, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { NextTag, chapter, checklist, form, login, midCta, search, subscribe, table } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_001',
  title: "e-Devlet'te Adına Biriken Unutulmuş Paralar Nasıl Sorgulanır ve Hesaba Çekilir? (Adım Adım)",
  category: 'e-Devlet · Unutulmuş paralar',
  speed: { hookEnd: 'geçiyoruz', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'e-DEVLET', lines: [{ text: 'ADINA PARA' }, { text: 'VAR MI?', tone: 'red' }], photo: { src: 'thumbs/VID_001.png', card: { x: 500, y: 640, label: 'SGK · Şahıs Ödemesi', amount: '4.010,00 TL', status: 'Bekliyor' } } },
  brand: 'flat',
};

const SRC = [['SGK', 'Şahıs ödemeleri', C.edv], ['BES', 'Otomatik katılım', C.purple], ['BANKA', 'Zamanaşımı', C.green]] as const;

/* ════════ GİRİŞ (1.3x) ════════ */
const Alarm: React.FC = () => { const { t } = useShot(); const blink = Math.floor(t / 4) % 2;
  return <Center><Phone head="e-Devlet" style={{ position: 'relative', transform: `scale(${0.8 + 0.2 * r(t, 0, 10)}) rotate(${-6 + 6 * r(t, 0, 12)}deg)` }}>
    <div style={{ display: 'grid', placeItems: 'center', height: 520, background: blink ? '#FFE5E7' : C.white }}><div style={{ width: 170, height: 170, borderRadius: 99, background: C.red, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 120, color: '#fff', transform: `scale(${1 + 0.08 * blink})` }}>!</div></div>
  </Phone></Center>; };
const VaultArt: React.FC<{ done?: boolean }> = ({ done }) => { const { t: t0 } = useShot(); const t = done ? 999 : t0; const open = r(t, 2, 14, 'cubicOut');
  return <div style={{ position: 'relative', width: 720, height: 620 }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: 40, background: C.panel2, boxShadow: 'inset 0 0 0 16px #3A4570' }} />
    <div style={{ position: 'absolute', left: 60, top: 60, right: 60, bottom: 60, borderRadius: 24, background: 'radial-gradient(circle, rgba(255,197,61,0.35), #0E1428 70%)' }} />
    <Stack n={7} x={130} y={440} t={t} at={6} /><Stack n={9} x={300} y={440} t={t} at={8} /><Stack n={6} x={470} y={440} t={t} at={10} />
    <div style={{ position: 'absolute', left: 60, top: 60, right: 60, bottom: 60, borderRadius: 24, background: '#46528A', transformOrigin: '0% 50%', transform: `perspective(1400px) rotateY(${-open * 105}deg)`, display: 'grid', placeItems: 'center', boxShadow: '0 0 0 10px #5866A8 inset' }}>
      <div style={{ width: 230, height: 230, borderRadius: 999, border: '18px solid #8D98CC', transform: `rotate(${t0 * 6}deg)`, background: 'conic-gradient(#8D98CC 0 10%, transparent 10% 25%, #8D98CC 25% 35%, transparent 35% 50%, #8D98CC 50% 60%, transparent 60% 75%, #8D98CC 75% 85%, transparent 85%)' }} />
    </div>
  </div>; };
const Vault: React.FC = () => <Center><VaultArt /></Center>;
const Web: React.FC<{ x: number; flip?: boolean }> = ({ x, flip }) => (
  <g transform={flip ? `translate(${x} 250) scale(-1 1)` : `translate(${x} 250)`} stroke="#8A93AD" strokeWidth="3" fill="none">
    {[0, 25, 50, 75].map((a) => <line key={a} x1="0" y1="0" x2={260 * Math.cos((a * Math.PI) / 180)} y2={260 * Math.sin((a * Math.PI) / 180)} />)}
    {[70, 140, 210].map((q) => <path key={q} d={`M${q} 0 Q ${q * 0.75} ${q * 0.3} ${q * 0.92} ${q * 0.38} Q ${q * 0.55} ${q * 0.55} ${q * 0.7} ${q * 0.7} Q ${q * 0.3} ${q * 0.75} ${q * 0.38} ${q * 0.92} Q ${q * 0.1} ${q * 0.9} 0 ${q}`} />)}
  </g>
);
const Dust: React.FC = () => { const { t } = useShot(); const g = r(t, 2, 16, 'cubicOut');
  return <AbsoluteFill>
    <Center style={{ filter: `grayscale(${g}) brightness(${1 - 0.35 * g})`, transform: `scale(${1.1 - 0.25 * g})` }}><VaultArt done /></Center>
    <svg width="1920" height="1080" style={{ position: 'absolute', opacity: g }}><Web x={600} /><Web x={1320} flip /></svg>
    <Slam at={8} text="HABERİN YOK" size={120} bg={C.red} style={{ left: 640, top: 840 }} rot={-3} />
  </AbsoluteFill>; };
const Sand: React.FC = () => { const { t, dur } = useShot();
  return <AbsoluteFill><Center><Hourglass p={clamp((t - 8) / Math.max(10, dur - 8))} flip={r(t, 0, 10, 'backOut')} /></Center><Slam at={4} text="ZAMANAŞIMI" size={150} color={C.hi} style={{ left: 120, top: 120 }} rot={-4} /></AbsoluteFill>; };
const ToState: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Building style={{ right: 180, top: 340, transform: `scale(${0.8 + 0.2 * r(t, 0, 10)})` }} />
    <div style={{ position: 'absolute', right: 230, top: 280, fontFamily: F.u, fontWeight: 800, fontSize: 40, color: C.dim, letterSpacing: '0.1em' }}>DEVLETE DEVİR</div>
    <CoinFlow t={t} at={0} from={[300, 720]} to={[1500, 560]} n={14} s={80} arc={320} every={1.6} />
    <Stack n={Math.max(0, 8 - Math.floor(t / 3))} x={180} y={760} t={99} at={0} />
  </AbsoluteFill>; };
const Paran: React.FC = () => { const { t, T } = useShot(); const o = T('olabilir');
  return <AbsoluteFill style={{ background: C.red }}>
    <Center><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 420, letterSpacing: '-0.06em', color: C.white, transform: `scale(${0.7 + 0.3 * r(t, 0, 6)})` }}>PARAN</div></Center>
    {t >= o && <div style={{ position: 'absolute', right: 230, bottom: 170, border: `14px solid ${C.ink}`, borderRadius: 16, padding: '6px 32px', fontFamily: F.d, fontWeight: 900, fontSize: 110, color: C.ink, transform: `rotate(-10deg) scale(${0.6 + 0.4 * r(t, o, 5)})`, opacity: r(t, o, 3) }}>OLABİLİR</div>}
    <Sfx at={o} name="stamp" volume={0.4} />
  </AbsoluteFill>; };
const Crowd: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>{Array.from({ length: 18 }, (_, i) => { const p = r(t, (i % 6) * 0.8 + Math.floor(i / 6) * 1.2, 8, 'backOut'); return <Person key={i} s={0.9} color={i === 8 ? C.gold : '#5E6A94'} style={{ left: 330 + (i % 6) * 220, top: 160 + Math.floor(i / 6) * 270 + (1 - p) * 60, opacity: clamp(p * 2) }} />; })}
    <Slam at={2} text="ÇOĞU KİŞİ" size={150} bg={C.fg} color={C.white} style={{ left: 120, top: 70 }} rot={-3} /></AbsoluteFill>; };
const Q: React.FC = () => <Center><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 140, color: '#3A4470' }}>?</div></Center>;
const OneScreen: React.FC = () => { const { t, T } = useShot(); const out = T('çıktığı'); const leave = r(t, out, 14, 'cubicIn');
  return <AbsoluteFill>
    <Win w={420} h={300} dark style={{ left: 260, top: 230 }}><Q /></Win><Win w={420} h={300} dark style={{ left: 1240, top: 230 }}><Q /></Win>
    <Win w={460} h={330} style={{ left: 730, top: 200, transform: `scale(${1 + 0.06 * r(t, 0, 8)})` }}><Center><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 56, color: C.ink }}>1 EKRAN</div></Center></Win>
    <Person s={1.3} style={{ left: 880 + leave * 300, top: 620, opacity: 1 - leave }} />
    <Slam at={out} text="ÇIKIŞ →" size={90} color={C.red} style={{ left: 1300, top: 860 }} />
  </AbsoluteFill>; };
const Burst: React.FC = () => { const { t } = useShot(); const o = r(t, 0, 8, 'backOut');
  return <AbsoluteFill>
    {[260, 1240].map((x, k) => <Win key={x} w={420} h={430} style={{ left: x, top: 260 - o * 60, transform: `scale(${0.9 + 0.15 * o})` }}><Stack n={10} x={150} y={300} s={120} t={t} at={2 + k * 2} /></Win>)}
    <Slam at={3} text="ASIL BÜYÜK" size={150} color={C.hi} style={{ left: 660, top: 80 }} />
    <Slam at={8} text="BİRİKİMLER" size={110} style={{ left: 700, top: 860 }} />
  </AbsoluteFill>; };
const OldBank: React.FC = () => { const { t } = useShot();
  return <AbsoluteFill>
    <Building style={{ left: 300, top: 320, filter: 'grayscale(1) brightness(0.6)' }} />
    {[0, 1, 2].map((i) => { const p = r(t, 3 + i * 3, 8, 'backOut'); return <div key={i} style={{ position: 'absolute', left: 880 + i * 60, top: 300 + i * 120, width: 520, height: 150, borderRadius: 16, background: '#C9B98F', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', transform: `rotate(${-6 + i * 5}deg) scale(${0.6 + 0.4 * p})`, opacity: clamp(p * 2), padding: 22, fontFamily: F.m, fontSize: 30, color: '#5A4A2A' }}>ESKİ HESAP<div style={{ fontSize: 24, opacity: 0.7, marginTop: 10 }}>son işlem: yıllar önce</div></div>; })}
    <Slam at={1} text="ESKİ BANKA HESAPLARI" size={100} style={{ left: 140, top: 110 }} />
  </AbsoluteFill>; };
const Locked: React.FC = () => { const { t } = useShot(); const shut = r(t, 0, 6);
  return <AbsoluteFill style={{ background: C.bg2 }}>
    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 960 * shut, background: '#2A3352' }} /><div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 960 * shut, background: '#2A3352' }} />
    <Center><div style={{ transform: `scale(${r(t, 6, 8, 'backOut')})`, width: 200, height: 240, position: 'relative' }}><Lock /></div></Center>
    <Slam at={10} text="İÇERİDE KALIYOR" size={130} bg={C.red} style={{ left: 470, top: 820 }} rot={-2} />
  </AbsoluteFill>; };
const Three: React.FC = () => { const { t, T } = useShot(); const a = [T('üç'), T('farklı'), T('kaynağı')]; const lit = T('tek seferde'); const sweep = clamp((t - lit) / 18);
  return <AbsoluteFill>
    {SRC.map(([l, s, c], i) => { const p = r(t, a[i], 7, 'backOut'); return t >= a[i] ? <SrcCard key={l} label={l} sub={s} color={c} lit={t >= lit && sweep * 3 > i} style={{ left: 170 + i * 540, top: 260, transform: `scale(${0.5 + 0.5 * p}) rotate(${(1 - p) * 12 + (i - 1) * 2}deg)` }} /> : null; })}
    {t >= lit && sweep < 1 && <div style={{ position: 'absolute', left: 120 + sweep * 1680, top: 200, width: 14, height: 680, background: C.teal, boxShadow: '0 0 60px 20px rgba(25,195,166,0.6)' }} />}
    <Slam at={a[0]} text="3 KAYNAK" size={120} color={C.hi} style={{ left: 170, top: 90 }} />
    {a.map((x, i) => <Sfx key={i} at={x} name="impact" volume={0.25} />)}<Sfx at={lit} name="riser" volume={0.18} />
  </AbsoluteFill>; };
const ToIban: React.FC = () => { const { t, T } = useShot(); const k = T('kendi');
  return <AbsoluteFill>
    {SRC.map(([l, , c], i) => <div key={l} style={{ position: 'absolute', left: 140, top: 160 + i * 270, width: 260, height: 200, borderRadius: 24, background: c, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: '#fff', display: 'grid', placeItems: 'center' }}>{l}</div>)}
    {[0, 1, 2].map((i) => <CoinFlow key={i} t={t} at={i * 0.5} from={[420, 260 + i * 270]} to={[1450, 560]} n={8} arc={60} every={2.2} />)}
    <BankCard glow={t >= k} style={{ left: 1250, top: 380, transform: `scale(${t >= k ? 1.12 - 0.1 * r(t, k, 8) : 0.95})` }} />
    <Slam at={k} text="DOĞRUDAN IBAN’INA" size={96} color={C.hi} style={{ left: 980, top: 150 }} />
  </AbsoluteFill>; };
const Into: React.FC = () => { const { t, dur } = useShot(); const z = EASE.cubicIn(clamp((t - (dur - 14)) / 14));
  return <AbsoluteFill>
    <Center><div style={{ transform: `scale(${1 - z * 0.7}) rotate(${z * 25}deg)`, opacity: 1 - z * 0.8, position: 'relative', width: 560, height: 350 }}><BankCard /></div></Center>
    <Slam at={2} text="NASIL ÇEKECEĞİNE" size={110} style={{ left: 300, top: 110 }} />
    <Slam at={8} text="GEÇİYORUZ" size={160} color={C.ink} bg={C.gold} style={{ left: 560, top: 820 }} rot={-3} />
  </AbsoluteFill>; };

/* ════════ GÖVDE ════════ */
const Devices: React.FC = () => { const { t, T } = useShot(); const m = T('mobil');
  return <AbsoluteFill>
    <Win w={820} h={520} style={{ left: 170, top: 260, transform: `scale(${0.7 + 0.3 * r(t, 0, 10)})`, opacity: r(t, 0, 6) }}><div style={{ height: 90, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: F.u, fontWeight: 800, fontSize: 34, color: '#fff' }}>e-Devlet Kapısı</div></Win>
    <Slam at={0} text="TARAYICI" size={80} style={{ left: 170, top: 140 }} />
    <Slam at={m - 6} text="VEYA" size={90} color={C.hi} style={{ left: 1040, top: 460 }} />
    {t >= m && <Phone head="e-Devlet" style={{ left: 1360, top: 160, transform: `scale(${0.95 * (0.6 + 0.4 * r(t, m, 10))})`, opacity: r(t, m, 6) }} />}
    <Slam at={m} text="MOBİL" size={80} style={{ left: 1400, top: 60 }} />
  </AbsoluteFill>; };
const OldJobs: React.FC = () => { const { t, T } = useShot(); const k = T('kesip'); const u = T('unuttuğun');
  return <AbsoluteFill>
    {[0, 1, 2].map((i) => <Pop key={i} at={i * 4} style={{ left: 220 + i * 300, top: 300 + (i % 2) * 60 }}><div style={{ position: 'relative', width: 220, height: 420 }}><Office style={{ top: 100 }} /><div style={{ position: 'absolute', top: 40, width: 220, textAlign: 'center', fontFamily: F.m, fontSize: 30, color: C.dim }}>ESKİ İŞYERİ</div></div></Pop>)}
    {[0, 1, 2].map((i) => <CoinFlow key={i} t={t} at={k + i * 2} from={[330 + i * 300, 420]} to={[1450, 640]} n={5} s={60} arc={160} every={3} />)}
    <Pop at={2} style={{ left: 1280, top: 420 }}><div style={{ width: 340, height: 380, borderRadius: '30px 30px 60px 60px', background: 'rgba(107,63,209,0.25)', border: `8px solid ${C.purple}`, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.white }}>BES</div></Pop>
    <Slam at={u} text="UNUTULAN FON" size={110} color={C.hi} style={{ left: 200, top: 90 }} />
  </AbsoluteFill>; };
const BesOut: React.FC = () => { const { t, T } = useShot(); const a = [T('şirket uygulamasından'), T('çağrı'), T('çıkış'), T('IBAN’ına')];
  const nodes = [['UYGULAMA', 'Şirket uygulaması'], ['ÇAĞRI MERKEZİ', 'Telefonla'], ['TALİMAT', 'Çıkış ya da birleştirme']];
  return <AbsoluteFill>
    {nodes.map(([h, s], i) => <Pop key={h} at={a[i]} style={{ left: 120 + i * 430, top: 300 }}><div style={{ width: 380, height: 300, borderRadius: 28, background: i === 2 ? C.purple : C.panel2, padding: 34, boxShadow: '0 30px 80px rgba(15,23,42,0.2)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 50, lineHeight: 1, color: i === 2 ? '#fff' : C.fg }}>{h}</div><div style={{ marginTop: 16, fontFamily: F.u, fontWeight: 600, fontSize: 30, color: i === 2 ? '#E6DFFF' : C.dim }}>{s}</div>
      {i < 2 && <div style={{ position: 'absolute', right: -50, top: 120, fontFamily: F.d, fontWeight: 900, fontSize: 60, color: C.hi }}>{i === 0 ? 'ya da' : '→'}</div>}
    </div></Pop>)}
    <CoinFlow t={t} at={a[3] - 10} from={[1100, 450]} to={[1640, 520]} n={8} arc={180} every={1.4} />
    {t >= a[3] && <div style={{ position: 'absolute', left: 1420, top: 360, transform: `scale(${0.6 + 0.1 * r(t, a[3], 8, 'backOut')})`, transformOrigin: '0 0' }}><BankCard glow /></div>}
    <Slam at={a[3]} text="IBAN’INA ÇEK" size={120} color={C.hi} style={{ left: 170, top: 760 }} />
  </AbsoluteFill>; };
const Myth: React.FC = () => { const { t, T } = useShot(); const c = T('açmadan');
  return <AbsoluteFill>
    <Person s={1.4} style={{ left: 220, top: 560 }} />
    <Pop at={T('benim')} style={{ left: 200, top: 170 }}><Bubble text="“Benim adıma ne para kalmış olabilir ki?”" w={820} /></Pop>
    {[0, 1].map((i) => { const shut = r(t, c + i * 4, 8); return <Win key={i} w={380} h={280} style={{ left: 1150 + i * 120, top: 300 + i * 200, transform: `scaleY(${1 - shut * 0.96})`, transformOrigin: '50% 0%' }}><Center><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 44, color: C.ink }}>{['SGK', 'BES'][i]}</div></Center></Win>; })}
    {t >= c + 12 && <Mark s={140} style={{ left: 1300, top: 380, transform: `scale(${r(t, c + 12, 8, 'backOut')})` }} />}
    <Sfx at={c} name="impact" volume={0.22} />
  </AbsoluteFill>; };
const Grow: React.FC = () => { const { t, T } = useShot(); const y = T('yıllar'); const b = T('birikerek'); const k = T('binlerce'); const n = Math.min(16, Math.floor(clamp((t - b) / 40) * 16));
  return <AbsoluteFill>
    {['2014', '2017', '2020'].map((yr, i) => <Pop key={yr} at={y + i * 6} style={{ left: 170 + i * 300, top: 150 }}><div style={{ width: 240, height: 120, borderRadius: 18, background: C.panel2, display: 'grid', placeItems: 'center', fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.dim }}>{yr}</div></Pop>)}
    {[0, 1, 2].map((i) => <Pop key={i} at={T('küçük') + i * 3} style={{ left: 260 + i * 300, top: 360 }}><Coin s={70} style={{ position: 'relative' }} /></Pop>)}
    <Stack n={n} x={1350} y={800} s={200} t={999} at={0} />
    {t >= k && <div style={{ position: 'absolute', left: 170, top: 560, fontFamily: F.d, fontWeight: 900, fontSize: 190, lineHeight: 0.9, letterSpacing: '-0.05em', color: C.hi, transform: `scale(${0.7 + 0.3 * r(t, k, 6)})`, transformOrigin: '0 50%' }}>BİNLERCE<br />LİRA</div>}
    <Sfx at={k} name="cash" volume={0.35} />
  </AbsoluteFill>; };
const ThirdBank: React.FC = () => { const { t, T } = useShot(); const b = T('banka');
  return <AbsoluteFill>
    <Slam at={0} text="3." size={460} color={C.green} style={{ left: 140, top: 160 }} />
    <Slam at={T('en çok')} text="EN ÇOK UNUTULAN" size={110} style={{ left: 640, top: 250 }} />
    {t >= b && <Building label="BANKA" style={{ left: 760, top: 420, transform: `scale(${0.8 + 0.2 * r(t, b, 8, 'backOut')})` }} />}
  </AbsoluteFill>; };
const TenYears: React.FC = () => { const { t, T } = useShot(); const o = T('on'); const v = Math.round(10 * r(t, o, 20, 'cubicOut'));
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 170, top: 180, fontFamily: F.d, fontWeight: 900, fontSize: 380, lineHeight: 0.9, letterSpacing: '-0.06em', color: C.hi }}>{v}<span style={{ fontSize: 150, marginLeft: 20 }}>YIL</span></div>
    <Slam at={T('işlem')} text="İŞLEM YOK" size={130} bg={C.red} style={{ left: 180, top: 640 }} rot={-2} />
    <Calendar month="İŞLEM" day="0" style={{ right: 220, top: 260, filter: 'grayscale(0.8)', transform: `rotate(${4 + Math.sin(t / 10) * 2}deg)` }} />
  </AbsoluteFill>; };
const June: React.FC = () => { const { t, T } = useShot(); const k = T('kimliğinle'), s = T('şubeye'), g = T('geri');
  return <AbsoluteFill>
    <Pop at={0} style={{ left: 170, top: 160 }}><Calendar month="HAZİRAN" day="!" /></Pop>
    <Slam at={4} text="ÖNCESİNDE" size={90} color={C.red} style={{ left: 180, top: 620 }} />
    <Pop at={k} style={{ left: 650, top: 200 }}><IdCard style={{ position: 'relative' }} /></Pop>
    {t >= s && <Building label="ŞUBE" style={{ left: 1260, top: 180, transform: `scale(${0.7 + 0.1 * r(t, s, 8, 'backOut')})`, transformOrigin: '0 0' }} />}
    <CoinFlow t={t} at={g} from={[1450, 420]} to={[900, 820]} n={8} arc={200} every={1.2} />
    <Slam at={g} text="PARANI GERİ AL" size={120} color={C.hi} style={{ left: 650, top: 640 }} />
  </AbsoluteFill>; };
const Ask: React.FC = () => { const { t, T } = useShot(); const q = T('SGK'); const h = T('aşağıya'); const all = T('herkes');
  return <AbsoluteFill>
    <Slam at={0} text="?" size={520} color={C.hi} style={{ left: 120, top: 40 }} />
    <div style={{ position: 'absolute', left: 520, top: 150, width: 1000, fontFamily: F.d, fontWeight: 850, fontSize: 76, lineHeight: 1.05, letterSpacing: '-0.03em', color: C.fg, opacity: r(t, 4, 10) }}>Taramanda beklemediğin bir <span style={{ color: C.hi }}>SGK</span> veya <span style={{ color: C.hi }}>BES</span> bakiyesi çıktı mı?</div>
    {t >= q && <div style={{ position: 'absolute', left: 520, top: 420, display: 'flex', gap: 30 }}>{['SGK', 'BES'].map((x, i) => <div key={x} style={{ padding: '14px 34px', borderRadius: 18, background: i ? C.purple : C.edv, fontFamily: F.d, fontWeight: 900, fontSize: 54, color: '#fff', transform: `scale(${r(t, q + i * 6, 8, 'backOut')})` }}>{x} ₺ ?</div>)}</div>}
    {t >= h && <div style={{ position: 'absolute', left: 520, top: 620, width: 980, transform: `translateY(${(1 - r(t, h, 10, 'backOut')) * 80}px)`, opacity: r(t, h, 6) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, background: C.white, borderRadius: 20, padding: '24px 30px', fontFamily: F.u, fontSize: 38, color: '#8A92A8' }}>Yorum ekle<span style={{ color: C.edv, opacity: Math.floor(t / 8) % 2 ? 0 : 1 }}>|</span></div>
      <div style={{ marginTop: 24, fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.hi, transform: `translateY(${Math.sin(t / 5) * 8}px)` }}>↓ AŞAĞIYA YAZ</div>
    </div>}
    {t >= all && <div style={{ position: 'absolute', left: 140, top: 760 }}>{Array.from({ length: 7 }, (_, i) => <Person key={i} s={0.6} color={i === 3 ? C.gold : '#5E6A94'} style={{ left: i * 52, top: 0, opacity: r(t, all + i * 1.5, 6) }} />)}</div>}
    {t >= h && <NextTag text="KRİTİK DETAY" t={t - h} />}
    <Sfx at={h} name="notify" volume={0.3} />
  </AbsoluteFill>; };
const NoQueue: React.FC = () => { const { t, T } = useShot(); const b = T('beklemeden'); const d = T('doğrudan');
  return <AbsoluteFill>
    <Building label="PTT" color="#F2C230" style={{ left: 120, top: 200, transform: 'scale(0.8)', transformOrigin: '0 0' }} />
    {Array.from({ length: 7 }, (_, i) => <Pop key={i} at={T('sıra') - 6 + i * 1.5} style={{ left: 480 + i * 110, top: 420 }}><Person s={0.7} color="#5E6A94" style={{ position: 'relative' }} /></Pop>)}
    {t >= b && <div style={{ position: 'absolute', left: 440, top: 500, height: 20, width: 860 * r(t, b, 8), background: C.red, transform: 'rotate(-6deg)', borderRadius: 10 }} />}
    <CoinFlow t={t} at={d - 8} from={[900, 300]} to={[1500, 760]} n={10} arc={200} every={1.2} />
    {t >= d - 4 && <div style={{ position: 'absolute', left: 1280, top: 600, transform: `scale(${0.6 + 0.08 * r(t, d, 8, 'backOut')})`, transformOrigin: '0 0' }}><BankCard glow /></div>}
    <Slam at={d} text="DOĞRUDAN HESABINA" size={110} color={C.hi} style={{ left: 170, top: 820 }} />
  </AbsoluteFill>; };
const MostGuides: React.FC = () => { const { t, T } = useShot(); const a = T('ama'); const k = T('tek kartta'); const tear = r(t, a, 10);
  return <AbsoluteFill>
    <div style={{ position: 'absolute', left: 220, top: 200, width: 700, height: 680, borderRadius: 20, background: C.panel2, transform: `scale(${1 - tear * 0.35}) rotate(${-tear * 14}deg)`, opacity: 1 - tear * 0.85, padding: 50 }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 70, color: C.dim }}>ÇOĞU REHBER</div>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ marginTop: 34, height: 22, width: `${90 - (i % 3) * 18}%`, borderRadius: 11, background: '#B8C1D6' }} />)}
    </div>
    <Slam at={T('asıl')} text="ASIL FARK" size={150} color={C.hi} style={{ left: 820, top: 160 }} />
    {t >= k && <div style={{ position: 'absolute', left: 860, top: 380, width: 720, height: 460, borderRadius: 28, background: C.white, padding: 44, transform: `rotate(${3 - 3 * r(t, k, 10)}deg) scale(${r(t, k, 10, 'backOut')})`, boxShadow: '0 40px 100px rgba(15,23,42,0.22)' }}>
      <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 54, color: C.ink }}>TEK KART</div>{[0, 1, 2, 3].map((i) => <div key={i} style={{ marginTop: 28, display: 'flex', gap: 18, alignItems: 'center' }}><div style={{ width: 44, height: 44, borderRadius: 10, background: C.teal }} /><div style={{ height: 18, width: 420 - i * 50, borderRadius: 9, background: '#D5D9E2' }} /></div>)}
    </div>}
    <Sfx at={a} name="paper" volume={0.35} /><Sfx at={k} name="pop" volume={0.3} />
  </AbsoluteFill>; };
const Problem: React.FC = () => { const { t, T } = useShot(); const p = T('PTT’ye'); const k = T('kuruma'); const n = T('nasıl');
  return <AbsoluteFill>
    <Win w={1300} h={420} style={{ left: 310, top: 160 }}>
      <div style={{ height: 80, background: C.edv, display: 'flex', alignItems: 'center', padding: '0 40px', fontFamily: F.u, fontWeight: 800, fontSize: 30, color: '#fff' }}>e-Devlet Kapısı · Şahıs Ödemeleri</div>
      {[['Rapor parası', '1.250,40 TL', p, 'PTT’ye aktarıldı'], ['Fazla prim iadesi', '742,15 TL', k, 'Kuruma iade edildi']].map(([a, b, at, pill], i) => <div key={i} style={{ position: 'absolute', left: 40, top: 110 + i * 110, width: 1220, height: 90, borderRadius: 12, background: i ? '#F6F7FB' : '#fff', display: 'flex', alignItems: 'center', padding: '0 30px', gap: 60, fontFamily: F.u, fontWeight: 700, fontSize: 32, color: C.ink }}>
        <span style={{ width: 380 }}>{a}</span><span style={{ fontFamily: F.m, width: 260 }}>{b}</span>
        {t >= (at as number) && <span style={{ padding: '8px 22px', borderRadius: 99, background: '#FDE2E4', color: '#B3141F', fontWeight: 800, fontSize: 28, transform: `scale(${r(t, at as number, 8, 'backOut')})` }}>{pill}</span>}
      </div>)}
    </Win>
    <div style={{ position: 'absolute', left: 310, top: 594, fontFamily: F.u, fontWeight: 700, fontSize: 22, letterSpacing: '0.08em', color: C.dim }}>TEMSİLİ EĞİTİM EKRANI · HUKUK NOTU · temsilî tutarlar</div>
    <Slam at={n} text="PARANI NASIL KURTARACAKSIN?" size={96} color={C.hi} style={{ left: 200, top: 740 }} />
    <Sfx at={p} name="alert" volume={0.35} /><Sfx at={k} name="alert" volume={0.35} />
  </AbsoluteFill>; };
const PlanB: React.FC = () => { const { t, T } = useShot(); const nf = T('nüfus'); const kd = T('kuruma döndüyse'); const dl = T('dilekçe'); const y = T('yeniden');
  const lane = (y0: number, label: string, color: string, at: number) => <Pop at={at} style={{ left: 140, top: y0 }}><div style={{ width: 380, padding: '22px 30px', borderRadius: 22, background: color, fontFamily: F.d, fontWeight: 900, fontSize: 40, lineHeight: 1.05, color: '#fff' }}>{label}</div></Pop>;
  return <AbsoluteFill>
    {lane(200, 'PTT’YE AKTARILDIYSA', '#B98A00', 0)}{lane(600, 'KURUMA DÖNDÜYSE', C.edv, kd)}
    <Pop at={nf} style={{ left: 600, top: 140 }}><div style={{ transform: 'scale(0.7)', transformOrigin: '0 0', position: 'relative', width: 460, height: 290 }}><IdCard /></div></Pop>
    {t >= nf + 10 && <Building label="PTT" color="#F2C230" style={{ left: 980, top: 90, transform: `scale(${0.6 * r(t, nf + 10, 8, 'backOut')})`, transformOrigin: '0 0' }} />}
    <Pop at={dl} style={{ left: 640, top: 520 }}><Doc title="DİLEKÇE" style={{ position: 'relative', transform: 'scale(0.8)' }} /></Pop>
    {t >= dl + 8 && <Building label="SGK" style={{ left: 980, top: 560, transform: `scale(${0.6 * r(t, dl + 8, 8, 'backOut')})`, transformOrigin: '0 0' }} />}
    <CoinFlow t={t} at={y - 6} from={[1240, 260]} to={[1650, 520]} n={6} arc={120} /><CoinFlow t={t} at={y - 4} from={[1240, 720]} to={[1650, 560]} n={6} arc={120} />
    {t >= y && <div style={{ position: 'absolute', left: 1480, top: 430, transform: `scale(${0.6 * r(t, y, 8, 'backOut')})`, transformOrigin: '0 0' }}><BankCard glow /></div>}
    <Slam at={y} text="YENİDEN HESABINA" size={80} color={C.hi} style={{ left: 1150, top: 900 }} />
  </AbsoluteFill>; };
const Timeline: React.FC = () => { const { t, T } = useShot(); const d0 = T('IBAN'); const g = T('güncellenir'); const f = T('5'); const b = T('doğrudan'); const prog = clamp((t - f) / 40);
  return <AbsoluteFill>
    <Slam at={0} text="SÜREÇ NET" size={130} color={C.hi} style={{ left: 170, top: 110 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1500, height: 18, borderRadius: 9, background: C.panel2 }} />
    <div style={{ position: 'absolute', left: 200, top: 520, width: 1500 * (t >= f ? 0.15 + 0.85 * prog : t >= d0 ? 0.15 * r(t, d0, 12) : 0), height: 18, borderRadius: 9, background: C.teal }} />
    <Pop at={d0} style={{ left: 170, top: 300 }}><div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 64, color: C.fg }}>1. GÜN</div><div style={{ fontFamily: F.u, fontWeight: 600, fontSize: 32, color: C.dim }}>IBAN tanımlandı</div></Pop>
    {t >= g && <Mark ok s={90} style={{ left: 175, top: 590, transform: `scale(${r(t, g, 8, 'backOut')})` }} />}
    {t >= f && <div style={{ position: 'absolute', left: 900, top: 230, fontFamily: F.d, fontWeight: 900, fontSize: 200, lineHeight: 1, letterSpacing: '-0.05em', color: C.hi, transform: `scale(${0.7 + 0.3 * r(t, f, 6)})`, transformOrigin: '0 50%' }}>5–15<span style={{ fontSize: 80, marginLeft: 20 }}>İŞ GÜNÜ</span></div>}
    {t >= f && <div style={{ position: 'absolute', left: 1240, top: 470, fontFamily: F.u, fontWeight: 700, fontSize: 28, color: C.dim }}>genellikle</div>}
    {t >= b && <div style={{ position: 'absolute', left: 1240, top: 620, transform: `scale(${0.6 * r(t, b, 8, 'backOut')})`, transformOrigin: '0 0' }}><BankCard glow /></div>}
    <CoinFlow t={t} at={b - 6} from={[700, 700]} to={[1400, 720]} n={8} arc={150} />
  </AbsoluteFill>; };

/** ara abone anında ön gösterim: sırada B planı var (kilitli kart + yanıp sönen sorunlu durum) */
const PlanBTeaser: React.FC = () => { const { t } = useShot(); const blink = Math.floor(t / 6) % 2;
  return <AbsoluteFill>
    {Array.from({ length: 8 }, (_, i) => <Coin key={i} s={50} style={{ left: 120 + i * 230, top: 980 - ((t * (1 + (i % 3) * 0.4) + i * 90) % 1100), opacity: 0.18 }} />)}
    <Slam at={0} text="HAK KAYBI" size={150} color={C.red} style={{ left: 140, top: 110 }} />
    <Pop at={6} style={{ left: 140, top: 340 }}><div style={{ width: 860, padding: '28px 34px', borderRadius: 20, background: C.white, display: 'flex', alignItems: 'center', gap: 30, fontFamily: F.u, fontWeight: 700, fontSize: 34, color: C.ink }}>
      Ödeme durumu <span style={{ padding: '8px 22px', borderRadius: 99, background: blink ? '#FDE2E4' : '#FFF', color: '#B3141F', fontWeight: 800, border: '3px solid #F4B4BA' }}>PTT’ye aktarıldı ?</span></div>
      <div style={{ marginTop: 10, fontFamily: F.u, fontWeight: 700, fontSize: 20, letterSpacing: '0.08em', color: C.dim }}>TEMSİLİ EĞİTİM EKRANI · HUKUK NOTU</div></Pop>
    <Pop at={12} style={{ left: 1100, top: 260 }}><div style={{ position: 'relative', width: 560, height: 520, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', transform: `rotate(${Math.sin(t / 12) * 2}deg)` }}>
      <div style={{ position: 'absolute', top: 50, fontFamily: F.d, fontWeight: 900, fontSize: 92, color: C.hi }}>B PLANI</div>
      <div style={{ position: 'relative', width: 200, height: 240, marginTop: 90, transform: `scale(${1 + Math.max(0, Math.sin(t / 5)) * 0.05})` }}><Lock /></div>
    </div></Pop>
    <Sfx at={6} name="alert" volume={0.25} /><Sfx at={12} name="pop" volume={0.25} />
  </AbsoluteFill>; };

export const SHOTS: Shot[] = [
  // ── giriş ──
  { at: 'Şu an', C: Alarm, host: [{ g: 'stop', e: 'saskin' }], sfx: 'impact', shake: true },
  { at: 'adına bekleyen', C: Vault, host: [{ g: 'point', e: 'mutlu' }], sfx: 'whoosh' },
  { at: 'haberin', C: Dust, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'zamanaşımına', C: Sand, host: [{ g: 'facepalm', e: 'uzgun' }], uses: [] },
  { at: 'devlete', C: ToState, host: [{ g: 'point', e: 'saskin' }], sfx: 'whoosh' },
  { at: 'paran olabilir', C: Paran, host: [{ g: 'slam', e: 'ciddi', place: 'cornerL', flip: false }], sfx: 'impact', shake: true, flash: true, uses: ['olabilir'] },
  { at: 'Üstelik', C: Crowd, host: [{ g: 'shrug', e: 'suphe' }] },
  { at: 'tek bir', C: OneScreen, host: [{ g: 'facepalm', e: 'normal', place: 'cornerL', flip: false }], uses: ['çıktığı'] },
  { at: 'asıl büyük', C: Burst, host: [{ g: 'celebrate', e: 'saskin' }], sfx: 'cash', flash: true },
  { at: 'eski banka', C: OldBank, host: [{ g: 'point', e: 'suphe' }] },
  { at: 'içeride', C: Locked, host: [{ g: 'stop', e: 'ciddi' }], sfx: 'impact', shake: true },
  { at: 'Şimdi üç', C: Three, host: [{ g: 'explain', e: 'mutlu' }, { at: 'tek seferde', g: 'thumbs', e: 'mutlu' }], sfx: null, uses: ['üç', 'farklı', 'kaynağı', 'tek seferde'] },
  { at: 'bu paraları', C: ToIban, host: [{ g: 'point', e: 'mutlu' }, { at: 'kendi', g: 'celebrate', e: 'mutlu' }], sfx: 'cash', uses: ['kendi'] },
  { at: 'nasıl çekeceğine', C: Into, host: [{ g: 'wave', e: 'goz-kirp', flip: false }], sfx: 'riser' },
  // ── SGK şahıs ödemeleri ──
  chapter('İlk hamle', { kicker: 'İlk hamle', title: 'SGK şahıs ödemelerini kontrol et', titleAt: 'SGK' }),
  { at: 'Tarayıcıdan', C: Devices, host: [{ g: 'explain', place: 'cornerL', flip: false }], uses: ['mobil'] },
  login('e-Devlet’e T.C.', { id: 'T.C.', pass: 'şifrenle', submit: 'giriş' }),
  search('Üstteki arama', { query: 'Şahıs Ödemeleri Sorgulama', type: 'Şahıs', typeEnd: 'yaz', result: { title: 'Şahıs Ödemeleri Sorgulama', org: 'Sosyal Güvenlik Kurumu', at: 'Sosyal' }, click: 'tıkla' }),
  table('Açılan tabloda', {
    title: 'Adınıza Kayıtlı Ödemeler', columns: ['Ödeme türü', 'Tutar', 'Tarih', 'Durum'], widths: [36, 21, 21, 22],
    rows: [
      { cells: ['Rapor parası', '1.250,40 TL', '12.03.2025', { pill: 'Bekliyor', tone: 'warn' }], at: 'rapor' },
      { cells: ['Emzirme ödeneği', '4.010,00 TL', '05.06.2025', { pill: 'Bekliyor', tone: 'warn' }], at: 'emzirme' },
      { cells: ['Yol gideri', '186,00 TL', '21.08.2025', { pill: 'Bekliyor', tone: 'warn' }], at: 'yol' },
      { cells: ['Cenaze yardımı', '—', '—', { pill: 'Kayıt yok', tone: 'info' }], at: 'cenaze' },
      { cells: ['Fazla prim iadesi', '742,15 TL', '30.09.2025', { pill: 'Bekliyor', tone: 'warn' }], at: 'fazla prim' },
    ],
    cols: [{ col: 1, at: 'tutarı' }, { col: 2, at: 'tarihi' }, { col: 3, at: 'durumu' }],
    focus: { row: 1, at: 'adına bekleyen' }, slam: { text: 'KURUŞU KURUŞUNA', at: 'kuruşu' },
  }),
  // ── otomatik BES ──
  chapter('Hemen ardından', { kicker: 'Hemen ardından', title: 'Eski işyerlerinden kalan otomatik BES birikimini tara', titleAt: 'eski' }),
  search('Tekrar arama', { query: 'Bireysel Emeklilik ve Otomatik Katılım Sistemlerinde Devlet Katkısı ve Birikim Sorgulama', type: 'Bireysel', typeEnd: 'yaz', result: { title: 'BES ve OKS Devlet Katkısı ve Birikim Sorgulama', org: 'Takasbank', at: 'Takasbank' }, click: 'aç' }),
  { at: 'Geçmişte çalıştığın', C: OldJobs, host: [{ g: 'point', e: 'saskin' }], uses: ['kesip', 'unuttuğun'] },
  table('otomatik BES fonlarını', {
    title: 'Otomatik Katılım Sözleşmeleri', columns: ['Emeklilik şirketi', 'Sözleşme', 'Birikim'], widths: [46, 27, 27],
    rows: [
      { cells: ['Örnek Emeklilik A.Ş.', 'OKS · 2019', '3.480,25 TL'], at: 'otomatik BES' },
      { cells: ['Temsilî Hayat ve Emeklilik', 'OKS · 2021', '1.915,60 TL'], at: 'fonlarını' },
    ],
    cols: [{ col: 0, at: 'şirket adını' }], focus: { row: 0, at: 'buradan' },
  }),
  { at: 'şirket uygulamasından', C: BesOut, host: [{ g: 'explain' }, { at: 'IBAN’ına', g: 'thumbs', e: 'mutlu' }], uses: ['şirket uygulamasından', 'çağrı', 'çıkış', 'IBAN’ına'] },
  { at: 'Çoğu kişi benim', C: Myth, host: [{ g: 'shrug', e: 'suphe' }, { at: 'açmadan', g: 'facepalm' }], uses: ['açmadan', 'benim'] },
  { at: 'oysa', C: Grow, host: [{ g: 'think' }, { at: 'binlerce', g: 'celebrate', e: 'saskin' }], sfx: 'swish', uses: ['yıllar', 'birikerek', 'binlerce', 'küçük'] },
  { at: 'Şimdi üçüncü', C: ThirdBank, host: [{ g: 'point' }], sfx: 'impact', uses: ['banka', 'en çok'] },
  // ── zamanaşımı banka hesapları ──
  chapter('Sıradaki hamle', { kicker: 'Sıradaki hamle', title: 'Zamanaşımına uğrayan banka hesaplarını kontrol et', titleAt: 'zamanaşımına' }),
  search('Arama çubuğuna Mevduat', { query: 'Mevduat ve Katılım Fonu Zamanaşımı Sorgulama', type: 'Mevduat', typeEnd: 'yaz', result: { title: 'Mevduat ve Katılım Fonu Zamanaşımı Sorgulama' } }),
  { at: 'Son on', C: TenYears, host: [{ g: 'shrug', e: 'saskin' }, { at: 'işlem', g: 'stop', e: 'ciddi' }], sfx: 'impact', uses: ['on', 'işlem'] },
  table('eski bir maaş', {
    title: 'Zamanaşımına Uğrayan Hesaplar', columns: ['Banka', 'Şube', 'Hesap', 'Durum'], widths: [27, 25, 24, 24],
    rows: [
      { cells: ['Örnek Bank', 'Kadıköy Şb.', 'Maaş hesabı', { pill: 'Zamanaşımı', tone: 'danger' }], at: 'maaş' },
      { cells: ['Temsilî Katılım', 'Çankaya Şb.', 'Öğrenci hesabı', { pill: 'Zamanaşımı', tone: 'danger' }], at: 'öğrenci' },
    ],
    cols: [{ col: 1, at: 'banka şubesiyle' }], slam: { text: 'UNUTULAN PARA', at: 'unutulan' },
  }),
  { at: 'haziran ayından', C: June, host: [{ g: 'stop', e: 'ciddi' }, { at: 'geri', g: 'thumbs', e: 'mutlu' }], sfx: 'impact', shake: true, uses: ['kimliğinle', 'şubeye', 'geri'] },
  { at: 'Senin e-Devlet', C: Ask, host: [{ g: 'think', e: 'suphe', place: 'side' }, { at: 'aşağıya', g: 'pointDown', e: 'mutlu', place: 'side' }], sfx: 'pop', uses: ['SGK', 'aşağıya', 'herkes'] },
  // ── IBAN tanımlama ──
  chapter('Atlamaman gereken', { kicker: 'Atlamaman gereken detay', title: 'SGK ödemelerini otomatik olarak banka hesabına bağla', titleAt: 'SGK', tone: 'red' }),
  search('Arama çubuğuna Şahıs', { query: 'Şahıs Ödemeleri Banka Hesabı Tanımlama', type: 'Şahıs', typeEnd: 'yaz', result: { title: 'Şahıs Ödemeleri Banka Hesabı Tanımlama', org: 'Sosyal Güvenlik Kurumu' } }),
  form('Yeni Hesap', {
    title: 'Banka Hesabı Tanımlama', open: { label: 'Yeni Hesap Ekle', at: 'bas' },
    fields: [{ label: 'Hesap sahibi', value: 'A**** Y**** (kendi adına)', at: 'kendi' }, { label: 'Hesap türü', value: 'Vadesiz · TL', at: 'vadesiz' }, { label: 'IBAN', value: 'TR00 0000 •••• •••• •••• 00', at: 'IBAN' }],
    save: { label: 'Kaydet', at: 'kaydet' }, success: 'Hesap tanımlandı',
  }),
  { at: 'Böylece PTT', C: NoQueue, host: [{ g: 'stop' }, { at: 'doğrudan', g: 'thumbs', e: 'mutlu' }], uses: ['beklemeden', 'doğrudan', 'sıra'] },
  { at: 'Çoğu rehber', C: MostGuides, host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }], uses: ['ama', 'tek kartta', 'asıl'] },
  checklist('Ekranda gördüğün', {
    title: 'KONTROL KARTI',
    items: [
      { text: 'Şahıs Ödemeleri Sorgulama', sub: 'SGK', at: 'üç' },
      { text: 'BES ve OKS Birikim Sorgulama', sub: 'Takasbank', at: 'sorgulama' },
      { text: 'Mevduat Zamanaşımı Sorgulama', sub: 'Bankalar', at: 'ekranı ve' },
      { text: 'Banka Hesabı (IBAN) Tanımlama', sub: 'SGK', at: 'IBAN tanımlama' },
      { text: 'Yılda bir kez kontrol et', at: 'yılda' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'B PLANI',
  }),
  midCta('Hak kaybı', { at: 'abone', next: 'B PLANI', Teaser: PlanBTeaser }),
  // ── B planı ──
  { at: 'Peki ekranda', C: Problem, host: [{ g: 'think', e: 'saskin' }, { at: 'nasıl', g: 'shrug', e: 'suphe' }], uses: ['PTT’ye', 'kuruma', 'nasıl'] },
  chapter('Son hamle', { kicker: 'Son hamle', title: 'B planı', titleAt: 'B' }),
  { at: 'Ekranda ödemen', C: PlanB, host: [{ g: 'explain' }, { at: 'yeniden', g: 'thumbs', e: 'mutlu' }], uses: ['nüfus', 'kuruma döndüyse', 'dilekçe', 'yeniden'] },
  { at: 'Süreç net', C: Timeline, host: [{ g: 'explain' }, { at: '5', g: 'point', e: 'mutlu' }], uses: ['IBAN', 'güncellenir', '5', 'doğrudan'] },
  subscribe('Haklarını koruyan', { text: 'Tek kuruşunu sistemde bırakma.', at: 'abone' }),
];
