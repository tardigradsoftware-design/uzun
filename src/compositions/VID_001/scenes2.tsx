/** VID_001 · Sahne 10–18: 2. adım (BES/OKS), birikim etkisi, 3. adım (zamanaşımı), etkileşim. */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { C, F, R, SHADOW, alpha } from '../../themes/brand';
import { useTick, SPRING } from '../../animations/motion';
import { clamp } from '../../core/timing';
import { EASE } from '../../core/easing';
import { useScene } from '../../sync/scene';
import { AnimatedCursor, BrowserSimulation, DynamicCamera, GovernmentPortalSimulation, SearchInteraction } from '../../components/Interface';
import { AnimatedChart, AnimatedTimeline, DataTable, StatusPill, VerificationTag, WarningPanel } from '../../components/Document';
import { Sfx, TypingSfx } from '../../components/System';
import { Energy, EDevlet, Flow, Headline, Icon, InfoCard, Kicker, Note, Tile, fadeIn, sp } from './kit';
import { StepIntroScene } from './scenes1';

export const S10: React.FC = () => <StepIntroScene n={2} icon="piggy" color={C.green} org="Otomatik katılım (OKS) · BES" />;

/* S11 — arama: seslendirmedeki sorgu yazılır, Takasbank ekranı açılır */
export const S11: React.FC = () => {
  const { at, end } = useScene();
  const q = 'Bireysel Emeklilik ve Otomatik Katılım Sistemlerinde Devlet Katkısı ve Birikim Sorgulama';
  const ty = at('bireysel'), tyD = end('sorgulama') - ty, res = at('yaz'), pick = at('takasbank'), click = at('aç');
  return (
    <AbsoluteFill>
      <DynamicCamera width={1920} height={1080} keys={[{ frame: 0, x: 960, y: 540, zoom: 1 }, { frame: ty - 8, x: 960, y: 420, zoom: 1.22 }, { frame: res + 4, x: 960, y: 500, zoom: 1.1 }, { frame: click + 8, x: 960, y: 540, zoom: 1 }]}>
        <EDevlet at={-20}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: F.head, fontSize: 36, fontWeight: 800, color: C.ink }}>Size nasıl yardımcı olabiliriz?</div>
          <div style={{ position: 'absolute', left: 120, top: 110, width: 1360, fontSize: 0 }}>
            <SearchInteraction x={0} y={0} width={1360} query={q} typeAt={ty} typeFrames={tyD} resultsAt={res} pickAt={pick} pick={0}
              results={[{ title: 'Takasbank', org: 'Bireysel emeklilik ve otomatik katılım birikim bilgileri' }]} />
          </div>
          <AnimatedCursor keys={[{ frame: ty - 16, x: 1300, y: 420 }, { frame: ty - 6, x: 760, y: 146, click: true }, { frame: pick - 6, x: 700, y: 236 }, { frame: click - 14, x: 640, y: 236, click: true }]} />
        </EDevlet>
      </DynamicCamera>
      <TypingSfx at={ty} chars={q.length} dur={tyD} /><Sfx at={res} name="pop" volume={0.18} /><Sfx at={click + 1} name="click" />
    </AbsoluteFill>
  );
};

/* S12 — Takasbank sonucu: eski işyeri OKS sözleşmeleri → çıkış/birleştirme → IBAN */
export const S12: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const shrink = at('şirket uygulamasından'); const k = EASE.cubicInOut(clamp((t - shrink + 6) / 18));
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 160, top: 130, transformOrigin: '0 0', transform: `scale(${1 - 0.3 * k}) translateY(${k * -20}px)` }}>
        <BrowserSimulation width={1600} height={560} url="www.turkiye.gov.tr">
          <GovernmentPortalSimulation name="Takasbank · Bireysel Emeklilik ve Otomatik Katılım" brand="#1E3A5F" breadcrumb="Takasbank  ›  Devlet Katkısı ve Birikim Sorgulama" user="A*** S****">
            <div style={{ position: 'absolute', left: 40, right: 40, top: 26 }}>
              <DataTable at={at('geçmişte')} rowAt={[at('firmaların'), at('otomatik bes')]} colAt={[{ col: 0, at: at('şirket adını') }, { col: 2, at: at('firmaların') }]} widths={[1.5, 1.2, 1.4, 1]} fontSize={21}
                columns={['Emeklilik şirketi', 'Sözleşme türü', 'İşveren', 'Birikim']}
                rows={[['Örnek Emeklilik A.Ş.', 'Otomatik katılım', 'Örnek Lojistik Ltd.', '8.420,15 TL'], ['Örnek Hayat ve Emeklilik', 'Otomatik katılım', 'Örnek Gıda A.Ş.', '3.115,40 TL']]} />
              <div style={{ marginTop: 16, fontFamily: F.ui, fontSize: 17, fontWeight: 700, color: C.amber }}>Temsilî kayıtlar ve tutarlar</div>
            </div>
          </GovernmentPortalSimulation>
        </BrowserSimulation>
      </div>
      <div style={{ position: 'absolute', left: 160, top: 560, opacity: fadeIn(t, shrink) }}>
        <Flow width={1600} nodeW={470} nodes={[
          { icon: 'phone', color: C.blue, title: 'Şirket uygulaması', sub: 'veya çağrı merkezi', at: shrink },
          { icon: 'doc', color: C.amber, title: 'Çıkış / birleştirme', sub: 'talimatı ver', at: at('çıkış') },
          { icon: 'card', color: C.green, title: 'IBAN’ına aktarım', sub: 'birikim hesabına', at: at('birikimini') },
        ]} />
      </div>
      <Sfx at={at('firmaların')} name="pop" volume={0.14} /><Sfx at={at('otomatik bes')} name="pop" volume={0.14} /><Sfx at={at('birikimini')} name="success" volume={0.16} />
    </AbsoluteFill>
  );
};

