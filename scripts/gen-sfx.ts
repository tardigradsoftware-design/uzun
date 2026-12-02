/**
 * Özgün, kodla sentezlenen ses efektleri (lisans gerektirmez): 48 kHz / 16-bit mono WAV.
 * Yumuşak ve kısa tutulur; seslendirmenin önüne geçmez. Çıktı: public/sfx/*.wav + assets/sfx/LICENSE.md
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const SR = 48000; const OUT = join(__dirname, '..', 'public', 'sfx'); mkdirSync(OUT, { recursive: true });
let seed = 7; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
function wav(name: string, s: Float32Array) {
  let peak = 0; for (const v of s) peak = Math.max(peak, Math.abs(v));
  const g = peak > 0 ? 0.7 / peak : 1; const b = Buffer.alloc(44 + s.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + s.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(s.length * 2, 40);
  s.forEach((v, i) => b.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(v * g * 32767))), 44 + i * 2));
  writeFileSync(join(OUT, `${name}.wav`), b);
}
const make = (sec: number, fn: (t: number, i: number) => number) => { const n = Math.round(sec * SR); const a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = fn(i / SR, i); return a; };
const onepole = (a: Float32Array, k: number) => { let y = 0; for (let i = 0; i < a.length; i++) { y += k * (a[i] - y); a[i] = y; } return a; };
const hp = (a: Float32Array, k: number) => { const l = onepole(Float32Array.from(a), k); return a.map((v, i) => v - l[i]); };

// click: mouse click — short filtered tick + tiny body
wav('click', make(0.06, (t) => (rnd() * Math.exp(-t * 900) * 0.6 + Math.sin(2 * Math.PI * 1800 * t) * Math.exp(-t * 160) * 0.5)));
// key: keyboard tick (very short)
wav('key', hp(make(0.03, (t) => rnd() * Math.exp(-t * 1400)), 0.25));
// whoosh: band-limited noise swell for transitions
{ const d = 0.42; const a = make(d, (t) => rnd() * Math.sin(Math.PI * Math.min(1, t / d)) ** 2); const lo = onepole(a, 0.08); wav('whoosh', hp(lo, 0.01)); }
// pop: element appear
wav('pop', make(0.12, (t) => Math.sin(2 * Math.PI * (520 * t + 1400 * t * t)) * Math.exp(-t * 38)));
// success: two soft bell tones (E5 → B5)
wav('success', make(0.75, (t) => { const n = (f: number, t0: number) => (t < t0 ? 0 : (Math.sin(2 * Math.PI * f * (t - t0)) + 0.3 * Math.sin(2 * Math.PI * f * 2 * (t - t0))) * Math.exp(-(t - t0) * 6)); return n(659.25, 0) + n(987.77, 0.11); }));
// notify: incoming transfer (G5, C6)
wav('notify', make(0.6, (t) => { const n = (f: number, t0: number) => (t < t0 ? 0 : Math.sin(2 * Math.PI * f * (t - t0)) * Math.exp(-(t - t0) * 7)); return n(783.99, 0) + n(1046.5, 0.09); }));
// alert: soft low double tone for warnings (not alarming)
wav('alert', make(0.5, (t) => { const n = (f: number, t0: number) => (t < t0 ? 0 : Math.sin(2 * Math.PI * f * (t - t0)) * Math.exp(-(t - t0) * 9)); return n(392, 0) + n(349.23, 0.14); }));
// stamp: paper stamp thud
wav('stamp', make(0.2, (t) => (Math.sin(2 * Math.PI * 110 * t) * 0.9 + rnd() * 0.4) * Math.exp(-t * 30)));
// paper: page slide
{ const a = make(0.35, (t) => rnd() * Math.sin(Math.PI * t / 0.35)); wav('paper', hp(onepole(a, 0.3), 0.05)); }
// impact: cinematic hit (sub thump + noise crack)
wav('impact', make(0.9, (t) => Math.sin(2 * Math.PI * (55 + 60 * Math.exp(-t * 12)) * t) * Math.exp(-t * 4.5) * 1.0 + rnd() * Math.exp(-t * 40) * 0.6));
// riser: rising tension sweep into the hook payoff
{ const d = 1.6; const a = make(d, (t) => { const f = 180 + 900 * Math.pow(t / d, 2); return (Math.sin(2 * Math.PI * f * t) * 0.35 + rnd() * 0.25) * Math.pow(t / d, 1.6); }); wav('riser', hp(a, 0.02)); }
// swish: fast whip
{ const d = 0.22; const a = make(d, (t) => rnd() * Math.sin(Math.PI * t / d) ** 3); wav('swish', hp(onepole(a, 0.25), 0.04)); }
// cash: bright coin chime cluster
wav('cash', make(0.7, (t) => { const n = (f: number, t0: number) => (t < t0 ? 0 : Math.sin(2 * Math.PI * f * (t - t0)) * Math.exp(-(t - t0) * 9)); return n(1318.5, 0) + n(1760, 0.05) + n(2093, 0.1) + 0.6 * n(2637, 0.15); }));
// sig: Hukuk Notu imza sesi (G5 → D6 yumuşak çan; bölüm geçişlerinde)
wav('sig', make(0.55, (t) => { const n = (f: number, t0: number) => (t < t0 ? 0 : (Math.sin(2 * Math.PI * f * (t - t0)) + 0.25 * Math.sin(2 * Math.PI * f * 3 * (t - t0))) * Math.exp(-(t - t0) * 8)); return n(783.99, 0) + 0.9 * n(1174.66, 0.11); }));
// ── kısa videolar için bağlama özel sesler (mevcut seslerin sentezini değiştirmez; sona eklenir) ──
// vault: ağır metal kasa kapısı kapanması (alçak gümleme + metal çınlama)
wav('vault', make(1.1, (t) => Math.sin(2 * Math.PI * (48 + 30 * Math.exp(-t * 9)) * t) * Math.exp(-t * 3.5) + 0.35 * Math.sin(2 * Math.PI * 310 * t) * Math.exp(-t * 6) + 0.25 * Math.sin(2 * Math.PI * 523 * t) * Math.exp(-t * 7) + rnd() * Math.exp(-t * 60) * 0.5));
// lock: mekanik kilit (iki tık: klik-klak)
wav('lock', make(0.28, (t) => { const k = (t0: number, f: number) => (t < t0 ? 0 : (rnd() * 0.6 + Math.sin(2 * Math.PI * f * (t - t0))) * Math.exp(-(t - t0) * 260)); return k(0, 2600) + 0.9 * k(0.11, 1700); }));
// chain: zincir şıngırtısı (kısa metal tıkırtılar)
wav('chain', make(0.6, (t) => { let v = 0; for (let k = 0; k < 7; k++) { const t0 = k * 0.07 + (k % 2) * 0.02; if (t >= t0) v += Math.sin(2 * Math.PI * (2200 + k * 180) * (t - t0)) * Math.exp(-(t - t0) * 90); } return v; }));
// tear: kâğıt yırtılması
{ const a = make(0.45, (t) => rnd() * (0.6 + 0.4 * Math.sin(t * 180)) * Math.exp(-Math.abs(t - 0.18) * 9)); wav('tear', hp(onepole(a, 0.5), 0.12)); }
// flip: kart çevirme (hava + tık)
{ const a = make(0.25, (t) => rnd() * Math.sin(Math.PI * t / 0.25) ** 2 * 0.7 + (t > 0.2 ? Math.sin(2 * Math.PI * 900 * (t - 0.2)) * Math.exp(-(t - 0.2) * 200) : 0)); wav('flip', hp(onepole(a, 0.35), 0.03)); }
// coin: tek jeton çınlaması
wav('coin', make(0.45, (t) => Math.sin(2 * Math.PI * 2349 * t) * Math.exp(-t * 11) + 0.5 * Math.sin(2 * Math.PI * 3520 * t) * Math.exp(-t * 14)));
// coins: jeton yağmuru (dağınık çınlamalar)
wav('coins', make(0.9, (t) => { let v = 0; for (let k = 0; k < 9; k++) { const t0 = k * 0.08 + (k * 37 % 5) * 0.012; const f = 1900 + (k * 263) % 1400; if (t >= t0) v += Math.sin(2 * Math.PI * f * (t - t0)) * Math.exp(-(t - t0) * 16); } return v; }));
// thunder: gök gürültüsü (çatırtı + uzun gümleme)
{ const a = make(1.6, (t) => rnd() * (Math.exp(-t * 18) + 0.5 * Math.exp(-t * 1.6))); const lo = onepole(a, 0.03); wav('thunder', lo.map((v, i) => v + (i < 4000 ? (rnd() * Math.exp(-i / 900)) * 0.6 : 0))); }
// tick: saat tıkı
wav('tick', make(0.05, (t) => (rnd() * 0.5 + Math.sin(2 * Math.PI * 3200 * t)) * Math.exp(-t * 500)));
// type: klavye kısa dizi
wav('type', make(0.42, (t) => { let v = 0; for (let k = 0; k < 6; k++) { const t0 = k * 0.065 + (k % 3) * 0.008; if (t >= t0) v += rnd() * Math.exp(-(t - t0) * 900); } return v; }));
// sent: mesaj gönderildi (yukarı süpürme + çift ding)
wav('sent', make(0.7, (t) => { const sw = t < 0.18 ? rnd() * 0.3 * Math.sin(Math.PI * t / 0.18) + Math.sin(2 * Math.PI * (400 + 2400 * t) * t) * 0.3 : 0; const n = (f: number, t0: number) => (t < t0 ? 0 : Math.sin(2 * Math.PI * f * (t - t0)) * Math.exp(-(t - t0) * 9)); return sw + n(1568, 0.2) + n(2093, 0.3); }));
// rise: kısa yükselen ışıltı (etiket düşmesi öncesi)
wav('rise', make(0.35, (t) => Math.sin(2 * Math.PI * (600 + 1800 * t) * t) * Math.sin(Math.PI * t / 0.35) * 0.6));
// thud: yumuşak kart düşüşü
wav('thud', make(0.25, (t) => Math.sin(2 * Math.PI * (90 + 40 * Math.exp(-t * 30)) * t) * Math.exp(-t * 18) + rnd() * Math.exp(-t * 90) * 0.3));
// bildirim: kısa videoların kapanış imzası (özgün iki tonlu cam çınlaması + hafif titreşim vuruşu)
wav('bildirim', make(0.9, (t) => { const n = (f: number, t0: number, k = 7) => (t < t0 ? 0 : (Math.sin(2 * Math.PI * f * (t - t0)) + 0.35 * Math.sin(2 * Math.PI * f * 2.01 * (t - t0)) + 0.15 * Math.sin(2 * Math.PI * f * 3.02 * (t - t0))) * Math.exp(-(t - t0) * k)); const buzz = t < 0.06 ? Math.sin(2 * Math.PI * 170 * t) * 0.5 * (1 - t / 0.06) : 0; return buzz + n(1174.7, 0.02) + 0.9 * n(1568, 0.16) + 0.5 * n(2349.3, 0.3, 9); }));
writeFileSync(join(__dirname, '..', 'assets', 'sfx', 'LICENSE.md'), '# Ses efektleri\n\nTümü `scripts/gen-sfx.ts` ile kodla sentezlenmiştir (özgün). Üçüncü taraf ses içermez; lisans gerektirmez.\n\n| Dosya | Kullanım |\n|---|---|\n| click.wav | imleç tıklaması |\n| key.wav | klavye |\n| whoosh.wav | sahne geçişi |\n| pop.wav | öğe girişi |\n| success.wav | işlem tamam |\n| notify.wav | gelen ödeme |\n| alert.wav | uyarı |\n| stamp.wav | belge mühürü |\n| paper.wav | belge |\n| impact.wav | vuruş / flaş |\n| riser.wav | gerilim yükselişi |\n| swish.wav | hızlı geçiş |\n| cash.wav | para |\n| sig.wav | Hukuk Notu imza sesi |\n| vault, lock, chain, tear, flip, coin, coins, thunder, tick, type, sent, rise, thud | kısa videolar: bağlama özel |\n');
console.log('sfx ok');
