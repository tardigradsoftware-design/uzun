/** VID_015 · Yapay zeka ses klonlama dolandırıcılığı — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
  id: 'VID_015', title: 'Yapay Zeka Ses ve Görüntü Klonlama Dolandırıcılığından Nasıl Korunulur? Aile Güvenlik Rehberi', category: 'Dijital güvenlik / Dolandırıcılık',
  steps: ['Aile parolası', 'Geri arama', 'Ses örneği verme', 'Profilleri kilitle', 'Acil hamle'],
  speed: { hookEnd: 'tek kesin kalkandır', hook: 1.3, body: 1.1 },
  accent: { a: '#7C3AED', b: '#DC2626' },
  teaser: { text: 'Para gönderildiyse ilk 5 dakika', from: 'panik anında', unlock: 'beşinci adım' },
  keywords: { parola: '#86EFAC', 'yapay zeka': '#C4B5FD', klonlama: '#FCA5A5', IBAN: '#FCD34D' },
  thumb: { kicker: 'YAPAY ZEKA', lines: [{ text: 'SESİN' }, { text: 'KOPYALANDI', color: '#F87171' }, { text: 'MI?' }], big: '🎙️', badge: 'AİLE PAROLASI' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Yapay zeka teknolojisiyle', title: 'Ses klonu', type: 'Hook', props: { mode: 'phone',
    beats: [{ text: '3 saniyelik videon yeter', at: 'üç saniyelik', color: '#C4B5FD' }, { text: 'SESİN BİREBİR KOPYALANIYOR', at: 'birebir kopyalayıp', color: '#F87171' }],
    items: [{ icon: 'mic', label: 'Ses örneği alındı', sub: 'sosyal medya', at: 'videondan', color: '#C4B5FD' }, { icon: 'phone', label: '“Anne, kaza yaptım!”', sub: 'Gelen arama', at: 'anneni', color: '#F87171' }, { icon: 'money', label: 'Acil para gönder', sub: 'IBAN: TR•• ••••', at: 'acil para', color: '#F87171' }] } },
  { id: 'S02', from: 'Aileni bu yeni', title: 'Zırh', type: 'Hook', props: { mode: 'stack', riser: false,
    beats: [{ text: 'Aileni zırhla', at: 'aileni bu', color: '#86EFAC' }, { text: '5 net adım', at: 'beş net' }],
    items: [{ icon: 'key', label: 'Parola', at: 'yeni nesil' }, { icon: 'phone', label: 'Geri ara', at: 'tuzağa' }, { icon: 'mic', label: 'Ses verme', at: 'tamamen zırhlayacak' }, { icon: 'lock', label: 'Gizli profil', at: 'beş net' }, { icon: 'alert', label: 'Acil hamle', at: 'eksiksiz' }] } },
  { id: 'S03', from: 'Panik anında', title: 'Protokol', type: 'Hook', props: { mode: 'countdown', riser: false,
    beats: [{ text: 'Panikte mantık kilitlenir', at: 'mantık kilitleniyor', color: '#F87171' }, { text: 'Tek kesin kalkan', at: 'tek kesin' }],
    count: { from: 10, to: 0, at: 'ilk adımda', until: 'aile protokolü', suffix: ' sn' }, reveal: { text: 'AİLE PROTOKOLÜ', at: 'aile protokolü', color: '#86EFAC' } } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Aile içi gizli güvenlik parolası oluştur', icon: 'key' } },
  { id: 'S05', from: 'Eşin, anne-baban', title: 'Parola', type: 'Compare', props: {
    wrong: { title: 'Asla', items: ['WhatsApp grubuna yazma', 'Not uygulamasına kaydetme'], at: 'hiçbir whatsapp' },
    right: { title: 'Doğrusu', items: ['Yüz yüze belirle', 'Sadece aile bilsin: tek parola'], at: 'tek bir gizli' } } },
  { id: 'S06', from: 'Biri seni arayıp', title: 'Parolayı sor', type: 'Sms', props: { title: 'Ses aynı olsa bile parolayı sor',
    messages: [{ from: 'Gelen arama · “Oğlun”', text: 'Kaza yaptım, karakoldayım, hemen şu IBAN’a para at!', at: 'kaza yaptım', scam: true }, { from: 'Sen', text: 'Aile parolamızı söyle.', at: 'bu parolayı' }],
    verdict: { text: 'Söyleyemiyorsa: telefonu saniyesinde kapat', at: 'söyleyemiyorsa' } } },
  { id: 'S07', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Mutlaka geri arama kuralını uygula', icon: 'phone', variant: 'giant' } },
  { id: 'S08', from: 'Dolandırıcılar panik', title: 'Geri ara', type: 'Flow', props: { title: 'Panik kurgusunu boz',
    nodes: [{ icon: 'x', title: 'Aramayı kapat', at: 'aramayı kapat', color: '#DC2626' }, { icon: 'user', title: 'Rehberden kayıtlı numara', sub: 'bizzat sen ara', at: 'rehberinden' }, { icon: 'check', title: 'Durumu doğrula', at: 'doğrula', color: '#16A34A' }] } },
  { id: 'S09', from: 'Telefondaki panik', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Panik ses', items: ['“Sakın kimseyi arama”', '“Hemen bu IBAN’a at”'], at: 'telefondaki panik' },
    right: { title: 'Senin cevabın', items: ['“Aile parolamızı söyle”', '“Seni kendi numarandan arıyorum”'], at: 'tek net' } } },
  { id: 'S10', from: 'Şimdi ses örneği', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Ses örneği toplama tuzağı', at: 'ses örneği', mark: ['tuzağı'] }], icon: 'mic', hits: ['ses örneği'] } },

  { id: 'S11', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'Bilinmeyen aramalarda ses örneği verme', icon: 'mic', color: '#DC2626' } },
  { id: 'S12', from: 'Tanımadığın bir numara', title: 'Sessiz arama', type: 'Warn', props: { big: 'SESSİZ ARAMA', title: '“Alo… evet… onaylıyorum” deme, hattı kapat', body: 'Bu aramalar ses klonlama için kayıt topluyor olabilir.', at: 'ses gelmiyorsa' } },
  { id: 'S13', from: 'Sizi veya ailenizden', title: 'Yorum', type: 'Question', props: { question: 'Ailenden birini polis, savcı veya akraba sesiyle arayan oldu mu?', comment: 'Babamı aradılar, parolayı soramadılar', at: 'sizi veya', commentAt: 'aşağıya' } },

  { id: 'S14', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Sosyal medya ve ses gizliliğini kilitle', icon: 'lock', variant: 'giant' } },
  { id: 'S15', from: 'Aile bireylerinin', title: 'Gizli hesap', type: 'Phone', props: { app: 'Ayarlar · Gizlilik', appColor: '#7C3AED',
    items: [{ title: 'Instagram', sub: 'Gizli Hesap', right: 'AÇIK', tone: 'ok', at: 'instagram' }, { title: 'TikTok', sub: 'Gizli Hesap', right: 'AÇIK', tone: 'ok', at: 'tiktok' }, { title: 'Facebook', sub: 'Gizli Hesap', right: 'AÇIK', tone: 'ok', at: 'facebook' }],
    side: [{ icon: 'user', title: 'Özellikle yaşlı yakınlar', at: 'yaşlı yakınlarının' }, { icon: 'mic', title: 'Ses ve yüz verisi toplanamaz', at: 'ses ve yüz', color: '#16A34A' }] } },
  { id: 'S16', from: 'Çoğu rehber', title: 'Protokol kartı', type: 'Checklist', props: { title: 'Yapay zeka koruma protokolü', at: 'tek kartta',
    items: [{ text: 'Yüz yüze aile parolası', at: 'kritik noktaları' }, { text: 'Kapat → kayıtlı numaradan geri ara', at: 'senin için' }, { text: 'Sessiz aramada konuşma', at: 'aile grubunda' }, { text: 'Hesaplar: Gizli', at: 'ekran görüntüsünü' }] } },
  { id: 'S17', from: 'Haklarını tek tek', title: 'Abone', type: 'Cta', props: { text: 'Haklarını koruyan rehberlerin devamı için', at: 'abone ol' } },
  { id: 'S18', from: 'Peki tüm önlemlere', title: 'Para gittiyse', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'Para gönderildiyse?', at: 'para gönderdiyse', mark: ['gönderildiyse?'] }], big: { text: '5 DK', at: 'ilk 5', color: '#DC2626', sub: 'ilk hamle' }, icon: 'clock' } },

  { id: 'S19', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Tuzağa düşüldüyse acil hamle', icon: 'alert', color: '#DC2626' } },
  { id: 'S20', from: 'Para gönderildiyse', title: 'Acil', type: 'Flow', props: { nodes: [{ icon: 'phone', title: 'Banka dolandırıcılık hattı', sub: 'ilk 5 dakika', at: 'banka dolandırıcılık' }, { icon: 'lock', title: 'Karşı hesaba bloke uyarısı', at: 'bloke' }, { icon: 'gavel', title: 'Aynı gün savcılık', sub: 'suç duyurusu', at: 'savcılığa', color: '#16A34A' }] } },
  { id: 'S21', from: 'Koruma anında', title: '10 saniye', type: 'Statement', props: { lines: [{ text: 'Parolayı bugün belirle', at: 'aile parolanı', mark: ['bugün'] }, { text: 'Klonlama girişimleri boşa düşer', at: 'neredeyse tamamı', size: 54 }], big: { text: '10 SN', at: 'ilk 10', color: '#16A34A', sub: 'içinde biter' }, icon: 'shield' } },
  { id: 'S22', from: 'Aileni yapay zeka', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: 'Ailen parolayla korunuyor', at: 'aileni yapay', mark: ['korunuyor'] }, { text: 'Sırada: tapulu mülküne kilit', at: 'tapulu', size: 54 }], big: { text: '🔒 TAPU', at: 'web tapu', color: '#1D4ED8', sub: '1 dakikada kilit' }, icon: 'home' } },
];