/* S13 — "benim adıma ne kalmış olabilir ki?" → küçük kesintiler birikir */
export const S13: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const oysa = at('oysa'); const strike = EASE.cubicOut(clamp((t - oysa) / 12));
  return (
    <Energy hits={[at('oysa'), at('binlerce')]} flash={[at('oysa')]} particles="S13">
      <div style={{ position: 'absolute', left: 160, top: 200, width: 700 }}>
        <div style={{ position: 'relative', padding: '40px 44px', borderRadius: 40, background: C.white, boxShadow: SHADOW.float, fontFamily: F.head, fontSize: 48, fontWeight: 800, color: C.ink, lineHeight: 1.2, opacity: fadeIn(t, 0), transform: `scale(${0.92 + 0.08 * sp(t, 0, SPRING.pop)})` }}>
          “Benim adıma ne para kalmış olabilir ki?”
          <div style={{ position: 'absolute', left: 36, top: '50%', height: 7, borderRadius: 4, background: C.red, width: `${strike * 88}%` }} />
          <div style={{ position: 'absolute', left: 80, bottom: -30, width: 60, height: 60, background: C.white, transform: 'rotate(45deg)', borderRadius: 8, zIndex: -1 }} />
        </div>
        <div style={{ marginTop: 70, display: 'flex', alignItems: 'center', gap: 18, opacity: fadeIn(t, at('açmadan')) }}>
          <Tile icon="question" color={C.red} size={70} /><span style={{ fontFamily: F.ui, fontSize: 28, fontWeight: 700, color: C.muted }}>İki ekran açılmadan kapatılıyor</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1000, top: 170, width: 760, padding: 36, borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, opacity: fadeIn(t, oysa) }}>
        <div style={{ fontFamily: F.head, fontSize: 34, fontWeight: 800, color: C.ink }}>Küçük kesintiler birikir</div>
        <div style={{ marginTop: 50 }}>
          <AnimatedChart width={690} height={420} at={at('küçük')} unit=" TL" bars={[{ label: '1. iş', value: 1450, tone: 'info' }, { label: '2. iş', value: 2900, tone: 'info' }, { label: '3. iş', value: 4600, tone: 'info' }, { label: 'Toplam', value: 8950, tone: 'ok' }]} />
        </div>
        <div style={{ marginTop: 40, fontFamily: F.ui, fontSize: 17, fontWeight: 700, color: C.amber }}>Temsilî örnek · gerçek tutarlar kişiye göre değişir</div>
      </div>
      <Sfx at={oysa} name="alert" volume={0.14} />
    </Energy>
  );
};

