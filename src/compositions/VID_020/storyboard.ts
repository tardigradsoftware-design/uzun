/** VID_020 · Uçuş rötarı ve iptal tazminatı (SHGM) — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
  id: 'VID_020', title: 'Uçuş Rötarı ve İptal Tazminatı Nasıl Alınır? SHGM Yolcu Hakları Başvuru Rehberi', category: 'Tüketici hakları / Havacılık',
  steps: ['Tazminat tutarı', 'Kanıt + bakım', 'Yazılı başvuru', 'SHGM başvurusu', 'B planı'],
  speed: { hookEnd: 'göstereceğim', hook: 1.3, body: 1.1 },
  accent: { a: '#0284C7', b: '#16A34A' },
  teaser: { text: 'Havayolu reddederse paranı zorla al', from: 'havayolları genellikle', unlock: 'beşinci adım' },
  keywords: { tazminat: '#86EFAC', Euro: '#FCD34D', kupon: '#FCA5A5', SHGM: '#7DD3FC' },
  thumb: { kicker: 'UÇUŞ RÖTARI', lines: [{ text: '600 €' , color: '#FACC15' }, { text: 'TAZMİNAT' }, { text: 'AL' }], big: '✈️', badge: 'SHGM' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Uçağın 3 saatten', title: 'Rötar', type: 'Hook', props: { mode: 'phone',
    beats: [{ text: 'Uçuşun gecikti mi?', at: 'uçağın 3' }, { text: 'Sandviçle YETİNME', at: 'sandviç', color: '#FDE68A' }],
    items: [{ icon: 'plane', label: 'TK•••  RÖTAR +3s 40dk', sub: 'Uçuş bilgisi', at: 'rötar yaptıysa', color: '#FBBF24' }, { icon: 'x', label: 'Sefer iptal edildi', sub: 'Havayolu', at: 'iptal edildiyse', color: '#F87171' }, { icon: 'user', label: 'Uçağa alınmadınız', sub: 'fazla bilet', at: 'uçağa alınmadıysan', color: '#F87171' }] } },
  { id: 'S02', from: 'Sivil Havacılık', title: '600 Euro', type: 'Hook', props: { mode: 'countdown', riser: false,
    beats: [{ text: 'SHGM Yolcu Hakları Yönetmeliği', at: 'yolcu hakları' }, { text: 'NAKİT tazminat', at: 'nakit tazminat', color: '#4ADE80' }],
    count: { from: 100, to: 600, at: '100 euro’dan', until: '600 euro’ya', suffix: ' €' }, reveal: { text: '600 €', at: 'nakit tazminat', color: '#FDE68A', sub: '5 net adım' } } },
  { id: 'S03', from: 'Havayolları genellikle', title: 'Kupon', type: 'Hook', props: { mode: 'split', riser: false,
    beats: [{ text: 'Kuponla geçiştirme taktiği', at: 'geçiştirir', color: '#F87171' }, { text: 'Reddet, NAKİT al', at: 'nasıl reddedip', color: '#4ADE80' }],
    items: [{ icon: 'tag', label: 'Uçuş kuponu', sub: 'Düşük tutar', at: 'uçuş kuponu', color: '#F87171' }, { icon: 'money', label: 'Nakit tazminat', sub: 'Yasal hakkın', at: 'nakit alacağını', color: '#4ADE80' }] } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Hak kazandığın tazminat tutarını bil', icon: 'money' } },
  { id: 'S05', from: 'Şiddetli fırtına', title: 'Tablo', type: 'Chart', props: { title: 'Mesafeye göre nakit tazminat', side: 'Olağanüstü haller (fırtına, hava sahası kapanması) hariç; teknik arıza ve operasyonel gecikme/iptallerde.', at: 'iç hatlarda', unit: ' €',
    bars: [{ label: 'İç hat', value: 100 }, { label: '≤1500 km', value: 250 }, { label: '≤3500 km', value: 400 }, { label: 'Uzun', value: 600, tone: 'ok' }], note: 'Karşılığı TL olarak ödenir' } },
  { id: 'S06', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Havalimanında bakım ve kanıt topla', icon: 'camera', variant: 'giant' } },
  { id: 'S07', from: 'Biniş kartını', title: 'Kanıt', type: 'Cards', props: { title: 'Havalimanında topla',
    cards: [{ icon: 'receipt', title: 'Biniş kartını atma', at: 'biniş kartını' }, { icon: 'camera', title: 'Pano fotoğrafı', sub: 'rötar / iptal saati', at: 'uçuş bilgi' }, { icon: 'doc', title: 'Yazılı gecikme belgesi', sub: 'bankodan', at: 'yazılı belge' }, { icon: 'home', title: 'Ücretsiz yemek / otel', sub: '2 saati aşan gecikmede', at: 'ücretsiz yemek', tone: 'ok' }] } },
  { id: 'S08', from: 'Havalimanı görevlisi', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Görevli', items: ['“Kuponu imzalayıp alın”', '“Nakit verilmiyor”'], at: 'havalimanı görevlisi' },
    right: { title: 'Senin cevabın', items: ['“Kupon kabul etmiyorum”', '“Nakit hakkımı saklı tutuyorum”'], at: 'vereceğin net' } } },
  { id: 'S09', from: 'Şimdi resmi', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Resmî yazılı başvuru', at: 'resmi yazılı', mark: ['yazılı'] }], icon: 'msg', hits: ['resmi yazılı'] } },

  { id: 'S10', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'Havayoluna resmi yazılı başvuru yap', icon: 'doc' } },
  { id: 'S11', from: 'Havayolunun web', title: 'Form', type: 'Form', props: { portal: { name: 'Örnek Havayolları · Tazminat Formu', brand: '#0369A1', url: 'www.ornekhavayollari.com' }, title: 'Tazminat talebi',
    fields: [{ label: 'PNR / bilet no', value: 'ABC123 · 235-••••••••', at: 'pnr' }, { label: 'Talep', value: 'SHY-Yolcu Yönetmeliği gereği nakit tazminat', at: 'nakit tazminat talep' }, { label: 'Ekler', value: 'Biniş kartı + IBAN', at: 'biniş kartın' }],
    submit: { label: 'Gönder', at: 'yükle' }, success: { title: 'Başvuru alındı', sub: 'Takip numarası verildi' } } },
  { id: 'S12', from: 'Havayolu nakit yerine', title: 'Mil değil', type: 'Warn', props: { big: 'MİL DEĞİL', title: 'Mil veya kupon teklifini kabul etmek zorunda değilsin', body: 'Açıkça nakit ödeme iste.', at: 'mil veya', tone: 'warn' } },
  { id: 'S13', from: 'Senin de uçağın', title: 'Yorum', type: 'Question', props: { question: 'Senin de rötarda sadece sandviçle geçiştirildiğin oldu mu?', comment: '4 saat rötarda 250 € aldım!', at: 'senin de', commentAt: 'aşağıya' } },

  { id: 'S14', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: '30 günde cevap yoksa SHGM’ye başvur', icon: 'plane', variant: 'giant' } },
  { id: 'S15', from: 'e-Devlet arama', title: 'SHGM', type: 'Search', props: { portal: 'edevlet', query: 'Sivil Havacılık Genel Müdürlüğü Yolcu Hakları Başvurusu', type: 'sivil havacılık', typeEnd: 'yaz', resultsAt: 'uygulamaya git', click: 'butonuna bas', results: [{ title: 'Yolcu Hakları Başvurusu', org: 'Sivil Havacılık Genel Müdürlüğü' }] } },
  { id: 'S16', from: 'Havayolundan aldığın', title: 'Şikayet', type: 'Form', props: { portal: 'shgm', breadcrumb: 'SHGM  ›  Yolcu Hakları Başvurusu', title: 'Yeni şikayet',
    fields: [{ label: 'Takip numarası', value: 'HY-2026-••••', at: 'takip numarası' }, { label: 'Ekler', value: 'Biniş kartı + ret cevabı', at: 'ret cevabını' }], submit: { label: 'Şikayet aç', at: 'ücretsiz şikayet' }, success: { title: 'Şikayet alındı', sub: 'Ücretsiz' } } },
  { id: 'S17', from: 'Çoğu rehber', title: 'Özet kart', type: 'Checklist', props: { title: 'Uçuş tazminatı özet kartı', at: 'tek kartta',
    items: [{ text: '100 · 250 · 400 · 600 € (mesafeye göre)', at: 'kritik noktaları' }, { text: 'Biniş kartı + pano fotoğrafı + yazılı belge', at: 'senin için' }, { text: 'Havayoluna yazılı nakit talebi', at: 'mesafeye göre' }, { text: '30 gün → SHGM başvurusu', at: 'ekran görüntüsünü' }] } },
  { id: 'S18', from: 'Haklarını tek tek', title: 'Abone', type: 'Cta', props: { text: 'Haklarını koruyan rehberlerin devamı için', at: 'abone ol' } },
  { id: 'S19', from: 'Peki havayolu 30', title: 'Reddederse', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'Havayolu reddederse?', at: 'reddederse', mark: ['reddederse?'] }, { text: 'İki resmi kurumla zorla al', at: 'iki resmi', size: 56 }], icon: 'gavel', hits: ['iki resmi'] } },

  { id: 'S20', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'B planı: SHGM raporu + hakem heyeti', icon: 'gavel' } },
  { id: 'S21', from: 'SHGM incelemesi', title: 'Hakem', type: 'Flow', props: { nodes: [{ icon: 'search', title: 'SHGM incelemesi', at: 'shgm incelemesi' }, { icon: 'doc', title: 'Haklılık raporu', at: 'haklılık raporuyla' }, { icon: 'gavel', title: 'Tüketici Hakem Heyeti', sub: 'e-Devlet', at: 'tüketici hakem' }, { icon: 'money', title: 'Kesin tahsil', at: 'kesin olarak', color: '#16A34A' }] } },
  { id: 'S22', from: 'Süreç takvimi', title: 'Takvim', type: 'Bank', props: { title: 'Ortalama 2–4 ayda hesabında', label: 'Uçuş tazminatı (temsilî)', amount: 12600, at: 'nakit hesabına',
    side: [{ icon: 'clock', title: 'Havayolu cevap süresi: 30 gün', at: 'yasal cevap' }, { icon: 'gavel', title: 'SHGM + hakem heyeti', sub: '2–4 ay', at: 'shgm ve' }] } },
  { id: 'S23', from: 'Uçuş rötarı ve', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: '600 €’ya kadar hakkını biliyorsun', at: 'uçuş rötarı', mark: ['biliyorsun'], size: 60 }, { text: 'Sırada: 14 gün koşulsuz iade', at: '14 günlük', size: 54 }], big: { text: '14 GÜN', at: 'koşulsuz iadedir', color: '#9333EA', sub: 'kutu açılsa bile' }, icon: 'cart' } },
];
