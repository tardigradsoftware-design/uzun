/** VID_011 · İzinsiz reklam SMS/aramaları (İYS) — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search, table } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_011',
  title: 'İzinsiz Reklam SMS ve Aramaları Nasıl Engellenir? e-Devlet İYS ve Şikayet Rehberi',
  category: 'Tüketici · İYS',
  speed: { hookEnd: 'kestirebilirsin', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'e-DEVLET İYS', lines: [{ text: 'REKLAM SMS' }, { text: 'TEK HAMLEDE', tone: 'gold' }, { text: 'BİTİR', tone: 'red' }], badge: '3 İŞ GÜNÜ' },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Gün boyu', [
    { k: 'obj', o: 'phone', head: 'Mesajlar', text: 'KAMPANYA! %50…', x: 760, y: 160, s: 0.85 },
    { k: 'chips', x: 200, y: 300, items: [{ text: 'ARAMA', color: C.red }, { text: 'SMS', color: C.red, at: 4 }, { text: 'SMS', color: C.red, at: 8 }] },
    { k: 'slam', text: 'SUSMUYOR', at: 'susmayan', x: 170, y: 100, size: 140, color: C.red },
  ], { sfx: 'impact', shake: true, host: [{ g: 'facepalm', e: 'uzgun' }] }),
  beat('telefonundan tek tek', [
    { k: 'slam', text: 'TEK TEK ENGELLEMEK', x: 170, y: 300, size: 110 },
    { k: 'obj', o: 'stamp', text: 'BİTMEZ', at: 'bitiremezsin', x: 300, y: 520, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe' }] }),
  beat('e-Devlet üzerinden', [
    { k: 'obj', o: 'shield', x: 260, y: 300 },
    { k: 'slam', text: 'TÜM İZİNLER KAPANIR', at: 'tüm', x: 700, y: 280, size: 100, color: C.green },
    { k: 'slam', text: 'ŞİRKETE CEZA', at: 'ceza', x: 700, y: 500, size: 130, color: C.red },
  ], { sfx: 'riser', host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'ceza', g: 'slam', e: 'ciddi' }] }),
  // ── İYS girişi ──
  chapter('İlk nokta', { kicker: 'İlk nokta', title: 'İYS sistemine e-Devlet’ten gir', titleAt: 'İYS' }),
  search('turkiye.gov.tr adresine', { query: 'Ticari Elektronik İleti Yönetim Sistemi', type: 'Ticari', typeEnd: 'yaz', result: { title: 'Ticari Elektronik İleti Yönetim Sistemi (İYS)', org: 'Ticaret Bakanlığı', at: 'Ticaret' }, click: 'Uygulamaya' }),
  // ── izinler ──
  chapter('İkinci nokta', { kicker: 'İkinci nokta', title: 'Numaranı seç, tüm izinleri gör', titleAt: 'numaranı' }),
  table('Üst menüden', {
    brand: 'İYS Vatandaş', title: 'İletişim Adreslerim · İzinler', columns: ['Marka', 'Arama', 'Mesaj', 'E-posta'], widths: [40, 20, 20, 20],
    rows: [
      { cells: ['Örnek Market', { pill: 'ONAY', tone: 'ok' }, { pill: 'ONAY', tone: 'ok' }, { pill: 'ONAY', tone: 'ok' }], at: 'İzinleri Yönet' },
      { cells: ['Temsilî Giyim', { pill: 'ONAY', tone: 'ok' }, { pill: 'ONAY', tone: 'ok' }, '—'], at: 'alışveriş' },
      { cells: ['Örnek Banka', { pill: 'ONAY', tone: 'ok' }, { pill: 'ONAY', tone: 'ok' }, { pill: 'ONAY', tone: 'ok' }], at: 'listelenir' },
    ],
    slam: { text: 'HEPSİ BURADA', at: 'listelenir' },
  }),
  beat('Çağrı merkezi sana', [
    { k: 'obj', o: 'bubble', text: '“Numaranızı sildik, bir daha aranmazsınız.”', w: 820, x: 200, y: 140 },
    { k: 'card', title: 'İYS’de izin AÇIK kaldıkça aramalar sürer', at: 'açık', x: 200, y: 480, w: 1000, accent: C.red },
    { k: 'obj', o: 'stamp', text: 'RESMİ EKRANA GÜVEN', color: C.green, at: 'resmi', x: 1100, y: 720, rot: -6, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe' }, { at: 'resmi', g: 'point', e: 'ciddi' }] }),
  beat('Şimdi tüm onayları', [
    { k: 'slam', text: 'HEPSİ → RED', x: 200, y: 400, size: 170, color: C.red, at: 2 },
  ], { sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] }),
  // ── RED ──
  chapter('Üçüncü nokta', { kicker: 'Üçüncü nokta', title: 'Onayları RED konumuna çek', titleAt: 'RED' }),
  table('İstemediğin her', {
    brand: 'İYS Vatandaş', title: 'İzinleri Yönet', columns: ['Marka', 'Arama', 'Mesaj', 'E-posta'], widths: [40, 20, 20, 20],
    rows: [
      { cells: ['Örnek Market', { pill: 'RED', tone: 'danger' }, { pill: 'RED', tone: 'danger' }, { pill: 'RED', tone: 'danger' }], at: 'RED' },
    ],
    cols: [{ col: 1, at: 'Arama' }, { col: 2, at: 'Mesaj' }, { col: 3, at: 'E-posta' }], slam: { text: 'KAYDET', at: 'Kaydet' },
  }),
  beat('Yasal olarak şirketler', [
    { k: 'big', text: '3 İŞ GÜNÜ', at: 'üç', x: 200, y: 300, size: 220, color: C.hi },
    { k: 'card', title: 'Şirketler reddi uygulayıp sana ulaşmayı durdurmak zorunda', at: 'durdurmak', x: 200, y: 600, w: 1100, accent: C.green },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }] }),
  ask('Seni en çok', { question: 'Seni en çok hangi sektörün izinsiz reklam mesajları bunaltıyor?', hintAt: 'Aşağıya' }),
  // ── şikayet ──
  chapter('Dördüncü nokta', { kicker: 'Dördüncü nokta', title: 'Hâlâ mesaj atan firmayı şikayet et', titleAt: 'şikayet', tone: 'red' }),
  beat('Üç iş günü geçtikten', [
    { k: 'obj', o: 'phone', head: 'Mesajlar', text: 'KAMPANYA… (3 gün sonra)', x: 260, y: 160, s: 0.85 },
    { k: 'chips', x: 760, y: 340, items: [{ text: 'TARİH', color: C.blue, at: 'tarihini' }, { text: 'SAAT', color: C.purple, at: 'saatini' }, { text: 'GÖNDEREN BAŞLIĞI', color: C.edv, at: 'gönderen' }] },
    { k: 'slam', text: 'EKRAN GÖRÜNTÜSÜ', at: 'ekran', x: 760, y: 560, size: 100, color: C.hi },
  ], { host: [{ g: 'point' }] }),
  search('e-Devlet arama çubuğuna Ticari', { query: 'Ticari Elektronik İleti Şikayet Sistemi', type: 'Ticari', typeEnd: 'yaz', result: { title: 'Ticari Elektronik İleti Şikayet Sistemi', org: 'Ticaret Bakanlığı' }, click: 'yeni' }),
  beat('firma bilgilerini', [
    { k: 'chips', x: 200, y: 300, items: [{ text: 'FİRMA BİLGİSİ', color: C.blue, at: 'firma' }, { text: 'EKRAN GÖRÜNTÜSÜ', color: C.purple, at: 'ekran' }] },
    { k: 'obj', o: 'stamp', text: 'GÖNDER', color: C.green, at: 'gönder', x: 200, y: 480, rot: -6, sfx: 'stamp' },
    { k: 'slam', text: 'İDARİ PARA CEZASI', at: 'idari', x: 760, y: 480, size: 100, color: C.red },
  ], { host: [{ g: 'explain' }, { at: 'idari', g: 'slam', e: 'ciddi' }] }),
  guides('Çoğu rehber', ['İYS’de hepsi RED', '3 iş günü kuralı', 'Şikayet + ekran görüntüsü']),
  checklist('Şikayet sırasını', {
    title: 'İYS KONTROL KARTI',
    items: [
      { text: 'e-Devlet → İYS', at: 'Şikayet' },
      { text: 'İzinleri Yönet → hepsi RED', at: 'sırasını' },
      { text: '3 iş günü bekle', at: '3' },
      { text: 'Gelirse ekran görüntüsü', at: 'kuralını' },
      { text: 'İleti Şikayet Sistemi', at: 'İYS' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'YABANCI SPAM',
  }),
  midCta('Hak kaybı', { at: 'abone', next: 'YABANCI SPAM', Teaser: teaser('İYS’DE YOKSA?', 'Yasa dışı bahis ve yabancı spam ne olacak?', 'B PLANI') }),
  beat('İYS ekranında hiç', [
    { k: 'obj', o: 'phone', head: 'Mesajlar', text: 'BAHİS • BONUS • ???', x: 260, y: 160, s: 0.85 },
    { k: 'slam', text: 'NASIL DURDURULUR?', at: 'durduracaksın', x: 760, y: 420, size: 110, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Son nokta', { kicker: 'Son nokta', title: 'Yasa dışı bahis ve yabancı spam için B planı', titleAt: 'yasa dışı' }),
  beat('İYS’de çıkmayan', [
    { k: 'card', title: 'Telefonda "spam bildir" ile engelle', at: 'spam', x: 200, y: 280, w: 860, accent: C.blue },
    { k: 'obj', o: 'building', label: 'BTK', at: 'BTK', x: 1180, y: 260 },
    { k: 'card', title: 'BTK Tüketici Şikayet: ilgili hatlar kapatılsın', at: 'kapatılmasını', x: 200, y: 540, w: 960, accent: C.green },
  ], { host: [{ g: 'explain' }, { at: 'kapatılmasını', g: 'thumbs', e: 'mutlu' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: 'EN GEÇ 3 İŞ GÜNÜ', lines: ['Reddettiğin izinler tüm firmalar için bağlayıcı'], at: '3', x: 170, y: 330, w: 760, accent: C.green },
    { k: 'card', title: 'İHLAL = İDARİ CEZA', lines: ['Ticaret Bakanlığı doğrudan keser'], at: 'ihlal', x: 990, y: 330, w: 760, accent: C.red },
  ], { host: [{ g: 'explain' }] }),
  beat('Telefon numaranı', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'obj', o: 'office', label: 'ADINA ŞİRKET?', color: C.red, at: 'şirket', x: 760, y: 300 },
    { k: 'slam', text: 'DAHA KRİTİK KALKAN', at: 'kritik', x: 1060, y: 520, size: 80, color: C.hi },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'şirket', g: 'point', e: 'saskin' }] }),
];
