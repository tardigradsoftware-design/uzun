/** VID_008 · Yetkili servis "kullanıcı hatası" itirazı — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

const THH = { name: 'Tüketici Hakem Heyeti Başvuru', brand: '#B45309', url: 'www.turkiye.gov.tr' };
export const META: Meta = {
  id: 'VID_008', title: 'Yetkili Servis Kullanıcı Hatası İtirazı Nasıl Yapılır? Ücretsiz Değişim ve Para İadesi Rehberi', category: 'Tüketici hakları / Garanti',
  steps: ['6 ay kuralı', 'Servis belgesi', '4 seçimlik hak', 'Hakem heyeti', 'Bilirkişi / icra'],
  speed: { hookEnd: 'yüklüyor', hook: 1.3, body: 1.1 },
  accent: { a: '#EA580C', b: '#2563EB' },
  teaser: { text: 'Satıcı karara uymazsa ne olur?', from: 'çoğu tüketici', unlock: 'beşinci adım' },
  keywords: { 'kullanıcı hatası': '#FCA5A5', '6 ay': '#FCD34D', ücretsiz: '#86EFAC', bilirkişi: '#93C5FD' },
  thumb: { kicker: 'YETKİLİ SERVİS', lines: [{ text: '“KULLANICI' }, { text: 'HATASI”', color: '#F87171' }, { text: 'DEDİYSE…' }], big: '6 AY', bigColor: '#FACC15', badge: 'SIFIRI AL' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Bozulan telefonuna', title: 'Kullanıcı hatası', type: 'Hook', props: { mode: 'phone',
    beats: [{ text: 'Servis “kullanıcı hatası” mı dedi?', at: 'kullanıcı hatası' }, { text: 'HEMEN ÖDEME', at: 'hemen kabul', color: '#F87171' }],
    items: [{ icon: 'phone', label: 'Telefon', sub: 'Yetkili Servis', at: 'telefonuna', color: '#FDBA74' }, { icon: 'alert', label: '“Kullanıcı hatası”', sub: 'Servis raporu', at: 'kullanıcı hatası', color: '#F87171' }, { icon: 'receipt', label: 'Onarım: ₺•.•••', sub: 'Teklif', at: 'yüksek onarım', color: '#F87171' }] } },
  { id: 'S02', from: '6502 sayılı', title: 'Sıfırı al', type: 'Hook', props: { mode: 'split', riser: false,
    beats: [{ text: 'İlk 6 ay kuralı', at: 'ilk altı', color: '#FDE68A' }, { text: '5 net adım', at: 'beş net' }],
    items: [{ icon: 'refund', label: 'Sıfırıyla değişim', sub: 'Ücretsiz', at: 'sıfırıyla', color: '#4ADE80' }, { icon: 'money', label: 'Para iadesi', sub: 'Fatura bedeli', at: 'paranı geri', color: '#4ADE80' }] } },
  { id: 'S03', from: 'Çoğu tüketici', title: 'İspat yükü', type: 'Hook', props: { mode: 'countdown', riser: false,
    beats: [{ text: 'Çoğu kişi ödeyip geçiyor', at: 'çoğu tüketici' }, { text: 'İspat yükü SATICIDA', at: 'ispat yükünü', color: '#4ADE80' }],
    count: { from: 0, to: 6, at: 'ilk adımda', until: '6 ay', suffix: ' AY' }, reveal: { text: '6 AY KURALI', at: 'satıcının', color: '#FDE68A' } } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'İlk altı ay ispat yükü kuralını bil', icon: 'scale' } },
  { id: 'S05', from: 'Ürünü teslim aldığın', title: '6 ay', type: 'Timeline', props: { title: 'İlk 6 ayda çıkan arıza',
    points: [{ label: 'Teslim aldın', at: 'ürünü teslim' }, { label: 'İlk 6 ay', sub: 'Arıza çıktı', tone: 'warn', at: 'ilk altı ay içinde' }, { label: 'Kusur satışta vardı', sub: 'Kanun böyle kabul eder', tone: 'ok', at: 'satış anında' }],
    card: { icon: 'scale', title: 'Bozduğunu satıcı kanıtlamak zorunda', sub: 'İspat yükü tüketiciye yüklenemez', at: 'satıcı teknik' } } },
  { id: 'S06', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Ücret onayı verme, servis belgesini al', icon: 'doc', variant: 'giant' } },
  { id: 'S07', from: 'Servis senden', title: 'Onay verme', type: 'Warn', props: { big: 'ONAY VERME', title: 'Ücretli tamir onayı isterlerse kesinlikle onaylama', at: 'kesinlikle onay', tone: 'warn' } },
  { id: 'S08', from: 'Ürünü teslim alırken', title: 'Servis formu', type: 'Doc', props: { title: 'TEKNİK SERVİS FORMU', subtitle: 'Örnek Yetkili Servis', at: 'ürünü teslim alırken',
    body: 'Seri No: **SN-••••-2217** · Başvuru: ••.••.2026\nArıza: Açılmıyor\nServis notu: **“Kullanıcı hatası”**\n\nYetkili imza: ______',
    highlight: 'seri numarası', side: [{ icon: 'doc', title: 'İmzalı servis formu', sub: 'seri no · tarih · “kullanıcı hatası”', at: 'imzalı teknik' }, { icon: 'receipt', title: 'Alış faturası', sub: 'mutlaka sakla', at: 'alış faturanı' }] } },
  { id: 'S09', from: 'Yetkili servis sana', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Servis', items: ['“Bu arıza kullanıcı hatası”', '“Ücret ödemeden yapmayız”'], at: 'yetkili servis sana' },
    right: { title: 'Senin cevabın', items: ['“İlk 6 ayda ispat yükü sizde”', '“Kaşeli servis raporunuzu verin”'], at: 'vereceğin net' } } },
  { id: 'S10', from: 'Şimdi kanunun', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Kanunun verdiği', at: 'kanunun sana' }, { text: 'güçlü seçimlik haklar', at: 'güçlü seçimlik', mark: ['haklar'] }], big: { text: '4 HAK', at: 'dört güçlü', color: '#EA580C' }, icon: 'scale' } },

  { id: 'S11', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'En avantajlı seçimlik hakkı seç', icon: 'check' } },
  { id: 'S12', from: 'Kanuna göre sadece', title: '4 hak', type: 'Cards', props: { title: 'Sadece onarım beklemek zorunda değilsin',
    cards: [{ icon: 'key', title: 'Ücretsiz onarım', at: 'ücretsiz onarımı' }, { icon: 'refund', title: 'Ayıpsız sıfır misli', sub: 'değişim', at: 'sıfır misli', tone: 'ok' }, { icon: 'money', title: 'Fatura bedeli iadesi', at: 'fatura bedelinin', tone: 'ok' }, { icon: 'tag', title: 'Doğrudan seçme hakkı', sub: 'karar senin', at: 'seçme hakkın' }] } },
  { id: 'S13', from: 'Sana da garantili', title: 'Yorum', type: 'Question', props: { question: 'Sana da garantili cihazda “kullanıcı hatası” denildi mi?', comment: 'Bana da dediler, sıfırını aldım!', at: 'sana da', commentAt: 'aşağıya' } },

  { id: 'S14', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Tüketici Hakem Heyeti başvurusu yap', icon: 'gavel', variant: 'giant', org: 'e-Devlet · ücretsiz' } },
  { id: 'S15', from: 'e-Devlet’te Tüketici', title: 'Arama', type: 'Search', props: { portal: 'edevlet', query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'tüketici hakem', typeEnd: 'yazıp', resultsAt: 'uygulamaya gir', click: 'yeni başvuru', results: [{ title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı' }] } },
  { id: 'S16', from: 'Faturandaki satıcı', title: 'Başvuru', type: 'Form', props: { portal: THH, breadcrumb: 'Tüketici Başvuruları  ›  Yeni Başvuru', title: 'Yeni başvuru',
    fields: [{ label: 'Satıcı (vergi no)', value: 'Örnek Elektronik A.Ş. · ••••••5520', at: 'satıcı vergi' }, { label: 'Tutar', value: '••.••• TL', at: 'tutarı yaz' }, { label: 'Talep türü', value: 'Ayıpsız Misli ile Değişim', at: 'ayıpsız misli' }, { label: 'Açıklama', value: 'İlk 6 ayda arıza · md. 10 ispat yükü satıcıda', at: 'açıklama kutusuna' }],
    submit: { label: 'PDF yükle ve gönder', at: 'pdf olarak' }, success: { title: 'Başvuru alındı' } } },
  { id: 'S17', from: 'Çoğu rehber', title: 'Özet kart', type: 'Checklist', props: { title: 'Garanti hakları özet kartı', at: 'tek kartta',
    items: [{ text: 'İlk 6 ay: ispat yükü satıcıda', at: 'kritik noktaları' }, { text: 'Ücret onayı verme, formu al', at: 'senin için' }, { text: 'Sıfır değişim veya bedel iadesi seç', at: 'başvuru belgelerini' }, { text: 'Hakem heyeti: fatura + servis formu', at: 'ekran görüntüsünü' }] } },
  { id: 'S18', from: 'Tek bir hak kaybında', title: 'Abone', type: 'Cta', props: { text: 'Binlerce liralık hak kaybına izin verme', at: 'abone ol' } },
  { id: 'S19', from: 'Peki hakem heyeti', title: 'Sorular', type: 'Statement', props: { kicker: 'Peki…', lines: [{ text: 'Bilirkişi ücretini kim öder?', at: 'bilirkişi ücretini', mark: ['öder?'] }, { text: 'Satıcı direnirse ne olur?', at: 'satıcı direnirse' }], icon: 'question', hits: ['satıcı direnirse'] } },

  { id: 'S20', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Ücretsiz bilirkişi ve icra', icon: 'gavel' } },
  { id: 'S21', from: 'Heyet cihazı', title: 'Sonuç', type: 'Flow', props: { nodes: [{ icon: 'search', title: 'Tarafsız bilirkişi', sub: 'ücretsiz inceleme', at: 'tarafsız bilirkişiye' }, { icon: 'check', title: 'Lehine karar', at: 'lehine karar' }, { icon: 'gavel', title: 'Uymazsa icra takibi', sub: 'kararla doğrudan', at: 'icra takibi', color: '#16A34A' }] } },
  { id: 'S22', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'TÜBİS başvurusu', at: 'tübis' }, { label: 'Ücretsiz bilirkişi', at: 'ücretsiz bilirkişi' }, { label: '2–4 ay', sub: 'Sıfır ürün veya tam iade', tone: 'ok', at: '2 ila' }] } },
  { id: 'S23', from: 'Yetkili servisin', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: '“Kullanıcı hatası” bahanesini bozdun', at: 'yetkili servisin', mark: ['bozdun'] }, { text: 'Sırada: kart aidatlarını 10 yıl geriye al', at: 'kredi kartı', size: 54 }], big: { text: '10 YIL', at: 'geriye dönük', color: '#16A34A', sub: 'nakit aidat iadesi' }, icon: 'card' } },
];
