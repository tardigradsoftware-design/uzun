/** VID_001 · Giriş hook'u (S01–S05): koyu sahne, kinetik tipografi, flaş/sarsıntı/parçacık — 1.3x seslendirme. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, alpha } from '../../themes/brand';
import { useTick, SPRING, TICK } from '../../animations/motion';
import { clamp } from '../../core/timing';
import { EASE } from '../../core/easing';
import { springStep } from '../../core/springs';
import { useScene } from '../../sync/scene';
import { Sfx } from '../../components/System';
import { BigNumber, Flash, GlowField, LightSweep, Particles, RingBurst, SlamText, Streaks, TiltCard, punchAt, shakeAt } from '../../components/Fx';
import { Icon, IBAN_MASKED, type IconName } from './kit';

const Glass: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tint?: string }> = ({ children, style, tint = '#93C5FD' }) => (
  <div style={{ borderRadius: 32, background: `linear-gradient(150deg, ${alpha('#FFFFFF', 0.14)}, ${alpha('#FFFFFF', 0.04)})`, border: `1.5px solid ${alpha(tint, 0.35)}`, boxShadow: `0 30px 80px rgba(0,0,0,0.45), inset 0 1px 0 ${alpha('#fff', 0.25)}, 0 0 60px ${alpha(tint, 0.18)}`, color: '#fff', fontFamily: F.ui, ...style }}>{children}</div>
);
const Cam: React.FC<{ hits: number[]; punches?: number[]; amp?: number; children: React.ReactNode }> = ({ hits, punches = hits, amp = 16, children }) => {
  const t = useTick(); const s = shakeAt(t, hits, amp); const z = punchAt(t, punches, 0.05) * (1 + (t / TICK) * 0.012);
  return <AbsoluteFill style={{ transform: `translate(${s.x}px, ${s.y}px) rotate(${s.r}deg) scale(${z})` }}>{children}</AbsoluteFill>;
};
const Slot: React.FC<{ at: number; settle: number; size?: number }> = ({ at, settle, size = 210 }) => {
  const t = useTick(); if (t < at) return null;
  const digits = Array.from({ length: 4 }, (_, i) => (t < settle + i * 3 ? String(Math.floor((t * 7 + i * 13) % 10)) : '?'));
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, fontFamily: F.head, fontWeight: 800, fontSize: size, color: '#4ADE80', textShadow: `0 0 70px ${alpha('#22C55E', 0.75)}`, fontVariantNumeric: 'tabular-nums', transform: `scale(${0.7 + 0.3 * springStep((t - at) / TICK, SPRING.pop)})` }}>
      <span style={{ fontSize: size * 0.7, marginRight: 10 }}>₺</span>{digits.map((d, i) => <span key={i} style={{ display: 'inline-block', width: size * 0.62, textAlign: 'center', filter: t < settle + i * 3 ? 'blur(3px)' : 'none' }}>{d}</span>)}
    </div>
  );
};

/* S01 — "e-Devlet üzerinde adına birikmiş ama haberin olmadığı için bekleyen ödemeler olabilir." */
export const S01: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const a0 = at('e-devlet'), aB = at('birikmiş'), aH = at('haberin'), aK = at('bekleyen'), aO = at('olabilir');
  const phase2 = t >= aK - 2; const out1 = clamp((t - aK + 4) / 5);
  const cards: Array<{ icon: IconName; c: string; label: string; x: number; y: number; d: number }> = [
    { icon: 'shield', c: '#60A5FA', label: 'SGK', x: 190, y: 250, d: 0.8 }, { icon: 'piggy', c: '#4ADE80', label: 'BES', x: 1450, y: 210, d: 1.4 }, { icon: 'bank', c: '#FBBF24', label: 'Banka', x: 1480, y: 640, d: 2 },
  ];
  return (
    <AbsoluteFill>
      <GlowField />
      <Particles n={70} seed="s01" color="#93C5FD" speed={1.4} burstAt={aK} />
      <Cam hits={[aB, aK]} amp={20}>
        {!phase2 || out1 < 1 ? (
          <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: 1 - out1, transform: `scale(${1 + out1 * 0.6})`, filter: `blur(${out1 * 10}px)` }}>
            <SlamText size={64} color="#93C5FD" words={[{ text: 'e-Devlet’te', at: a0 }, { text: 'adına', at: at('adına') }]} />
            <SlamText size={190} style={{ marginTop: 10 }} words={[{ text: 'BİRİKMİŞ', at: aB, color: '#FFFFFF', glow: true }]} />
            <SlamText size={58} color="#CBD5E1" style={{ marginTop: 18 }} words={[{ text: 'ama', at: at('ama') }, { text: 'haberin', at: aH, color: '#FCA5A5' }, { text: 'yok', at: at('olmadığı') }]} />
          </AbsoluteFill>
        ) : null}
        {phase2 && (
          <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
            <SlamText size={60} color="#86EFAC" words={[{ text: 'BEKLEYEN', at: aK }, { text: 'ÖDEMELER', at: at('ödemeler') }]} style={{ letterSpacing: '0.06em' }} />
            <Slot at={aK + 2} settle={aO} />
            <SlamText size={56} color="#E2E8F0" words={[{ text: 'olabilir', at: aO }, { text: '?', at: aO + 3, color: '#4ADE80' }]} />
          </AbsoluteFill>
        )}
        {cards.map((k, i) => (
          <div key={i} style={{ position: 'absolute', left: k.x, top: k.y }}>
            <TiltCard at={aH + i * 3} depth={k.d}>
              <Glass tint={k.c} style={{ width: 270, padding: '26px 28px', display: 'flex', alignItems: 'center', gap: 18 }}>
                <div style={{ width: 70, height: 70, borderRadius: 20, background: alpha(k.c, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={k.icon} size={40} color={k.c} /></div>
                <div><div style={{ fontSize: 30, fontWeight: 800 }}>{k.label}</div><div style={{ fontSize: 22, color: k.c, fontWeight: 700 }}>? TL</div></div>
              </Glass>
            </TiltCard>
          </div>
        ))}
      </Cam>
      <RingBurst at={aB} color="#93C5FD" /><RingBurst at={aK} color="#4ADE80" size={1400} />
      <LightSweep at={aK + 4} /><Streaks at={aK - 2} />
      <Flash at={[aB, aK]} />
      <Sfx at={0} name="riser" volume={0.32} /><Sfx at={aB} name="impact" volume={0.45} /><Sfx at={aK} name="impact" volume={0.4} /><Sfx at={aK + 4} name="cash" volume={0.25} />
      {cards.map((_, i) => <Sfx key={i} at={aH + i * 3} name="swish" volume={0.2} />)}
    </AbsoluteFill>
  );
};

/* S02 — zamanaşımı → devlete devir → yılda en az bir kez */
export const S02: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const aZ = at('zamanaşımına'), aD = at('devlete'), aY = at('yılda');
  const drain = clamp((t - at('zamanında')) / (aD - at('zamanında') + 6));
  const red = t >= aZ && t < aY; const green = t >= aY;
  const R = 230, L = 2 * Math.PI * R;
  const lines = [
    { from: 0, to: aZ, words: [{ text: 'Çekilmeyen', at: at('çekilmeyen') }, { text: 'para', at: at('tutarlar') }] },
    { from: aZ, to: aD, words: [{ text: 'ZAMANAŞIMI', at: aZ, color: '#F87171', glow: true }] },
    { from: aD, to: aY, words: [{ text: 'DEVLETE', at: aD, color: '#FCA5A5' }, { text: 'GEÇER', at: at('devredildiği'), color: '#FCA5A5' }] },
    { from: aY, to: 1e9, words: [{ text: 'Yılda', at: aY }, { text: 'en', at: at('en') }, { text: 'az', at: at('az') }, { text: '1 KEZ', at: at('bir kez'), color: '#4ADE80', glow: true }] },
  ];
  return (
    <AbsoluteFill>
      <GlowField hue={green ? '#16A34A' : red ? '#DC2626' : C.blue} hue2={red ? '#7F1D1D' : '#1D4ED8'} />
      <Particles n={40} seed="s02" color={red ? '#FCA5A5' : '#93C5FD'} />
      <Cam hits={[aZ, aD, aY]} amp={red ? 22 : 14}>
        <svg width={600} height={600} style={{ position: 'absolute', left: 170, top: 220 }}>
          <circle cx={300} cy={300} r={R} fill="none" stroke={alpha('#fff', 0.12)} strokeWidth={26} />
          <circle cx={300} cy={300} r={R} fill="none" stroke={green ? '#4ADE80' : red ? '#F87171' : '#60A5FA'} strokeWidth={26} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={green ? 0 : L * drain} transform="rotate(-90 300 300)" style={{ filter: `drop-shadow(0 0 18px ${red ? '#F87171' : '#60A5FA'})` }} />
          <text x={300} y={330} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={green ? 120 : 96} fill="#fff">{green ? '✓' : red ? '!' : '⏳'}</text>
        </svg>
        <div style={{ position: 'absolute', left: 860, top: 0, bottom: 0, width: 960, display: 'flex', alignItems: 'center' }}>
          {lines.map((l, i) => t >= l.from - 1 && t < l.to && <div key={i} style={{ position: 'absolute' }}><SlamText align="left" size={i === 1 ? 150 : i === 3 ? 120 : 110} words={l.words} maxWidth={980} /></div>)}
        </div>
      </Cam>
      <RingBurst at={aZ} x={470} y={520} color="#F87171" /><RingBurst at={aY} x={470} y={520} color="#4ADE80" />
      <Flash at={[aZ, aY]} color={'#FFFFFF'} max={0.7} /><Flash at={[aD]} color="#F87171" max={0.45} />
      <Sfx at={aZ} name="impact" volume={0.45} /><Sfx at={aD} name="impact" volume={0.35} /><Sfx at={aY} name="success" volume={0.3} />
    </AbsoluteFill>
  );
};

