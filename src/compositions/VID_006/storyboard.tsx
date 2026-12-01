/** VID_006 · Kredi kartı aidatı iadesi (geriye dönük 10 yıl) — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_006',
  title: 'Kredi Kartı Aidatı Nasıl Geri Alınır? 10 Yıla Kadar Geriye Dönük e-Devlet İade Rehberi',
  category: 'Bankacılık · Kart aidatı',
  speed: { hookEnd: 'geri isteyebilirsin', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'KREDİ KARTI', lines: [{ text: 'AİDATI' }, { text: 'GERİ AL', tone: 'gold' }, { text: '10 YIL GERİYE', tone: 'red' }], badge: 'NAKİT İADE', coins: true },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Bankanın her yıl', [
    { k: 'obj', o: 'bankcard', x: 700, y: 360, s: 0.9 },
    { k: 'slam', text: 'YILLIK AİDAT', x: 170, y: 100, size: 140, color: C.red },
    { k: 'flow', at: 6, from: [1000, 560], to: [1700, 300], n: 8, arc: 160 },
  ], { sfx: 'impact', shake: true, host: [{ g: 'stop', e: 'saskin' }] }),
  beat('puan teklifleriyle', [
    { k: 'card', title: '+ PUAN', lines: ['“Aidat yerine puan verelim”'], x: 260, y: 320, w: 640, accent: C.gold },
    { k: 'obj', o: 'mark', at: 'bırakma', x: 1000, y: 380 },
    { k: 'slam', text: 'İÇERİDE BIRAKMA', at: 'bırakma', x: 760, y: 120, size: 110, color: C.red },
  ], { host: [{ g: 'shrug', e: 'suphe' }] }),
  beat('Yasal itiraz', [
    { k: 'obj', o: 'doc', title: 'YASAL İTİRAZ', x: 260, y: 300 },
    { k: 'slam', text: 'SADECE BU YIL DEĞİL', at: 'yalnızca', x: 760, y: 240, size: 100 },
    { k: 'big', text: '10 YIL', at: '10', x: 760, y: 430, size: 280, color: C.hi },
    { k: 'flow', at: 'nakit', from: [1200, 700], to: [600, 820], n: 8, arc: 160 },
  ], { sfx: 'cash', host: [{ g: 'celebrate', e: 'mutlu' }] }),
  // ── belge ──
  chapter('İlk aşamada', { kicker: 'İlk aşamada', title: 'Kesintiyi belgele', titleAt: 'kesintiyi' }),
  beat('Mobil bankacılık', [
    { k: 'obj', o: 'phone', head: 'Mobil Şube', text: 'Kartlarım ve Ekstrelerim', x: 260, y: 160, s: 0.85, at: 0 },
    { k: 'obj', o: 'doc', title: 'DÖNEM EKSTRESİ (PDF)', at: 'PDF', x: 900, y: 300, sfx: 'pop' },
    { k: 'card', title: 'Yıllık üyelik ücreti kesilen ay', at: 'yıllık', x: 860, y: 760, w: 760, accent: C.red },
  ], { host: [{ g: 'point' }] }),
  // ── yazılı talep ──
  chapter('Ardından', { kicker: 'Ardından', title: 'Bankaya yazılı nakit iade talebi aç', titleAt: 'bankaya' }),
  beat('Telefonla aramak', [
    { k: 'obj', o: 'phone', head: 'Arama', x: 240, y: 160, s: 0.8 },
    { k: 'obj', o: 'mark', at: 'yerine', x: 360, y: 440 },
    { k: 'card', title: 'İletişim / Destek Formu', lines: ['Yazılı kayıt aç'], at: 'İletişim', x: 760, y: 360, w: 760, accent: C.blue },
  ], { host: [{ g: 'stop' }, { at: 'İletişim', g: 'point', e: 'mutlu' }] }),
  form('Metne 6502', {
    brand: 'Mobil Şube', title: 'Destek Formu',
    fields: [
      { label: 'Dayanak', value: '6502 sayılı kanun kapsamında', at: '6502' },
      { label: 'Durum', value: 'Eşdeğer aidatsız kart sunulmadı', at: 'aidatsız' },
      { label: 'Talep', value: 'Aidatın nakit olarak karta iadesi (puan değil)', at: 'nakit' },
    ],
    save: { label: 'Gönder', at: 'yaz.' }, success: 'Kayıt açıldı',
  }),
  beat('Banka reddederse', [
    { k: 'obj', o: 'stamp', text: 'RET / PUAN', at: 0, x: 240, y: 320, rot: -6, sfx: 'stamp' },
    { k: 'card', title: 'Yazılı yanıtın ekran görüntüsünü kaydet', at: 'ekran', x: 760, y: 360, w: 860, accent: C.blue },
  ], { host: [{ g: 'explain' }] }),
  beat('Banka temsilcisi', [
    { k: 'obj', o: 'person', color: '#5E6A94', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“Nakit iade edemeyiz ama yarısını puan olarak verelim.”', w: 900, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['Puan veya harcama sözü kabul etmiyorum, kesilen tutarın tamamını nakit olarak ekstreme iade edin.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'iade edin', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  beat('Şimdi ücretsiz', [
    { k: 'obj', o: 'building', label: 'HAKEM HEYETİ', color: '#6B3FD1', x: 1000, y: 300 },
    { k: 'slam', text: 'ÜCRETSİZ', x: 170, y: 420, size: 160, color: C.green, at: 2 },
  ], { sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] }),
  // ── hakem heyeti ──
  chapter('Hemen peşinden', { kicker: 'Hemen peşinden', title: 'e-Devlet’ten Tüketici Hakem Heyeti’ne gir', titleAt: 'e-Devlet' }),
  search('e-Devlet arama', { query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'Tüketici', typeEnd: 'yaz', result: { title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı', at: 'Uygulamaya' }, click: 'bas' }),
  form('Tüketici Başvuruları', {
    title: 'Yeni Başvuru', open: { label: 'Yeni Başvuru', at: 'Yeni' },
    fields: [
      { label: 'Şikayet edilen firma (vergi no)', value: 'Örnek Bank A.Ş. · ••••••••••', at: 'vergi' },
      { label: 'Uyuşmazlık / talep türü', value: 'Finansal Hizmetler · Bedel İadesi', at: 'Finansal' },
      { label: 'Tutar', value: 'Kesilen aidat (temsilî)', at: 'tutar' },
    ],
    save: { label: 'Devam', at: 'miktarını' }, success: 'Bilgiler kaydedildi',
  }),
  ask('Senin bankan', { question: 'Bankan da aidat iadesi isteyince puan verip kapatmaya çalıştı mı?', hintAt: 'aşağıya' }),
  // ── açıklama ──
  chapter('Kritik kontrol', { kicker: 'Kritik kontrol', title: 'Açıklama metnini yaz, belgeleri yükle', titleAt: 'açıklama', tone: 'red' }),
  beat('Açıklama alanına', [
    { k: 'card', title: 'Açıklama', lines: ['Kesinti tarihi', 'Kartın son dört hanesi (••••)', 'Bankanın iadeyi reddettiği', 'Haksız aidatın iadesi'], x: 170, y: 220, w: 900, accent: C.blue, at: 0 },
    { k: 'chips', x: 1140, y: 300, items: [{ text: 'EKSTRE PDF', color: C.edv, at: 'Ekstre' }, { text: 'RET GÖRÜNTÜSÜ', color: C.purple, at: 'ret' }] },
    { k: 'obj', o: 'stamp', text: 'ONAYLA', color: C.green, at: 'onayla', x: 1160, y: 560, rot: -6, sfx: 'stamp' },
  ], { host: [{ g: 'explain' }, { at: 'onayla', g: 'thumbs', e: 'mutlu' }] }),
  guides('Çoğu rehber', ['Ekstre PDF', 'Yazılı nakit talebi', 'Hakem heyeti alanları']),
  checklist('Başvuru alanlarını', {
    title: 'KART AİDATI İADE KARTI',
    items: [
      { text: 'Ekstreyi PDF indir', at: 'Başvuru' },
      { text: 'Bankaya yazılı nakit talebi', at: 'alanlarını' },
      { text: 'Hakem heyeti: Finansal Hizmetler', at: 'karıştırmamak' },
      { text: 'Talep: Bedel İadesi', at: 'kart aidatı' },
      { text: 'Ekstre + ret görüntüsü yükle', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: '10 YIL GERİYE',
  }),
  midCta('Hak kaybı', { at: 'abone', next: '10 YIL GERİYE', Teaser: teaser('SADECE BU YIL MI?', 'Geçmiş yılların aidatları ne olacak?', '10 YIL') }),
  beat('Sadece son yılla', [
    { k: 'chips', x: 200, y: 360, items: [{ text: '2016', color: '#8A93AD' }, { text: '2018', color: '#8A93AD' }, { text: '2020', color: '#8A93AD' }, { text: '2022', color: '#8A93AD' }, { text: '2024', color: C.edv }] },
    { k: 'slam', text: 'TEK HAMLEDE?', at: 'tek hamlede', x: 200, y: 560, size: 130, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Ve son olarak', { kicker: 'Ve son olarak', title: 'Geçmiş 10 yıllık aidatlarını unutma', titleAt: 'geçmiş' }),
  beat('Sadece bu yıl', [
    { k: 'big', text: '10 YIL', x: 170, y: 220, size: 280, color: C.hi },
    { k: 'card', title: 'Tüm ekstreleri bankadan iste', at: 'ekstrelerini', x: 900, y: 260, w: 820, accent: C.blue },
    { k: 'card', title: 'Tek başvuru · ücretsiz nakit iade kararı', at: 'tek başvuruda', x: 900, y: 520, w: 820, accent: C.green },
  ], { host: [{ g: 'explain' }, { at: 'tek başvuruda', g: 'celebrate', e: 'mutlu' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: '7–15 İŞ GÜNÜ', lines: ['Banka yazılı talebe genellikle döner'], at: '7', x: 170, y: 330, w: 760, accent: C.blue },
    { k: 'card', title: '2–4 AY', lines: ['Hakem heyeti: kesin nakit iade kararı (ortalama)'], at: 'hakem', x: 990, y: 330, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  beat('Kredi kartı aidatını', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'chips', x: 640, y: 340, items: [{ text: 'İHTİYAÇ', color: C.blue, at: 'ihtiyaç' }, { text: 'TAŞIT', color: C.purple, at: 'taşıt' }, { text: 'KONUT', color: C.green, at: 'konut' }] },
    { k: 'slam', text: 'HAYAT SİGORTASI İADEN', at: 'hayat', x: 640, y: 560, size: 90, color: C.hi },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'hayat', g: 'point', e: 'saskin' }] }),
];
