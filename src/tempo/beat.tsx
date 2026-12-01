/**
 * Veriyle tanımlanan çekim (beat): öğeler seslendirmedeki ifadede (yoksa tikte) yerinde büyüyerek belirir.
 * Her videoya özel kompozisyon, kod yazmadan: { k: 'slam' | 'obj' | 'big' | 'flow' | 'line' | 'chips' | 'card' }.
 * Konumlar 1920×1080 sahnede sol üst (x, y). Görseller yalnızca söyleneni gösterir; tutarlar "temsilî".
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { clamp } from '../core/timing';
import { BankCard, Bubble, Building, C, fitSize, Calendar, Check, CoinFlow, Doc, F, House, IdCard, Lock, Mark, Office, Person, Phone, Shield, Sfx, type SfxName, Slam, SrcCard, Stack, r } from './art';
import { type Shot, useShot } from './engine';
import type { HostCue } from './host/actor';

type When = string | number; // ifade ya da tik
type Pos = { x: number; y: number };
export type Obj =
  | { o: 'doc'; title: string; tint?: string } | { o: 'building'; label?: string; color?: string } | { o: 'office'; color?: string; label?: string }
  | { o: 'phone'; head?: string; text?: string } | { o: 'idcard' } | { o: 'calendar'; month: string; day?: string } | { o: 'shield'; bad?: boolean }
  | { o: 'lock' } | { o: 'mark'; ok?: boolean } | { o: 'person'; color?: string; badge?: string } | { o: 'bankcard' } | { o: 'house' }
  | { o: 'check'; label: string; on?: When; bad?: boolean } | { o: 'bubble'; text: string; w?: number } | { o: 'src'; label: string; sub: string; color: string }
  | { o: 'stack'; n: number } | { o: 'stamp'; text: string; color?: string };
export type El =
  | ({ k: 'slam'; text: string; size?: number; color?: string; bg?: string; rot?: number; at?: When } & Pos)
  | ({ k: 'obj'; at?: When; s?: number; rot?: number; sfx?: SfxName } & Obj & Pos)
  | ({ k: 'big'; text: string; size?: number; color?: string; at?: When; count?: number; suffix?: string } & Pos)
  | { k: 'flow'; at?: When; from: [number, number]; to: [number, number]; n?: number; arc?: number }
  | { k: 'line'; at?: When; x: number; y: number; w: number; color?: string }
  | ({ k: 'chips'; at?: When; items: Array<{ text: string; color: string; at?: When }> } & Pos)
  | ({ k: 'card'; at?: When; title: string; lines?: string[]; w?: number; accent?: string } & Pos);

const ObjView: React.FC<{ d: Obj; t: number; on: (w?: When) => number }> = ({ d, t, on }) => {
  switch (d.o) {
    case 'doc': return <Doc title={d.title} color={d.tint} style={{ position: 'relative' }} />;
    case 'building': return <Building label={d.label} color={d.color} style={{ position: 'relative' }} />;
    case 'office': return <div style={{ position: 'relative', width: 220, height: 380 }}><Office style={{ left: 0, top: 60 }} color={d.color} />{d.label && <div style={{ position: 'absolute', left: -20, top: 0, padding: '8px 16px', borderRadius: 10, background: d.color ?? '#2A3352', fontFamily: F.d, fontWeight: 900, fontSize: 30, color: '#fff', whiteSpace: 'nowrap' }}>{d.label}</div>}</div>;
    case 'phone': return <div style={{ position: 'relative', width: 380, height: 760 }}><Phone head={d.head} style={{ left: 0, top: 0 }}>{d.text && <div style={{ padding: 28, fontFamily: F.u, fontWeight: 800, fontSize: 30, color: C.fg }}>{d.text}</div>}</Phone></div>;
    case 'idcard': return <div style={{ position: 'relative', width: 460, height: 290 }}><IdCard /></div>;
    case 'calendar': return <Calendar month={d.month} day={d.day} style={{ position: 'relative' }} />;
    case 'shield': return <div style={{ position: 'relative', width: 260, height: 300 }}><Shield ok={!d.bad} /></div>;
    case 'lock': return <div style={{ position: 'relative', width: 200, height: 240 }}><Lock /></div>;
    case 'mark': return <div style={{ position: 'relative', width: 140, height: 140 }}><Mark ok={d.ok} s={140} style={{ left: 0, top: 0 }} /></div>;
    case 'person': return <div style={{ position: 'relative', width: 200, height: 330 }}><Person s={1.4} color={d.color ?? '#2A3352'} style={{ left: 16, top: 0 }} />{d.badge && <div style={{ position: 'absolute', left: 10, top: 160, padding: '8px 18px', borderRadius: 10, background: C.red, fontFamily: F.d, fontWeight: 900, fontSize: 32, color: '#fff', whiteSpace: 'nowrap' }}>{d.badge}</div>}</div>;
    case 'bankcard': return <div style={{ position: 'relative', width: 560, height: 350 }}><BankCard glow /></div>;
    case 'house': return <div style={{ position: 'relative', width: 520, height: 460 }}><House style={{ left: 0, top: 0 }}><Person s={0.8} style={{ left: 130, top: 50 }} /></House></div>;
    case 'check': return <Check on={t >= on(d.on)} bad={d.bad} label={d.label} s={1.4} />;
    case 'bubble': return <Bubble text={d.text} w={d.w ?? 760} style={{ position: 'relative' }} />;
    case 'src': return <SrcCard label={d.label} sub={d.sub} color={d.color} w={360} h={420} style={{ position: 'relative' }} />;
    case 'stack': return <div style={{ position: 'relative', width: 200, height: 260 }}><Stack n={d.n} x={40} y={220} s={140} t={999} at={0} /></div>;
    case 'stamp': return <div style={{ border: `12px solid ${d.color ?? C.red}`, borderRadius: 14, padding: '6px 28px', fontFamily: F.d, fontWeight: 900, fontSize: 80, color: d.color ?? C.red, background: 'rgba(255,255,255,0.9)', whiteSpace: 'nowrap' }}>{d.text}</div>;
  }
};

const BeatView: React.FC<{ els: El[] }> = ({ els }) => {
  const { t, T } = useShot();
  const on = (w?: When) => (w === undefined ? 0 : typeof w === 'number' ? w : T(w));
  return (
    <AbsoluteFill>
      {els.map((e, i) => {
        const a = on('at' in e ? e.at : undefined);
        if (e.k === 'slam') return <Slam key={i} at={a} text={e.text} size={e.size ?? 120} color={e.color ?? C.fg} bg={e.bg} rot={e.rot} style={{ left: e.x, top: e.y }} />;
        if (e.k === 'flow') return <CoinFlow key={i} t={t} at={a} from={e.from} to={e.to} n={e.n ?? 10} arc={e.arc ?? 200} />;
        if (e.k === 'line') return <div key={i} style={{ position: 'absolute', left: e.x, top: e.y, height: 16, width: e.w * r(t, a, 10), borderRadius: 8, background: e.color ?? C.fg }} />;
        if (t < a - 1) return null;
        const p = r(t, a, 9, 'backOut');
        const base: React.CSSProperties = { position: 'absolute', left: e.x, top: e.y, opacity: clamp((t - a + 1) / 4) };
        if (e.k === 'big') {
          const txt = e.count !== undefined ? `${Math.round(e.count * r(t, a, 24, 'cubicOut')).toLocaleString('tr-TR')}${e.suffix ?? ''}` : e.text;
          return <div key={i} style={{ ...base, fontFamily: F.d, fontWeight: 900, fontSize: e.size ?? 260, lineHeight: 0.95, letterSpacing: '-0.05em', color: e.color ?? C.hi, transform: `scale(${0.6 + 0.4 * Math.min(1, p)})`, transformOrigin: '0 50%', whiteSpace: 'nowrap' }}>{txt}</div>;
        }
        if (e.k === 'chips') return <div key={i} style={{ ...base, display: 'flex', gap: 22, flexWrap: 'wrap', maxWidth: 1920 - e.x - 60 }}>{e.items.map((c, j) => { const ca = on(c.at ?? e.at); return t >= ca ? <div key={j} style={{ padding: '14px 26px', borderRadius: 16, background: c.color, fontFamily: F.d, fontWeight: 900, fontSize: 40, color: '#fff', transform: `scale(${r(t, ca, 8, 'backOut')})` }}>{c.text}</div> : null; })}</div>;
        if (e.k === 'card') return <div key={i} style={{ ...base, width: e.w ?? 640, padding: '30px 36px', borderRadius: 24, background: C.white, borderTop: `10px solid ${e.accent ?? C.blue}`, boxShadow: '0 24px 60px rgba(15,23,42,0.16)', transform: `scale(${0.7 + 0.3 * Math.min(1, p)})`, transformOrigin: '0 0' }}>
          <div style={{ fontFamily: F.d, fontWeight: 900, fontSize: 48, lineHeight: 1.05, color: C.fg }}>{e.title}</div>
          {(e.lines ?? []).map((l, j) => <div key={j} style={{ marginTop: 12, fontFamily: F.u, fontWeight: 600, fontSize: 30, lineHeight: 1.25, color: C.dim }}>{l}</div>)}
        </div>;
        // obj
        return <div key={i} style={{ ...base, transform: `scale(${(e.s ?? 1) * (0.6 + 0.4 * Math.min(1, p))}) rotate(${e.rot ?? 0}deg)`, transformOrigin: '0 0' }}><ObjView d={e} t={t} on={on} />{e.sfx && <Sfx at={a} name={e.sfx} volume={0.3} />}</div>;
      })}
    </AbsoluteFill>
  );
};

/** veri çekimi: `els` öğeleri; ifade kullanımları statik kontrol için toplanır */
export function beat(at: string, els: El[], o: { host?: HostCue[]; sfx?: SfxName | null; shake?: boolean; flash?: boolean; caption?: boolean } = {}): Shot {
  const uses: string[] = [];
  const add = (w?: When) => { if (typeof w === 'string') uses.push(w); };
  for (const e of els) { add('at' in e ? e.at : undefined); if (e.k === 'chips') e.items.forEach((c) => add(c.at)); if (e.k === 'obj' && e.o === 'check') add(e.on); }
  const Comp: React.FC = () => <BeatView els={els} />;
  return { at, C: Comp, uses, ...o };
}

