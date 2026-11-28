/** VID_001 · Sahne 19–28: 4. adım (IBAN tanımlama), özet kart, 5. adım (B planı), süreç, kaynaklar. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, R, SHADOW, alpha } from '../../themes/brand';
import { useTick, SPRING } from '../../animations/motion';
import { clamp } from '../../core/timing';
import { EASE } from '../../core/easing';
import { useScene } from '../../sync/scene';
import { AnimatedCursor, MobilePhoneSimulation, SearchInteraction } from '../../components/Interface';
import { AnimatedTimeline, BankAccountSimulation, DataTable, DocumentHighlight, LegalDocument, OfficialSourcePanel, StatusPill, SummaryChecklist, VerificationTag, WarningPanel } from '../../components/Document';
import { Sfx, TypingSfx } from '../../components/System';
import { Energy, EDevlet, Flow, Headline, IBAN_MASKED, Icon, InfoCard, Kicker, Note, Tile, fadeIn, fadeOut, sp } from './kit';
import { StepIntroScene } from './scenes1';

export const S19: React.FC = () => <StepIntroScene n={4} icon="card" color={C.blue} org="Şahıs Ödemeleri Banka Hesabı Tanımlama" />;

/* S20 — IBAN tanımlama: arama → Yeni Hesap Ekle → form → kaydet (temsili, maskeli) */
export const S20: React.FC = () => {
  const { at, end } = useScene(); const t = useTick();
  const q = 'Şahıs Ödemeleri Banka Hesabı Tanımlama';
  const ty = at('şahıs'), tyD = end('tanımlama') - ty, res = at('yaz'), page = at('yeni hesap') - 4, add = at('bas'), form = at('sadece');
  const own = at('kendi'), vad = at('vadesiz'), ib = at('iban numaranı'), save = at('kaydet');
  const ibN = Math.floor(clamp((t - ib) / 22) * IBAN_MASKED.length);
  const saved = t >= save + 12;
  const box = (label: string, child: React.ReactNode, hot: boolean, a: number) => (
    <div style={{ opacity: fadeIn(t, a), marginTop: 22 }}>
      <div style={{ fontSize: 19, fontWeight: 650, color: C.muted }}>{label}</div>
      <div style={{ marginTop: 8, height: 60, borderRadius: 12, border: `2px solid ${hot ? C.blue : C.line}`, background: C.white, display: 'flex', alignItems: 'center', padding: '0 18px', fontSize: 23, color: C.ink, boxShadow: hot ? SHADOW.focus : 'none' }}>{child}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <EDevlet at={-20} breadcrumb={t >= page ? 'Sosyal Güvenlik Kurumu  ›  Şahıs Ödemeleri Banka Hesabı Tanımlama' : undefined}>
        {t < page ? (
          <>
            <SearchInteraction x={160} y={80} width={1280} query={q} typeAt={ty} typeFrames={tyD} resultsAt={res} pickAt={res + 4} pick={0} results={[{ title: q, org: 'Sosyal Güvenlik Kurumu' }]} />
            <AnimatedCursor keys={[{ frame: ty - 14, x: 1300, y: 420 }, { frame: ty - 6, x: 780, y: 116, click: true }, { frame: res - 2, x: 700, y: 206, click: true }]} />
          </>
        ) : (
          <div style={{ position: 'absolute', left: 40, right: 40, top: 20, fontFamily: F.ui }}>
            {t < form ? (
              <div style={{ opacity: fadeIn(t, page) }}>
                <div style={{ fontFamily: F.head, fontSize: 30, fontWeight: 800, color: C.ink }}>Kayıtlı banka hesaplarınız</div>
                <div style={{ marginTop: 20, padding: '40px 0', borderRadius: R.md, border: `2px dashed ${C.line}`, textAlign: 'center', fontSize: 23, color: C.muted }}>Tanımlı hesap bulunmuyor</div>
                <div style={{ marginTop: 24, display: 'inline-flex', padding: '18px 30px', borderRadius: 14, background: t >= add + 14 ? C.blueInk : C.blue, color: '#fff', fontWeight: 800, fontSize: 24 }}>+ Yeni Hesap Ekle</div>
                <AnimatedCursor keys={[{ frame: page, x: 900, y: 420 }, { frame: add - 14, x: 160, y: 255, click: true }]} />
              </div>
            ) : (
              <div style={{ width: 900, opacity: fadeIn(t, form) }}>
                <div style={{ fontFamily: F.head, fontSize: 30, fontWeight: 800, color: C.ink }}>Yeni hesap ekle</div>
                {box('Hesap sahibi', <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>A*** S**** <span style={{ opacity: fadeIn(t, own) }}><StatusPill tone="ok">Kendi adına</StatusPill></span></span>, t >= own && t < vad, form)}
                {box('Hesap türü', <span style={{ fontWeight: t >= vad ? 700 : 400, color: t >= vad ? C.ink : C.faint }}>{t >= vad ? 'Vadesiz · Türk Lirası (TL)' : 'Seçiniz'}</span>, t >= vad && t < ib, form + 4)}
                {box('IBAN', <span style={{ fontFamily: F.mono, letterSpacing: '0.06em' }}>{IBAN_MASKED.slice(0, ibN) || <span style={{ color: C.faint, fontFamily: F.ui }}>TR ile başlayan IBAN</span>}</span>, t >= ib && t < save, form + 8)}
                <div style={{ marginTop: 26, display: 'inline-flex', padding: '18px 40px', borderRadius: 14, background: saved ? C.green : C.blue, color: '#fff', fontWeight: 800, fontSize: 24 }}>{saved ? '✓ Kaydedildi' : 'Kaydet'}</div>
                <AnimatedCursor keys={[{ frame: form, x: 980, y: 300 }, { frame: vad - 12, x: 500, y: 272, click: true }, { frame: ib - 12, x: 500, y: 374, click: true }, { frame: save - 12, x: 110, y: 470, click: true }]} />
              </div>
            )}
          </div>
        )}
      </EDevlet>
      {saved && <div style={{ position: 'absolute', right: 200, top: 300, padding: '24px 30px', borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, borderLeft: `8px solid ${C.green}`, fontFamily: F.ui, opacity: fadeIn(t, save + 12), transform: `translateY(${(1 - sp(t, save + 12)) * 20}px)`, display: 'flex', gap: 16, alignItems: 'center' }}>
        <Tile icon="check" color={C.green} size={60} /><div><div style={{ fontSize: 26, fontWeight: 800, color: C.ink }}>Hesap tanımlandı</div><div style={{ fontSize: 19, color: C.muted }}>Ödemeler bu hesaba yönlendirilir</div></div>
      </div>}
      <TypingSfx at={ty} chars={q.length} dur={tyD} /><Sfx at={res + 1} name="click" /><Sfx at={add + 1} name="click" /><TypingSfx at={ib} chars={20} dur={22} /><Sfx at={save + 1} name="click" /><Sfx at={save + 12} name="success" volume={0.2} />
    </AbsoluteFill>
  );
};

