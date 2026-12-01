/** VID_019 · Trafik cezasına UYAP’tan itiraz — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, table } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_019',
  title: 'Trafik Cezasına İtiraz Nasıl Yapılır? UYAP Üzerinden Radar ve Park Cezası İptal Rehberi',
  category: 'Trafik · Ceza itirazı',
  speed: { hookEnd: 'geri alırsın', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'TRAFİK CEZASI', lines: [{ text: 'İTİRAZ ET' }, { text: 'İPTAL ETTİR', tone: 'gold' }, { text: '15 GÜN', tone: 'red' }], badge: 'UYAP · ÜCRETSİZ', coins: true },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Uyarı levhasız', [
    { k: 'chips', x: 200, y: 320, items: [{ text: 'LEVHASIZ RADAR', color: C.red }, { text: 'FOTOĞRAFSIZ TUTANAK', color: C.purple, at: 'fotoğrafsız' }, { text: 'HATALI PLAKA', color: C.blue, at: 'hatalı' }] },
    { k: 'slam', text: 'TRAFİK CEZASI', at: 'trafik', x: 200, y: 520, size: 140, color: C.red },
  ], { sfx: 'impact', shake: true, host: [{ g: 'stop', e: 'saskin' }] }),
  beat('adliyeye bile', [
    { k: 'obj', o: 'building', label: 'ADLİYE', x: 200, y: 300, s: 0.85 },
    { k: 'obj', o: 'mark', at: 'gitmeden', x: 330, y: 420 },
    { k: 'slam', text: 'UYAP · ÜCRETSİZ İPTAL', at: 'UYAP’tan', x: 760, y: 400, size: 100, color: C.green },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }] }),
  beat('Üstelik en başta', [
    { k: 'big', text: '%25 İNDİRİM', at: 'indirim', x: 170, y: 120, size: 180, color: C.hi },
    { k: 'card', title: 'KAYBETSEN', lines: ['Faiz ödemezsin'], at: 'kaybetsen', x: 170, y: 480, w: 760, accent: C.blue },
    { k: 'card', title: 'KAZANIRSAN', lines: ['Ödediğin para geri'], at: 'kazanırsan', x: 990, y: 480, w: 760, accent: C.green },
  ], { sfx: 'riser', host: [{ g: 'explain' }, { at: 'kazanırsan', g: 'celebrate', e: 'mutlu' }] }),
  // ── süre ──
  chapter('İlk hamle', { kicker: 'İlk hamle', title: '15 günlük itiraz süresi ve indirim taktiği', titleAt: '15' }),
  beat('Trafik cezası sana', [
    { k: 'obj', o: 'calendar', month: 'TEBLİĞDEN', day: '15', x: 200, y: 260 },
    { k: 'card', title: 'En akıllı strateji', lines: ['%25 erken ödeme indirimiyle öde', 'Yine 15 gün içinde itiraz et'], at: 'strateji', x: 700, y: 280, w: 980, accent: C.hi },
    { k: 'chips', x: 700, y: 640, items: [{ text: 'KAZANIRSAN: PARA GERİ', color: C.green, at: 'kazanırsan' }, { text: 'KAYBEDERSEN: FAİZ YOK', color: C.blue, at: 'kaybedersen' }] },
  ], { host: [{ g: 'explain' }, { at: 'kazanırsan', g: 'thumbs', e: 'mutlu' }] }),
  // ── gerekçeler ──
  chapter('Hemen ardından', { kicker: 'Hemen ardından', title: 'Mahkemenin iptal ettiği güçlü gerekçeler', titleAt: 'güçlü' }),
  beat('Cezanın yanında', [
    { k: 'card', title: 'FOTOĞRAF / RADAR KAYDI YOK', at: 'fotoğraf', x: 170, y: 220, w: 760, accent: C.red },
    { k: 'card', title: 'UYARI LEVHASI YOK', at: 'levhası', x: 990, y: 220, w: 760, accent: C.red },
    { k: 'card', title: 'PLAKA BAŞKA ARACA AİT', at: 'plaka', x: 170, y: 460, w: 760, accent: C.purple },
    { k: 'card', title: '10 İŞ GÜNÜNDE TEBLİGATA ÇIKMADI', at: '10', x: 990, y: 460, w: 760, accent: C.blue },
    { k: 'slam', text: 'İPTAL ŞANSI YÜKSEK', at: 'iptal şansın', x: 170, y: 760, size: 100, color: C.green },
  ], { host: [{ g: 'explain' }, { at: 'iptal şansın', g: 'thumbs', e: 'mutlu' }] }),
  beat('Çoğu sürücü', [
    { k: 'obj', o: 'person', x: 200, y: 560 },
    { k: 'obj', o: 'bubble', text: '“İtiraz etsem de nasıl olsa iptal olmaz.”', w: 820, x: 200, y: 140 },
    { k: 'obj', o: 'stamp', text: 'HER GÜN İPTAL', color: C.green, at: 'her gün', x: 1060, y: 520, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe' }, { at: 'her gün', g: 'point', e: 'mutlu' }] }),
  beat('Şimdi evraklarını', [
    { k: 'slam', text: 'TEK PDF', x: 200, y: 400, size: 180, color: C.hi, at: 2 },
  ], { sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] }),
  // ── PDF ──
  chapter('Sıradaki hamle', { kicker: 'Sıradaki hamle', title: 'Evraklarını tek PDF dosyasında birleştir', titleAt: 'evraklarını' }),
  beat('İtiraz dilekçeni', [
    { k: 'chips', x: 170, y: 280, items: [{ text: 'DİLEKÇE', color: C.blue, at: 'dilekçeni' }, { text: 'TUTANAK (ÖN-ARKA)', color: C.edv, at: 'tutanağının' }, { text: 'RUHSAT', color: C.purple, at: 'ruhsat' }, { text: 'KİMLİK', color: C.green, at: 'kimlik' }, { text: 'MAKBUZ', color: C.gold, at: 'makbuzun' }, { text: 'LEVHASIZ YOL FOTOĞRAFI', color: C.red, at: 'levhasız' }] },
    { k: 'obj', o: 'doc', title: 'TEK PDF', at: 'tek PDF’te', x: 1200, y: 520, sfx: 'pop' },
  ], { host: [{ g: 'explain' }, { at: 'tek PDF’te', g: 'thumbs', e: 'mutlu' }] }),
  ask('Sana da hiç', { question: 'Hatalı plaka okumasından ya da uyarısız radardan sana da ceza geldi mi?', hintAt: 'aşağıya' }),
  // ── UYAP ──
  chapter('Atlamaman gereken', { kicker: 'Atlamaman gereken detay', title: 'UYAP Vatandaş’tan ücretsiz başvur', titleAt: 'UYAP', tone: 'red' }),
  table('E-imzan veya', {
    brand: 'UYAP Vatandaş', title: 'Dava Açılış İşlemleri', columns: ['Menü', 'Seçim'], widths: [44, 56],
    rows: [
      { cells: ['Dava Açılış İşlemleri', '—'], at: 'Dava' },
      { cells: ['Sulh Ceza Hakimliği', { pill: 'İdari Para Cezasına İtiraz', tone: 'info' }], at: 'İdari' },
    ],
    focus: { row: 1, at: 'tıkla' },
  }),
  form('Cezanın kesildiği', {
    brand: 'UYAP Vatandaş', title: 'İtiraz Başvurusu',
    fields: [
      { label: 'Mahkeme', value: 'Cezanın kesildiği il · Sulh Ceza Hakimliği', at: 'Sulh' },
      { label: 'Ek', value: 'tek-dosya.pdf', at: 'PDF' },
    ],
    save: { label: 'İmzala ve Gönder', at: 'imzala' }, success: 'Gönderildi · harç yok',
  }),
  guides('Çoğu rehber', ['15 gün + %25 indirim', 'İptal gerekçeleri', 'UYAP tek PDF']),
  checklist('15 gün kuralını', {
    title: 'TRAFİK CEZASI İTİRAZ KARTI',
    items: [
      { text: 'Tebliğden itibaren 15 gün', at: '15' },
      { text: '%25 indirimle öde + itiraz et', at: 'kuralını' },
      { text: 'Gerekçe: foto / levha / plaka / tebligat', at: 'belgeleri' },
      { text: 'Tek PDF', at: 'trafik' },
      { text: 'UYAP → Sulh Ceza → gönder', at: 'itiraz kartının' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'E-İMZA YOKSA',
  }),
  midCta('Bu tür acil', { at: 'abone', next: 'E-İMZA YOKSA', Teaser: teaser('E-İMZAN YOK MU?', 'Kazanınca paranı nereden geri çekeceksin?', 'SON AŞAMA') }),
  beat('Peki e-imzan', [
    { k: 'card', title: 'E-İMZA YOKSA?', x: 200, y: 300, w: 640, accent: C.purple },
    { k: 'card', title: 'PARA NEREDEN GERİ?', at: 'parayı', x: 900, y: 300, w: 640, accent: C.green },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Son aşamada', { kicker: 'Son aşamada', title: 'E-imzan yoksa ve kazanırsan iade', titleAt: 'e-imzan' }),
  beat('aynı evraklarla', [
    { k: 'obj', o: 'building', label: 'ÖN BÜRO', x: 200, y: 280 },
    { k: 'slam', text: 'ÜCRETSİZ TESLİM', at: 'ücretsiz', x: 760, y: 260, size: 100, color: C.green },
    { k: 'card', title: 'İptal kararı → Dijital Vergi Dairesi', at: 'Dijital', x: 760, y: 460, w: 960, accent: C.blue },
    { k: 'flow', at: 'IBAN’ına', from: [900, 760], to: [1500, 640], n: 8 },
    { k: 'obj', o: 'bankcard', at: 'IBAN’ına', x: 1300, y: 540, s: 0.5 },
  ], { host: [{ g: 'explain' }, { at: 'IBAN’ına', g: 'celebrate', e: 'mutlu' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: '1–3 AY', lines: ['UYAP başvurusu karara bağlanır (ortalama)'], at: '1', x: 170, y: 330, w: 760, accent: C.blue },
    { k: 'card', title: 'IBAN’A İADE', lines: ['Dijital Vergi Dairesi ödediğin tutarı iade eder'], at: 'Dijital', x: 990, y: 330, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  beat('Haksız trafik cezasını', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'chips', x: 640, y: 340, items: [{ text: 'VERGİ', color: C.edv, at: 'vergi' }, { text: 'DAVA', color: C.purple, at: 'dava' }, { text: 'İCRA', color: C.red, at: 'icra' }] },
    { k: 'slam', text: 'TEBLİGAT GELMEDEN', at: 'tebligat', x: 640, y: 560, size: 90, color: C.hi },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'vergi', g: 'point', e: 'saskin' }] }),
];
