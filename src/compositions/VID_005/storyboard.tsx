/** VID_005 · İnternet/hat cayma bedeli ödemeden fesih — her çekim seslendirmedeki ifadeyle başlar. */
import { C } from '../../tempo/art';
import { beat, guides, teaser } from '../../tempo/beat';
import type { Shot, TempoMeta } from '../../tempo/engine';
import { ask, chapter, checklist, midCta, search, table } from '../../tempo/kits';

export const META: TempoMeta = {
  id: 'VID_005',
  title: 'İnternet Cayma Bedeli Ödemeden İptal Nasıl Edilir? e-Devlet Abonelik Fesih Rehberi',
  category: 'Tüketici · Abonelik',
  speed: { hookEnd: 'cihaz faturası kesiliyor', hook: 1.3, body: 1.1 },
  thumb: { kicker: 'İNTERNET / HAT', lines: [{ text: 'CAYMA BEDELİ' }, { text: 'ÖDEME', tone: 'red' }, { text: 'e-DEVLET FESİH', tone: 'gold' }], badge: '24 SAAT' },
  endAt: 'Ekrandaki videoda',
};

export const SHOTS: Shot[] = [
  // ── giriş ──
  beat('İnternetini veya', [
    { k: 'obj', o: 'phone', head: 'Operatör', text: 'Abonelik iptali', x: 760, y: 160, s: 0.85 },
    { k: 'slam', text: 'İPTAL ETMEK İSTEDİN', x: 170, y: 100, size: 110 },
  ], { sfx: 'impact', host: [{ g: 'point', e: 'normal' }] }),
  beat('önüne binlerce', [
    { k: 'obj', o: 'doc', title: 'CAYMA BEDELİ', tint: '#FDE2E4', x: 760, y: 300, rot: -4 },
    { k: 'slam', text: 'BİNLERCE LİRA', x: 170, y: 100, size: 140, color: C.red },
    { k: 'obj', o: 'stamp', text: 'DUR', at: 'dur', x: 1240, y: 520, rot: -8, sfx: 'stamp' },
  ], { shake: true, sfx: 'impact', host: [{ g: 'stop', e: 'ciddi' }] }),
  beat('6502 sayılı', [
    { k: 'obj', o: 'doc', title: '6502 TÜKETİCİ KANUNU', x: 260, y: 300 },
    { k: 'slam', text: 'CEZASIZ ÇIKIŞ', at: 'cezasız', x: 760, y: 300, size: 130, color: C.green },
    { k: 'obj', o: 'mark', at: 'tartışmadan', x: 1300, y: 560 },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }] }),
  beat('ama modem', [
    { k: 'card', title: 'MODEM', lines: ['Teslim tuzağı'], x: 260, y: 320, w: 520, accent: C.red },
    { k: 'obj', o: 'doc', title: 'CİHAZ FATURASI', tint: '#FDE2E4', at: 'cihaz', x: 900, y: 300, rot: 5, sfx: 'stamp' },
    { k: 'slam', text: 'AYLAR SONRA', at: 'aylar', x: 170, y: 110, size: 120, color: C.red },
  ], { sfx: 'riser', host: [{ g: 'facepalm', e: 'uzgun' }] }),
  // ── üç gerekçe ──
  chapter('İlk nokta', { kicker: 'İlk nokta', title: 'Cezasız çıkış hakkı veren üç yasal gerekçe', titleAt: 'cezasız' }),
  beat('Taahhüt sözleşmen', [
    { k: 'slam', text: '3 GEREKÇE', x: 170, y: 90, size: 130, color: C.hi },
    { k: 'card', title: '12 AYDAN UZUN', lines: ['Taahhüt sözleşmesi'], at: '12', x: 170, y: 330, w: 520, accent: C.blue },
    { k: 'card', title: 'ALTYAPI YOK', lines: ['Yeni adreste'], at: 'altyapısının', x: 720, y: 330, w: 520, accent: C.purple },
    { k: 'card', title: 'HİZMET AYIBI', lines: ['Vaat edilen hız yok, sürekli kopma'], at: 'hızını', x: 1270, y: 330, w: 520, accent: C.red },
    { k: 'slam', text: 'TEK KURUŞ ÖDEMEDEN', at: 'tek kuruş', x: 170, y: 760, size: 100, color: C.green },
  ], { host: [{ g: 'explain' }, { at: 'tek kuruş', g: 'thumbs', e: 'mutlu' }] }),
  // ── kanıt dosyası ──
  chapter('İkinci nokta', { kicker: 'İkinci nokta', title: 'Reddedilemez kanıt dosyanı hazırla', titleAt: 'reddedilemez' }),
  beat('Sözlü şikayetler', [
    { k: 'obj', o: 'phone', head: 'Çağrı merkezi', x: 300, y: 160, s: 0.85 },
    { k: 'obj', o: 'stamp', text: 'GEÇERSİZ', at: 'geçersizdir', x: 760, y: 440, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'stop', e: 'ciddi' }] }),
  beat('Taşınıyorsan', [
    { k: 'obj', o: 'doc', title: 'YERLEŞİM YERİ BELGESİ', at: 'Yerleşim', x: 200, y: 300, sfx: 'pop' },
    { k: 'card', title: 'Yeni adreste altyapı yok', lines: ['Operatör sorgu ekranının görüntüsü'], at: 'altyapı', x: 640, y: 360, w: 760, accent: C.purple },
  ], { host: [{ g: 'point' }] }),
  beat('Hız veya kopma', [
    { k: 'chips', x: 170, y: 300, items: [{ text: '1. HIZ TESTİ', color: C.blue, at: 'üç kez' }, { text: '2. HIZ TESTİ', color: C.blue, at: 'hız testi' }, { text: '3. HIZ TESTİ', color: C.blue, at: 'tarihli' }] },
    { k: 'card', title: 'Arıza takip numaraları', lines: ['Hepsi tek klasörde'], at: 'arıza', x: 170, y: 480, w: 760, accent: C.edv },
    { k: 'obj', o: 'doc', title: 'KANIT KLASÖRÜ', at: 'klasörde', x: 1100, y: 330, sfx: 'pop' },
  ], { host: [{ g: 'explain' }, { at: 'klasörde', g: 'thumbs', e: 'mutlu' }] }),
  beat('Müşteri temsilcisi', [
    { k: 'obj', o: 'person', color: '#5E6A94', x: 120, y: 90, s: 0.9 },
    { k: 'obj', o: 'bubble', text: '“Taahhüdün bitmedi, cayma bedeli çıkmadan iptal edemeyiz.”', w: 900, x: 330, y: 90, at: 2 },
    { k: 'card', title: 'SENİN NET CEVABIN', lines: ['Hizmet ayıplı olduğu için e-Devlet üzerinden fesih hakkımı kullanıyorum, görüşmeyi kayıt altında tutun.'], at: 'net cevap', x: 260, y: 460, w: 1240, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'NET CEVAP', color: C.green, at: 'tutun', x: 1180, y: 400, rot: -8, sfx: 'stamp' },
  ], { host: [{ g: 'shrug', e: 'suphe', place: 'cornerL', flip: false }, { at: 'net cevap', g: 'point', e: 'ciddi', place: 'corner' }] }),
  beat('Şimdi çağrı merkezini', [
    { k: 'obj', o: 'phone', head: 'Çağrı merkezi', x: 240, y: 160, s: 0.8 },
    { k: 'obj', o: 'mark', at: 'aşan', x: 360, y: 440 },
    { k: 'slam', text: 'e-DEVLET YOLU', at: 'e-Devlet', x: 760, y: 420, size: 130, color: C.hi },
  ], { sfx: 'swish', host: [{ g: 'point', e: 'mutlu' }] }),
  // ── e-Devlet fesih ──
  chapter('Üçüncü nokta', { kicker: 'Üçüncü nokta', title: 'Aramadan e-Devlet’ten resmi fesih başlat', titleAt: 'müşteri' }),
  search('e-Devlet’e gir', { query: 'Abonelik Fesih Başvurusu', type: 'Abonelik', typeEnd: 'yaz', result: { title: 'Abonelik Fesih Başvurusu', org: 'Bilgi Teknolojileri ve İletişim Kurumu (BTK)', at: 'BTK' }, click: 'aç' }),
  table('Listeden internet', {
    title: 'Aboneliklerim', columns: ['Operatör', 'Hizmet', 'Abone No', 'İşlem'], widths: [26, 22, 26, 26],
    rows: [{ cells: ['Örnek Operatör', 'İnternet', '••••••', { pill: 'Fesih Başvurusu Yap', tone: 'danger' }], at: 'operatörünü' }],
    focus: { row: 0, at: 'Fesih' }, slam: { text: 'GEREKÇENİ SEÇ → ONAYLA', at: 'gerekçeni' },
  }),
  beat('Bu işlem resmi', [
    { k: 'obj', o: 'stamp', text: 'RESMİ BİLDİRİM', color: C.green, x: 200, y: 300, rot: -6, sfx: 'stamp' },
    { k: 'big', text: '24 SAAT', at: '24', x: 200, y: 520, size: 220, color: C.hi },
    { k: 'card', title: 'Ücretlendirme durur, iptal başlar', at: 'ücretlendirmeyi', x: 1000, y: 560, w: 760, accent: C.green },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }] }),
  ask('Senin internet', { question: 'Operatörün iptal etmek istediğinde senden de yüksek cayma bedeli istedi mi?', hintAt: 'aşağıya' }),
  // ── modem ──
  chapter('Dördüncü nokta', { kicker: 'Dördüncü nokta', title: 'Modem iadesi tuzağını engelle', titleAt: 'modem', tone: 'red' }),
  beat('Kiralık modem', [
    { k: 'card', title: 'MODEM / TV KUTUSU', lines: ['Fesih sonrası süre içinde yetkili bayiye'], x: 170, y: 300, w: 760, accent: C.blue },
    { k: 'obj', o: 'doc', title: 'ISLAK İMZALI TESLİM FİŞİ', at: 'ıslak', x: 1060, y: 280, sfx: 'pop' },
    { k: 'card', title: 'Seri numarası yazmalı', at: 'seri', x: 170, y: 560, w: 760, accent: C.green },
    { k: 'obj', o: 'stamp', text: 'YOKSA FATURA', at: 'yoksa', x: 1060, y: 760, rot: -6, sfx: 'stamp' },
  ], { host: [{ g: 'explain' }, { at: 'yoksa', g: 'stop', e: 'ciddi' }] }),
  guides('Çoğu rehber', ['3 yasal gerekçe', 'Kanıt klasörü', 'e-Devlet fesih + teslim fişi']),
  checklist('Fesih adımlarını', {
    title: 'CAYMA BEDELİ KONTROL KARTI',
    items: [
      { text: 'Gerekçen: taahhüt / altyapı / ayıp', at: 'Fesih' },
      { text: 'Kanıt: belge, hız testleri, arıza no', at: 'adımlarını' },
      { text: 'e-Devlet: Abonelik Fesih Başvurusu', at: '24' },
      { text: '24 saat: ücretlendirme durur', at: 'kuralını' },
      { text: 'Modem teslim fişi', at: 'kontrol' },
    ],
    shotAt: 'ekran görüntüsünü', next: 'B PLANI',
  }),
  midCta('Haklarını tek tek', { at: 'abone', next: 'B PLANI', Teaser: teaser('FATURADA CEZA?', 'Fesihten sonra cayma bedeli yansırsa?', 'B PLANI') }),
  beat('Peki resmi fesih', [
    { k: 'obj', o: 'doc', title: 'SON FATURA', tint: '#FDE2E4', x: 260, y: 300 },
    { k: 'obj', o: 'stamp', text: 'CAYMA BEDELİ', at: 'cayma', x: 300, y: 520, rot: -8, sfx: 'stamp' },
    { k: 'slam', text: 'NASIL SİLDİRİRSİN?', at: 'sildireceksin', x: 760, y: 420, size: 110, color: C.hi },
  ], { host: [{ g: 'think', e: 'suphe' }] }),
  chapter('Son nokta', { kicker: 'Son nokta', title: 'Son faturaya yine de yansırsa: B planı', titleAt: 'son faturaya' }),
  search('Fatura PDF’ini', { query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'Tüketici', typeEnd: 'ekranından', result: { title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı', at: 'vergi' } }),
  beat('haksız cayma bedelinin', [
    { k: 'obj', o: 'doc', title: 'CAYMA BEDELİ', tint: '#FDE2E4', x: 260, y: 300, rot: -4 },
    { k: 'obj', o: 'stamp', text: 'İPTAL', color: C.green, at: 'iptalini', x: 320, y: 480, rot: -8, sfx: 'stamp' },
    { k: 'slam', text: 'ÜCRETSİZ', at: 'ücretsiz', x: 760, y: 320, size: 130, color: C.green },
    { k: 'slam', text: 'CEZA SİLİNİR', at: 'silinir', x: 760, y: 520, size: 120, color: C.hi },
  ], { host: [{ g: 'celebrate', e: 'mutlu' }] }),
  beat('Süreç takvimi', [
    { k: 'slam', text: 'SÜREÇ TAKVİMİ', x: 170, y: 100, size: 120, color: C.hi },
    { k: 'card', title: '24 SAAT', lines: ['e-Devlet fesih onayından itibaren ücretlendirme durur'], at: '24', x: 170, y: 330, w: 760, accent: C.green },
    { k: 'card', title: 'SIFIR CEZA', lines: ['Cihaz iadesi tamamlanınca dosya kapanır'], at: 'cihaz', x: 990, y: 330, w: 760, accent: C.blue },
  ], { host: [{ g: 'explain' }, { at: 'sıfır', g: 'thumbs', e: 'mutlu' }] }),
  beat('İnternet operatörünün', [
    { k: 'obj', o: 'shield', x: 240, y: 300 },
    { k: 'card', title: 'KREDİ HAYAT SİGORTASI', lines: ['Zorunluymuş gibi kesilen binlerce lira'], at: 'bankaların', x: 640, y: 340, w: 900, accent: C.edv },
    { k: 'slam', text: 'AYNI NETLİKLE GERİ AL', at: 'aynı', x: 640, y: 640, size: 90, color: C.hi },
  ], { host: [{ g: 'thumbs', e: 'mutlu' }, { at: 'bankaların', g: 'point', e: 'saskin' }] }),
];
