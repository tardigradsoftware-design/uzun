/** VID_001 · Sahne 1–9: açılış, neden, 5 adım, 1. adım (SGK şahıs ödemeleri). */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, R, SHADOW, alpha } from '../../themes/brand';
import { useTick, SPRING } from '../../animations/motion';
import { clamp } from '../../core/timing';
import { EASE } from '../../core/easing';
import { useScene } from '../../sync/scene';
import { AnimatedCursor, BrowserSimulation, DynamicCamera, MobilePhoneSimulation, SearchInteraction, Spotlight } from '../../components/Interface';
import { AnimatedTimeline, DataTable, StatusPill, StepIntro, VerificationTag } from '../../components/Document';
import { Sfx, TypingSfx } from '../../components/System';
import { Flash, LightSweep, Particles, RingBurst, SlamText, punchAt, shakeAt } from '../../components/Fx';
import { EDevlet, Flow, Headline, IBAN_MASKED, Icon, InfoCard, Kicker, Note, Tile, fadeIn, fadeOut, sp } from './kit';

export const STEP_TITLES = ['SGK şahıs ödemelerini kontrol et', 'Eski işyeri BES birikimlerini tara', 'Zamanaşımına uğrayan banka hesaplarına bak', 'SGK ödemelerini IBAN’ına bağla', 'B planı: PTT’ye aktarıldı / iade edildi'];

/** Step intro — high energy: "ADIM n/5" slam + flash + shake, kinetic title, spinning icon emblem. */
export const StepIntroScene: React.FC<{ n: number; icon: 'shield' | 'piggy' | 'bank' | 'card' | 'post'; color: string; org?: string }> = ({ n, icon, color, org }) => {
  const t = useTick(); const words = STEP_TITLES[n - 1].split(' ');
  const s = shakeAt(t, [2, 8 + words.length * 2], 16); const z = punchAt(t, [2], 0.05);
  const p = sp(t, 2, SPRING.pop);
  return (
    <AbsoluteFill>
      <Particles n={45} seed={'step' + n} color={color} speed={2} burstAt={2} />
      <AbsoluteFill style={{ transform: `translate(${s.x}px, ${s.y}px) rotate(${s.r}deg) scale(${z})` }}>
        <div style={{ position: 'absolute', left: 150, top: 290 }}>
          <div style={{ display: 'inline-flex', padding: '14px 30px', borderRadius: 999, background: color, color: '#fff', fontFamily: F.head, fontWeight: 800, fontSize: 40, letterSpacing: '0.08em', boxShadow: `0 20px 50px ${alpha(color, 0.45)}`, transform: `scale(${2 - p})`, opacity: fadeIn(t, 0, 3) }}>ADIM {n}/5</div>
          <SlamText align="left" color={C.ink} size={84} maxWidth={1050} style={{ marginTop: 34 }} words={words.map((w, i) => ({ text: w, at: 6 + i * 2, color: i === words.length - 1 ? color : undefined }))} />
        </div>
        <div style={{ position: 'absolute', right: 190, top: 250, width: 480, height: 480 }}>
          <svg width={480} height={480} style={{ position: 'absolute', inset: 0, transform: `rotate(${t * 2}deg)` }}><circle cx={240} cy={240} r={226} fill="none" stroke={color} strokeWidth={5} strokeDasharray="18 22" opacity={0.6} /></svg>
          <div style={{ position: 'absolute', inset: 50, borderRadius: 999, background: `radial-gradient(circle at 35% 30%, #fff, ${alpha(color, 0.18)} 70%)`, boxShadow: `0 40px 90px ${alpha(color, 0.35)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.4 + 0.6 * p}) rotate(${(1 - p) * -30}deg)` }}>
            <Icon name={icon} size={200} color={color} stroke={1.7} />
          </div>
          {org && <div style={{ position: 'absolute', left: -40, right: -40, top: 500, textAlign: 'center', fontFamily: F.ui, fontSize: 26, fontWeight: 700, color: C.muted, opacity: fadeIn(t, 12) }}>{org}</div>}
        </div>
      </AbsoluteFill>
      <RingBurst at={2} x={1490} y={490} color={color} size={1100} />
      <LightSweep at={10} opacity={0.7} />
      <Flash at={[2]} max={0.6} />
      <Sfx at={2} name="impact" volume={0.4} />
    </AbsoluteFill>
  );
};
export const S06: React.FC = () => <StepIntroScene n={1} icon="shield" color={C.blue} org="Sosyal Güvenlik Kurumu" />;