/* S14 — geçiş: en çok unutulan banka ekranı */
export const S14: React.FC = () => {
  const { at } = useScene(); const t = useTick(); const a = at('en çok');
  return (
    <Energy hits={[at('en çok')]} flash={[at('en çok')]} particles="S14" style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
        <div style={{ width: 260, height: 260, borderRadius: 80, background: alpha(C.amber, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.7 + 0.3 * sp(t, 0, SPRING.pop)})` }}><Icon name="bank" size={150} color={C.amber} stroke={1.7} /></div>
        <div>
          <Kicker text="Sıradaki ekran" at={0} color={C.amber} />
          <Headline text="En çok unutulan: banka hesapları" at={a} size={76} mark={['unutulan']} maxWidth={1000} style={{ marginTop: 14 }} />
        </div>
      </div>
    </Energy>
  );
};

export const S15: React.FC = () => <StepIntroScene n={3} icon="bank" color={C.amber} org="5411 sayılı Bankacılık Kanunu md. 62" />;

/* S16 — arama: Mevduat ve Katılım Fonu Zamanaşımı Sorgulama */
export const S16: React.FC = () => {
  const { at, end } = useScene(); const t = useTick();
  const q = 'Mevduat ve Katılım Fonu Zamanaşımı Sorgulama'; const ty = at('mevduat'), d = end('sorgulama') - ty;
  return (
    <AbsoluteFill>
      <EDevlet at={-20} height={520}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: F.head, fontSize: 34, fontWeight: 800, color: C.ink }}>Size nasıl yardımcı olabiliriz?</div>
        <SearchInteraction x={160} y={130} width={1280} query={q} typeAt={ty} typeFrames={d} />
        <AnimatedCursor keys={[{ frame: ty - 16, x: 1300, y: 330 }, { frame: ty - 6, x: 800, y: 166, click: true }]} />
      </EDevlet>
      <TypingSfx at={ty} chars={q.length} dur={d} />
    </AbsoluteFill>
  );
};

/* S17 — 10 yıl işlem görmeyen hesaplar; şubeye başvuru */
export const S17: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const h = at('haziran');
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 140, top: 140 }}>
        <AnimatedTimeline width={1640} at={at('son on')} each={(at('yapmadığın') - at('son on')) / 2 + 4}
          points={[{ label: 'Son işlem', sub: 'Hesap hareketsiz kalır', tone: 'info' }, { label: '10 yıl', sub: 'İşlem / talimat yok', tone: 'warn' }, { label: 'Zamanaşımı', sub: 'Bankacılık Kanunu md. 62', tone: 'danger' }]} />
      </div>
      <div style={{ position: 'absolute', left: 160, top: 370, width: 1600 }}>
        <DataTable at={at('eski')} rowAt={[at('maaş'), at('öğrenci')]} colAt={[{ col: 1, at: at('banka şubesiyle') }]} widths={[1.2, 1.2, 1.2, 1]} fontSize={22}
          columns={['Banka', 'Şube', 'Hesap', 'Bakiye']}
          rows={[['Örnek Bank', 'Merkez Şubesi', 'Maaş hesabı', '612,30 TL'], ['Örnek Katılım Bankası', 'Kampüs Şubesi', 'Öğrenci hesabı', '248,75 TL']]} />
        <div style={{ marginTop: 12, fontFamily: F.ui, fontSize: 17, fontWeight: 700, color: C.amber }}>Temsilî kayıtlar</div>
      </div>
      <div style={{ position: 'absolute', left: 160, top: 690, display: 'flex', gap: 30, alignItems: 'stretch' }}>
        <InfoCard icon="id" color={C.blue} title="Kimliğinle ilgili şubeye git" sub="Parayı şubeden geri al" at={at('kimliğinle')} width={760} style={{ padding: 24 }} />
        <InfoCard icon="calendar" color={C.amber} title="Haziran ayından önce" sub="Şubeye gidip paranı geri al" at={h} width={810} style={{ padding: 24 }} />
      </div>
      <Sfx at={at('maaş')} name="pop" volume={0.14} /><Sfx at={at('öğrenci')} name="pop" volume={0.14} />
    </AbsoluteFill>
  );
};

/* S18 — etkileşim: beklenmedik bakiye çıktı mı? */
export const S18: React.FC = () => {
  const { at } = useScene(); const t = useTick();
  const yaz = at('aşağıya'); const msg = 'SGK ödemesi çıktı!'; const n = Math.floor(clamp((t - yaz) / 20) * msg.length);
  return (
    <Energy hits={[at('senin'), at('aşağıya')]} flash={[]} particles="S18">
      <div style={{ position: 'absolute', left: 160, top: 190 }}><Headline text="Beklemediğin bir SGK veya BES bakiyesi çıktı mı?" at={at('senin')} size={70} mark={['SGK', 'BES']} maxWidth={1500} each={2} /></div>
      <div style={{ position: 'absolute', left: 160, top: 520, width: 1100, padding: 30, borderRadius: R.lg, background: C.white, boxShadow: SHADOW.float, display: 'flex', alignItems: 'center', gap: 20, fontFamily: F.ui, opacity: fadeIn(t, yaz - 4) }}>
        <div style={{ width: 60, height: 60, borderRadius: 99, background: C.blueSoft, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="user" size={34} color={C.blue} /></div>
        <div style={{ flex: 1, height: 64, borderRadius: 14, border: `2px solid ${t >= yaz ? C.blue : C.line}`, display: 'flex', alignItems: 'center', padding: '0 20px', fontSize: 26, color: n ? C.ink : C.faint }}>{n ? msg.slice(0, n) : 'Yorum ekle…'}</div>
        <div style={{ padding: '16px 26px', borderRadius: 14, background: t >= yaz + 30 ? C.green : C.blue, color: '#fff', fontWeight: 800, fontSize: 22 }}>Gönder</div>
      </div>
      <div style={{ position: 'absolute', left: 1320, top: 520, display: 'flex', alignItems: 'center', gap: 14, fontFamily: F.ui, fontSize: 26, fontWeight: 700, color: C.muted, opacity: fadeIn(t, at('herkes')) }}>
        <Icon name="arrow" size={40} color={C.blue} /> Yorumlara yaz
      </div>
      <Note text="Örnek yorum" at={yaz} style={{ position: 'absolute', left: 160, top: 660 }} />
      <TypingSfx at={yaz} chars={msg.length} dur={20} />
    </Energy>
  );
};
