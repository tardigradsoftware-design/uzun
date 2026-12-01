/** VID_016 · e-Devlet’ten gizli borç, dava ve icra sorgulama — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, midCta, search, table } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_016',
  title: "e-Devlet'ten Gizli Borç, Dava ve İcra Nasıl Sorgulanır? Aylık Güvenlik Rutini",
  category: 'e-Devlet · Borç ve icra',
  speed: { hookEnd: 'hemen geçelim', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'e-DEVLET', lines: [{ text: 'GİZLİ İCRA' }, { text: 'VAR MI?', tone: 'red' }, { text: 'AYLIK RUTİN', tone: 'gold' }], badge: '3 DAKİKA' },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Eski adresinde', [
    { k: 'obj', o: 'house', x: 200, y: 300, s: 0.8 },
    { k: 'obj', o: 'doc', title: 'TEBLİGAT', at: 'tebligat', x: 760, y: 300, rot: -4 },
    { k: 'slam', text: 'MUHTARA BIRAKILDI', at: 'muhtara', x: 760, y: 120, size: 100, color: C.hi },
  ], { sfx: 'impact', host: [{ g: 'point', e: 'saskin' }] }),
  beat('sen hiçbir şeyden', [
    { k: 'obj', o: 'stamp', text: 'İCRA KESİNLEŞTİ', at: 'icra', x: 200, y: 300, rot: -6, sfx: 'stamp' },
    { k: 'obj', o: 'bankcard', at: 'maaş', x: 900, y: 360, s: 0.8 },
    { k: 'obj', o: 'stamp', text: 'BLOKE', at: 'bloke', x: 980, y: 440, rot: -10, sfx: 'stamp' },
  ], { shake: true, sfx: 'impact', host: [{ g: 'facepalm', e: 'uzgun' }] }),
  beat('Bu sürprizi', [
    { k: 'obj', o: 'calendar', month: 'AYDA BİR', day: '✓', x: 200, y: 260 },
    { k: 'slam', text: 'KRİTİK EKRANLAR', at: 'kritik', x: 760, y: 300, size: 110, color: C.hi },
    { k: 'slam', text: '+ ÜCRETSİZ SMS KALKANI', at: 'SMS', x: 760, y: 520, size: 90, color: C.green },
  ], { sfx: 'riser', host: [{ g: 'thumbs', e: 'mutlu' }] }),
  // ── UYAP ──
  chapter('İlk kural', { kicker: 'İlk kural', title: 'UYAP dava dosyalarını tara', titleAt: 'UYAP' }),
  search('e-Devlet’e gir', { query: 'Dava Dosyası Sorgulama', type: 'Dava', typeEnd: 'yaz', result: { title: 'Dava Dosyası Sorgulama', org: 'Adalet Bakanlığı', at: 'Adalet' }, click: 'aç' }),
  table('Tarafı olduğun', {
    title: 'Dava Dosyalarım', columns: ['Dosya No', 'Mahkeme', 'Tür', 'Durum'], widths: [22, 34, 22, 22],
    rows: [{ cells: ['2025/•••', '••• Asliye Hukuk', 'Hukuk', { pill: 'Açık', tone: 'warn' }], at: 'hukuk' }],
    cols: [{ col: 0, at: 'dosya numarasını' }, { col: 1, at: 'mahkemesini' }], slam: { text: 'UYAP VATANDAŞ → EVRAK', at: 'UYAP' },
  }),
  // ── icra ──
  chapter('İkinci kritik', { kicker: 'İkinci kritik nokta', title: 'İcra dosyalarını kontrol et', titleAt: 'icra', tone: 'red' }),
  search('Arama çubuğuna İcra', { query: 'İcra Dosyası Sorgulama', type: 'İcra', typeEnd: 'yaz', result: { title: 'İcra Dosyası Sorgulama', org: 'Adalet Bakanlığı' } }),
  beat('Adına yeni açılmış', [
    { k: 'card', title: 'YENİ İCRA TAKİBİ', lines: ['Tebligatı bekleme, dosyaya bak'], x: 200, y: 300, w: 760, accent: C.red },
    { k: 'big', text: '7 GÜN', at: '7', x: 1100, y: 300, size: 240, color: C.red },
    { k: 'slam', text: 'İTİRAZ SÜRESİ', at: 'itiraz', x: 1100, y: 560, size: 90, color: C.hi },
  ], { host: [{ g: 'stop', e: 'ciddi' }] }),
  beat('Birçok kişi', [
    { k: 'obj', o: 'person', x: 200, y: 560 },
    { k: 'obj', o: 'bubble', text: '“Hiçbir icra kağıdı gelmedi, demek ki tertemizim.”', w: 860, x: 200, y: 140 },
    { k: 'obj', o: 'stamp', text: '7 GÜN YANAR', at: 'yakar', x: 1100, y: 520, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe' }, { at: 'yakar', g: 'facepalm' }] }),
  beat('Şimdi en çok gözden', [
    { k: 'chips', x: 200, y: 400, at: 2, items: [{ text: 'VERGİ', color: C.edv }, { text: 'RADAR', color: C.purple }, { text: 'KYK', color: C.blue }] },
  ], { sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] }),
  // ── vergi ──
  chapter('Üçüncü hamle', { kicker: 'Üçüncü hamle', title: 'Gizli vergi, radar ve KYK borçlarına bak', titleAt: 'gizli' }),
  search('Arama çubuğuna Vergi', { query: 'Vergi Borcu Sorgulama', type: 'Vergi', typeEnd: 'yazıp', result: { title: 'Vergi Borcu Sorgulama', org: 'Gelir İdaresi Başkanlığı', at: 'Gelir' }, click: 'aç' }),
  table('Ödemeyi unuttuğun', {
    title: 'Borç Dökümü (temsilî)', columns: ['Tür', 'Tutar', 'Durum'], widths: [44, 28, 28],
    rows: [
      { cells: ['MTV', '•••,•• TL', { pill: 'Ödenmedi', tone: 'warn' }], at: 'MTV' },
      { cells: ['Trafik cezası', '•••,•• TL', { pill: 'Ödenmedi', tone: 'warn' }], at: 'trafik' },
      { cells: ['Köprü geçişi', '•••,•• TL', { pill: 'Ödenmedi', tone: 'warn' }], at: 'köprü' },
    ],
    slam: { text: 'E-HACİZDEN ÖNCE GÖR', at: 'e-haciz' },
  }),
  ask('Sen e-Devlet’ten', { question: 'Bu üç ekranı en son ne zaman kontrol ettin?', hintAt: 'aşağıya' }),
  // ── adres ──
  chapter('Dördüncü detay', { kicker: 'Dördüncü detay', title: 'Yerleşim yeri adresini doğrula', titleAt: 'yerleşim' }),
  beat('Yerleşim Yeri Bilgileri', [
    { k: 'obj', o: 'doc', title: 'YERLEŞİM YERİ BİLGİLERİ', x: 200, y: 280 },
    { k: 'card', title: 'İkametgah güncel mi?', at: 'güncel', x: 700, y: 300, w: 760, accent: C.blue },
    { k: 'card', title: 'Eski adrese bırakılan tebligat eline ulaşmış sayılır', at: 'kanunen', x: 700, y: 540, w: 1000, accent: C.red },
  ], { host: [{ g: 'explain' }, { at: 'kanunen', g: 'stop', e: 'ciddi' }] }),
  guides('Çoğu rehber', ['Dava sorgusu', 'İcra sorgusu', 'Vergi + adres']),
  checklist('Aylık güvenlik', {
    title: 'AYLIK GÜVENLİK RUTİNİ',
    items: [
      { text: 'Dava Dosyası Sorgulama', at: 'Aylık' },
      { text: 'İcra Dosyası Sorgulama', at: 'rutinini' },
      { text: 'Vergi Borcu Sorgulama', at: 'üç' },
      { text: 'Yerleşim yeri güncel mi', at: 'sorgulama' },
      { text: 'UETS SMS bildirimi açık', at: 'kontrol' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'SMS KALKANI',
  }),
  midCta('Hak kaybı', { at: 'abone', next: 'SMS KALKANI', Teaser: teaser('HER AY GEZMEK YERİNE', 'Adına evrak açıldığı an SMS gelse?', 'UETS') }),
  beat('Peki her ay', [
    { k: 'obj', o: 'phone', head: 'SMS', text: 'Adınıza tebligat var', x: 260, y: 160, s: 0.85 },
    { k: 'slam', text: 'ÜCRETSİZ SMS', at: 'ücretsiz', x: 760, y: 420, size: 130, color: C.green },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Son hamle', { kicker: 'Son hamle', title: 'UETS ile otomatik uyarı kur', titleAt: 'UETS' }),
  beat('e-Devlet’te PTT', [
    { k: 'obj', o: 'building', label: 'PTT · UETS', color: '#F2C230', x: 200, y: 280 },
    { k: 'card', title: 'Ücretsiz kayıt + SMS bildirimini aç', at: 'kayıt', x: 760, y: 300, w: 900, accent: C.green },
    { k: 'card', title: 'Her resmi tebligat anında cebinde', at: 'anında', x: 760, y: 540, w: 900, accent: C.blue },
  ], { host: [{ g: 'explain' }, { at: 'anında', g: 'thumbs', e: 'mutlu' }] }),
  beat('Bu üç kontrol', [
    { k: 'big', text: '3 DAKİKA', at: '3', x: 170, y: 260, size: 240, color: C.hi },
    { k: 'slam', text: 'AYNI SANİYE SMS', at: 'saniye', x: 170, y: 600, size: 120, color: C.green },
  ], { host: [{ g: 'celebrate', e: 'mutlu' }] }),
  beat('Adına açılmış gizli', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'obj', o: 'office', label: 'PARAVAN ŞİRKET', color: C.red, at: 'paravan', x: 760, y: 300 },
    { k: 'slam', text: 'EN AĞIR SÜRPRİZ', at: 'ağır', x: 1060, y: 520, size: 80, color: C.red },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'paravan', g: 'point', e: 'saskin' }] }),
];
