/** VID_015 · Yapay zekâ ses/görüntü klonlama dolandırıcılığına karşı aile protokolü — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, midCta } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_015',
  title: 'Yapay Zeka Ses ve Görüntü Klonlama Dolandırıcılığından Nasıl Korunulur? Aile Güvenlik Rehberi',
  category: 'Dijital güvenlik · Aile',
  speed: { hookEnd: 'hemen kuralım', hook: 1.3, body: 1.15 },
  thumb: { kicker: 'YAPAY ZEKA', lines: [{ text: 'SESİN' }, { text: 'KOPYALANDI', tone: 'red' }, { text: 'AİLE PAROLASI', tone: 'gold' }], badge: '10 SANİYE' },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('Sosyal medyadaki', [
    { k: 'obj', o: 'phone', head: 'Video', text: 'Video · 0:03', x: 760, y: 160, s: 0.85 },
    { k: 'big', text: '3 SN', at: 'üç', x: 200, y: 300, size: 260, color: C.hi },
  ], { sfx: 'impact', host: [{ g: 'point', e: 'saskin' }] }),
  beat('sesini yapay zekayla', [
    { k: 'obj', o: 'person', x: 260, y: 360 },
    { k: 'obj', o: 'person', color: C.red, badge: 'KOPYA', at: 'kopyalayıp', x: 900, y: 360 },
    { k: 'slam', text: 'BİREBİR KOPYA', at: 'birebir', x: 170, y: 100, size: 120, color: C.red },
  ], { shake: true, sfx: 'impact', host: [{ g: 'stop', e: 'saskin' }] }),
  beat('anneni veya', [
    { k: 'obj', o: 'phone', head: 'Gelen arama', text: '“Anne, acil para lazım!”', x: 260, y: 160, s: 0.85 },
    { k: 'slam', text: 'ACİL PARA', at: 'acil', x: 760, y: 300, size: 150, color: C.red },
    { k: 'slam', text: 'HIZLA ARTIYOR', at: 'hızla', x: 760, y: 520, size: 100 },
  ], { host: [{ g: 'facepalm', e: 'uzgun' }] }),
  beat('Panik anında', [
    { k: 'obj', o: 'lock', x: 300, y: 340 },
    { k: 'slam', text: 'MANTIK KİLİTLENİYOR', at: 'mantık', x: 640, y: 300, size: 100, color: C.red },
    { k: 'big', text: '10 SN PROTOKOL', at: '10', x: 640, y: 520, size: 140, color: C.green },
  ], { sfx: 'riser', host: [{ g: 'thumbs', e: 'goz-kirp' }] }),
  // ── parola ──
  chapter('Başlangıçta', { kicker: 'Başlangıçta', title: 'Aile içi gizli güvenlik parolası oluştur', titleAt: 'aile' }),
  beat('Eşin, anne-baban', [
    { k: 'chips', x: 200, y: 280, items: [{ text: 'EŞ', color: C.blue }, { text: 'ANNE-BABA', color: C.purple, at: 'anne-baban' }, { text: 'ÇOCUKLAR', color: C.green, at: 'çocuklarınla' }] },
    { k: 'card', title: 'Sadece yüz yüze belirlenir', at: 'yüz', x: 200, y: 440, w: 760, accent: C.green },
    { k: 'card', title: 'WhatsApp’ta / notta YAZILMAZ', at: 'WhatsApp', x: 1000, y: 440, w: 760, accent: C.red },
  ], { host: [{ g: 'explain' }] }),
  beat('Biri seni arayıp', [
    { k: 'obj', o: 'bubble', text: '“Kaza yaptım, karakoldayım, hemen şu IBAN’a para at!”', w: 900, x: 200, y: 120 },
    { k: 'slam', text: 'PAROLAYI SOR', at: 'parolayı sor', x: 200, y: 480, size: 140, color: C.hi },
    { k: 'obj', o: 'stamp', text: 'KAPAT', at: 'kapat', x: 1100, y: 640, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'stop', e: 'ciddi' }, { at: 'kapat', g: 'slam', e: 'ciddi' }] }),
  // ── geri arama ──
  chapter('Devamında', { kicker: 'Devamında', title: 'Mutlaka geri arama kuralını uygula', titleAt: 'geri' }),
  beat('Dolandırıcılar panik', [
    { k: 'card', title: 'Panik + ağlama sesi', lines: ['Mantığı kilitlemek için'], x: 200, y: 280, w: 760, accent: C.red },
    { k: 'obj', o: 'phone', head: 'Rehber', text: 'Yakının · kendi numarası', at: 'rehberinden', x: 1100, y: 160, s: 0.8 },
    { k: 'slam', text: 'SEN GERİ ARA', at: 'bizzat', x: 200, y: 600, size: 130, color: C.green },
  ], { host: [{ g: 'explain' }, { at: 'bizzat', g: 'point', e: 'ciddi' }] }),
  beat('Telefondaki panik', [
    { k: 'obj', o: 'person', color: C.red, badge: 'KOPYA SES', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“Sakın kimseyi arama, çok acil, hemen bu IBAN’a para at!”', w: 900, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['Aile parolamızı söyle, yoksa telefonu kapatıp seni kendi numarandan geri arıyorum.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'arıyorum', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  beat('Şimdi ses örneği', [
    { k: 'slam', text: 'SES ÖRNEĞİ TUZAĞI', x: 200, y: 400, size: 130, color: C.red, at: 2 },
  ], { sfx: 'swish', host: [{ g: 'stop', e: 'ciddi' }] }),
  // ── ses örneği ──
  chapter('Bundan sonra', { kicker: 'Bundan sonra', title: 'Bilinmeyen aramalarda ses örneği verme', titleAt: 'ses' }),
  beat('Tanımadığın bir numara', [
    { k: 'obj', o: 'phone', head: 'Bilinmeyen numara', text: '… (sessizlik)', x: 240, y: 160, s: 0.85 },
    { k: 'chips', x: 760, y: 300, at: 'alo', items: [{ text: '“ALO”', color: C.red }, { text: '“EVET”', color: C.red, at: 'evet' }, { text: '“ONAYLIYORUM”', color: C.red, at: 'onaylıyorum' }] },
    { k: 'obj', o: 'stamp', text: 'HATTI KAPAT', at: 'hattı', x: 760, y: 480, rot: -6, sfx: 'stamp' },
    { k: 'card', title: 'Ses klonlama için kayıt topluyor olabilir', at: 'klonlama', x: 760, y: 700, w: 960, accent: C.red },
  ], { host: [{ g: 'stop', e: 'ciddi' }] }),
  ask('Sizi veya ailenizden', { question: 'Ailenden birini polis, savcı ya da akraba sesiyle arayıp acil para isteyen oldu mu?', hintAt: 'aşağıya' }),
  // ── gizlilik ──
  chapter('Unutmaman gereken', { kicker: 'Unutmaman gereken nokta', title: 'Sosyal medya profillerini ve ses gizliliğini kilitle', titleAt: 'sosyal', tone: 'red' }),
  beat('Aile bireylerinin', [
    { k: 'chips', x: 200, y: 300, items: [{ text: 'INSTAGRAM', color: C.purple, at: 'Instagram' }, { text: 'TIKTOK', color: C.ink, at: 'TikTok' }, { text: 'FACEBOOK', color: C.blue, at: 'Facebook' }] },
    { k: 'obj', o: 'lock', at: 'Gizli', x: 300, y: 480 },
    { k: 'slam', text: 'GİZLİ HESAP', at: 'Gizli', x: 640, y: 520, size: 140, color: C.green },
  ], { host: [{ g: 'explain' }, { at: 'Gizli', g: 'thumbs', e: 'mutlu' }] }),
  guides('Çoğu rehber', ['Aile parolası', 'Geri arama kuralı', 'Gizli hesap']),
  checklist('Aile grubunda', {
    title: 'YAPAY ZEKA KORUMA PROTOKOLÜ',
    items: [
      { text: 'Yüz yüze aile parolası', at: 'Aile' },
      { text: 'Parolayı sor, yoksa kapat', at: 'grubunda' },
      { text: 'Kendi numarasından geri ara', at: 'paylaşmak' },
      { text: 'Bilinmeyene "evet" deme', at: 'yapay' },
      { text: 'Profilleri gizliye al', at: 'protokolünün' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'İLK 5 DAKİKA',
  }),
  midCta('Haklarını tek tek', { at: 'abone', next: 'İLK 5 DAKİKA', Teaser: teaser('PARA GÖNDERİLDİYSE?', 'İlk 5 dakikada ne yapacaksın?', 'ACİL HAMLE') }),
  beat('Peki tüm önlemlere', [
    { k: 'big', text: '5 DK', at: '5', x: 200, y: 300, size: 260, color: C.red },
    { k: 'slam', text: 'NE YAPACAKSIN?', at: 'ne yapacaksın', x: 760, y: 420, size: 120, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Kapanışta', { kicker: 'Kapanışta', title: 'Biri tuzağa düştüyse acil hamle', titleAt: 'tuzağa' }),
  beat('Para gönderildiyse', [
    { k: 'obj', o: 'phone', head: 'Banka', text: 'Dolandırıcılık hattı', x: 240, y: 160, s: 0.85 },
    { k: 'obj', o: 'stamp', text: 'BLOKE UYARISI', at: 'bloke', x: 760, y: 320, rot: -6, sfx: 'stamp' },
    { k: 'obj', o: 'building', label: 'SAVCILIK', at: 'savcılığa', x: 1200, y: 300, s: 0.85 },
  ], { host: [{ g: 'stop', e: 'ciddi' }, { at: 'savcılığa', g: 'slam', e: 'ciddi' }] }),
  beat('Koruma anında', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'big', text: 'İLK 10 SN', at: '10', x: 640, y: 320, size: 200, color: C.green },
    { k: 'slam', text: 'BOŞA DÜŞER', at: 'boşa', x: 640, y: 600, size: 120, color: C.hi },
  ], { host: [{ g: 'celebrate', e: 'mutlu' }] }),
  beat('Aileni yapay zeka', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'obj', o: 'doc', title: 'TAPU', at: 'tapulu', x: 760, y: 300 },
    { k: 'slam', text: 'KİMLİK SIZDIYSA', at: 'sızdırılan', x: 1060, y: 520, size: 80, color: C.red },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'tapulu', g: 'point', e: 'saskin' }] }),
];
