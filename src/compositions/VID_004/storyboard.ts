/** VID_004 · Özel hastane acil ücreti iadesi — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

const G = '#4ADE80';
export const META: Meta = {
  id: 'VID_004', title: 'Özel Hastane Acil Servis Ücreti Nasıl Geri Alınır? e-Nabız ve SGK İade Rehberi', category: 'Sağlık / SGK',
  steps: ['Üç belge', 'e-Nabız kontrolü', 'CİMER şikayeti', '184 SABİM', 'B planı'],
  speed: { hookEnd: 'reddettiriyor', hook: 1.3, body: 1.1 },
  accent: { a: '#0891B2', b: '#16A34A' },
  teaser: { text: 'Hastane iadeyi geciktirirse kesin çözüm', from: 'başvuruyu yapmak', unlock: 'beşinci adım' },
  keywords: { acil: '#FCA5A5', 'e-Nabız': '#67E8F9', SABİM: '#93C5FD', CİMER: '#93C5FD', iade: '#86EFAC' },
  thumb: { kicker: 'ÖZEL HASTANE', lines: [{ text: 'ACİL ÜCRETİ' }, { text: 'GERİ AL', color: '#4ADE80' }], big: '₺', badge: '5 ADIM' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Özel hastanenin acil', title: 'Ücret alındıysa', type: 'Hook', props: { mode: 'phone',
    beats: [{ text: 'Acilde para mı ödedin?', at: 'özel hastanenin' }, { text: 'Kuruşu kuruşuna GERİ AL', at: 'kuruşu', color: G }],
    items: [{ icon: 'receipt', label: 'Muayene ücreti', sub: 'Özel Hastane', at: 'muayene', color: '#F87171' }, { icon: 'receipt', label: 'Tahlil + röntgen', sub: 'Özel Hastane', at: 'tahlil', color: '#F87171' }, { icon: 'receipt', label: 'Serum bedeli', sub: 'Özel Hastane', at: 'serum', color: '#F87171' }, { icon: 'refund', label: 'İade hakkın var', sub: 'şimdi', at: 'geri alabilirsin', color: G }] } },
  { id: 'S02', from: 'Sağlık Uygulama Tebliği’ne', title: 'Tek kuruş isteyemez', type: 'Hook', props: { mode: 'split', riser: false,
    beats: [{ text: 'Sağlık Uygulama Tebliği', at: 'sağlık uygulama' }, { text: 'Acilde TEK KURUŞ istenemez', at: 'tek kuruş', color: G }],
    items: [{ icon: 'hospital', label: 'SGK anlaşmalı', sub: 'Acilde ücret yok', at: 'anlaşması olsun', color: G }, { icon: 'hospital', label: 'Anlaşmasız', sub: 'Acilde yine ücret yok', at: 'olmasın', color: G }] } },
  { id: 'S03', from: 'Hastanelerin en sık', title: 'Tuzak', type: 'Hook', props: { mode: 'alarm', riser: false,
    beats: [{ text: 'En sık kurulan TUZAKLAR', at: 'en sık', color: '#F87171' }, { text: 'İlk talep reddediliyor', at: 'ilk talebi' }],
    reveal: { text: 'POLİKLİNİK TUZAĞI', at: 'poliklinik tuzağıyla', color: '#FDE68A', sub: '2. adımda yakalıyoruz' } } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Hastaneden çıkarken üç belgeyi al', icon: 'doc' } },
  { id: 'S05', from: 'Acil anda tartışmak', title: 'POS yetmez', type: 'Warn', props: { big: 'SADECE POS?', title: 'Kartla ödesen bile sadece POS slibiyle çıkma', body: 'Vezneden üç belgeyi mutlaka iste.', at: 'asla sadece', tone: 'warn' } },
  { id: 'S06', from: 'Vezneye gidip', title: 'Üç belge', type: 'Cards', props: { title: 'Vezneden iste: 3 belge',
    cards: [{ icon: 'receipt', title: 'Detaylı hizmet faturası', sub: 'İşlemler kalem kalem', at: 'detaylı hizmet' }, { icon: 'card', title: 'Ödeme dekontu', at: 'ödeme dekontu' }, { icon: 'doc', title: 'Acil epikriz raporu', sub: 'Doktorun acil müdahale notu', at: 'epikriz raporu' }] } },
  { id: 'S07', from: 'Epikriz vermekten', title: 'Yasal hak', type: 'Statement', props: { lines: [{ text: 'Epikriz vermezlerse?', at: 'epikriz vermekten' }, { text: 'Tıbbi kayıt örneği yasal hakkın', at: 'tıbbi kayıt', mark: ['hakkın'] }], big: { text: 'HAKKIN', at: 'yasal hakkın', color: '#0891B2', sub: 'Hasta Hakları Yönetmeliği' }, icon: 'scale' } },

  { id: 'S08', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Poliklinik tuzağını e-Nabız’dan yakala', icon: 'search', variant: 'giant', org: 'e-Nabız · Ziyaretlerim' } },
  { id: 'S09', from: 'Bazı hastaneler ücret', title: 'Tuzak nasıl', type: 'Compare', props: {
    wrong: { title: 'Sistemde yazılan', items: ['Normal poliklinik', 'Acil olmayan “yeşil alan”'], at: 'normal poliklinik' },
    right: { title: 'Gerçekte olan', items: ['Acil servise başvurdun', 'Ücret alınamaz'], at: 'yeşil alan' } } },
  { id: 'S10', from: 'e-Nabız’a gir', title: 'Ziyaretlerim', type: 'Table', props: { portal: 'enabiz', breadcrumb: 'e-Nabız  ›  Ziyaretlerim', title: 'Ziyaretlerim',
    columns: ['Tarih', 'Hastane', 'Bölüm', 'Tanı kodu'], widths: [1, 1.6, 1.3, 1],
    rows: [{ cells: ['14.10.2026', 'Örnek Özel Hastanesi', { pill: 'Acil Servis', tone: 'ok', at: 'acil servis' }, 'R10.4'], at: 'ziyaretlerim' }, { cells: ['02.08.2026', 'Örnek Aile Sağlığı Mrk.', 'Aile Hekimliği', 'Z00.0'], at: 'ilgili hastane' }],
    cols: [{ col: 2, at: 'bölüm adının' }, { col: 3, at: 'tanı kodlarını' }], highlight: { row: 0, at: 'ilgili hastane' } } },
  { id: 'S11', from: 'Hastane veznesi', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Vezne', items: ['“Sistemde ücretli görünüyor”', '“İade yapamıyoruz”'], at: 'hastane veznesi' },
    right: { title: 'Senin cevabın', items: ['“Acil giriş kaydımı verin”', '“Bu reddi kaşeli ve yazılı verin”'], at: 'vereceğin net' } } },
  { id: 'S12', from: 'Şimdi e-Devlet üzerinden', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Resmî şikayeti aç', at: 'resmi şikayeti', mark: ['şikayeti'] }], icon: 'alert', hits: ['resmi şikayeti'] } },

  { id: 'S13', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'e-Devlet’ten SGK şikayeti oluştur', icon: 'msg' } },
  { id: 'S14', from: 'e-Devlet’te CİMER', title: 'CİMER', type: 'Search', props: { portal: 'edevlet', query: 'CİMER', type: 'cimer', typeEnd: 'yazıp', resultsAt: 'uygulamaya git', click: 'şikayet seç', results: [{ title: 'CİMER Başvurusu', org: 'Cumhurbaşkanlığı İletişim Merkezi' }] } },
  { id: 'S15', from: 'Metin kutusuna', title: 'Şikayet metni', type: 'Doc', props: { title: 'ŞİKAYET', subtitle: 'Sosyal Güvenlik Kurumu’na', at: 'metin kutusuna',
    body: '••.••.2026 tarihinde Örnek Özel Hastanesi acil servisine başvurdum. **Sağlık Uygulama Tebliği’ne aykırı olarak** ••• TL haksız ilave ücret alınmıştır.\n\nTutarın **kendi IBAN numarama iadesini** ve hastaneye yaptırım uygulanmasını talep ederim.',
    highlight: 'aykırı olarak', side: [{ icon: 'receipt', title: 'Fatura + dekont', at: 'fatura, dekont' }, { icon: 'doc', title: 'Epikriz + e-Nabız', at: 'epikriz ve' }, { icon: 'shield', title: 'Kurum: SGK', sub: 'seç ve onayla', at: 'sosyal güvenlik', color: '#16A34A' }] } },
  { id: 'S16', from: 'Senden de özel', title: 'Yorum', type: 'Question', props: { question: 'Senden de acilde muayene veya serum ücreti istendi mi?', comment: 'Bana da istediler, şikayet ettim!', at: 'senden de', commentAt: 'aşağıya' } },

  { id: 'S17', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: '184 SABİM paralel kaydı aç', icon: 'phone', variant: 'giant', org: 'Sağlık Bakanlığı İletişim Merkezi' } },
  { id: 'S18', from: 'Aynı gün 184', title: 'Çift denetim', type: 'Flow', props: { title: 'Aynı gün: çifte kayıt',
    nodes: [{ icon: 'phone', title: '184 SABİM’i ara', sub: 'fatura numaranla', at: 'aynı gün' }, { icon: 'msg', title: 'Haksız acil ücreti bildirimi', at: 'haksız acil' }, { icon: 'refund', title: 'Hastane arayıp iade eder', sub: 'çoğu zaman hızla', at: 'hızla arayıp', color: '#16A34A' }] } },
  { id: 'S19', from: 'Çoğu rehber', title: 'Özet kart', type: 'Checklist', props: { title: 'Üç belge + çifte şikayet kartı', at: 'tek kartta',
    items: [{ text: 'Fatura · dekont · epikriz', at: 'kritik noktaları' }, { text: 'e-Nabız: bölüm “Acil Servis” mi?', at: 'senin için' }, { text: 'CİMER şikayeti → kurum SGK', at: 'unutmamak' }, { text: '184 SABİM paralel kayıt', at: 'ekran görüntüsünü' }] } },
  { id: 'S20', from: 'Bu tür acil', title: 'Abone', type: 'Cta', props: { text: 'Acil anlar için rehber arşivin hazır olsun', at: 'abone ol' } },
  { id: 'S21', from: 'Peki çift denetime', title: 'Gecikirse', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'Hastane iadeyi geciktirirse?', at: 'geciktirirse', mark: ['geciktirirse?'] }, { text: 'Kesin sonuç aldıran B planı', at: 'kesin sonuç' }], icon: 'clock', hits: ['kesin sonuç'] } },

  { id: 'S22', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'B planı: Tüketici Hakem Heyeti', icon: 'gavel' } },
  { id: 'S23', from: 'İade gecikirse', title: 'Hakem heyeti', type: 'Form', props: { portal: 'edevlet', breadcrumb: 'Ticaret Bakanlığı  ›  Tüketici Hakem Heyetlerine Başvuru', title: 'Yeni başvuru',
    fields: [{ label: 'Talep türü', value: 'Bedel iadesi', at: 'bedel iadesi' }, { label: 'Ekler', value: 'Fatura, dekont, epikriz', at: 'aynı belgelerle' }], submit: { label: 'Başvur', at: 'karar çıktığında' }, success: { title: 'Başvuru alındı', sub: 'Karar → paran hesabına' } } },
  { id: 'S24', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'SABİM + CİMER', sub: 'Çifte kayıt', at: '184 sabim' }, { label: '7–15 gün', sub: 'Genellikle iade teklifi', tone: 'ok', at: '7 ila' }, { label: 'Hakem heyeti', sub: 'Ortalama 2–4 ay', tone: 'warn', at: 'hakem heyeti' }] } },
  { id: 'S25', from: 'Özel hastanede ödediğin', title: 'Sıradaki', type: 'Bank', props: { title: 'Acil ücretini geri almayı biliyorsun', label: 'Sağlık iadesi (temsilî)', amount: 1850, at: 'geri alma',
    side: [{ icon: 'shield', title: 'SGK şahıs ödemeleri', sub: 'Rapor parası, sağlık iadesi', at: 'şahıs ödemeleri' }, { icon: 'card', title: 'Doğrudan IBAN’ına', sub: 'Sıradaki videoda', at: 'iban' }] } },
];