/** "Çoğu rehber burada bitirir… tek kartta topladım" anı: sayfalar silikleşir, ASIL FARK, tek kart açılır (her videoda farklı kart satırları) */
export function guides(at: string, lines: string[]): Shot {
  return beat(at, [
    { k: 'card', title: 'ÇOĞU REHBER', lines: ['…', '…'], x: 180, y: 300, w: 520, accent: '#8A93AD' },
    { k: 'slam', text: 'ASIL FARK', at: 'asıl', x: 820, y: 150, size: 140, color: C.hi },
    { k: 'card', title: 'TEK KART', lines: lines.map((l) => `✓ ${l}`), at: 'tek kartta', x: 840, y: 360, w: 760, accent: C.teal },
  ], { host: [{ g: 'shrug', e: 'suphe' }, { at: 'asıl', g: 'point', e: 'goz-kirp' }] });
}
/** ara abone anında ön gösterim: büyük uyarı + soru kartı + kilitli kart */
export function teaser(slam: string, question: string, locked: string): React.FC {
  const Comp: React.FC = () => {
    const { t } = useShot();
    return <AbsoluteFill>
      <Slam at={0} text={slam} size={120} color={C.red} style={{ left: 140, top: 170 }} />
      {t >= 8 && <div style={{ position: 'absolute', left: 160, top: 380, width: 780, padding: '30px 36px', borderRadius: 24, background: '#FDE2E4', fontFamily: F.d, fontWeight: 900, fontSize: 50, lineHeight: 1.1, color: C.red, transform: `scale(${r(t, 8, 9, 'backOut')})`, transformOrigin: '0 0' }}>{question}</div>}
      {t >= 14 && <div style={{ position: 'absolute', left: 1040, top: 300, width: 540, height: 480, borderRadius: 36, background: C.panel2, border: `6px solid ${C.gold}`, display: 'grid', placeItems: 'center', transform: `scale(${r(t, 14, 9, 'backOut')}) rotate(${Math.sin(t / 12) * 2}deg)` }}>
        <div style={{ position: 'absolute', top: 50, fontFamily: F.d, fontWeight: 900, fontSize: fitSize(locked, 80, 470), whiteSpace: 'nowrap', color: C.hi }}>{locked}</div>
        <div style={{ position: 'relative', width: 200, height: 240, marginTop: 90 }}><Lock /></div>
      </div>}
    </AbsoluteFill>;
  };
  return Comp;
}