/* S21 — PTT kuyruğu yerine doğrudan hesaba */
export const S21: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const bk = at('beklemeden'), inc = at('doğrudan');
  return (
    <Energy hits={[at('beklemeden'), at('doğrudan')]} flash={[at('doğrudan')]} particles="S21">
      <div style={{ position: 'absolute', left: 160, top: 200, width: 820 }}>
        <div style={{ position: 'relative', padding: 36, borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, opacity: fadeIn(t, 0) * (1 - 0.45 * clamp((t - bk) / 10)) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><Tile icon="post" color={C.amber} /><div style={{ fontSize: 34, fontWeight: 800, color: C.ink, fontFamily: F.ui }}>PTT şubesinde sıra</div></div>
          <div style={{ marginTop: 34, display: 'flex', gap: 18 }}>{Array.from({ length: 7 }, (_, i) => <div key={i} style={{ opacity: fadeIn(t, 4 + i * 2) }}><Icon name="user" size={64} color={C.faint} /></div>)}</div>
          <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 10, fontFamily: F.ui, fontSize: 24, color: C.muted }}><Icon name="clock" size={30} color={C.muted} /> Beklemek gerekir</div>
          <div style={{ position: 'absolute', left: 20, right: 20, top: '50%', height: 7, borderRadius: 4, background: C.red, transformOrigin: 'left', transform: `scaleX(${EASE.cubicOut(clamp((t - bk) / 12))}) rotate(-8deg)` }} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1220, top: 140, opacity: fadeIn(t, inc - 16), transform: `translateY(${(1 - sp(t, inc - 16)) * 40}px)` }}>
        <MobilePhoneSimulation width={380}>
          <BankAccountSimulation ibanMasked={IBAN_MASKED} balanceBefore={2340.5} incoming={1248.6} incomingAt={inc} incomingLabel="SGK şahıs ödemesi (temsilî)" />
        </MobilePhoneSimulation>
      </div>
      <Sfx at={inc} name="notify" volume={0.22} />
    </Energy>
  );
};