/* S03 — 5 net adım */
const STEPS5: Array<{ t: string; icon: IconName; c: string }> = [
  { t: 'SGK ödemeleri', icon: 'shield', c: '#60A5FA' }, { t: 'BES birikimleri', icon: 'piggy', c: '#4ADE80' }, { t: 'Zamanaşımı', icon: 'bank', c: '#FBBF24' }, { t: 'IBAN tanımlama', icon: 'card', c: '#93C5FD' }, { t: 'B planı', icon: 'post', c: '#F87171' },
];
export const S03: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const a0 = at('hiçbir'), a5 = at('beş'), aA = at('anlatıyorum');
  const fan = t >= a5;
  return (
    <AbsoluteFill>
      <GlowField hue="#2563EB" hue2="#0EA5E9" />
      <Particles n={60} seed="s03" burstAt={a5} />
      <Cam hits={[a5]} amp={24}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center' }}>
          <SlamText size={66} words={[{ text: 'Tüm', at: at('tüm') }, { text: 'unutulmuş', at: at('unutulmuş') }, { text: 'alacakların', at: at('alacaklarını'), color: '#86EFAC' }]} />
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', gap: 26, perspective: 1400 }}>
          {STEPS5.map((s, i) => {
            const a = a0 + i * 5; const p = springStep((t - a) / TICK, SPRING.pop); const f = fan ? springStep((t - a5) / TICK, SPRING.ui) : 0;
            return (
              <div key={i} style={{ opacity: clamp((t - a) / 4), transform: `translateY(${(1 - p) * 260 + f * (Math.abs(i - 2) * 40)}px) rotateY(${(i - 2) * 9 * (1 - f) + (i - 2) * -12 * f}deg) rotateZ(${(i - 2) * 4 * f}deg) scale(${0.8 + 0.2 * p})` }}>
                <Glass tint={s.c} style={{ width: 280, height: 330, padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ fontFamily: F.head, fontWeight: 800, fontSize: 90, color: s.c, lineHeight: 1, textShadow: `0 0 30px ${alpha(s.c, 0.6)}` }}>{i + 1}</div>
                  <Icon name={s.icon} size={64} color={s.c} />
                  <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.15 }}>{s.t}</div>
                </Glass>
              </div>
            );
          })}
        </div>
        {fan && <div style={{ position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center' }}><SlamText size={110} words={[{ text: '5', at: a5, color: '#60A5FA', glow: true }, { text: 'NET', at: at('net') }, { text: 'ADIM', at: at('adımda') }]} /></div>}
      </Cam>
      <RingBurst at={a5} y={560} size={1600} /><LightSweep at={aA} />
      <Flash at={[a5]} />
      {STEPS5.map((_, i) => <Sfx key={i} at={a0 + i * 5} name="swish" volume={0.18} />)}<Sfx at={a5} name="impact" volume={0.45} />
    </AbsoluteFill>
  );
};

/* S04 — çoğu kişi ilk ekrana bakıp çıkıyor → gözden kaçırıyor */
export const S04: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const a1 = at('ilk ekrana'), a2 = at('asıl büyük'), a3 = at('banka hesaplarını'), aG = at('gözden');
  const tiles: Array<{ icon: IconName; c: string; label: string; miss: number }> = [{ icon: 'shield', c: '#60A5FA', label: 'SGK', miss: -1 }, { icon: 'piggy', c: '#4ADE80', label: 'BES', miss: a2 }, { icon: 'bank', c: '#FBBF24', label: 'Banka', miss: a3 }];
  const redPulse = t >= aG ? 0.35 * Math.pow(1 - clamp((t - aG) / 20), 1) : 0;
  return (
    <AbsoluteFill>
      <GlowField hue="#1D4ED8" hue2="#9F1239" />
      <Cam hits={[a2, a3, aG]} amp={18}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center' }}>
          <SlamText size={70} words={[{ text: 'Çoğu', at: at('birçok') }, { text: 'kişi', at: at('kişi') }, { text: 'sadece', at: at('sadece') }, { text: 'İLK', at: a1, color: '#93C5FD' }, { text: 'EKRANA', at: a1 + 3, color: '#93C5FD' }, { text: 'bakıyor', at: at('bakıp') }]} />
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', gap: 50 }}>
          {tiles.map((k, i) => {
            const missed = k.miss >= 0 && t >= k.miss; const p = springStep((t - (a1 + i * 3)) / TICK, SPRING.pop); const crack = missed ? EASE.expoOut(clamp((t - k.miss) / 8)) : 0;
            return (
              <div key={i} style={{ transform: `scale(${0.7 + 0.3 * p}) rotate(${missed ? (i === 1 ? -4 : 4) * crack : 0}deg)`, opacity: clamp((t - a1 - i * 3) / 4) }}>
                <Glass tint={missed ? '#F87171' : i === 0 ? '#4ADE80' : k.c} style={{ width: 380, height: 300, padding: 34, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', filter: missed ? `grayscale(${0.6 * crack})` : undefined }}>
                  <Icon name={k.icon} size={80} color={missed ? '#F87171' : k.c} />
                  <div style={{ fontSize: 40, fontWeight: 800 }}>{k.label}</div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: i === 0 ? '#4ADE80' : missed ? '#F87171' : '#94A3B8' }}>{i === 0 ? '✓ Bakıldı' : missed ? '✕ Kaçırıldı' : '…'}</div>
                </Glass>
              </div>
            );
          })}
        </div>
        {t >= aG && <div style={{ position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center' }}><SlamText size={120} words={[{ text: 'GÖZDEN', at: aG, color: '#F87171', glow: true }, { text: 'KAÇIYOR', at: at('kaçırıyor'), color: '#F87171', glow: true }]} /></div>}
      </Cam>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, transparent 40%, rgba(220,38,38,${redPulse}))`, pointerEvents: 'none' }} />
      <Flash at={[aG]} color="#F87171" max={0.5} />
      <Sfx at={a2} name="alert" volume={0.3} /><Sfx at={a3} name="alert" volume={0.3} /><Sfx at={aG} name="impact" volume={0.45} />
    </AbsoluteFill>
  );
};

/* S05 — 3 kaynak tek seferde → doğrudan IBAN */
export const S05: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const a3 = at('üç farklı'), aT = at('tek seferde'), aI = at('iban'), aG = at('göstereceğim');
  const merge = EASE.cubicInOut(clamp((t - aT) / 12));
  const orbs: Array<{ c: string; icon: IconName; x: number; y: number }> = [{ c: '#60A5FA', icon: 'shield', x: 330, y: 300 }, { c: '#4ADE80', icon: 'piggy', x: 330, y: 540 }, { c: '#FBBF24', icon: 'bank', x: 330, y: 780 }];
  const hub = { x: 820, y: 540 };
  const ip = springStep((t - aI) / TICK, SPRING.pop);
  return (
    <AbsoluteFill>
      <GlowField hue="#2563EB" hue2="#16A34A" intensity={1 + merge * 0.4} />
      <Particles n={80} seed="s05" color="#86EFAC" burstAt={aI} />
      <Cam hits={[aT, aI]} amp={20}>
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
          {orbs.map((o, i) => { const p = EASE.cubicOut(clamp((t - a3 - i * 3) / 10)); return <line key={i} x1={o.x} y1={o.y} x2={o.x + (hub.x - o.x) * p} y2={o.y + (hub.y - o.y) * p} stroke={o.c} strokeWidth={6} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${o.c})` }} opacity={1 - merge * 0.3} />; })}
          <line x1={hub.x} y1={hub.y} x2={hub.x + (1330 - hub.x) * EASE.cubicOut(clamp((t - aI + 8) / 8))} y2={hub.y} stroke="#86EFAC" strokeWidth={8} strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 16px #4ADE80)' }} />
        </svg>
        {orbs.map((o, i) => {
          const x = o.x + (hub.x - o.x) * merge, y = o.y + (hub.y - o.y) * merge; const p = springStep((t - a3 - i * 3) / TICK, SPRING.pop);
          return <div key={i} style={{ position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: 99, background: `radial-gradient(circle, ${alpha(o.c, 0.45)}, ${alpha(o.c, 0.1)})`, border: `2px solid ${o.c}`, boxShadow: `0 0 50px ${o.c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p * (1 - merge * 0.4)})`, opacity: 1 - merge * 0.8 }}><Icon name={o.icon} size={64} color="#fff" /></div>;
        })}
        <div style={{ position: 'absolute', left: hub.x - 120, top: hub.y - 120, width: 240, height: 240, borderRadius: 999, background: 'radial-gradient(circle, #ffffff, #93C5FD 40%, rgba(37,99,235,0.2) 70%)', boxShadow: '0 0 120px #60A5FA', transform: `scale(${merge})`, opacity: merge, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="search" size={90} color="#0F172A" stroke={2.6} /></div>
        <div style={{ position: 'absolute', left: 1330, top: 360, transform: `perspective(1200px) rotateY(${(1 - ip) * -40}deg) scale(${0.5 + 0.5 * ip})`, opacity: clamp((t - aI) / 4) }}>
          <div style={{ width: 500, padding: 36, borderRadius: 32, background: 'linear-gradient(140deg, #1D4ED8, #2563EB 50%, #16A34A)', boxShadow: '0 40px 100px rgba(0,0,0,0.5), 0 0 80px rgba(74,222,128,0.35)', color: '#fff', fontFamily: F.ui }}>
            <div style={{ fontSize: 22, fontWeight: 700, opacity: 0.9 }}>Doğrudan hesabına</div>
            <div style={{ marginTop: 26, fontFamily: F.mono, fontSize: 25 }}>{IBAN_MASKED}</div>
            <div style={{ marginTop: 26, fontFamily: F.head, fontSize: 54, fontWeight: 800 }}>IBAN’ına</div>
          </div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center' }}>
          <SlamText size={68} words={[{ text: '3', at: a3, color: '#93C5FD', glow: true }, { text: 'kaynak', at: at('kaynağı') }, { text: 'TEK', at: aT, color: '#fff' }, { text: 'TARAMA', at: at('seferde'), color: '#fff' }]} />
        </div>
      </Cam>
      <RingBurst at={aT} x={hub.x} y={hub.y} size={1200} /><RingBurst at={aI} x={1580} y={540} color="#4ADE80" />
      <LightSweep at={aG} /><Streaks at={aT} />
      <Flash at={[aT, aI]} />
      {orbs.map((_, i) => <Sfx key={i} at={a3 + i * 3} name="pop" volume={0.25} />)}<Sfx at={aT} name="impact" volume={0.45} /><Sfx at={aI} name="cash" volume={0.35} /><Sfx at={aG} name="riser" volume={0.22} />
    </AbsoluteFill>
  );
};
