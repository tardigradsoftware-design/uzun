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
import { EDevlet, Flow, Headline, IBAN_MASKED, Icon, InfoCard, Kicker, Note, Tile, fadeIn, fadeOut, sp } from './kit';

/* S01 — kanca: adına bekleyen ödemeler olabilir */
export const S01: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const cards = [
    { icon: 'shield' as const, color: C.blue, title: 'SGK ödemeleri', sub: 'Şahıs ödemeleri', at: at('birikmiş') },
    { icon: 'piggy' as const, color: C.green, title: 'BES birikimleri', sub: 'Eski işyerlerinden', at: at('haberin') },
    { icon: 'bank' as const, color: C.amber, title: 'Banka hesapları', sub: 'Unutulmuş mevduat', at: at('bekleyen') },
  ];
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 160, top: 170 }}>
        <Kicker text="e-Devlet rehberi" at={0} />
        <Headline text="Adına bekleyen ödemeler olabilir" at={at('adına')} size={92} mark={['bekleyen', 'ödemeler']} style={{ marginTop: 18 }} />
      </div>
      <div style={{ position: 'absolute', left: 160, top: 520, display: 'flex', gap: 40 }}>
        {cards.map((c, i) => (
          <InfoCard key={i} {...c} width={500}>
            <div style={{ marginTop: 22, paddingTop: 18, borderTop: `1px dashed ${C.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 26, fontWeight: 800, color: c.color, opacity: fadeIn(t, c.at + 10) }}>
              <span>? TL</span><span style={{ fontSize: 17, fontWeight: 650, color: C.faint }}>sorgulanmadı</span>
            </div>
          </InfoCard>
        ))}
      </div>
      {cards.map((c, i) => <Sfx key={i} at={c.at} name="pop" volume={0.22} />)}
      <Note text="Temsilî gösterim" at={at('olabilir')} style={{ position: 'absolute', left: 160, top: 850 }} />
    </AbsoluteFill>
  );
};

/* S02 — neden: zamanaşımı → devlete devir; yılda en az bir kez kontrol */
export const S02: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const cal = at('yılda'); const p = sp(t, cal, SPRING.pop);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 160, top: 160 }}><Headline text="Çekilmeyen para beklemez" at={0} size={68} mark={['beklemez']} /></div>
      <div style={{ position: 'absolute', left: 140, top: 330 }}>
        <AnimatedTimeline width={1640} at={at('zamanında')} each={(at('devlete') - at('zamanında')) / 3}
          points={[{ label: 'Ödeme oluşur', sub: 'Adına tanımlanır', tone: 'info' }, { label: 'Çekilmez', sub: 'Haberin yok', tone: 'warn' }, { label: 'Zamanaşımı', sub: 'Süre dolar', tone: 'danger' }, { label: 'Devlete devir', sub: 'Hak kaybı riski', tone: 'danger' }]} />
      </div>
      <div style={{ position: 'absolute', left: 560, top: 610, width: 800, display: 'flex', alignItems: 'center', gap: 26, padding: '28px 36px', borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, borderLeft: `8px solid ${C.green}`, opacity: fadeIn(t, cal), transform: `scale(${0.9 + 0.1 * p})` }}>
        <Tile icon="calendar" color={C.green} size={92} />
        <div style={{ fontFamily: F.head }}><div style={{ fontSize: 44, fontWeight: 800, color: C.ink }}>Yılda en az 1 kez</div><div style={{ fontFamily: F.ui, fontSize: 24, color: C.muted, marginTop: 4 }}>e-Devlet'ten kontrol et</div></div>
      </div>
      <Sfx at={cal} name="success" volume={0.2} />
    </AbsoluteFill>
  );
};

/* S03 — yol haritası: 5 net adım */
export const STEP_TITLES = ['SGK şahıs ödemelerini kontrol et', 'Eski işyeri BES birikimlerini tara', 'Zamanaşımına uğrayan banka hesaplarına bak', 'SGK ödemelerini IBAN’ına bağla', 'B planı: PTT’ye aktarıldı / iade edildi'];
export const S03: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const a0 = at('hiçbir'); const five = at('beş');
  const icons = [['shield', C.blue], ['piggy', C.green], ['bank', C.amber], ['card', C.blue], ['post', C.red]] as const;
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 160, top: 170, width: 560 }}>
        <Kicker text="Yol haritası" at={0} />
        <div style={{ fontFamily: F.head, fontWeight: 800, color: C.ink, marginTop: 14, lineHeight: 1 }}>
          <span style={{ fontSize: 260, color: C.blue, display: 'inline-block', transform: `scale(${0.6 + 0.4 * sp(t, five, SPRING.pop)})`, opacity: fadeIn(t, five - 6) }}>5</span>
          <div style={{ fontSize: 58, letterSpacing: '-0.02em', opacity: fadeIn(t, five + 4) }}>net adımda<br />tüm alacaklar</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 800, top: 160, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {STEP_TITLES.map((s, i) => {
          const a = a0 + i * 9; const p = sp(t, a);
          return (
            <div key={i} style={{ width: 960, display: 'flex', alignItems: 'center', gap: 22, padding: '18px 26px', borderRadius: R.md, background: C.white, boxShadow: SHADOW.card, opacity: fadeIn(t, a, 6), transform: `translateX(${(1 - p) * 60}px)`, fontFamily: F.ui }}>
              <span style={{ width: 48, height: 48, borderRadius: 14, background: C.ink, color: '#fff', fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
              <Icon name={icons[i][0]} size={34} color={icons[i][1]} />
              <span style={{ fontSize: 29, fontWeight: 700, color: C.ink }}>{s}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* S04 — çoğu kişi yalnızca ilk ekrana bakıyor */
export const S04: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const a1 = at('ilk ekrana'), a2 = at('asıl büyük'), a3 = at('banka hesaplarını');
  const col = (title: string, icon: 'shield' | 'piggy' | 'bank', color: string, a: number, ok: boolean, miss: number) => (
    <div style={{ position: 'relative' }}>
      <InfoCard icon={icon} color={color} title={title} at={a - 12} width={500} sub={ok ? 'Bakıldı' : 'Açılmadı'}>
        <div style={{ marginTop: 20, fontSize: 22 }}>{ok ? <StatusPill tone="ok">Kontrol edildi</StatusPill> : <span style={{ opacity: fadeIn(t, miss) }}><StatusPill tone="danger">Gözden kaçıyor</StatusPill></span>}</div>
      </InfoCard>
      {!ok && <div style={{ position: 'absolute', inset: -10, borderRadius: 30, border: `4px solid ${C.red}`, opacity: fadeIn(t, miss), transform: `scale(${1.04 - 0.04 * EASE.cubicOut(clamp((t - miss) / 10))})` }} />}
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 160, top: 170 }}><Headline text="Sadece ilk ekrana bakmak yetmez" at={0} size={68} mark={['yetmez']} /></div>
      <div style={{ position: 'absolute', left: 160, top: 400, display: 'flex', gap: 40 }}>
        {col('SGK ödemeleri', 'shield', C.blue, a1, true, 0)}
        {col('BES birikimleri', 'piggy', C.green, a1 + 4, false, a2)}
        {col('Banka hesapları', 'bank', C.amber, a1 + 8, false, a3)}
      </div>
      <Sfx at={a2} name="alert" volume={0.18} /><Sfx at={a3} name="alert" volume={0.18} />
    </AbsoluteFill>
  );
};

/* S05 — 3 kaynak tek seferde → IBAN */
export const S05: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const a = at('üç farklı'), b = at('tek seferde'), c = at('IBAN');
  const src = [{ y: 200, icon: 'shield' as const, color: C.blue, label: 'SGK' }, { y: 430, icon: 'piggy' as const, color: C.green, label: 'BES' }, { y: 660, icon: 'bank' as const, color: C.amber, label: 'Banka' }];
  const hub = { x: 960, y: 500 };
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {src.map((s, i) => { const p = EASE.cubicOut(clamp((t - b - i * 3) / 14)); return <path key={i} d={`M 560 ${s.y + 60} C 760 ${s.y + 60}, 760 ${hub.y}, ${hub.x - 120} ${hub.y}`} fill="none" stroke={s.color} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />; })}
        <path d={`M ${hub.x + 120} ${hub.y} L 1330 ${hub.y}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - EASE.cubicOut(clamp((t - c + 10) / 10))} />
      </svg>
      {src.map((s, i) => (
        <div key={i} style={{ position: 'absolute', left: 200, top: s.y, width: 360, height: 120, borderRadius: R.lg, background: C.white, boxShadow: SHADOW.card, display: 'flex', alignItems: 'center', gap: 18, padding: '0 24px', opacity: fadeIn(t, a + i * 4), transform: `translateX(${(1 - sp(t, a + i * 4)) * -40}px)`, fontFamily: F.ui }}>
          <Tile icon={s.icon} color={s.color} size={72} /><span style={{ fontSize: 32, fontWeight: 800, color: C.ink }}>{s.label}</span>
        </div>
      ))}
      <div style={{ position: 'absolute', left: hub.x - 120, top: hub.y - 120, width: 240, height: 240, borderRadius: 999, background: C.ink, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 34, textAlign: 'center', lineHeight: 1.1, opacity: fadeIn(t, b), transform: `scale(${0.7 + 0.3 * sp(t, b, SPRING.pop)})` }}>
        <Icon name="search" size={56} color="#fff" /><div style={{ marginTop: 10 }}>Tek<br />tarama</div>
      </div>
      <div style={{ position: 'absolute', left: 1340, top: hub.y - 110, width: 440, padding: 30, borderRadius: R.lg, background: `linear-gradient(150deg, ${C.blueInk}, ${C.blue})`, color: '#fff', boxShadow: SHADOW.float, fontFamily: F.ui, opacity: fadeIn(t, c), transform: `translateY(${(1 - sp(t, c)) * 30}px)` }}>
        <div style={{ fontSize: 20, opacity: 0.85, fontWeight: 650 }}>Kendi adına vadesiz TL hesabı</div>
        <div style={{ marginTop: 18, fontFamily: F.mono, fontSize: 24 }}>{IBAN_MASKED}</div>
        <div style={{ marginTop: 18, fontSize: 26, fontWeight: 800 }}>Doğrudan IBAN’ına</div>
      </div>
      <Sfx at={b} name="whoosh" volume={0.14} /><Sfx at={c} name="pop" volume={0.22} />
    </AbsoluteFill>
  );
};

/** Shared step intro layout: title left, big illustrative tile right. */
export const StepIntroScene: React.FC<{ n: number; icon: 'shield' | 'piggy' | 'bank' | 'card' | 'post'; color: string; org?: string }> = ({ n, icon, color, org }) => {
  const t = useTick(); const p = sp(t, 4, SPRING.soft);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 160, top: 300 }}><StepIntro n={n} total={5} title={STEP_TITLES[n - 1]} at={0} /></div>
      <div style={{ position: 'absolute', right: 200, top: 280, width: 420, height: 420, borderRadius: 120, background: alpha(color, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.8 + 0.2 * p}) rotate(${(1 - p) * -6}deg)`, opacity: fadeIn(t, 2) }}>
        <Icon name={icon} size={220} color={color} stroke={1.6} />
      </div>
      {org && <div style={{ position: 'absolute', right: 200, top: 730, width: 420, textAlign: 'center', fontFamily: F.ui, fontSize: 24, fontWeight: 700, color: C.muted, opacity: fadeIn(t, 10) }}>{org}</div>}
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