/* S22 — tek kartta özet + ekran görüntüsü al */
export const S22: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const card = at('tek kartta'), shot = at('ekran görüntüsünü'), yearly = at('yılda');
  const a = at('üç sorgulama');
  const br = EASE.cubicOut(clamp((t - shot) / 10));
  return (
    <Energy hits={[at('tek kartta'), at('ekran görüntüsünü')]} flash={[at('ekran görüntüsünü')]} particles="S22">
      <div style={{ position: 'absolute', left: 160, top: 150, opacity: fadeOut(t, card - 4) }}><Headline text="Çoğu rehber burada biter" at={0} size={68} /></div>
      <div style={{ position: 'absolute', left: 260, top: 130, transform: `translateY(${(1 - sp(t, card)) * 50}px)`, opacity: fadeIn(t, card) }}>
        <div style={{ position: 'relative' }}>
          <SummaryChecklist title="Yıllık kontrol kartı" at={card} width={1400} items={[
            { text: 'SGK · Şahıs Ödemeleri Sorgulama', sub: 'Bekleyen ödemeler', at: a },
            { text: 'Takasbank · BES ve otomatik katılım birikimleri', sub: 'Eski işyeri birikimleri', at: a + 8 },
            { text: 'Mevduat ve Katılım Fonu Zamanaşımı Sorgulama', sub: 'Banka / şube listesi', at: a + 16 },
            { text: 'SGK · Şahıs Ödemeleri Banka Hesabı Tanımlama', sub: 'Kendi adına vadesiz TL IBAN', at: at('iban tanımlama') },
          ]} />
          {t >= shot && [[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y], i) => (
            <div key={i} style={{ position: 'absolute', [x ? 'right' : 'left']: -24 + (1 - br) * -20, [y ? 'bottom' : 'top']: -24 + (1 - br) * -20, width: 60, height: 60, borderColor: C.blue, borderStyle: 'solid', borderWidth: 0, [y ? 'borderBottomWidth' : 'borderTopWidth']: 6, [x ? 'borderRightWidth' : 'borderLeftWidth']: 6, opacity: br } as React.CSSProperties} />
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', right: 170, top: 790, display: 'flex', gap: 16, fontFamily: F.ui }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '12px 20px', borderRadius: 999, background: C.ink, color: '#fff', fontSize: 22, fontWeight: 700, opacity: fadeIn(t, shot) }}><Icon name="camera" size={26} color="#fff" /> Ekran görüntüsü al</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '12px 20px', borderRadius: 999, background: C.greenSoft, color: C.green, fontSize: 22, fontWeight: 700, opacity: fadeIn(t, yearly) }}><Icon name="calendar" size={26} color={C.green} /> Yılda 1 kez kontrol</span>
      </div>
      <Sfx at={card} name="paper" volume={0.2} /><Sfx at={shot + 2} name="click" volume={0.3} />
    </Energy>
  );
};

/* S23 — abone ol */
export const S23: React.FC = () => {
  const { at } = useScene(); const t = useTick(); const ab = at('abone ol'); const on = t >= ab + 10;
  return (
    <Energy hits={[at('abone ol')]} flash={[at('abone ol')]} particles="S23" style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Headline text="Hak kaybı yaşamamak için rehberi kaydet" at={0} size={64} align="center" maxWidth={1300} each={2} />
      <div style={{ marginTop: 60, position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 16, padding: '24px 44px', borderRadius: 999, background: on ? C.ink : C.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 34, opacity: fadeIn(t, ab - 20), transform: `scale(${0.9 + 0.1 * sp(t, ab - 20, SPRING.pop)})` }}>
        <Icon name="bell" size={40} color="#fff" />{on ? 'Abone olundu' : 'Abone ol'}
        <AnimatedCursor keys={[{ frame: ab - 20, x: 420, y: 140 }, { frame: ab - 4, x: 180, y: 50, click: true }]} />
      </div>
      <Sfx at={ab + 10} name="click" />
    </Energy>
  );
};

/* S24 — ödeme PTT'ye aktarıldı / kuruma iade edildi görünüyorsa? */
export const S24: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  return (
    <Energy hits={[at('kuruma iade'), at('paranı')]} flash={[at('paranı')]} particles="S24">
      <EDevlet at={-20} height={460} breadcrumb="Sosyal Güvenlik Kurumu  ›  Şahıs Ödemeleri Sorgulama">
        <div style={{ position: 'absolute', left: 40, right: 40, top: 20 }}>
          <DataTable at={0} rowAt={[at('ekranda'), at('kuruma')]} widths={[2.2, 1, 1, 1.4]} fontSize={21} columns={['Ödeme türü', 'Tutar', 'Tarih', 'Durum']}
            rows={[['Geçici iş göremezlik (rapor parası)', '1.248,60 TL', '14.03.2025', <span style={{ opacity: fadeIn(t, at('pttye')) }}><StatusPill tone="warn">PTT’ye aktarıldı</StatusPill></span>],
              ['Fazla prim iadesi', '312,75 TL', '30.10.2025', <span style={{ opacity: fadeIn(t, at('iade')) }}><StatusPill tone="danger">Kuruma iade edildi</StatusPill></span>]]} />
        </div>
      </EDevlet>
      <div style={{ position: 'absolute', left: 160, top: 680, display: 'flex', alignItems: 'center', gap: 24, opacity: fadeIn(t, at('paranı')) }}>
        <Tile icon="question" color={C.blue} size={96} />
        <Headline text="Paran nasıl geri alınır?" at={at('paranı')} size={64} />
      </div>
      <Sfx at={at('pttye')} name="alert" volume={0.14} />
    </Energy>
  );
};