/* S07 — giriş: tarayıcı veya mobil uygulama (temsili, maskeli) */
const LoginForm: React.FC<{ scale?: number; tcAt: number; pwAt: number; btnAt: number }> = ({ scale = 1, tcAt, pwAt, btnAt }) => {
  const t = useTick();
  const n1 = Math.floor(clamp((t - tcAt) / 22) * 11), n2 = Math.floor(clamp((t - pwAt) / 16) * 8);
  const field = (label: string, v: string, focus: boolean) => (
    <div style={{ marginTop: 22 * scale }}>
      <div style={{ fontSize: 18 * scale, fontWeight: 650, color: C.muted }}>{label}</div>
      <div style={{ marginTop: 8 * scale, height: 58 * scale, borderRadius: 12 * scale, border: `2px solid ${focus ? C.blue : C.line}`, background: C.white, display: 'flex', alignItems: 'center', padding: `0 ${18 * scale}px`, fontFamily: F.mono, fontSize: 24 * scale, letterSpacing: '0.18em', color: C.ink }}>{v}</div>
    </div>
  );
  const pressed = t >= btnAt + 15;
  return (
    <div style={{ fontFamily: F.ui }}>
      <div style={{ fontFamily: F.head, fontSize: 30 * scale, fontWeight: 800, color: C.ink }}>Giriş</div>
      <div style={{ fontSize: 18 * scale, color: C.muted, marginTop: 6 * scale }}>e-Devlet şifresi ile</div>
      {field('T.C. Kimlik No', '•'.repeat(n1), t >= tcAt && t < pwAt)}
      {field('e-Devlet Şifresi', '•'.repeat(n2), t >= pwAt && t < btnAt)}
      <div style={{ marginTop: 28 * scale, height: 62 * scale, borderRadius: 12 * scale, background: pressed ? C.green : C.blue, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 24 * scale }}>{pressed ? '✓ Giriş yapıldı' : 'Giriş Yap'}</div>
    </div>
  );
};
export const S07: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const tc = at('kimlik'), pw = at('şifrenle'), btn = at('giriş yap');
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 140, top: 140, opacity: fadeIn(t, at('tarayıcıdan') - 6) }}>
        <BrowserSimulation width={1100} height={740} url="giris.turkiye.gov.tr">
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.bg }}>
            <div style={{ width: 520, padding: 40, borderRadius: R.lg, background: C.white, boxShadow: SHADOW.card }}><LoginForm tcAt={tc} pwAt={pw} btnAt={btn} /></div>
          </div>
          <AnimatedCursor keys={[{ frame: tc - 14, x: 760, y: 560 }, { frame: tc - 4, x: 600, y: 300 }, { frame: pw - 8, x: 600, y: 390, click: true }, { frame: btn - 12, x: 560, y: 488, click: true }]} />
        </BrowserSimulation>
      </div>
      <div style={{ position: 'absolute', left: 1360, top: 150, opacity: fadeIn(t, at('mobil')), transform: `translateY(${(1 - sp(t, at('mobil'))) * 50}px)` }}>
        <MobilePhoneSimulation width={360}>
          <div style={{ padding: 26 }}><LoginForm scale={0.68} tcAt={tc} pwAt={pw} btnAt={btn} /></div>
        </MobilePhoneSimulation>
      </div>
      <Note text="Kişisel bilgiler maskelenmiştir" at={tc} style={{ position: 'absolute', left: 140, top: 895 }} />
      <TypingSfx at={tc} chars={11} dur={22} /><TypingSfx at={pw} chars={8} dur={16} /><Sfx at={btn + 3} name="click" /><Sfx at={btn + 16} name="success" volume={0.16} />
    </AbsoluteFill>
  );
};

