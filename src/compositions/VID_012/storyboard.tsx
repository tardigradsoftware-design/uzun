/** VID_012 · Market raf/kasa fiyat farkı hakları — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_012',
  title: 'Market Raf ve Kasa Fiyat Farkı Hakları Nelerdir? Etiket Şikayeti ve Para İadesi Rehberi',
  category: 'Tüketici · Fiyat etiketi',
  speed: { hookEnd: 'hemen bakalım', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'MARKET', lines: [{ text: 'RAFTA UCUZ' }, { text: 'KASADA PAHALI?', tone: 'red' }, { text: 'DÜŞÜK FİYAT', tone: 'gold' }], badge: 'MADDE 54', coins: true },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Market rafında', [
    { k: 'card', title: 'RAF ETİKETİ', lines: ['49,90 TL (temsilî)'], x: 200, y: 300, w: 560, accent: C.green },
    { k: 'card', title: 'KASA', lines: ['64,90 TL (temsilî)'], at: 'kasada', x: 900, y: 300, w: 560, accent: C.red },
    { k: 'slam', text: 'FARK!', at: 'pahalı', x: 900, y: 640, size: 160, color: C.red },
  ], { sfx: 'impact', shake: true, host: [{ g: 'stop', e: 'saskin' }] }),
  beat('kasiyer de', [
    { k: 'obj', o: 'bubble', text: '“Etiket eski kalmış, sistem ne diyorsa o.”', w: 820, x: 200, y: 180 },
    { k: 'obj', o: 'stamp', text: 'YANLIŞ', at: 'sistem', x: 1100, y: 480, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe' }] }),
  beat('6502 sayılı', [
    { k: 'obj', o: 'doc', title: '6502 · MADDE 54', x: 260, y: 300 },
    { k: 'slam', text: 'DÜŞÜK FİYAT GEÇERLİ', at: 'düşük', x: 760, y: 380, size: 110, color: C.green },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }] }),
  beat('Kasada direnirlerse', [
    { k: 'flow', at: 'farkı', from: [600, 600], to: [1200, 500], n: 8 },
    { k: 'slam', text: 'FARKI GERİ AL', at: 'farkı', x: 170, y: 160, size: 120, color: C.green },
    { k: 'slam', text: 'MAĞAZAYA CEZA', at: 'ceza', x: 170, y: 760, size: 120, color: C.red },
  ], { sfx: 'riser', host: [{ g: 'celebrate', e: 'mutlu' }] }),
  // ── foto ──
  chapter('İlk aşamada', { kicker: 'İlk aşamada', title: 'Raftan ayrılmadan kanıt fotoğrafı çek', titleAt: 'kanıt' }),
  beat('Farkı gördüğün', [
    { k: 'obj', o: 'phone', head: 'Kamera', text: 'Ürün · gramaj · barkod · fiyat', x: 260, y: 160, s: 0.85 },
    { k: 'chips', x: 760, y: 340, items: [{ text: 'ÜRÜN ADI', color: C.blue, at: 'adı' }, { text: 'GRAMAJ', color: C.purple, at: 'gramajı' }, { text: 'BARKOD', color: C.edv, at: 'barkod' }, { text: 'DÜŞÜK FİYAT', color: C.green, at: 'düşük' }] },
    { k: 'slam', text: 'AYNI KAREDE', at: 'aynı karede', x: 760, y: 560, size: 120, color: C.hi },
  ], { host: [{ g: 'point' }, { at: 'aynı karede', g: 'thumbs', e: 'mutlu' }] }),
  // ── fiş ──
  chapter('Ardından', { kicker: 'Ardından', title: 'Sorumluya kanunu hatırlat, fişi al', titleAt: 'mağaza' }),
  beat('Mağaza müdürüne', [
    { k: 'card', title: 'Etiket ≠ kasa ise düşük fiyat uygulanır', lines: ['Sakin şekilde söyle'], x: 200, y: 280, w: 960, accent: C.blue },
    { k: 'obj', o: 'doc', title: 'KASA FİŞİ', at: 'kasa fişini', x: 1260, y: 260 },
    { k: 'card', title: 'Barkod ↔ fiş eşleşmesi en güçlü kanıt', at: 'barkodun', x: 200, y: 560, w: 960, accent: C.green },
  ], { host: [{ g: 'explain' }, { at: 'kesinlikle', g: 'stop', e: 'ciddi' }] }),
  beat('Kasiyer veya mağaza', [
    { k: 'obj', o: 'person', color: '#5E6A94', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“Raf etiketi eski kalmış, sistemdeki fiyattan geçmek zorundayız.”', w: 900, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['Fiyat Etiketi Yönetmeliği gereği tüketici lehine olan düşük raf fiyatını uygulamak zorundasınız, faturamı kesin.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'kesin', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  beat('Şimdi ceza bildirimine', [
    { k: 'slam', text: 'CEZA BİLDİRİMİ', x: 200, y: 400, size: 150, color: C.red, at: 2 },
  ], { sfx: 'swish', host: [{ g: 'slam', e: 'ciddi' }] }),
  // ── HFA ──
  chapter('Hemen peşinden', { kicker: 'Hemen peşinden', title: 'HFA Mobil ya da e-Devlet şikayeti aç', titleAt: 'HFA' }),
  search('Telefonuna Haksız', { query: 'Haksız Fiyat Artışı Şikayet Bildirimi', type: 'Haksız', typeEnd: 'ekranını', result: { title: 'Haksız Fiyat Artışı Şikayet Bildirimi', org: 'Ticaret Bakanlığı' } }),
  form('Şikayet türü', {
    title: 'Şikayet Bildirimi',
    fields: [
      { label: 'Şikayet türü', value: 'Etiket ve Kasa Fiyat Farkı', at: 'Etiket' },
      { label: 'Market şube adı ve adresi', value: 'Örnek Market · ••• Şubesi', at: 'şube' },
      { label: 'Ekler', value: 'Raf fotoğrafı + kasa fişi', at: 'fotoğrafı' },
    ],
    save: { label: 'Gönder', at: 'gönder' }, success: 'Bildirim alındı',
  }),
  beat('Ticaret müdürlüğü', [
    { k: 'obj', o: 'building', label: 'TİCARET MÜD.', x: 200, y: 300 },
    { k: 'obj', o: 'stamp', text: 'İDARİ PARA CEZASI', at: 'idari', x: 760, y: 420, rot: -6, sfx: 'stamp' },
  ], { host: [{ g: 'slam', e: 'ciddi' }] }),
  ask('Senin de başına', { question: 'Markette rafta ucuz görünüp kasada pahalı çıkan ürün senin de başına geldi mi?', hintAt: 'aşağıya' }),
  // ── fark iadesi ──
  chapter('Kritik kontrol', { kicker: 'Kritik kontrol', title: 'Fazla ödediğin farkı geri al', titleAt: 'farkı', tone: 'red' }),
  beat('Sadece ceza kestirmekle', [
    { k: 'chips', x: 200, y: 300, items: [{ text: 'FİŞ', color: C.edv, at: 'fiş' }, { text: 'ETİKET FOTOĞRAFI', color: C.purple, at: 'etiket fotoğrafını' }] },
    { k: 'card', title: 'e-Devlet · Tüketici Hakem Heyetlerine Başvuru', at: 'Tüketici', x: 200, y: 460, w: 1100, accent: C.blue },
    { k: 'slam', text: 'ÜCRETSİZ BEDEL İADESİ', at: 'ücretsiz', x: 200, y: 720, size: 100, color: C.green },
  ], { host: [{ g: 'explain' }, { at: 'ücretsiz', g: 'thumbs', e: 'mutlu' }] }),
  guides('Çoğu rehber', ['Aynı karede fotoğraf', 'Fişi atma', 'HFA + hakem heyeti']),
  checklist('Kasa başında', {
    title: 'ETİKET HAKLARI KARTI',
    items: [
      { text: 'Rafı fotoğrafla (fiyat + barkod)', at: 'Kasa' },
      { text: 'Madde 54: düşük fiyat geçerli', at: 'adımları' },
      { text: 'Kasa fişini sakla', at: 'unutmamak' },
      { text: 'HFA Mobil / e-Devlet şikayet', at: 'etiket' },
      { text: 'Fark için hakem heyeti', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'GRAMAJ OYUNU',
  }),
  midCta('Yarın karşına', { at: 'abone', next: 'GRAMAJ OYUNU', Teaser: teaser('GİZLİ ZAM', 'Reyonlardaki gramaj oyununu nasıl yakalarsın?', 'GRAMAJ') }),
  beat('Peki fiyat farkı', [
    { k: 'card', title: '500 g → 450 g', lines: ['Fiyat aynı (temsilî)'], x: 200, y: 300, w: 640, accent: C.red },
    { k: 'slam', text: 'NASIL YAKALARSIN?', at: 'yakalarsın', x: 900, y: 420, size: 100, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Ve son olarak', { kicker: 'Ve son olarak', title: 'Gramaj ve gizli zam kontrolü', titleAt: 'gramaj' }),
  beat('Etikette birim', [
    { k: 'card', title: 'BİRİM FİYAT ZORUNLU', lines: ['Kilo / litre fiyatı etikette yazmalı'], x: 200, y: 300, w: 900, accent: C.blue },
    { k: 'card', title: 'Gizleyen reyonu aynı ekrandan bildir', at: 'gizleyen', x: 200, y: 560, w: 900, accent: C.red },
  ], { host: [{ g: 'point' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: 'AYNI HAFTA DENETİM', lines: ['Her aykırı etikete ayrı idari ceza'], at: 'aynı hafta', x: 170, y: 330, w: 760, accent: C.red },
    { k: 'card', title: 'FARK İADESİ', lines: ['Hakem heyetinden kesin'], at: 'fark iaden', x: 990, y: 330, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  beat('Market kasasında', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'obj', o: 'stamp', text: 'KULLANICI HATASI?', at: 'kullanıcı', x: 700, y: 360, rot: -6, sfx: 'stamp' },
    { k: 'slam', text: 'TAMİR PARASI?', at: 'tamir', x: 700, y: 600, size: 110, color: C.hi },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'kullanıcı', g: 'point', e: 'saskin' }] }),
];
