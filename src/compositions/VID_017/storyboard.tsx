/** VID_017 · Gizli abonelikleri iptal ve iade (iPhone, Android, banka) — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, table } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_017',
  title: 'Gizli Abonelikler Nasıl İptal Edilir ve Para İadesi Alınır? (iPhone, Android ve Banka)',
  category: 'Dijital · Abonelikler',
  speed: { hookEnd: 'çekimler kesilmez', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'GİZLİ ABONELİK', lines: [{ text: 'SİLDİN AMA' }, { text: 'HÂLÂ ÇEKİYOR', tone: 'red' }, { text: 'İPTAL + İADE', tone: 'gold' }], badge: '3 KATMAN', coins: true },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Ücretsiz deneme', [
    { k: 'card', title: 'ÜCRETSİZ DENEME', lines: ['7 gün'], x: 200, y: 300, w: 560, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'SİLİNDİ', at: 'sildiğin', x: 260, y: 520, rot: -6, sfx: 'stamp' },
  ], { sfx: 'impact', host: [{ g: 'point', e: 'normal' }] }),
  beat('her ay kredi', [
    { k: 'obj', o: 'bankcard', x: 260, y: 360, s: 0.8 },
    { k: 'flow', at: 2, from: [560, 520], to: [1500, 300], n: 12, arc: 160 },
    { k: 'slam', text: 'HER AY GİZLİCE', at: 'habersizce', x: 170, y: 100, size: 120, color: C.red },
  ], { shake: true, sfx: 'impact', host: [{ g: 'facepalm', e: 'uzgun' }] }),
  beat('Çoğu kişi', [
    { k: 'obj', o: 'bubble', text: '“Uygulamayı sildim, abonelik bitti.”', w: 760, x: 200, y: 160 },
    { k: 'obj', o: 'stamp', text: 'BİTMEDİ', at: 'oysa', x: 1000, y: 380, rot: -8, sfx: 'stamp' },
    { k: 'slam', text: 'BANKA KATMANI', at: 'banka', x: 200, y: 640, size: 120, color: C.hi },
  ], { sfx: 'riser', host: [{ g: 'shrug', e: 'suphe' }, { at: 'banka', g: 'stop', e: 'ciddi' }] }),
  // ── mağaza ──
  chapter('İlk nokta', { kicker: 'İlk nokta', title: 'Uygulama mağazasından abonelikleri kapat', titleAt: 'mağazasından' }),
  beat('Sadece uygulamayı', [
    { k: 'obj', o: 'mark', x: 200, y: 300 },
    { k: 'slam', text: 'SİLMEK DURDURMAZ', x: 400, y: 320, size: 110, color: C.red },
    { k: 'card', title: 'iPhone', lines: ['Ayarlar → Apple Kimliği → Abonelikler'], at: 'iPhone’da', x: 200, y: 520, w: 760, accent: C.ink },
    { k: 'card', title: 'Android', lines: ['Play Store → profil → Ödemeler ve Abonelikler'], at: 'Android’de', x: 1000, y: 520, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  table('Aktif listedeki', {
    brand: 'Abonelikler', title: 'Aktif Abonelikler', columns: ['Uygulama', 'Ücret', 'İşlem'], widths: [40, 24, 36],
    rows: [
      { cells: ['Örnek Fotoğraf', '•••,•• TL/ay', { pill: 'Aboneliği İptal Et', tone: 'danger' }], at: 'Aktif' },
      { cells: ['Temsilî Fitness', '•••,•• TL/ay', { pill: 'Aboneliği İptal Et', tone: 'danger' }], at: 'kullanmadığın' },
    ],
    focus: { row: 0, at: 'İptal' }, slam: { text: 'BİTİŞ TARİHİNİ GÖR', at: 'bitiş' },
  }),
  // ── banka ──
  chapter('İkinci nokta', { kicker: 'İkinci nokta', title: 'Web sitelerinin kart çekimlerini bankadan kes', titleAt: 'web' }),
  beat('Uygulama mağazası dışındaki', [
    { k: 'chips', x: 200, y: 300, items: [{ text: 'SPOR', color: C.green, at: 'spor' }, { text: 'TASARIM', color: C.purple, at: 'tasarım' }, { text: 'YAPAY ZEKA', color: C.blue, at: 'yapay' }] },
    { k: 'obj', o: 'phone', head: 'Mobil Şube', text: 'Tekrarlayan Ödeme Yönetimi', at: 'Kartlarım', x: 1100, y: 160, s: 0.85 },
    { k: 'obj', o: 'stamp', text: 'ÇEKİM İZNİ KAPAT', at: 'kapat', x: 200, y: 560, rot: -6, sfx: 'stamp' },
  ], { host: [{ g: 'explain' }, { at: 'kapat', g: 'thumbs', e: 'mutlu' }] }),
  beat('Dijital platform', [
    { k: 'obj', o: 'person', color: '#5E6A94', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“Deneme bitti, otomatik yenilendi; politikamız gereği iade yok.”', w: 900, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['Açık onayım olmadan yenilenen ve hiç kullanmadığım dönemin iadesini talep ediyorum, aksi halde bankamdan ters ibraz başlatacağım.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'başlatacağım', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  // ── iade ──
  chapter('Üçüncü nokta', { kicker: 'Üçüncü nokta', title: 'Yeni yenilenen ödemeyi geri iste', titleAt: 'yenilenen' }),
  beat('Haberin olmadan son', [
    { k: 'big', text: '48 SAAT', at: '48', x: 170, y: 120, size: 200, color: C.hi },
    { k: 'card', title: 'Apple', lines: ['reportaproblem.apple.com', 'İade İste → "yenilemek istemedim"'], at: 'Apple', x: 170, y: 420, w: 800, accent: C.ink },
    { k: 'card', title: 'Google Play', lines: ['Ödemeler Geçmişi', 'Sorun Bildir → İade Talep Et'], at: 'Google', x: 1010, y: 420, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  ask('Senin kart ekstrende', { question: 'Unuttuğun bir uygulama yüzünden aylarca gizlice para çekildiği oldu mu?', hintAt: 'aşağıya' }),
  // ── banka itirazı ──
  chapter('Dördüncü nokta', { kicker: 'Dördüncü nokta', title: 'Site iade etmezse banka itirazı', titleAt: 'banka', tone: 'red' }),
  form('Yabancı bir web', {
    brand: 'Mobil Şube', title: 'Harcama İtirazı',
    fields: [
      { label: 'Durum', value: 'İptal ettiğim halde çekim yapıldı', at: 'iptal' },
      { label: 'Ek', value: 'İptal ekran görüntüsü', at: 'ekran' },
    ],
    save: { label: 'Ters İbraz Başlat', at: 'ters' }, success: 'İtiraz alındı',
  }),
  guides('Çoğu rehber', ['Mağaza aboneliği', 'Banka tekrarlayan ödeme', 'İade + itiraz']),
  checklist('Tüm iptal yollarını', {
    title: 'GİZLİ ABONELİK TEMİZLEME',
    items: [
      { text: 'iPhone / Android abonelikler', at: 'Tüm' },
      { text: 'Bankada tekrarlayan ödemeler', at: 'iptal' },
      { text: '48 saat içinde iade iste', at: 'yollarını' },
      { text: 'Gerekirse ters ibraz', at: 'gizli' },
      { text: 'Denemede sanal kart', at: 'temizleme' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'KALICI KALKAN',
  }),
  midCta('Yarın karşına', { at: 'abone', next: 'KALICI KALKAN', Teaser: teaser('BİR DAHA ASLA', 'Sürpriz çekime karşı kalıcı kalkan?', 'KALKAN') }),
  beat('Bir daha hiçbir', [
    { k: 'obj', o: 'shield', x: 260, y: 300 },
    { k: 'slam', text: 'KALICI KALKAN?', at: 'kalıcı', x: 700, y: 420, size: 130, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Son nokta', { kicker: 'Son nokta', title: 'Kalıcı sanal kart kalkanı', titleAt: 'sanal' }),
  beat('Bundan sonra hiçbir', [
    { k: 'obj', o: 'bankcard', x: 200, y: 340, s: 0.7 },
    { k: 'obj', o: 'mark', at: 'girme', x: 330, y: 400 },
    { k: 'card', title: 'SANAL KART', lines: ['Limiti sadece kullanacağın an aç'], at: 'sanal', x: 800, y: 320, w: 800, accent: C.green },
    { k: 'slam', text: 'SÜRPRİZ BİTER', at: 'bitir', x: 800, y: 620, size: 110, color: C.hi },
  ], { host: [{ g: 'explain' }, { at: 'bitir', g: 'celebrate', e: 'mutlu' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: '3–7 İŞ GÜNÜ', lines: ['Uygulama mağazası iadeleri genellikle'], at: '3', x: 170, y: 330, w: 760, accent: C.green },
    { k: 'card', title: '30–45 GÜN', lines: ['Banka harcama itirazları'], at: '30', x: 990, y: 330, w: 760, accent: C.blue },
  ], { host: [{ g: 'explain' }] }),
  beat('Unutulan dijital', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'obj', o: 'stamp', text: 'İZİNSİZ ÇEKİM?', at: 'izinsiz', x: 700, y: 360, rot: -6, sfx: 'stamp' },
    { k: 'slam', text: 'TERS İBRAZ', at: 'ters', x: 700, y: 600, size: 120, color: C.hi },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'izinsiz', g: 'point', e: 'saskin' }] }),
];
