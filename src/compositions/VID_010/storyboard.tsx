/** VID_010 · Web Tapu "İşlem Yapılmaz" beyanı — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, login, midCta, table } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_010',
  title: 'Web Tapu İşlem Yapılmaz Beyanı Nasıl Konulur? Tapu Dolandırıcılığına Karşı Kilit Rehberi',
  category: 'Tapu · Güvenlik kilidi',
  speed: { hookEnd: 'açık bırakıyor', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'WEB TAPU', lines: [{ text: 'EVİNİ' }, { text: 'KİLİTLE', tone: 'gold' }, { text: 'SAHTE VEKALET', tone: 'red' }], badge: 'ÜCRETSİZ' },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Tapu senedin', [
    { k: 'obj', o: 'doc', title: 'TAPU SENEDİ', x: 300, y: 300 },
    { k: 'slam', text: 'ÇEKMECENDE', at: 'çekmecende', x: 760, y: 380, size: 140 },
  ], { sfx: 'impact', host: [{ g: 'point', e: 'normal' }] }),
  beat('sahte bir vekaletnameyle', [
    { k: 'obj', o: 'doc', title: 'SAHTE VEKALETNAME', tint: '#FDE2E4', x: 260, y: 280, rot: -4 },
    { k: 'obj', o: 'house', at: 'evin', x: 900, y: 300, s: 0.8 },
    { k: 'slam', text: 'SATIŞ BAŞLATILABİLİR', at: 'satış', x: 170, y: 100, size: 100, color: C.red },
  ], { shake: true, sfx: 'impact', host: [{ g: 'facepalm', e: 'uzgun' }] }),
  beat('Web Tapu üzerinden', [
    { k: 'obj', o: 'lock', x: 300, y: 340, s: 1.2 },
    { k: 'big', text: '1 DK', at: 'dakikada', x: 760, y: 280, size: 260, color: C.hi },
    { k: 'slam', text: 'ÜCRETSİZ KİLİT', at: 'ücretsiz', x: 760, y: 560, size: 110, color: C.green },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }] }),
  beat('ama çoğu mülk', [
    { k: 'chips', x: 200, y: 360, items: [{ text: '✓ EV', color: C.green }, { text: '☐ HİSSELİ ARSA', color: C.red, at: 'hisseli' }] },
    { k: 'slam', text: 'AÇIK KALIYOR', at: 'açık', x: 200, y: 560, size: 140, color: C.red },
  ], { sfx: 'riser', host: [{ g: 'stop', e: 'ciddi' }] }),
  // ── giriş ──
  chapter('İlk kural', { kicker: 'İlk kural', title: 'Web Tapu portalına giriş yap', titleAt: 'Web Tapu' }),
  login('Ana ekranda', { id: 'T.C.', pass: 'şifrenle', submit: 'oturum' }),
  // ── menü ──
  chapter('İkinci kritik', { kicker: 'İkinci kritik nokta', title: 'Beyan İşlemleri menüsünü bul', titleAt: 'Beyan' }),
  table('Açılan panelin', {
    brand: 'Web Tapu', title: 'Menü', columns: ['Menü', 'Alt seçenek'], widths: [45, 55],
    rows: [
      { cells: ['Beyan İşlemleri', '—'], at: 'Beyan' },
      { cells: ['Beyan İşlemleri', { pill: 'İşlem Yapılmaz Beyan Tesisi', tone: 'info' }], at: 'İşlem Yapılmaz' },
    ],
    focus: { row: 1, at: 'sekmesine' },
  }),
  beat('Çoğu mülk sahibi', [
    { k: 'obj', o: 'person', x: 200, y: 560, s: 1 },
    { k: 'obj', o: 'bubble', text: '“Tapu senedim kasamda duruyor, benden habersiz kimse satamaz.”', w: 880, x: 200, y: 140 },
    { k: 'obj', o: 'stamp', text: 'KORUMAZ', at: 'korumaz', x: 1100, y: 520, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe' }, { at: 'korumaz', g: 'facepalm' }] }),
  beat('Şimdi koruma altına', [
    { k: 'slam', text: 'TÜM TAŞINMAZLAR', x: 200, y: 400, size: 140, color: C.hi, at: 2 },
  ], { sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] }),
  // ── seçim ──
  chapter('Üçüncü hamle', { kicker: 'Üçüncü hamle', title: 'Koruma altına alacağın taşınmazları seç', titleAt: 'taşınmazları' }),
  table('Karşına Türkiye', {
    brand: 'Web Tapu', title: 'Adıma Kayıtlı Taşınmazlar', columns: ['Seç', 'Tür', 'İl / İlçe', 'Pay'], widths: [12, 28, 34, 26],
    rows: [
      { cells: ['☐', 'Ev', '••• / •••', 'Tam'], at: 'ev' },
      { cells: ['☐', 'Dükkan', '••• / •••', 'Tam'], at: 'dükkan' },
      { cells: ['☐', 'Arsa', '••• / •••', { pill: 'Hisseli', tone: 'warn' }], at: 'hisseli' },
    ],
    cols: [{ col: 0, at: 'kutucuğu' }], focus: { row: 2, at: 'her biri' }, slam: { text: 'HER BİRİNİ SEÇ → BEYAN KOY', at: 'Beyan Koy' },
  }),
  ask('Senin veya ailende', { question: 'Ailende tapu güvenlik kilidini daha önce açan var mı? İlk kez mi duyuyorsun?', hintAt: 'aşağıya' }),
  // ── SMS ──
  chapter('Dördüncü detay', { kicker: 'Dördüncü detay', title: 'SMS doğrulamasıyla kilidi mühürle', titleAt: 'SMS' }),
  form('e-Devlet sisteminde', {
    brand: 'Web Tapu', title: 'SMS Doğrulama',
    fields: [{ label: 'Tek kullanımlık kod', value: '•  •  •  •  •  •', at: 'kodunu' }],
    save: { label: 'Onayla', at: 'Onayla' }, success: 'İşlem Yapılmaz Beyanı işlendi',
  }),
  beat('Tapu kütüğüne', [
    { k: 'obj', o: 'doc', title: 'TAPU KÜTÜĞÜ', x: 260, y: 300 },
    { k: 'obj', o: 'stamp', text: 'İŞLEM YAPILMAZ', color: C.green, at: 'İşlem', x: 300, y: 500, rot: -6, sfx: 'stamp' },
    { k: 'slam', text: 'ANINDA · ÜCRETSİZ', at: 'anında', x: 820, y: 400, size: 110, color: C.green },
  ], { host: [{ g: 'celebrate', e: 'mutlu' }] }),
  guides('Çoğu rehber', ['Menü yolu', 'Tüm taşınmazlar + hisseli', 'SMS onayı']),
  checklist('Menü yolunu', {
    title: 'WEB TAPU KİLİDİ KARTI',
    items: [
      { text: 'webtapu.tkgm.gov.tr · e-Devlet ile giriş', at: 'Menü' },
      { text: 'Beyan İşlemleri', at: 'yolunu' },
      { text: 'İşlem Yapılmaz Beyan Tesisi', at: 'Web Tapu' },
      { text: 'Hisseliler dahil hepsini seç', at: 'güvenlik' },
      { text: 'SMS kodu → Onayla', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'KİLİDİ KALDIRMAK',
  }),
  midCta('Haklarını tek tek', { at: 'abone', next: 'KİLİDİ KALDIRMAK', Teaser: teaser('KENDİN SATARSAN?', 'Kilidi nasıl kaldıracaksın?', 'SON HAMLE') }),
  beat('Peki bu kilit', [
    { k: 'obj', o: 'lock', x: 300, y: 340 },
    { k: 'slam', text: 'NASIL KALDIRILIR?', at: 'kaldıracaksın', x: 700, y: 420, size: 120, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Son hamle', { kicker: 'Son hamle', title: 'Kilit nasıl çalışır, nasıl kaldırılır', titleAt: 'kilidin' }),
  beat('Kilit aktifken', [
    { k: 'obj', o: 'doc', title: 'NOTER VEKALETNAMESİ', x: 200, y: 280 },
    { k: 'obj', o: 'mark', at: 'kimse', x: 300, y: 480 },
    { k: 'chips', x: 700, y: 300, at: 'satış', items: [{ text: 'SATIŞ ✕', color: C.red }, { text: 'DEVİR ✕', color: C.red }, { text: 'İPOTEK ✕', color: C.red }] },
    { k: 'card', title: 'Kaldırmak: tapu müdürlüğüne bizzat ya da Web Tapu "Beyan Kaldırma"', at: 'İleride', x: 700, y: 520, w: 1000, accent: C.green },
  ], { host: [{ g: 'stop', e: 'ciddi' }, { at: 'İleride', g: 'explain', e: 'mutlu' }] }),
  beat('İşlem takvimi', [
    { k: 'big', text: 'ANLIK', x: 170, y: 160, size: 240, color: C.green },
    { k: 'card', title: 'SMS onayı = resmi şerh', at: 'SMS', x: 170, y: 520, w: 760, accent: C.blue },
    { k: 'card', title: 'Sen kaldırmadıkça hiçbir vekaletle satış yok', at: 'bizzat', x: 990, y: 520, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  beat('Tapulu mülkünü', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'obj', o: 'office', label: 'ADINA ŞİRKET?', color: C.red, at: 'şirket', x: 760, y: 300 },
    { k: 'slam', text: 'VERGİ BORCU RİSKİ', at: 'vergi', x: 1060, y: 520, size: 80, color: C.red },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'şirket', g: 'point', e: 'saskin' }] }),
];
