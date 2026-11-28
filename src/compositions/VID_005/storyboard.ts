/** VID_005 · İnternet/telefon aboneliği cayma bedelsiz fesih — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

const BTK = { name: 'BTK · Abonelik Fesih', brand: '#1D4ED8', url: 'www.turkiye.gov.tr' };
export const META: Meta = {
  id: 'VID_005', title: 'İnternet Cayma Bedeli Ödemeden İptal Nasıl Edilir? e-Devlet Abonelik Fesih Rehberi', category: 'Tüketici hakları / Telekom',
  steps: ['Yasal gerekçe', 'Kanıt dosyası', 'e-Devlet fesih', 'Modem tuzağı', 'B planı'],
  speed: { hookEnd: 'kesiliyor', hook: 1.3, body: 1.1 },
  accent: { a: '#7C3AED', b: '#2563EB' },
  teaser: { text: 'Son faturaya yine ceza yansırsa?', from: 'çağrı merkeziyle saatlerce ikna görüşmesi yapmana', unlock: 'beşinci adım' },
  keywords: { cayma: '#FCA5A5', fesih: '#C4B5FD', modem: '#FCD34D', BTK: '#93C5FD' },
  thumb: { kicker: 'İNTERNET İPTALİ', lines: [{ text: 'CAYMA' }, { text: 'BEDELİ', color: '#F87171' }, { text: 'ÖDEME!' }], big: '0₺', bigColor: '#4ADE80', badge: 'e-DEVLET' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'İnternet veya telefon', title: 'Ceza yok', type: 'Hook', props: { mode: 'countdown',
    beats: [{ text: 'Aboneliği kapatıyor musun?', at: 'internet veya' }, { text: 'Cayma bedeli ÖDEMEK ZORUNDA DEĞİLSİN', at: 'ödemek zorunda', color: '#4ADE80' }],
    count: { from: 4850, to: 0, at: 'yüksek cayma', until: 'zorunda değilsin', suffix: ' ₺' }, reveal: { text: '0 ₺', at: 'zorunda değilsin', color: '#4ADE80', sub: 'cezasız çıkış' } } },
  { id: 'S02', from: 'Çağrı merkeziyle saatlerce ikna görüşmesi yapmadan', title: 'Kanun', type: 'Hook', props: { mode: 'stack', riser: false,
    beats: [{ text: 'Çağrı merkezine gerek yok', at: 'çağrı merkeziyle' }, { text: '6502 sayılı kanunun verdiği hak', at: '6502', color: '#C4B5FD' }],
    items: [{ icon: 'scale', label: 'Yasal gerekçe', at: 'tüketici kanunu' }, { icon: 'doc', label: 'Kanıt dosyası', at: 'verdiği hakla' }, { icon: 'search', label: 'e-Devlet fesih', at: 'cezasız çıkış' }, { icon: 'wifi', label: 'Modem tuzağı', at: 'beş net' }, { icon: 'gavel', label: 'B planı', at: 'eksiksiz' }] } },
  { id: 'S03', from: 'Çağrı merkeziyle saatlerce ikna görüşmesi yapmana', title: 'Modem tuzağı', type: 'Hook', props: { mode: 'alarm', riser: false,
    beats: [{ text: 'Ama dikkat…', at: 'fakat' }, { text: 'aylar sonra CİHAZ FATURASI', at: 'aylar sonra', color: '#F87171' }],
    reveal: { text: 'MODEM TUZAĞI', at: 'modem teslim', color: '#FDE68A', sub: '4. adımda' } } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Üç yasal gerekçeden birini belirle', icon: 'scale' } },
  { id: 'S05', from: 'Taahhüt sözleşmen', title: '3 gerekçe', type: 'Cards', props: { title: 'Cezasız çıkış: 3 yasal gerekçe',
    cards: [{ icon: 'calendar', title: 'Taahhüt 12 aydan uzun', at: '12 aydan' }, { icon: 'home', title: 'Altyapı olmayan adrese taşınma', at: 'taşınıyorsan' }, { icon: 'wifi', title: 'Vaat edilen hız yok / sürekli kopma', sub: 'Hizmet ayıbı', at: 'vaat edilen' }], hits: ['tek kuruş'] } },
  { id: 'S06', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Reddedilemez kanıt dosyanı hazırla', icon: 'doc', variant: 'giant', org: 'Sözlü şikayet geçersizdir' } },
  { id: 'S07', from: 'Taşınıyorsan e-Devlet’ten', title: 'Kanıtlar', type: 'Cards', props: { title: 'Kanıt dosyası',
    cards: [{ icon: 'home', title: 'Yerleşim Yeri Belgesi', sub: 'e-Devlet’ten indir', at: 'yerleşim yeri' }, { icon: 'search', title: 'Altyapı sorgu ekranı', sub: 'yeni adreste yok', at: 'altyapı olmadığına' }, { icon: 'chart', title: '3 farklı gün hız testi', sub: 'tarihli ekran görüntüsü', at: 'üç kez' }, { icon: 'receipt', title: 'Arıza takip numaraları', sub: 'tek klasörde', at: 'arıza takip' }] } },
  { id: 'S08', from: 'Müşteri temsilcisi', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Temsilci', items: ['“Taahhüdün bitmedi”', '“Binlerce lira cayma bedeli”'], at: 'müşteri temsilcisi' },
    right: { title: 'Senin cevabın', items: ['“Hizmet ayıplı, fesih hakkımı kullanıyorum”', '“Görüşmeyi kayıt altında tutun”'], at: 'vereceğin net' } } },
  { id: 'S09', from: 'Şimdi çağrı merkezini', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Çağrı merkezini tamamen aş', at: 'tamamen aşan', mark: ['aş'] }], big: { text: 'e-DEVLET', at: 'e-devlet adımına', color: '#7C3AED', sub: 'resmi fesih' }, icon: 'search' } },

  { id: 'S10', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'e-Devlet’ten resmi fesih başlat', icon: 'search' } },
  { id: 'S11', from: 'e-Devlet’e gir', title: 'Arama', type: 'Search', props: { portal: 'edevlet', query: 'Abonelik Fesih Başvurusu', type: 'abonelik fesih', typeEnd: 'yaz', resultsAt: 'btk', click: 'hizmetini aç', results: [{ title: 'Abonelik Fesih Başvurusu', org: 'Bilgi Teknolojileri ve İletişim Kurumu' }] } },
  { id: 'S12', from: 'Listeden internet', title: 'Fesih', type: 'Table', props: { portal: BTK, breadcrumb: 'BTK  ›  Abonelik Fesih Başvurusu', title: 'Abonelikleriniz',
    columns: ['Operatör', 'Hizmet', 'Abonelik no', 'İşlem'], widths: [1.2, 1, 1.2, 1.3],
    rows: [{ cells: ['Örnek Telekom', 'İnternet', '•••••4821', { pill: 'Fesih Başvurusu Yap', tone: 'info', at: 'fesih başvurusu yap' }], at: 'listeden' }, { cells: ['Örnek Mobil', 'GSM', '•••••0937', '—'], at: 'operatörünü seç' }],
    highlight: { row: 0, at: 'abonelik numaranın' }, note: 'Temsili eğitim ekranı' } },
  { id: 'S13', from: 'Bu işlem resmi', title: '24 saat', type: 'Statement', props: { lines: [{ text: 'Resmî bildirim sayılır', at: 'resmi bildirim', mark: ['Resmî'] }, { text: 'Ücretlendirme durmak zorunda', at: 'ücretlendirmeyi', size: 56 }], big: { text: '24 SAAT', at: '24 saat', color: '#7C3AED', sub: 'içinde iptal süreci' }, icon: 'clock' } },
  { id: 'S14', from: 'Senin internet', title: 'Yorum', type: 'Question', props: { question: 'Senin operatörün de yüksek cayma bedeli çıkardı mı?', comment: 'Bana 3 bin TL dediler, e-Devlet’ten iptal ettim', at: 'senin internet', commentAt: 'aşağıya' } },

  { id: 'S15', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Modem iadesi tuzağını engelle', icon: 'wifi', variant: 'giant' } },
  { id: 'S16', from: 'Kiralık modem', title: 'Teslim fişi', type: 'Doc', props: { title: 'CİHAZ TESLİM FİŞİ', subtitle: 'Örnek Telekom Yetkili Bayi', at: 'kiralık modem',
    body: 'Teslim edilen: Modem / TV kutusu\n**Seri No: SN-••••-••••-7731**\n\nCihaz eksiksiz teslim alınmıştır. **Islak imza:** ____________',
    highlight: 'seri numarası', stamp: { text: 'TESLİM ALINDI', at: 'teslim fişini' }, signature: true, side: [{ icon: 'clock', title: 'Belirlenen süre içinde', sub: 'yetkili bayiye teslim et', at: 'belirlenen süre' }, { icon: 'alert', title: 'Fiş yoksa', sub: 'cihaz bedeli fatura edilir', at: 'yoksa cihaz', color: '#DC2626' }] } },
  { id: 'S17', from: 'Çoğu rehber', title: 'Kontrol kartı', type: 'Checklist', props: { title: 'Cezasız fesih kontrol kartı', at: 'tek kartta',
    items: [{ text: '3 yasal gerekçeden biri', at: 'kritik noktaları' }, { text: 'Kanıt dosyası (belge + hız testi)', at: 'senin için' }, { text: 'e-Devlet: Abonelik Fesih Başvurusu', sub: '24 saat kuralı', at: 'fesih adımlarını' }, { text: 'Modem teslim fişi (seri no + ıslak imza)', at: 'ekran görüntüsünü' }] } },
  { id: 'S18', from: 'Haklarını tek tek', title: 'Abone', type: 'Cta', props: { text: 'Haklarını koruyan rehberlerin devamı için', at: 'abone ol' } },
  { id: 'S19', from: 'Peki resmi fesih', title: 'Faturada ceza', type: 'Sms', props: { title: 'Fesihten sonra bile…',
    messages: [{ from: 'Örnek Telekom', text: 'Son faturanız: 412,90 TL + Cayma bedeli 2.640,00 TL', at: 'son faturaya', scam: true }],
    verdict: { text: 'Haksız cayma bedeli: sildirebilirsin', at: 'nasıl sildireceksin', tone: 'warn' } } },

  { id: 'S20', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'B planı: Tüketici Hakem Heyeti', icon: 'gavel' } },
  { id: 'S21', from: 'Fatura PDF’ini', title: 'Hakem heyeti', type: 'Form', props: { portal: 'edevlet', breadcrumb: 'Ticaret Bakanlığı  ›  Tüketici Hakem Heyetlerine Başvuru', title: 'Yeni başvuru',
    fields: [{ label: 'Ekler', value: 'Fatura PDF, fesih kaydı, kanıtlar', at: 'fatura pdf' }, { label: 'Firma (vergi no)', value: 'Örnek Telekom · ••••••8812', at: 'vergi numarasıyla' }, { label: 'Talep', value: 'Haksız cayma bedelinin iptali', at: 'haksız cayma' }],
    submit: { label: 'Başvur', at: 'ücretsiz bu' }, success: { title: 'Başvuru alındı', sub: 'Karar → ceza silinir' } } },
  { id: 'S22', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'e-Devlet fesih onayı', at: 'e-devlet fesih' }, { label: '24 saat', sub: 'Ücretlendirme durur', tone: 'ok', at: '24 saat' }, { label: 'Cihaz iadesi', sub: 'Sıfır cezayla kapanır', tone: 'ok', at: 'cihaz iadesi' }] } },
  { id: 'S23', from: 'İnternet operatörünün', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: 'Cayma bedelinden kurtuldun', at: 'internet operatörünün', mark: ['kurtuldun'] }, { text: 'Sırada: kredi hayat sigortası iaden', at: 'hayat sigortası', size: 54 }], big: { text: '₺ İADE', at: 'binlerce', color: '#16A34A', sub: 'şubeye gitmeden' }, icon: 'shield' } },
];
