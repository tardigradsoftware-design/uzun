/** VID_004 · Özel hastane acil servis ücreti iadesi — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search, table } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_004',
  title: 'Özel Hastane Acil Servis Ücreti Nasıl Geri Alınır? e-Nabız ve SGK İade Rehberi',
  category: 'Sağlık · Hasta hakları',
  speed: { hookEnd: 'tuzağı bozalım', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'ÖZEL HASTANE', lines: [{ text: 'ACİL ÜCRETİ' }, { text: 'GERİ AL', tone: 'gold' }, { text: 'e-NABIZ TUZAĞI', tone: 'red' }], badge: 'SGK İADE', coins: true },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş (1.3x) ──
  beat('Gece yarısı', [
    { k: 'slam', text: 'GECE YARISI', x: 170, y: 90, size: 130, color: C.hi },
    { k: 'obj', o: 'building', label: 'ÖZEL HASTANE', color: '#2A3352', x: 760, y: 320, at: 2 },
  ], { sfx: 'impact', shake: true, host: [{ g: 'stop', e: 'saskin' }] }),
  beat('çıkışta önüne', [
    { k: 'obj', o: 'doc', title: 'FATURA', tint: '#FDE2E4', x: 760, y: 300, rot: -4 },
    { k: 'slam', text: 'BİNLERCE LİRA', at: 'binlerce', x: 170, y: 100, size: 140, color: C.red },
  ], { sfx: 'impact', host: [{ g: 'facepalm', e: 'uzgun' }] }),
  beat('Sağlık Uygulama', [
    { k: 'obj', o: 'doc', title: 'SAĞLIK UYGULAMA TEBLİĞİ', x: 260, y: 300 },
    { k: 'slam', text: 'İLAVE ÜCRET', at: 'ilave', x: 760, y: 220, size: 120 },
    { k: 'obj', o: 'stamp', text: 'YASAK', color: C.red, at: 'yasak', x: 860, y: 480, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'stop', e: 'ciddi' }] }),
  beat('Ama hastanelerin', [
    { k: 'obj', o: 'phone', head: 'e-Nabız', text: 'Kayıt: ???', x: 260, y: 160, s: 0.85 },
    { k: 'slam', text: 'TEK KAYIT OYUNU', at: 'kayıt', x: 760, y: 260, size: 110, color: C.red },
    { k: 'obj', o: 'stamp', text: 'RED', at: 'reddettiriyor', x: 860, y: 520, rot: -10, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe' }] }),
  beat('şimdi o tuzağı', [
    { k: 'obj', o: 'shield', x: 300, y: 300 },
    { k: 'slam', text: 'TUZAĞI BOZALIM', at: 2, x: 680, y: 400, size: 130, color: C.green },
  ], { sfx: 'riser', host: [{ g: 'thumbs', e: 'goz-kirp' }] }),
  // ── üç belge ──
  chapter('İlk kural', { kicker: 'İlk kural', title: 'Hastaneden çıkarken üç belgeyi eksiksiz al', titleAt: 'üç' }),
  beat('Acil anda', [
    { k: 'obj', o: 'doc', title: 'POS SLİBİ', x: 300, y: 320 },
    { k: 'obj', o: 'mark', at: 'asla', x: 420, y: 480 },
    { k: 'slam', text: 'SADECE SLİPLE ÇIKMA', at: 'asla', x: 760, y: 420, size: 100, color: C.red },
  ], { host: [{ g: 'stop', e: 'ciddi' }] }),
  beat('Vezneye gidip', [
    { k: 'slam', text: '3 BELGE', x: 170, y: 90, size: 140, color: C.hi },
    { k: 'obj', o: 'doc', title: 'DETAYLI FATURA', at: 'detaylı', x: 200, y: 330, sfx: 'pop' },
    { k: 'obj', o: 'doc', title: 'ÖDEME DEKONTU', at: 'dekontu', x: 640, y: 330, sfx: 'pop' },
    { k: 'obj', o: 'doc', title: 'EPİKRİZ RAPORU', at: 'epikriz', x: 1080, y: 330, sfx: 'pop' },
  ], { host: [{ g: 'explain' }] }),
  beat('Epikriz vermekten', [
    { k: 'obj', o: 'doc', title: 'HASTA HAKLARI YÖNETMELİĞİ', x: 220, y: 300 },
    { k: 'card', title: 'Tıbbi kayıt örneği almak yasal hakkın', at: 'tıbbi', x: 720, y: 400, w: 820, accent: C.green },
  ], { host: [{ g: 'point', e: 'normal' }] }),
  // ── e-Nabız tuzağı ──
  chapter('İkinci kritik', { kicker: 'İkinci kritik nokta', title: 'Yeşil alan ve poliklinik tuzağını e-Nabız’dan yakala', titleAt: 'yeşil', tone: 'red' }),
  beat('Bazı hastaneler', [
    { k: 'slam', text: 'KAYIT OYUNU', x: 170, y: 90, size: 130, color: C.red },
    { k: 'card', title: 'ACİL SERVİS', lines: ['Gerçekte başvurduğun yer'], at: 'acil girişini', x: 200, y: 340, w: 560, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'POLİKLİNİK', at: 'poliklinik', x: 900, y: 360, rot: -6, sfx: 'stamp' },
    { k: 'obj', o: 'stamp', text: 'YEŞİL ALAN', color: C.green, at: 'yeşil alan', x: 960, y: 580, rot: 5, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe' }] }),
  table('e-Nabız’a gir', {
    brand: 'e-Nabız', title: 'Ziyaretlerim', columns: ['Tarih', 'Hastane', 'Bölüm', 'Tanı'], widths: [20, 34, 26, 20],
    rows: [{ cells: ['••.••.2025', 'Örnek Özel Hastane', { pill: 'Acil Servis', tone: 'ok' }, 'temsilî'], at: 'ilgili' }],
    cols: [{ col: 2, at: 'Bölüm' }, { col: 3, at: 'tanı' }], focus: { row: 0, at: 'ekran' }, slam: { text: 'EKRAN GÖRÜNTÜSÜ AL', at: 'ekran' },
  }),
  beat('acil gittiğin', [
    { k: 'card', title: 'Acil gittin ama "poliklinik" yazıyorsa', lines: ['Şikayet metninde bu usulsüzlüğü vurgula'], x: 200, y: 320, w: 980, accent: C.red },
    { k: 'obj', o: 'stamp', text: 'USULSÜZLÜK', at: 'usulsüzlüğü', x: 1100, y: 640, rot: -6, sfx: 'stamp' },
  ], { host: [{ g: 'point', e: 'ciddi' }] }),
  beat('Hastane veznesi', [
    { k: 'obj', o: 'person', color: '#5E6A94', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“Acil servisimiz sistemde ücretli görünüyor, iade yapamıyoruz.”', w: 900, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['Acil giriş kaydımı ve bu reddi gösteren kaşeli belgeyi yazılı olarak verin.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'verin', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  beat('Şimdi e-Devlet', [
    { k: 'obj', o: 'building', label: 'SGK', x: 1000, y: 300 },
    { k: 'slam', text: 'RESMİ ŞİKAYET', x: 170, y: 420, size: 130, color: C.hi, at: 2 },
  ], { sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] }),
  // ── CİMER şikayeti ──
  chapter('Üçüncü hamle', { kicker: 'Üçüncü hamle', title: 'e-Devlet üzerinden SGK şikayeti oluştur', titleAt: 'SGK' }),
  search('e-Devlet’te CİMER', { query: 'CİMER', type: 'CİMER', typeEnd: 'yazıp', result: { title: 'CİMER Başvurusu · Şikayet', org: 'Cumhurbaşkanlığı İletişim Merkezi', at: 'uygulamaya' }, click: 'Şikayet' }),
  form('Metin kutusuna', {
    title: 'Başvuru Metni',
    fields: [
      { label: 'Tarih ve hastane', value: '••.••.2025 · Örnek Özel Hastane acil servisi', at: 'şu tarihte' },
      { label: 'Haksız ilave ücret', value: 'Sağlık Uygulama Tebliği’ne aykırı (temsilî tutar)', at: 'aykırı' },
      { label: 'Talep', value: 'Kendi IBAN’ıma iade + hastaneye yaptırım', at: 'IBAN' },
    ],
    save: { label: 'Devam', at: 'yaz.' }, success: 'Metin hazır',
  }),
  beat('Dosya Ekle', [
    { k: 'slam', text: 'DOSYA EKLE', x: 170, y: 90, size: 120, color: C.hi },
    { k: 'chips', x: 200, y: 330, items: [{ text: 'FATURA', color: C.edv, at: 'fatura' }, { text: 'DEKONT', color: C.purple, at: 'dekont' }, { text: 'EPİKRİZ', color: C.green, at: 'epikriz' }, { text: 'e-NABIZ GÖRÜNTÜSÜ', color: C.blue, at: 'e-Nabız' }] },
    { k: 'card', title: 'Kurum: Sosyal Güvenlik Kurumu', at: 'Sosyal', x: 200, y: 520, w: 900, accent: C.edv },
    { k: 'obj', o: 'stamp', text: 'ONAYLA', color: C.green, at: 'onayla', x: 1160, y: 560, rot: -6, sfx: 'stamp' },
  ], { host: [{ g: 'explain' }, { at: 'onayla', g: 'thumbs', e: 'mutlu' }] }),
  ask('Senden de', { question: 'Özel hastane acilinde senden de muayene, tahlil ya da serum ücreti istendi mi?', hintAt: 'aşağıya' }),
  // ── SABİM ──
  chapter('Dördüncü detay', { kicker: 'Dördüncü detay', title: '184 SABİM paralel kaydı aç', titleAt: '184' }),
  beat('Aynı gün 184', [
    { k: 'obj', o: 'phone', head: 'Arama', text: '184 · SABİM', x: 240, y: 160, s: 0.85 },
    { k: 'card', title: 'Fatura numaranla haksız acil ücreti bildirimi', at: 'fatura', x: 720, y: 280, w: 900, accent: C.blue },
    { k: 'chips', x: 720, y: 560, at: 'çift', items: [{ text: 'CİMER', color: C.edv }, { text: '+ SABİM', color: C.purple }] },
    { k: 'slam', text: 'HIZLA İADE', at: 'hızla', x: 720, y: 720, size: 110, color: C.green },
  ], { host: [{ g: 'explain' }, { at: 'hızla', g: 'celebrate', e: 'mutlu' }] }),
  guides('Çoğu rehber', ['Üç belge', 'e-Nabız kontrolü', 'CİMER + SABİM']),
  checklist('Unutmamak için', {
    title: 'ACİL ÜCRETİ İADE KARTI',
    items: [
      { text: 'Detaylı fatura + dekont', at: 'Unutmamak' },
      { text: 'Acil epikriz raporu', at: 'ekranda' },
      { text: 'e-Nabız: Bölüm = Acil Servis', at: 'üç belge' },
      { text: 'CİMER şikayeti (SGK)', at: 'çifte' },
      { text: '184 SABİM kaydı', at: 'şikayet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'B PLANI',
  }),
  midCta('Bu tür acil', { at: 'abone', next: 'B PLANI', Teaser: teaser('İADE GECİKİRSE?', 'Hastane yine de ödemezse ne yapacaksın?', 'B PLANI') }),
  beat('Peki çift denetime', [
    { k: 'obj', o: 'calendar', month: 'GECİKME', day: '?', x: 220, y: 280 },
    { k: 'slam', text: 'KESİN SONUÇ ALDIRAN YOL', at: 'kesin', x: 700, y: 420, size: 90, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  // ── B planı ──
  chapter('İşte B planı', { kicker: 'İşte', title: 'B planı', titleAt: 'B' }),
  search('İade gecikirse', { query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'Tüketici', typeEnd: 'ekranına', result: { title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı' } }),
  beat('karar çıktığında', [
    { k: 'flow', at: 0, from: [500, 500], to: [1300, 560] },
    { k: 'obj', o: 'bankcard', at: 6, x: 1180, y: 420, s: 0.6 },
    { k: 'obj', o: 'stamp', text: 'İDARİ CEZA', at: 'idari', x: 260, y: 600, rot: -6, sfx: 'stamp' },
    { k: 'slam', text: 'PARAN HESABINDA', at: 'paran', x: 170, y: 120, size: 110, color: C.green },
  ], { sfx: 'cash', host: [{ g: 'celebrate', e: 'mutlu' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: '7–15 GÜN', lines: ['SABİM + CİMER sonrası hastane genellikle arayıp iade teklif eder'], at: '7', x: 170, y: 330, w: 760, accent: C.green },
    { k: 'card', title: '2–4 AY', lines: ['Hakem heyeti yolu: kesin iade (ortalama)'], at: 'hakem', x: 990, y: 330, w: 760, accent: C.purple },
  ], { host: [{ g: 'explain' }] }),
  beat('Özel hastanede ödediğin', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'chips', x: 640, y: 360, items: [{ text: 'RAPOR PARASI', color: C.edv, at: 'rapor' }, { text: 'SAĞLIK İADESİ', color: C.purple, at: 'sağlık iadesi' }] },
    { k: 'slam', text: 'ADINA BEKLEYEN TUTARLAR', at: 'adına', x: 640, y: 560, size: 90, color: C.hi },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'adına', g: 'point', e: 'saskin' }] }),
];