export const S25: React.FC = () => <StepIntroScene n={5} icon="post" color={C.red} org="PTT şubesi · SGK merkezi" />;

/* S26 — iki yol: PTT'de sorgulat / SGK merkezine dilekçe */
export const S26: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const laneA = at('pttye'), laneB = at('kuruma döndüyse'), dil = at('dilekçe');
  const lane = (label: string, tone: 'warn' | 'danger', a: number) => (
    <div style={{ width: 300, opacity: fadeIn(t, a), fontFamily: F.ui }}><StatusPill tone={tone}>{label}</StatusPill></div>
  );
  return (
    <Energy hits={[at('yeniden')]} flash={[]} particles="S26">
      <div style={{ position: 'absolute', left: 140, top: 150, display: 'flex', alignItems: 'center', gap: 20, fontSize: 28 }}>
        {lane('PTT’ye aktarıldı', 'warn', laneA)}
        <Flow width={1320} nodeW={410} nodes={[
          { icon: 'id', color: C.blue, title: 'Nüfus cüzdanı', sub: 'yanına al', at: at('nüfus') },
          { icon: 'post', color: C.amber, title: 'PTT şubesi', sub: 'ödemeyi sorgulat', at: at('ptt şubesine') },
          { icon: 'check', color: C.green, title: 'Ödemeyi al', sub: 'şubeden', at: at('sorgulatabilir') },
        ]} />
      </div>
      <div style={{ position: 'absolute', left: 140, top: 440, display: 'flex', alignItems: 'center', gap: 20, fontSize: 28 }}>
        {lane('Kuruma iade edildi', 'danger', laneB)}
        <InfoCard icon="building" color={C.blue} title="SGK merkezi" sub="Bağlı olduğun merkez" at={laneB + 4} width={410} style={{ padding: 26 }} />
      </div>
      <div style={{ position: 'absolute', left: 1050, top: 380, transformOrigin: '0 0', transform: 'scale(0.62)' }}>
        <LegalDocument width={1000} height={760} title="DİLEKÇE" subtitle="Sosyal Güvenlik Merkezi Müdürlüğüne" at={dil - 6} stampAt={at('yeniden')} stamp="TESLİM ALINDI" signature badge="Temsilî örnek dilekçe">
          Adıma tahakkuk eden ve Kuruma iade edilen şahıs ödememin, aşağıda bilgileri yer alan{' '}
          <DocumentHighlight at={dil + 8}>kendi adıma açılmış banka hesabıma yatırılmasını</DocumentHighlight> arz ederim.
          <div style={{ marginTop: 26, fontFamily: F.mono, fontSize: 21, color: C.ink2 }}>IBAN: {IBAN_MASKED}<br />Ad Soyad: A*** S****</div>
        </LegalDocument>
      </div>
      <div style={{ position: 'absolute', left: 460, top: 680, opacity: fadeIn(t, at('yeniden')) }}>
        <InfoCard icon="card" color={C.green} title="Hesabına yeniden yatırılır" at={at('yeniden')} width={480} style={{ padding: 24 }} />
      </div>
      <Sfx at={dil - 6} name="paper" volume={0.2} /><Sfx at={at('yeniden')} name="stamp" volume={0.3} />
    </Energy>
  );
};

