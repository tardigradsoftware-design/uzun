/** VID_009 · Yasal kira artışı ve kiracı hakları — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, form, midCta } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_009',
  title: 'Yasal Kira Artış Oranı Nasıl Hesaplanır? Ev Sahibi Yüksek Zam İsterse Kiracı Ne Yapmalı?',
  category: 'Kira hukuku · Kiracı hakları',
  speed: { hookEnd: 'baştan bozalım', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'KİRACI', lines: [{ text: '2 KAT ZAM?' }, { text: 'YASAL TAVAN', tone: 'gold' }, { text: 'TAHLİYE TUZAĞI', tone: 'red' }], badge: 'TBK 344' },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Kira yenileme', [
    { k: 'obj', o: 'house', x: 760, y: 300, s: 0.9 },
    { k: 'obj', o: 'calendar', month: 'YENİLEME', day: '!', x: 200, y: 280, s: 0.8 },
  ], { sfx: 'impact', host: [{ g: 'point', e: 'normal' }] }),
  beat('ev sahibin çevredeki', [
    { k: 'chips', x: 200, y: 300, items: [{ text: 'İLAN', color: '#8A93AD' }, { text: 'İLAN', color: '#8A93AD', at: 3 }, { text: 'İLAN', color: '#8A93AD', at: 6 }] },
    { k: 'big', text: '2 KAT ZAM', at: 'iki', x: 200, y: 460, size: 220, color: C.red },
  ], { shake: true, sfx: 'impact', host: [{ g: 'facepalm', e: 'uzgun' }] }),
  beat('Türk Borçlar Kanunu', [
    { k: 'obj', o: 'doc', title: 'TBK MADDE 344', x: 260, y: 300 },
    { k: 'slam', text: 'SINIRLAR NET', at: 'sınırları', x: 760, y: 380, size: 140, color: C.green },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }] }),
  beat('ama bazı ev', [
    { k: 'obj', o: 'bankcard', x: 260, y: 360, s: 0.8 },
    { k: 'obj', o: 'stamp', text: 'HESAP KAPALI', at: 'kapatıyor', x: 280, y: 420, rot: -8, sfx: 'stamp' },
    { k: 'slam', text: 'TAHLİYE TUZAĞI', at: 'tahliye', x: 900, y: 420, size: 120, color: C.red },
  ], { sfx: 'riser', host: [{ g: 'stop', e: 'ciddi' }] }),
  // ── tavan ──
  chapter('Başlangıçta', { kicker: 'Başlangıçta', title: 'Kesin yasal tavanı doğru yerden hesapla', titleAt: 'kesin' }),
  beat('Sözleşme yenileme', [
    { k: 'obj', o: 'building', label: 'TÜİK', x: 200, y: 300 },
    { k: 'big', text: '12 AYLIK TÜFE ORT.', at: '12', x: 760, y: 300, size: 110, color: C.hi },
    { k: 'card', title: 'Sözleşmede yüksek oran yazsa bile', lines: ['Konut kirasında yasal tavan budur'], at: 'sabit', x: 760, y: 480, w: 940, accent: C.blue },
    { k: 'obj', o: 'stamp', text: 'ÜSTÜ YOK', at: 'tek kuruş', x: 1200, y: 760, rot: -6, sfx: 'stamp' },
  ], { host: [{ g: 'explain' }, { at: 'tek kuruş', g: 'stop', e: 'ciddi' }] }),
  // ── 5 yıl ──
  chapter('Devamında', { kicker: 'Devamında', title: '5 yıl dolmadan tahliye ve tespit davası açılamaz', titleAt: 'beş' }),
  beat('Aynı evde', [
    { k: 'big', text: '5. YIL', x: 200, y: 260, size: 240, color: C.hi },
    { k: 'card', title: 'Emsal kira tespit davası açılamaz', at: 'emsal', x: 820, y: 280, w: 900, accent: C.blue },
    { k: 'card', title: 'Yasal zammı ödüyorsan tahliye edilemezsin', at: 'tahliye', x: 820, y: 520, w: 900, accent: C.green },
  ], { host: [{ g: 'explain' }, { at: 'asla', g: 'thumbs', e: 'mutlu' }] }),
  beat('Ev sahibin sana', [
    { k: 'obj', o: 'person', color: '#5E6A94', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“Çevrede kiralar iki katına çıktı, ya bu rakamı öde ya çık.”', w: 900, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['Türk Borçlar Kanunu kapsamındaki yasal TÜFE tavanını gününde banka hesabına yatırıyorum.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'yatırıyorum', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  beat('Şimdi mahkemede', [
    { k: 'obj', o: 'shield', x: 300, y: 300 },
    { k: 'slam', text: 'EFT AÇIKLAMASI', x: 700, y: 400, size: 140, color: C.hi, at: 2 },
  ], { sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] }),
  // ── EFT ──
  chapter('Bundan sonra', { kicker: 'Bundan sonra', title: 'Kirayı zamanında ve açıklamalı yatır', titleAt: 'zamanında' }),
  beat('Ev sahibi telefonda', [
    { k: 'card', title: 'Eski kira × yasal TÜFE oranı', lines: ['= yeni net tutar'], at: 'çarpıp', x: 200, y: 300, w: 860, accent: C.blue },
    { k: 'obj', o: 'calendar', month: 'TAM GÜNÜNDE', day: '✓', at: 'gününde', x: 1180, y: 260, s: 0.9 },
  ], { host: [{ g: 'explain' }] }),
  form('EFT veya FAST', {
    brand: 'Mobil Şube', title: 'EFT / FAST',
    fields: [
      { label: 'Alıcı', value: 'Ev sahibi · TR•• •••• ••••', at: 'EFT' },
      { label: 'Açıklama', value: '2026 Kasım · yasal 12 aylık TÜFE artışlı kira bedeli', at: '2026' },
    ],
    save: { label: 'Gönder', at: 'bedeli' }, success: 'Gönderildi',
  }),
  ask('Senin ev sahibin', { question: 'Ev sahibin de yasal TÜFE sınırının üstünde zam dayattı mı?', hintAt: 'aşağıya' }),
  // ── B planı ──
  chapter('Unutmaman gereken', { kicker: 'Unutmaman gereken nokta', title: 'Ev sahibi hesabı kapatırsa B planı', titleAt: 'hesabı', tone: 'red' }),
  beat('Ev sahibi seni temerrüde', [
    { k: 'obj', o: 'stamp', text: 'HESAP KAPALI', x: 200, y: 280, rot: -6, sfx: 'stamp' },
    { k: 'slam', text: 'ÖDEMEDEN BEKLEME', at: 'asla', x: 760, y: 280, size: 110, color: C.red },
    { k: 'card', title: 'PTT: Konutta Ödemeli gönder', at: 'PTT', x: 200, y: 520, w: 760, accent: C.gold },
    { k: 'card', title: 'Sulh Hukuk: Tevdi Mahalli tayini', lines: ['Para mahkeme hesabına'], at: 'Sulh', x: 1000, y: 520, w: 760, accent: C.purple },
  ], { host: [{ g: 'stop', e: 'ciddi' }, { at: 'Sulh', g: 'point' }] }),
  guides('Çoğu rehber', ['Yasal TÜFE tavanı', 'Açıklamalı EFT', 'PTT / Tevdi Mahalli']),
  checklist('Yasal kira ödemesi', {
    title: 'KİRACI KORUMA KARTI',
    items: [
      { text: 'Tavan: 12 aylık TÜFE ortalaması', at: 'Yasal' },
      { text: '5 yıl dolmadan tespit/tahliye yok', at: 'ödemesi' },
      { text: 'Tam gününde açıklamalı EFT', at: 'PTT' },
      { text: 'Hesap kapanırsa PTT / Tevdi Mahalli', at: 'B planını' },
      { text: 'Konuşmalar yazılı', at: 'kiracı' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'YAZILI KURAL',
  }),
  midCta('Bu tür acil', { at: 'abone', next: 'YAZILI KURAL', Teaser: teaser('TAM ZIRH', 'İletişimde hangi kurala uymalısın?', 'KURAL') }),
  beat('Süreci hukuken', [
    { k: 'obj', o: 'shield', x: 260, y: 300 },
    { k: 'slam', text: 'HANGİ KURAL?', at: 'kurala', x: 700, y: 420, size: 140, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Kapanışta', { kicker: 'Kapanışta', title: 'Yazılı iletişim kuralı', titleAt: 'yazılı' }),
  beat('Ev sahibiyle zam', [
    { k: 'obj', o: 'phone', head: 'Mesajlar', text: 'Yasal TÜFE oranında ödeyeceğim.', x: 260, y: 160, s: 0.85 },
    { k: 'obj', o: 'stamp', text: 'BELGE ALTINDA', color: C.green, at: 'belge', x: 900, y: 420, rot: -6, sfx: 'stamp' },
  ], { host: [{ g: 'point' }, { at: 'belge', g: 'thumbs', e: 'mutlu' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: 'HER AY GÜNÜNDE', lines: ['Yasal TÜFE artışlı kira + doğru açıklama'], at: 'her ay', x: 170, y: 330, w: 760, accent: C.blue },
    { k: 'card', title: '5 YIL DOLMADAN', lines: ['Zam ya da tahliye davası sonuç vermez'], at: '5', x: 990, y: 330, w: 760, accent: C.green },
  ], { host: [{ g: 'explain' }] }),
  beat('Kira artışında', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'card', title: 'İNTERNET / TELEFON ABONELİĞİ', lines: ['Taahhüt bitmeden cezasız kapatma'], at: 'internet', x: 640, y: 340, w: 980, accent: C.blue },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'internet', g: 'point', e: 'saskin' }] }),
];
