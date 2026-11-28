/** VID_018 · Adına kayıtlı telefon hatları sorgulama ve iptal — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

const BTK = { name: 'BTK · Mobil Hat Sorgulama', brand: '#1D4ED8', url: 'www.turkiye.gov.tr' };
export const META: Meta = {
  id: 'VID_018', title: 'e-Devlet\'ten Adıma Kayıtlı Telefon Hatları Nasıl Sorgulanır ve İzinsiz Hat Nasıl İptal Edilir?', category: 'Dijital güvenlik / Telekom',
  steps: ['Mobil hatlar', 'Sabit hatlar', 'Bayide iptal', 'BTK şikayeti', 'Savcılık bildirimi'],
  speed: { hookEnd: 'kapına gelebilir', hook: 1.3, body: 1.1 },
  accent: { a: '#1D4ED8', b: '#DC2626' },
  teaser: { text: 'Hat suçta kullanıldıysa kendini akla', from: 'ancak tanımadığın', unlock: 'beşinci adım' },
  keywords: { hat: '#93C5FD', BTK: '#93C5FD', şüpheli: '#FCA5A5', savcılık: '#FCD34D' },
  thumb: { kicker: 'ADINA KAYITLI', lines: [{ text: 'GİZLİ' }, { text: 'HAT', color: '#F87171' }, { text: 'VAR MI?' }], big: '📱', badge: 'e-DEVLET' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Kimlik fotokopin', title: 'Şüpheli', type: 'Hook', props: { mode: 'alarm',
    beats: [{ text: 'Adına habersiz açılan bir hat…', at: 'haberin olmadan' }, { text: 'dolandırıcılık, yasa dışı bahis…', at: 'dolandırıcılık' }],
    reveal: { text: 'ŞÜPHELİ SEN', at: 'şüpheli konumuna', color: '#F87171', sub: 'olabilirsin' },
    items: [{ icon: 'phone', label: '05•• ••• •• 77', sub: 'tanımadığın hat', at: 'telefon hattı', color: '#F87171' }] } },
  { id: 'S02', from: 'Adına kayıtlı tüm', title: 'Sıfırla', type: 'Hook', props: { mode: 'stack', riser: false,
    beats: [{ text: 'Tüm hatları tara', at: 'adına kayıtlı tüm' }, { text: 'hukuken SIFIRLA', at: 'hukuken sıfırlamanın', color: '#93C5FD' }],
    items: [{ icon: 'phone', label: 'Mobil', at: 'tüm hatları' }, { icon: 'wifi', label: 'Sabit', at: 'tarayıp' }, { icon: 'x', label: 'Bayide iptal', at: 'tanımadıklarını' }, { icon: 'alert', label: 'BTK', at: 'beş net' }, { icon: 'gavel', label: 'Savcılık', at: 'anlatıyorum' }] } },
  { id: 'S03', from: 'Ancak tanımadığın', title: 'Yetmez', type: 'Hook', props: { mode: 'split', riser: false,
    beats: [{ text: 'Bayiden kapattırmak YETMEZ', at: 'tek başına', color: '#F87171' }, { text: 'eski suçlamalar geri gelebilir', at: 'eski suçlamalar' }],
    items: [{ icon: 'x', label: 'Sadece iptal', sub: 'Geçmiş açık kalır', at: 'bayiden kapattırmak', color: '#F87171' }, { icon: 'gavel', label: 'Hukuki hamle', sub: '5. adım', at: 'hukuki hamleyi', color: '#4ADE80' }] } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Tüm mobil hatlarını listele', icon: 'phone', org: 'BTK · e-Devlet' } },
  { id: 'S05', from: 'e-Devlet’e giriş', title: 'Arama', type: 'Search', props: { portal: 'edevlet', query: 'Mobil Hat Sorgulama', type: 'mobil hat', typeEnd: 'yaz', resultsAt: 'bilgi teknolojileri', click: 'hizmetine tıkla', results: [{ title: 'Mobil Hat Sorgulama', org: 'Bilgi Teknolojileri ve İletişim Kurumu' }] } },
  { id: 'S06', from: 'Türkiye’deki tüm', title: 'Hatlar', type: 'Table', props: { portal: BTK, breadcrumb: 'BTK  ›  Mobil Hat Sorgulama', title: 'Adınıza kayıtlı hatlar',
    columns: ['Numara', 'Operatör', 'Tür', 'Durum'], widths: [1.2, 1.2, 1, 1],
    rows: [{ cells: ['05•• ••• •• 21', 'Örnek GSM', 'Faturalı', { pill: 'Senin', tone: 'ok' }], at: 'gsm operatörlerinde' }, { cells: ['05•• ••• •• 77', 'Örnek Mobil', 'Faturasız', { pill: 'Tanımıyorum', tone: 'danger', at: 'tek ekranda' }], at: 'faturalı' }],
    highlight: { row: 1, at: 'tek ekranda' }, note: 'Temsili eğitim ekranı' } },
  { id: 'S07', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Sabit hat ve interneti de kontrol et', icon: 'wifi', variant: 'giant' } },
  { id: 'S08', from: 'Arama çubuğuna Sabit', title: 'Sabit', type: 'Search', props: { portal: 'edevlet', query: 'Sabit Hat Sorgulama', type: 'sabit hat', typeEnd: 'yazarak', resultsAt: 'ev telefonu', results: [{ title: 'Sabit Hat Sorgulama', org: 'Bilgi Teknolojileri ve İletişim Kurumu' }] } },
  { id: 'S09', from: 'Bayi görevlisi', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Bayi', items: ['“Hat yıllar önce açılmış”', '“Borç ödenmeden kapatamayız”'], at: 'bayi görevlisi' },
    right: { title: 'Senin cevabın', items: ['“İmza bana ait değil”', '“Islak imzalı sözleşmeyi çıkarın”'], at: 'vereceğin net' } } },
  { id: 'S10', from: 'Şimdi aynı gün', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Aynı gün bayide', at: 'aynı gün', mark: ['Aynı'] }, { text: 'kesin adım', at: 'kesin adıma' }], icon: 'building', hits: ['kesin adıma'] } },

  { id: 'S11', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'Aynı gün bayiye gidip kapattır', icon: 'x', color: '#DC2626' } },
  { id: 'S12', from: 'Listede kullanmadığın', title: 'İptal belgesi', type: 'Doc', props: { title: 'HAT İPTAL BELGESİ', subtitle: 'Örnek Mobil Yetkili Ana Bayi', at: 'listede',
    body: 'Numara: 05•• ••• •• 77\nGerekçe: **Hat abonenin bilgisi dışında açılmıştır.**\n\nTarih: ••.••.2026  Saat: ••:••\nYetkili imza: ______', highlight: 'bilgin dışında', stamp: { text: 'İPTAL EDİLDİ', at: 'derhal iptal' }, signature: true,
    side: [{ icon: 'camera', title: 'Ekran görüntüsünü al', at: 'ekran görüntüsünü' }, { icon: 'id', title: 'Nüfus cüzdanıyla ana bayiye', at: 'nüfus cüzdanınla' }, { icon: 'doc', title: 'Tarihli, imzalı iptal belgesi', at: 'teslim al', color: '#16A34A' }] } },
  { id: 'S13', from: 'Sen e-Devlet mobil', title: 'Yorum', type: 'Question', props: { question: 'Sorguda bilmediğin eski bir numara çıktı mı?', comment: 'Bende 2 hat çıktı, ikisini de kapattırdım', at: 'sen e-devlet', commentAt: 'aşağıya' } },

  { id: 'S14', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'BTK resmi şikayet kaydı aç', icon: 'alert', variant: 'giant' } },
  { id: 'S15', from: 'e-Devlet’te BTK', title: 'Şikayet', type: 'Form', props: { portal: { name: 'BTK · Tüketici Şikayet Bildirim Sistemi', brand: '#1D4ED8', url: 'www.turkiye.gov.tr' }, title: 'Yeni şikayet',
    fields: [{ label: 'Konu', value: 'İzinsiz hat açılışı', at: 'izinsiz hat' }, { label: 'Operatör / bayi', value: 'Örnek Mobil · Örnek Bayi', at: 'operatör ve' }, { label: 'Ekler', value: 'Ekran görüntüsü + iptal belgesi', at: 'iptal belgeni' }],
    submit: { label: 'Şikayet oluştur', at: 'şikayet oluştur' }, success: { title: 'İnceleme başlatıldı' } } },
  { id: 'S16', from: 'Çoğu rehber', title: 'Hat güvenliği', type: 'Checklist', props: { title: 'BTK hat güvenliği kartı', at: 'tek kartta',
    items: [{ text: 'Mobil Hat Sorgulama', at: 'kritik noktaları' }, { text: 'Sabit Hat Sorgulama', at: 'senin için' }, { text: 'Aynı gün ana bayide iptal belgesi', at: 'kontrol ve iptal' }, { text: 'BTK şikayeti + savcılık', at: 'ekran görüntüsünü' }] } },
  { id: 'S17', from: 'Tek bir hak kaybında', title: 'Abone', type: 'Cta', props: { text: 'Binlerce liralık hak kaybına izin verme', at: 'abone ol' } },
  { id: 'S18', from: 'Peki o hat', title: 'Akla', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'Hat bir dolandırıcılıkta kullanıldıysa?', at: 'dolandırıcılıkta', mark: ['kullanıldıysa?'] }, { text: 'Kendini nasıl aklayacaksın?', at: 'soruşturmadan' }], icon: 'gavel', hits: ['soruşturmadan'] } },

  { id: 'S19', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Savcılığa bildirimle kendini akla', icon: 'gavel' } },
  { id: 'S20', from: 'O hat kapatılmadan', title: 'Suç duyurusu', type: 'Flow', props: { nodes: [{ icon: 'doc', title: 'Belgelerin', sub: 'iptal + BTK kaydı', at: 'elindeki belgelerle' }, { icon: 'gavel', title: 'Cumhuriyet Başsavcılığı', at: 'cumhuriyet başsavcılığı' }, { icon: 'shield', title: 'Dosya numaranı sakla', sub: 'suç duyurusu', at: 'dosya numaranı', color: '#16A34A' }] } },
  { id: 'S21', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'Yazılı itiraz + BTK', at: 'bayideki yazılı' }, { label: 'Birkaç gün', sub: 'Hat kapanır', tone: 'ok', at: 'birkaç gün' }, { label: 'Savcılık tutanağı', sub: 'Ömür boyu hukuki güvence', tone: 'ok', at: 'savcılık tutanağın' }] } },
  { id: 'S22', from: 'Adına kayıtlı gizli', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: 'Hatların güvencede', at: 'adına kayıtlı gizli', mark: ['güvencede'] }, { text: 'Sırada: tapulu mülküne kilit', at: 'tapulu mülkünü', size: 54 }], big: { text: '🔒 TAPU', at: 'web tapu', color: '#1D4ED8', sub: 'işlem yapılmaz beyanı' }, icon: 'home' } },
];
