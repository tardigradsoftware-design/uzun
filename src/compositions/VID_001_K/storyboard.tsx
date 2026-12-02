/**
 * VID_001_K · "Unutulmuş hazine" — bu videoya özel, kesintisiz tek dünya (şablon yok).
 * Telefon (e-Devlet) → kamera ekrana dalar → izometrik şehir: adına bekleyen altın kasa, 3 boru (sağlık/sigorta/BES) para taşır →
 * dev kum saati iner, ekran kızarır → ŞİMŞEK: tüm ekran çakar ve sarsılır, kasa zincirlenir → paralar devlete çekilir →
 * kamera telefona geri çekilir, yorum "PARA" yazılır → paralar ekrandan izleyiciye fırlar. Sadece altyazı/maskot (marka) ortak.
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, Sfx, r } from '../../tempo/art';
import { type Shot, type TempoMeta, useShot } from '../../tempo/engine';
import { Ico, NDrop, NPhone, NStamp, RED, YEL } from '../../tempo/note';
import { Box, Coin, Ground, INK, P, Pipe, Roof, Tree, Vault } from './world';

export const META: TempoMeta = {
  id: 'VID_001_K', format: 'short', shortLayout: 'note',
  title: "e-Devlet'te Unuttuğun Paran Olabilir! 1 Dakikada Kontrol Et",
  category: 'Kısa · e-Devlet', speed: { hookEnd: 'olabilir', hook: 1.3, body: 1.3 },
  thumb: { kicker: 'E-DEVLET', lines: [{ text: 'UNUTULAN' }, { text: 'PARAN VAR MI?', tone: 'gold' }], badge: 'KISA' },
};

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const BUILDINGS: Array<[number, number, number, number, number, string]> = [
  [-280, -280, 70, 60, 90, '#F3E3C8'], [-190, -270, 60, 70, 130, '#E9EEF6'], [-280, -170, 60, 60, 70, '#F6D9C9'],
  [170, -280, 70, 60, 110, '#E9EEF6'], [250, -260, 50, 60, 80, '#F3E3C8'], [250, -160, 60, 70, 140, '#F6D9C9'],
  [-280, 170, 60, 60, 100, '#E9EEF6'], [-190, 240, 70, 60, 70, '#F3E3C8'], [180, 200, 60, 60, 90, '#E9EEF6'], [250, 260, 50, 50, 120, '#F6D9C9'],
];
const TREES: Array<[number, number]> = [[-120, -280], [-60, -240], [100, -230], [-260, -60], [-230, 90], [260, 80], [130, 270], [-100, 280], [60, 250]];

const World: React.FC = () => {
  const { t, T } = useShot();
  const b = T('birikmiş'), h = T('haberin'), dv = T('devletin'), sg = T('Sağlık'), es = T('eski sigorta'), oe = T('otomatik emeklilik');
  const zm = T('zamanında'), za = T('zamanaşımına'), de = T('devlete'), yo = T('Yorumlara'), sn = T('saniyeler'), go = T('göndereyim');

  // ── kamera (dünya): dalış → geniş → kasaya yakın → borular → kum saati → telefona geri ──
  const dive = r(t, b, 12, 'expoOut');
  const closeIn = r(t, dv, 14, 'cubicInOut') * (1 - r(t, sg, 14, 'cubicInOut'));
  const pull = r(t, yo, 12, 'cubicInOut');
  const ws = lerp(0.62, 1, dive) * (1 + 0.28 * closeIn + 0.08 * r(t, zm, 20)) * lerp(1, 0.3, pull);
  const wy = 40 * closeIn + Math.sin(t / 30) * 6;
  const wo = Math.min(dive * 1.4, 1) * (1 - r(t, yo + 6, 8));

  // ── olaylar ──
  const shut = r(t, za + 2, 6, 'backOut');
  const sink = r(t, de, 18, 'cubicIn');
  const tint = r(t, zm, 18) * (1 - r(t, de + 10, 10));
  const flash = (t >= za && t < za + 3) || (t >= za + 5 && t < za + 7) ? 1 : 0;
  const shake = t >= za && t < za + 16 ? (1 - (t - za) / 16) * 16 : t >= de && t < de + 8 ? 4 : 0;
  const hg = r(t, zm, 14, 'backOut');

  // ── telefon: başta görünür, dalışta büyüyerek kaybolur; sonda geri gelir ──
  const phoneIn = 1 - r(t, b, 10, 'expoIn');
  const phoneBack = r(t, yo, 12, 'expoOut');
  const phoneScale = t < yo ? lerp(1, 3.2, r(t, b, 10, 'expoIn')) : lerp(2.6, 1, phoneBack);
  const phoneO = t < yo ? phoneIn : phoneBack;
  const bal = Math.round(Math.min(1, t / Math.max(1, b)) * 8450);
  const typed = 'PARA'.slice(0, Math.max(0, Math.min(4, Math.floor((t - yo - 6) / 2))));

  const coinsStack = Array.from({ length: 9 }, (_, i) => ({ x: 26 + (i % 3) * 22 - 18, y: 150 + Math.floor(i / 3) * 14, z: (i % 2) * 6 }));
  const PIPES = [
    { label: 'SAĞLIK', color: RED, at: sg, path: [P(-300, 150, 10), P(-140, 150, 10), P(-60, 150, 10)] as Array<[number, number]> },
    { label: 'SİGORTA', color: C.blue, at: es, path: [P(150, -300, 10), P(150, -140, 10), P(150, -40, 10)] as Array<[number, number]> },
    { label: 'BES', color: C.green, at: oe, path: [P(-150, -300, 10), P(-150, -150, 10), P(-40, -60, 10)] as Array<[number, number]> },
  ];

  return (
    <AbsoluteFill style={{ background: '#FFFFFF', backgroundImage: 'radial-gradient(#E6E8EE 2.4px, transparent 2.6px)', backgroundSize: '34px 34px', transform: shake ? `translate(${Math.sin(t * 3.3) * shake}px, ${Math.cos(t * 2.9) * shake}px)` : undefined }}>
      {/* dünya */}
      <div data-free style={{ position: 'absolute', left: 0, top: 100, width: 1080, height: 1100, opacity: wo, transform: `translateY(${wy}px) scale(${ws})`, transformOrigin: '540px 520px' }}>
        <svg width={1080} height={1100} viewBox="0 0 1080 1100">
          <Ground />
          {TREES.map(([x, y], i) => <Tree key={i} x={x} y={y} t={t} />)}
          {BUILDINGS.map(([x, y, w, d, hh, c], i) => <g key={i}><Box x={x} y={y} w={w} d={d} h={hh} c={c} win /><Roof x={x} y={y} z={hh} w={w} d={d} h={26} /></g>)}
          {PIPES.map((p) => <Pipe key={p.label} path={p.path} t={t} on={r(t, p.at, 10)} color={p.color} label={p.label} flow={t < za} />)}
          <Vault t={t} shut={shut} glow={t >= h && t < za ? r(t, h, 10) : 0} />
          {/* adına bekleyen altın yığını: zamanaşımında devlete çekilir */}
          {coinsStack.map((c, i) => { const [x, y] = P(c.x, c.y, c.z + 6); return <Coin key={i} x={x} y={y + sink * 120} r={15} t={t + i * 4} o={1 - sink} />; })}
          {t >= h && t < de && (() => { const [x, y] = P(30, 190, 60); return <g transform={`translate(${x} ${y}) scale(${r(t, h, 8, 'backOut')})`}><rect x={-78} y={-28} width={156} height={52} rx={14} fill={YEL} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily="'Archivo Variable', sans-serif" fontWeight={900} fontSize={28} fill={INK}>ADINA</text></g>; })()}
        </svg>
      </div>

      {/* dev kum saati: şehrin üstüne iner */}
      {t >= zm && t < yo && <div data-free style={{ position: 'absolute', left: 405, top: lerp(-320, 150, hg), opacity: 1 - r(t, de + 6, 8) }}>{Ico.hourglass(1.8, t, r(t, zm, 40, 'linear'))}</div>}

      {/* ekran kızarması (alarm) + şimşek */}
      <AbsoluteFill data-free style={{ background: RED, opacity: tint * 0.18, pointerEvents: 'none' }} />
      {t >= za && t < za + 8 && <svg data-free width={1080} height={1200} style={{ position: 'absolute', left: 0, top: 0 }}><path d="M560 0 L500 260 L590 260 L470 560 L620 300 L530 300 L600 0 Z" fill={YEL} stroke={INK} strokeWidth={8} opacity={t < za + 5 ? 1 : 0.5} /></svg>}
      {flash > 0 && <AbsoluteFill style={{ background: '#fff' }} />}

      {/* telefon (başta e-Devlet bakiyesi, sonda yorum + bildirim) */}
      {phoneO > 0.01 && <div data-free style={{ position: 'absolute', left: 260, top: 180, opacity: phoneO, transform: `scale(${phoneScale})`, transformOrigin: '280px 390px', filter: t < yo && t >= b ? `blur(${r(t, b, 10) * 8}px)` : undefined }}>
        <NPhone w={560} h={780} head={t < yo ? 'e-Devlet · Ödemelerim' : 'Yorumlar'} headBg={t < yo ? C.edv : INK}>
          {t < yo ? <div style={{ padding: '44px 36px', textAlign: 'center' }}>
            <div style={{ fontFamily: F.m, fontSize: 30, color: C.dim }}>adına bekleyen</div>
            <div style={{ marginTop: 14, fontFamily: F.d, fontWeight: 900, fontSize: 92, color: INK }}>{bal.toLocaleString('tr-TR')} TL</div>
            <div style={{ fontFamily: F.m, fontSize: 24, color: C.dim }}>temsilî tutar</div>
            <div style={{ margin: '50px auto 0', width: 170, height: 170, borderRadius: 999, background: '#FFF3CC', border: `6px solid ${INK}`, display: 'grid', placeItems: 'center', transform: `scale(${1 + Math.sin(t / 5) * 0.04})` }}><svg width="90" height="90" viewBox="0 0 90 90"><circle cx="45" cy="45" r="38" fill="#FFC93C" stroke={INK} strokeWidth="6" /><text x="45" y="58" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="34" fill={INK}>TL</text></svg></div>
          </div> : <div style={{ padding: '40px 30px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '20px 22px', borderRadius: 24, border: `6px solid ${INK}`, background: '#fff' }}>
              <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 80, color: INK, minWidth: 260 }}>{typed}<span style={{ color: RED, opacity: Math.floor(t / 4) % 2 ? 1 : 0 }}>|</span></div>
              <div style={{ marginLeft: 'auto', width: 90, height: 90, borderRadius: 999, background: RED, border: `6px solid ${INK}`, display: 'grid', placeItems: 'center', transform: `scale(${t >= sn ? 1 + 0.15 * Math.max(0, 1 - (t - sn) / 8) : 1})` }}>{Ico.send(1)}</div>
            </div>
            {t >= go && <div style={{ marginTop: 40, padding: '22px 24px', borderRadius: 24, border: `6px solid ${INK}`, background: '#FFF3CC', boxShadow: `10px 10px 0 ${INK}`, transform: `scale(${r(t, go, 8, 'backOut')})`, transformOrigin: '50% 0' }}>
              <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 36, color: INK }}>Hukuk Notu</div>
              <div style={{ marginTop: 6, fontFamily: F.u, fontWeight: 600, fontSize: 30, color: INK }}>Unutulan para rehberin geldi ✓</div>
            </div>}
          </div>}
        </NPhone>
      </div>}

      {/* paralar ekrandan izleyiciye fırlar (tam ekran) */}
      {t >= sn && Array.from({ length: 12 }, (_, i) => { const p = Math.min(1, (t - sn - i * 1.2) / 20); if (p <= 0 || p >= 1) return null; const a = (i / 12) * Math.PI * 2; return <svg key={i} data-free width="120" height="120" viewBox="0 0 120 120" style={{ position: 'absolute', left: 540 + Math.cos(a) * p * 620 - 60, top: 560 + Math.sin(a) * p * 760 - 60, transform: `scale(${0.4 + p * 3.2}) rotate(${p * 360}deg)`, opacity: 1 - p * 0.7 }}><circle cx="60" cy="60" r="44" fill="#FFC93C" stroke={INK} strokeWidth="7" /><text x="60" y="74" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="38" fill={INK}>TL</text></svg>; })}

      {/* önemli kelimeler: düşen etiketler + damga */}
      {t < za && <div style={{ position: 'absolute', left: 560, top: 230 }}><NDrop t={t} at={dv} text="SANA AİT" bg={YEL} fg={INK} rot={6} size={54} /></div>}
      {t < yo && <div style={{ position: 'absolute', left: 150, top: 900 }}><NStamp t={t} at={za + 2} text="ZAMANAŞIMI" size={90} /></div>}
      {t < yo && <div style={{ position: 'absolute', left: 520, top: 220 }}><NDrop t={t} at={de} text="DEVLETE GEÇER" size={50} rot={-5} /></div>}

      <Sfx at={b} name="whoosh" volume={0.35} /><Sfx at={h} name="riser" volume={0.2} /><Sfx at={dv} name="pop" volume={0.35} />
      <Sfx at={sg} name="cash" volume={0.3} /><Sfx at={es} name="cash" volume={0.3} /><Sfx at={oe} name="cash" volume={0.3} />
      <Sfx at={zm} name="riser" volume={0.3} /><Sfx at={za} name="impact" volume={0.55} /><Sfx at={za + 2} name="alert" volume={0.35} /><Sfx at={za + 4} name="stamp" volume={0.4} />
      <Sfx at={de} name="swish" volume={0.35} /><Sfx at={yo} name="whoosh" volume={0.35} /><Sfx at={yo + 6} name="key" volume={0.3} /><Sfx at={sn} name="cash" volume={0.45} /><Sfx at={go} name="notify" volume={0.4} />
    </AbsoluteFill>
  );
};

export const SHOTS: Shot[] = [
  { at: "e-Devlet'te adına", C: World, sfx: null,
    uses: ['birikmiş', 'haberin', 'devletin', 'Sağlık', 'eski sigorta', 'otomatik emeklilik', 'zamanında', 'zamanaşımına', 'devlete', 'Yorumlara', 'saniyeler', 'göndereyim'],
    host: [
      { g: 'point', e: 'saskin', place: 'stage' }, { at: 'haberin', g: 'shrug', e: 'suphe', place: 'stage' }, { at: 'devletin', g: 'explain', e: 'mutlu', place: 'stage' },
      { at: 'Sağlık', g: 'point', e: 'normal', place: 'stage' }, { at: 'zamanında', g: 'stop', e: 'ciddi', place: 'stage' }, { at: 'zamanaşımına', g: 'facepalm', e: 'uzgun', place: 'stage' },
      { at: 'Yorumlara', g: 'pointDown', e: 'mutlu', place: 'stage' }, { at: 'saniyeler', g: 'celebrate', e: 'mutlu', place: 'stage' },
    ] },
];
