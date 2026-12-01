/** VID_020 · Uçuş rötarı ve iptal tazminatı (SHGM) — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta, search } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_020',
  title: 'Uçuş Rötarı ve İptal Tazminatı Nasıl Alınır? SHGM Yolcu Hakları Başvuru Rehberi',
  category: 'Seyahat · Yolcu hakları',
  speed: { hookEnd: 'yoluna geçelim', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'UÇUŞ RÖTARI', lines: [{ text: '600 €’YA KADAR' }, { text: 'NAKİT TAZMİNAT', tone: 'gold' }, { text: 'KUPONU REDDET', tone: 'red' }], badge: 'SHGM', coins: true },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Uçağın 3 saatten', [
    { k: 'big', text: '3+ SAAT', x: 200, y: 260, size: 240, color: C.red },
    { k: 'obj', o: 'stamp', text: 'İPTAL', at: 'iptal', x: 1100, y: 380, rot: -8, sfx: 'stamp' },
  ], { sfx: 'impact', shake: true, host: [{ g: 'facepalm', e: 'uzgun' }] }),
  beat('havayolu da', [
    { k: 'card', title: 'SANDVİÇ', lines: ['+ düşük tutarlı uçuş kuponu'], x: 200, y: 320, w: 640, accent: '#8A93AD' },
    { k: 'slam', text: 'GEÇİŞTİRME', at: 'geçiştiriyor', x: 900, y: 400, size: 130, color: C.red },
  ], { host: [{ g: 'shrug', e: 'suphe' }] }),
  beat('Sivil Havacılık', [
    { k: 'obj', o: 'doc', title: 'SHY-YOLCU YÖNETMELİĞİ', x: 200, y: 300 },
    { k: 'big', text: '100 € → 600 €', at: '100', x: 700, y: 300, size: 160, color: C.hi },
    { k: 'slam', text: 'NAKİT TAZMİNAT', at: 'nakit', x: 700, y: 560, size: 110, color: C.green },
  ], { sfx: 'cash', host: [{ g: 'celebrate', e: 'mutlu' }] }),
  beat('kupon tuzağını', [
    { k: 'card', title: 'KUPON', x: 200, y: 340, w: 480, accent: '#8A93AD' },
    { k: 'obj', o: 'mark', at: 'reddedip', x: 320, y: 420 },
    { k: 'flow', at: 'nakit', from: [800, 600], to: [1400, 500], n: 8 },
    { k: 'obj', o: 'bankcard', at: 'nakit', x: 1240, y: 380, s: 0.6 },
  ], { sfx: 'riser', host: [{ g: 'thumbs', e: 'goz-kirp' }] }),
  // ── tutarlar ──
  chapter('Öncelikle', { kicker: 'Öncelikle', title: 'Hak kazandığın tazminat tutarını bil', titleAt: 'tazminat' }),
  beat('Şiddetli fırtına', [
    { k: 'card', title: 'HARİÇ: OLAĞANÜSTÜ HAL', lines: ['Fırtına · hava sahası kapanması'], x: 170, y: 120, w: 820, accent: '#8A93AD' },
    { k: 'card', title: 'İÇ HATLAR', lines: ['100 €'], at: 'iç hatlarda', x: 170, y: 420, w: 380, accent: C.blue },
    { k: 'card', title: '≤1500 KM', lines: ['250 €'], at: '1500', x: 580, y: 420, w: 380, accent: C.purple },
    { k: 'card', title: '≤3500 KM', lines: ['400 €'], at: '3500', x: 990, y: 420, w: 380, accent: C.edv },
    { k: 'card', title: 'DAHA UZUN', lines: ['600 €'], at: 'daha uzun', x: 1400, y: 420, w: 380, accent: C.green },
    { k: 'slam', text: 'TL NAKİT', at: 'TL', x: 170, y: 760, size: 110, color: C.hi },
  ], { host: [{ g: 'explain' }] }),
  // ── kanıt ──
  chapter('Bunun yanında', { kicker: 'Bunun yanında', title: 'Havalimanında ücretsiz bakım ve kanıt topla', titleAt: 'havalimanında' }),
  beat('Biniş kartını', [
    { k: 'obj', o: 'doc', title: 'BİNİŞ KARTI', x: 170, y: 260 },
    { k: 'obj', o: 'phone', head: 'Kamera', text: 'Uçuş panosu · rötar saati', at: 'panosundaki', x: 620, y: 160, s: 0.8 },
    { k: 'obj', o: 'doc', title: 'GECİKME NEDENİ (YAZILI)', at: 'yazılı', x: 1120, y: 260 },
  ], { host: [{ g: 'point' }] }),
  beat('Ayrıca 2 saati', [
    { k: 'card', title: '2+ SAAT', lines: ['Ücretsiz yemek-içecek'], at: '2', x: 170, y: 320, w: 760, accent: C.green },
    { k: 'card', title: 'ERTESİ GÜNE SARKARSA', lines: ['Ücretsiz otel + transfer'], at: 'ertesi', x: 990, y: 320, w: 760, accent: C.blue },
    { k: 'slam', text: 'YASAL HAKKIN', at: 'yasal', x: 170, y: 680, size: 120, color: C.hi },
  ], { host: [{ g: 'explain' }, { at: 'yasal', g: 'thumbs', e: 'mutlu' }] }),
  beat('Havalimanı görevlisi', [
    { k: 'obj', o: 'person', color: '#5E6A94', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“Tazminat yerine şu kuponu imzalayıp al, nakit verilmiyor.”', w: 900, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['Kupon kabul etmiyorum, SHY-Yolcu Yönetmeliği gereği nakit tazminat hakkımı saklı tutuyorum, gecikme yazımı verin.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'verin', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  // ── başvuru ──
  chapter('Gelelim asıl', { kicker: 'Gelelim asıl kısma', title: 'Havayoluna resmi yazılı başvuru yap', titleAt: 'havayoluna' }),
  form('Havayolunun web', {
    brand: 'Havayolu sitesi', title: 'Tazminat Formu',
    fields: [
      { label: 'PNR / bilet no', value: 'ABC••• / •••-••••••••', at: 'PNR' },
      { label: 'Talep', value: 'SHY-Yolcu gereği nakit tazminat', at: 'nakit' },
      { label: 'Ekler', value: 'Biniş kartı + IBAN', at: 'biniş' },
    ],
    save: { label: 'Gönder', at: 'yükle' }, success: 'Başvuru alındı',
  }),
  beat('Havayolu nakit yerine', [
    { k: 'card', title: 'MİL / KUPON TEKLİFİ', x: 200, y: 320, w: 680, accent: '#8A93AD' },
    { k: 'obj', o: 'stamp', text: 'KABUL ZORUNLU DEĞİL', at: 'zorunda', x: 220, y: 520, rot: -6, sfx: 'stamp' },
    { k: 'slam', text: 'NAKİT İSTE', at: 'açıkça', x: 1000, y: 400, size: 140, color: C.green },
  ], { host: [{ g: 'stop', e: 'ciddi' }, { at: 'açıkça', g: 'point', e: 'mutlu' }] }),
  ask('Senin de uçağın', { question: 'Uçağın rötar yapıp sadece bir sandviçle geçiştirildiğin oldu mu?', hintAt: 'aşağıya' }),
  // ── SHGM ──
  chapter('Bir diğer önemli', { kicker: 'Bir diğer önemli nokta', title: '30 günde cevap yoksa SHGM’ye başvur', titleAt: '30', tone: 'red' }),
  search('e-Devlet arama', { query: 'Sivil Havacılık Genel Müdürlüğü Yolcu Hakları Başvurusu', type: 'Sivil', typeEnd: 'yaz', result: { title: 'Yolcu Hakları Başvurusu', org: 'Sivil Havacılık Genel Müdürlüğü' }, click: 'Uygulamaya' }),
  beat('Havayolundan aldığın', [
    { k: 'chips', x: 200, y: 320, items: [{ text: 'TAKİP NO', color: C.blue, at: 'takip' }, { text: 'BİNİŞ KARTI', color: C.purple, at: 'biniş' }, { text: 'RET CEVABI', color: C.red, at: 'ret' }] },
    { k: 'obj', o: 'stamp', text: 'ÜCRETSİZ ŞİKAYET', color: C.green, at: 'ücretsiz', x: 220, y: 520, rot: -6, sfx: 'stamp' },
  ], { host: [{ g: 'explain' }, { at: 'ücretsiz', g: 'thumbs', e: 'mutlu' }] }),
  guides('Çoğu rehber', ['Mesafeye göre € tablosu', 'Kanıtlar', 'SHGM başvurusu']),
  checklist('Mesafeye göre', {
    title: 'UÇUŞ TAZMİNAT KARTI',
    items: [
      { text: 'İç hat 100 € · ≤1500 km 250 €', at: 'Mesafeye' },
      { text: '≤3500 km 400 € · uzun 600 €', at: 'Euro' },
      { text: 'Biniş kartı + pano fotoğrafı', at: 'tazminat' },
      { text: 'Kupon değil nakit', at: 'unutmamak' },
      { text: '30 gün → SHGM', at: 'özet' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'B PLANI',
  }),
  midCta('Haklarını tek tek', { at: 'abone', next: 'B PLANI', Teaser: teaser('HAVAYOLU REDDERSE?', 'Hangi iki resmi kurumdan paranı alacaksın?', 'B PLANI') }),
  beat('Peki havayolu 30', [
    { k: 'chips', x: 200, y: 360, items: [{ text: 'SHGM', color: C.blue }, { text: '+ ?', color: C.purple, at: 'iki' }] },
    { k: 'slam', text: 'ZORLA ALACAKSIN', at: 'zorla', x: 200, y: 560, size: 120, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Son olarak', { kicker: 'Son olarak', title: 'B planı', titleAt: 'B' }),
  beat('SHGM incelemesi', [
    { k: 'obj', o: 'doc', title: 'HAKLILIK RAPORU', x: 200, y: 280 },
    { k: 'obj', o: 'building', label: 'HAKEM HEYETİ', color: '#6B3FD1', at: 'Tüketici', x: 700, y: 280 },
    { k: 'flow', at: 'kesin', from: [1000, 500], to: [1500, 640], n: 8 },
    { k: 'slam', text: 'KESİN TAHSİL', at: 'kesin', x: 1180, y: 300, size: 100, color: C.green },
  ], { host: [{ g: 'explain' }, { at: 'kesin', g: 'celebrate', e: 'mutlu' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: '30 GÜN', lines: ['Havayolunun yasal cevap süresi'], at: '30', x: 170, y: 330, w: 760, accent: C.blue },
    { k: 'card', title: '2–4 AY', lines: ['SHGM + hakem heyeti: 600 €’ya kadar TL nakit (ortalama)'], at: '2', x: 990, y: 330, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  beat('Uçuş rötarı ve iptalinde', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'big', text: '14 GÜN', at: '14', x: 700, y: 320, size: 200, color: C.hi },
    { k: 'slam', text: 'KOŞULSUZ İADE', at: 'koşulsuz', x: 700, y: 600, size: 110, color: C.green },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'koşulsuz', g: 'point', e: 'saskin' }] }),
];