/* S27 — süreç: IBAN tanımla → sistem güncellenir → aktarım */
export const S27: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  return (
    <Energy hits={[at('5')]} flash={[at('5')]} particles="S27">
      <div style={{ position: 'absolute', left: 160, top: 160 }}><Headline text="Süreç nasıl işler?" at={0} size={68} /></div>
      <div style={{ position: 'absolute', left: 140, top: 330 }}>
        <AnimatedTimeline width={1640} at={at('iban')} each={(at('doğrudan') - at('iban')) / 2}
          points={[{ label: 'IBAN tanımlanır', sub: 'Kendi adına vadesiz TL', tone: 'info' }, { label: 'Sistem güncellenir', sub: 'Tanımlama kaydedilir', tone: 'info' }, { label: 'Hesaba aktarım', sub: 'Mevcut şahıs ödemeleri', tone: 'ok' }]} />
      </div>
      <div style={{ position: 'absolute', left: 160, top: 640 }}>
        <InfoCard icon="clock" color={C.green} title="Genellikle 5–15 iş günü" sub="Mevcut şahıs ödemeleri doğrudan banka hesabına aktarılır" at={at('5')} width={1000} />
      </div>
      <Sfx at={at('doğrudan')} name="success" volume={0.16} />
    </Energy>
  );
};

/* S28 — kapanış: resmî kaynaklar + abone */
export const S28: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  return (
    <Energy hits={[at('haklarını'), at('abone')]} flash={[at('haklarını')]} particles="S28">
      <div style={{ position: 'absolute', left: 160, top: 170, width: 700 }}>
        <Kicker text="Kapanış" at={0} />
        <Headline text="Hakkını sistemde bırakma" at={at('haklarını')} size={76} mark={['hakkını']} style={{ marginTop: 16 }} />
        <div style={{ marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 14, padding: '20px 36px', borderRadius: 999, background: C.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 30, opacity: fadeIn(t, at('abone')), transform: `scale(${0.9 + 0.1 * sp(t, at('abone'), SPRING.pop)})` }}><Icon name="bell" size={34} color="#fff" />Abone ol</div>
      </div>
      <div style={{ position: 'absolute', left: 940, top: 150 }}>
        <OfficialSourcePanel at={8} checkedAt="27.11.2026" width={840} sources={[
          { org: 'SGK · e-Devlet', title: 'Şahıs Ödemeleri Sorgulama', url: 'turkiye.gov.tr/sgk-sahis-odemeleri-sorgulama' },
          { org: 'SGK · e-Devlet', title: 'Şahıs Ödemeleri Banka Hesabı Tanımlama', url: 'turkiye.gov.tr/sgk-sahis-odemeleri-banka-hesabi-tanimlama' },
          { org: 'Takasbank · e-Devlet', title: 'Bireysel emeklilik birikim bilgileri', url: 'turkiye.gov.tr/takasbank-istanbul-takas-ve-saklama-bankasi-as' },
          { org: 'BDDK', title: 'Zamanaşımı · 5411 s. Kanun md. 62', url: 'bddk.org.tr/Sss/Liste/126' },
        ]} />
      </div>
    </Energy>
  );
};
