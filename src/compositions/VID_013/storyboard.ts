/** VID_013 · İnternet alışverişi 14 gün cayma / iade reddine itiraz — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

const THH = { name: 'Tüketici Hakem Heyeti Başvuru', brand: '#B45309', url: 'www.turkiye.gov.tr' };
export const META: Meta = {
  id: 'VID_013', title: 'İnternet Alışverişinde İade Reddine İtiraz Nasıl Yapılır? 14 Gün Cayma Hakkı Rehberi', category: 'Tüketici hakları / e-ticaret',
  steps: ['İstisnalar', 'Resmi iade talebi', 'Kanıt topla', 'Hakem heyeti', 'Karar ve icra'],
  speed: { hookEnd: 'zorlanabilirsin', hook: 1.3, body: 1.1 },
  accent: { a: '#9333EA', b: '#16A34A' },
  teaser: { text: 'Karara rağmen ödemezse?', from: 'ancak satıcıların', unlock: 'beşinci adım' },
  keywords: { '14 gün': '#FCD34D', cayma: '#D8B4FE', iade: '#86EFAC', hijyen: '#FCA5A5' },
  thumb: { kicker: 'İNTERNETTEN ALDIN', lines: [{ text: 'KUTUSU' }, { text: 'AÇILDI', color: '#F87171' }, { text: 'DİYE RED?' }], big: '14', bigColor: '#FACC15', badge: 'GÜN CAYMA' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'İnternetten satın', title: 'Kutu açıldı', type: 'Hook', props: { mode: 'phone',
    beats: [{ text: '“Kutusu açıldı, iade yok”', at: 'kutusu açıldı' }, { text: 'Satıcı KANUNU ÇİĞNİYOR', at: 'kanunu çiğniyor', color: '#F87171' }],
    items: [{ icon: 'cart', label: 'Siparişin teslim edildi', sub: 'e-ticaret', at: 'internetten', color: '#D8B4FE' }, { icon: 'refund', label: 'İade talebi', sub: 'gönderildi', at: 'iade almayan', color: '#FBBF24' }, { icon: 'x', label: 'Reddedildi: jelatin söküldü', sub: 'Satıcı', at: 'jelatini', color: '#F87171' }] } },
  { id: 'S02', from: 'Mesafeli Satışlar', title: '14 gün', type: 'Hook', props: { mode: 'countdown', riser: false,
    beats: [{ text: 'Mesafeli Satışlar Yönetmeliği', at: 'mesafeli' }, { text: 'KOŞULSUZ cayma hakkı', at: 'koşulsuz', color: '#D8B4FE' }],
    count: { from: 0, to: 14, at: 'sana verdiği', until: '14 günlük', suffix: ' GÜN' }, reveal: { text: '14 GÜN', at: 'koşulsuz cayma', color: '#FDE68A', sub: '5 net adım' } } },
  { id: 'S03', from: 'Ancak satıcıların', title: 'Hijyen tuzağı', type: 'Hook', props: { mode: 'alarm', riser: false,
    beats: [{ text: 'En sık kullanılan bahane', at: 'en sık' }, { text: 'kutu açma sınırı', at: 'kutu açma', color: '#FDE68A' }],
    reveal: { text: 'HİJYEN TUZAĞI', at: 'hijyen istisnası', color: '#F87171', sub: '1. adımda netleştiriyoruz' } } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Cayma hakkının istisnalarını kontrol et', icon: 'search' } },
  { id: 'S05', from: 'Ürünü teslim aldığın', title: 'İstisnalar', type: 'Compare', props: {
    wrong: { title: 'İstisna (iade yok)', items: ['İç giyim, küpe', 'Kulak içi kulaklık', 'Tek kullanımlık kozmetik', 'Kişiye özel ürün'], at: 'iç giyim' },
    right: { title: 'İade edilir', items: ['Elektronik, giyim, ev eşyası', 'Kontrol için kutu açmak hakkı bitirmez'], at: 'elektronik' } } },
  { id: 'S06', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: '14 gün dolmadan resmi talep aç', icon: 'cart', variant: 'giant' } },
  { id: 'S07', from: 'Süreyi kaçırmamak', title: 'İade talebi', type: 'Phone', props: { app: 'Örnek Market · Siparişlerim', appColor: '#7E22CE',
    items: [{ title: 'Sipariş #••••7720', sub: 'Teslim: 3 gün önce', at: 'siparişlerim' }, { title: 'İade Talebi Oluştur', tone: 'ok', right: '›', at: 'iade talebi' }, { title: 'Kargo iade kodu', sub: 'IADE-••••42', at: 'kargo iade' }],
    tap: { item: 1, at: 'butonuna bas', action: 'Talep oluşturuldu' }, side: [{ icon: 'camera', title: 'Hasarsız fotoğraf çek', sub: 'kargoya vermeden önce', at: 'hasarsız' }, { icon: 'receipt', title: 'Kargo teslim fişini sakla', at: 'kargo teslim', color: '#16A34A' }] } },
  { id: 'S08', from: 'Satıcı sana ürünün', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Satıcı', items: ['“Jelatini açmışsınız”', '“Hijyen, yeniden satılamaz”'], at: 'satıcı sana' },
    right: { title: 'Senin cevabın', items: ['“Yasal inceleme hakkımı kullandım”', '“Ret kararınızı yazılı iletin”'], at: 'vereceğin net' } } },
  { id: 'S09', from: 'Şimdi kanıt', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Kanıt dosyasını hazırla', at: 'kanıt dosyasını', mark: ['Kanıt'] }], icon: 'doc', hits: ['kanıt dosyasını'] } },

  { id: 'S10', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'Satıcı reddederse kanıtları topla', icon: 'doc' } },
  { id: 'S11', from: 'Satıcı ambalaj', title: 'PDF', type: 'Cards', props: { title: 'Ekran görüntülerini PDF yap',
    cards: [{ icon: 'msg', title: 'Platformdaki ret mesajı', at: 'ret mesajının' }, { icon: 'cart', title: 'Sipariş detayı', at: 'sipariş detayının' }, { icon: 'receipt', title: 'e-Fatura', at: 'e-faturanın' }], hits: ['pdf yap'] } },
  { id: 'S12', from: 'Senin de kutusunu', title: 'Yorum', type: 'Question', props: { question: 'Kutusunu açtın diye iadesi reddedilen alışverişin oldu mu?', comment: 'Kulaklığımı reddettiler, hakem heyeti kazandım', at: 'senin de', commentAt: 'aşağıya' } },

  { id: 'S13', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Tüketici Hakem Heyeti başvurusu yap', icon: 'gavel', variant: 'giant' } },
  { id: 'S14', from: 'e-Devlet arama', title: 'Arama', type: 'Search', props: { portal: 'edevlet', query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'tüketici hakem', typeEnd: 'yaz', resultsAt: 'uygulamaya git', click: 'yeni başvuru', results: [{ title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı' }] } },
  { id: 'S15', from: 'Faturandaki satıcı', title: 'Başvuru', type: 'Form', props: { portal: THH, breadcrumb: 'Tüketici Başvuruları  ›  Yeni Başvuru', title: 'Yeni başvuru',
    fields: [{ label: 'Satıcı (vergi no)', value: 'Örnek E-Ticaret A.Ş. · ••••••1180', at: 'satıcı vergi' }, { label: 'Uyuşmazlık tutarı', value: '•.••• TL', at: 'uyuşmazlık tutarını' }, { label: 'Talep türü', value: 'Bedel İadesi', at: 'bedel iadesi' }, { label: 'Açıklama', value: '14 gün içinde cayma · kutu açılımı inceleme amaçlı', at: 'açıklamaya' }],
    submit: { label: 'Belgeleri yükle ve gönder', at: 'tüm belgeleri' }, success: { title: 'Başvuru alındı' } } },
  { id: 'S16', from: 'Çoğu rehber', title: 'Özet kart', type: 'Checklist', props: { title: '14 gün cayma özet kartı', at: 'tek kartta',
    items: [{ text: 'İstisna listesinde değilse iade edilir', at: 'kritik noktaları' }, { text: 'Siparişlerim → İade Talebi Oluştur', at: 'senin için' }, { text: 'Ret mesajı + sipariş + fatura PDF', at: '14 gün cayma' }, { text: 'Hakem heyeti: Bedel İadesi', at: 'ekran görüntüsünü' }] } },
  { id: 'S17', from: 'Tek bir hak kaybında', title: 'Abone', type: 'Cta', props: { text: 'Binlerce liralık hak kaybına izin verme', at: 'abone ol' } },
  { id: 'S18', from: 'Peki hakem heyeti', title: 'Ödemezse', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'Karara rağmen ödemezse?', at: 'paranı yatırmazsa', mark: ['ödemezse?'] }], icon: 'alert', hits: ['paranı yatırmazsa'] } },

  { id: 'S19', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Karar sonrası süreç', icon: 'gavel' } },
  { id: 'S20', from: 'Başvuru tamamen', title: 'İcra', type: 'Flow', props: { nodes: [{ icon: 'money', title: 'Başvuru ücretsiz', at: 'tamamen ücretsizdir' }, { icon: 'clock', title: '15 gün içinde iade yoksa', at: '15 gün' }, { icon: 'gavel', title: 'Kararla icra takibi', sub: 'faiziyle tahsil', at: 'icra takibi', color: '#16A34A' }] } },
  { id: 'S21', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'Cayma bildirimi', at: 'cayma bildiriminden' }, { label: '14 gün', sub: 'Satıcı iade etmek zorunda', tone: 'warn', at: '14 gün' }, { label: 'Hakem heyeti', sub: '2–4 ayda kesin iade', tone: 'ok', at: 'e-devlet hakem' }] } },
  { id: 'S22', from: 'İnternet alışverişinde', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: '14 günde iadeyi öğrendin', at: 'internet alışverişinde', mark: ['öğrendin'] }, { text: '14 günden sonra bozulursa: 6 ay kuralı', at: '6 ay', size: 54 }], big: { text: '6 AY', at: 'devreye girer', color: '#16A34A', sub: 'sıfır ürün değişimi' }, icon: 'refund' } },
];