/* S08 — arama: "Şahıs Ödemeleri Sorgulama" → SGK hizmeti */
export const S08: React.FC = () => {
  const { at, end } = useScene();
  const q = 'Şahıs Ödemeleri Sorgulama';
  const ty = at('şahıs'), tyD = end('sorgulama') - ty, res = at('yaz'), pick = at('sosyal'), click = at('tıkla');
  // stage coords: browser at (160,130); content top = 130+56+76 = 262
  return (
    <AbsoluteFill>
      <DynamicCamera width={1920} height={1080} keys={[{ frame: 0, x: 960, y: 540, zoom: 1 }, { frame: ty - 10, x: 960, y: 440, zoom: 1.28 }, { frame: res + 4, x: 960, y: 520, zoom: 1.12 }, { frame: click + 8, x: 960, y: 540, zoom: 1 }]}>
        <EDevlet at={-20}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: F.head, fontSize: 36, fontWeight: 800, color: C.ink }}>Size nasıl yardımcı olabiliriz?</div>
          <SearchInteraction x={200} y={110} width={1200} query={q} typeAt={ty} typeFrames={tyD} resultsAt={res} pickAt={pick} pick={0}
            results={[{ title: 'Şahıs Ödemeleri Sorgulama', org: 'Sosyal Güvenlik Kurumu' }, { title: 'Şahıs Ödemeleri Banka Hesabı Tanımlama', org: 'Sosyal Güvenlik Kurumu' }]} />
          <AnimatedCursor keys={[{ frame: ty - 16, x: 1300, y: 420 }, { frame: ty - 6, x: 760, y: 146, click: true }, { frame: pick - 4, x: 700, y: 236 }, { frame: click - 14, x: 640, y: 236, click: true }]} />
        </EDevlet>
      </DynamicCamera>
      <TypingSfx at={ty} chars={q.length} dur={tyD} /><Sfx at={res} name="pop" volume={0.18} /><Sfx at={click + 1} name="click" />
    </AbsoluteFill>
  );
};

/* S09 — sonuç tablosu: ödeme türleri, tutar/tarih/durum */
export const S09: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const rowsAt = [at('rapor'), at('emzirme'), at('yol'), at('cenaze'), at('fazla')];
  const cols = [{ col: 1, at: at('tutarı') }, { col: 2, at: at('tarihi') }, { col: 3, at: at('durumu') }];
  return (
    <AbsoluteFill>
      <EDevlet breadcrumb="Sosyal Güvenlik Kurumu  ›  Şahıs Ödemeleri Sorgulama" at={-20}>
        <div style={{ position: 'absolute', left: 40, right: 40, top: 26 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <div style={{ fontFamily: F.head, fontSize: 30, fontWeight: 800, color: C.ink }}>Bekleyen şahıs ödemeleri</div>
            <span style={{ fontFamily: F.ui, fontSize: 17, fontWeight: 700, color: C.amber }}>Temsilî tutarlar</span>
          </div>
          <DataTable at={at('açılan')} rowAt={rowsAt} colAt={cols} widths={[2.2, 1, 1, 1.3]} fontSize={21}
            columns={['Ödeme türü', 'Tutar', 'Tarih', 'Durum']}
            rows={[
              ['Geçici iş göremezlik (rapor parası)', '1.248,60 TL', '14.03.2025', <StatusPill tone="warn">Ödeme bekliyor</StatusPill>],
              ['Emzirme ödeneği', <span style={{ color: C.muted }}>Güncel tutar</span>, '02.07.2025', <StatusPill tone="warn">Ödeme bekliyor</StatusPill>],
              ['Yol gideri', '186,40 TL', '21.08.2025', <StatusPill tone="info">Hesaba aktarılacak</StatusPill>],
              ['Cenaze ödeneği', <span style={{ color: C.muted }}>Güncel tutar</span>, '09.10.2025', <StatusPill tone="warn">Ödeme bekliyor</StatusPill>],
              ['Fazla prim iadesi', '312,75 TL', '30.10.2025', <StatusPill tone="warn">Ödeme bekliyor</StatusPill>],
            ]} />
        </div>
      </EDevlet>
      {rowsAt.map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.12} />)}
    </AbsoluteFill>
  );
};
