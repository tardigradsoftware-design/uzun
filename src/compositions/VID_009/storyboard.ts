/** VID_009 · Yasal kira artışı ve kiracı koruması — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
  id: 'VID_009', title: 'Yasal Kira Artış Oranı Nasıl Hesaplanır? Ev Sahibi Yüksek Zam İsterse Kiracı Ne Yapmalı?', category: 'Kira hukuku',
  steps: ['Yasal tavan', '5 yıl kuralı', 'Açıklamalı EFT', 'Tahliye tuzağı', 'Yazılı iletişim'],
  speed: { hookEnd: 'göstereceğim', hook: 1.3, body: 1.1 },
  accent: { a: '#0F766E', b: '#D97706' },
  teaser: { text: 'Ev sahibi hesabı kapatırsa?', from: 'fakat', unlock: 'dördüncü adım' },
  keywords: { TÜFE: '#FCD34D', tahliye: '#FCA5A5', kira: '#5EEAD4', PTT: '#FCD34D' },
  thumb: { kicker: 'KİRACILAR DİKKAT', lines: [{ text: 'YASAL' }, { text: 'KİRA ZAMMI', color: '#FACC15' }, { text: 'NE KADAR?' }], big: '%?', badge: 'TBK 344' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Kira sözleşmesi', title: 'Baskı', type: 'Hook', props: { mode: 'phone',
    beats: [{ text: 'Ev sahibi yüksek zam mı istiyor?', at: 'ev sahibin' }, { text: 'BOYUN EĞMEK ZORUNDA DEĞİLSİN', at: 'boyun eğmek', color: '#5EEAD4' }],
    items: [{ icon: 'msg', label: 'Çevrede kiralar uçtu, zam %80!', sub: 'Ev sahibi', at: 'yüksek ilanları', color: '#F87171' }, { icon: 'home', label: 'Ya öde ya çık.', sub: 'Ev sahibi', at: 'yasal oranın', color: '#F87171' }] } },
  { id: 'S02', from: 'Türk Borçlar Kanunu', title: 'Madde 344', type: 'Hook', props: { mode: 'reveal', riser: false,
    beats: [{ text: 'Türk Borçlar Kanunu', at: 'türk borçlar' }, { text: 'tam güvence: 5 net adım', at: 'tam güvenceye', color: '#5EEAD4' }],
    reveal: { text: 'MADDE 344', at: 'madde 344', color: '#FDE68A' } } },
  { id: 'S03', from: 'Fakat', title: 'Tahliye tuzağı', type: 'Hook', props: { mode: 'alarm', riser: false,
    beats: [{ text: 'Hesabını kapatabilir', at: 'hesabını kapatabilir', color: '#F87171' }, { text: 'seni temerrüde düşürmek için', at: 'temerrüde' }],
    reveal: { text: 'TAHLİYE TUZAĞI', at: 'tahliye tuzağını', color: '#FDE68A', sub: '4. adımda bozuyoruz' } } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Kesin yasal tavanı doğru hesapla', icon: 'chart', org: 'TÜİK · 12 aylık TÜFE ortalaması' } },
  { id: 'S05', from: 'Sözleşme yenileme ayının', title: 'TÜFE', type: 'Calc', props: { title: 'Tavan: 12 aylık TÜFE ortalaması', side: 'Sözleşmede yüksek oran yazsa bile konutta tek kuruş üstüne çıkılamaz.', at: '12 aylık tüfe',
    items: [{ label: 'Mevcut kira', value: 20000 }, { label: '12 aylık TÜFE ort. artışı (temsilî %••)', value: 8400 }], totalLabel: 'Yasal tavan', note: 'Temsilî oran · güncel oranı TÜİK’ten al' } },
  { id: 'S06', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: '5 yıl dolmadan tahliye ve tespit yok', icon: 'home', variant: 'giant' } },
  { id: 'S07', from: 'Aynı evde', title: '5 yıl', type: 'Timeline', props: { title: 'Beşinci kira yılını doldurana kadar',
    points: [{ label: '1. yıl', at: 'aynı evde' }, { label: 'Yasal TÜFE zammı', sub: 'düzenli öde', tone: 'ok', at: 'yasal tüfe zammını' }, { label: '5. yıl', sub: 'Öncesinde tespit davası yok', tone: 'warn', at: 'beşinci kira' }],
    card: { icon: 'shield', title: 'Seni tahliye edemez', sub: 'Yasal zammı gününde ödediğin sürece', at: 'asla tahliye' } } },
  { id: 'S08', from: 'Ev sahibin sana', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Ev sahibi', items: ['“Çevrede kiralar iki katına çıktı”', '“Ya bu rakamı öde ya çık”'], at: 'ev sahibin sana' },
    right: { title: 'Senin cevabın', items: ['“Yasal TÜFE tavanını ödüyorum”', '“Gününde banka hesabına yatırıyorum”'], at: 'vereceğin net' } } },
  { id: 'S09', from: 'Şimdi mahkemede', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Mahkemede seni koruyan', at: 'mahkemede' }, { text: 'EFT açıklaması', at: 'eft açıklamasına', mark: ['açıklaması'] }], icon: 'shield', hits: ['eft açıklamasına'] } },

  { id: 'S10', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'Kirayı zamanında ve açıklamalı yatır', icon: 'card' } },
  { id: 'S11', from: 'Ev sahibi telefonda', title: 'EFT', type: 'Form', props: { portal: 'banka', breadcrumb: 'Para Transferleri  ›  EFT / FAST', title: 'EFT / FAST',
    fields: [{ label: 'Alıcı', value: 'Ev sahibi · TR•• •••• •••• •••• •••• •••• 00', at: 'ev sahibinin banka', mono: true }, { label: 'Tutar', value: '28.400,00 TL (temsilî)', at: 'net tutarı' }, { label: 'Açıklama', value: '2026 yılı Kasım ayı yasal 12 aylık TÜFE artışlı kira bedeli', at: 'açıklama kısmına' }],
    submit: { label: 'Gönder', at: 'kira bedeli' }, success: { title: 'Kira gönderildi', sub: 'Açıklama: yasal TÜFE artışlı' } } },
  { id: 'S12', from: 'Senin ev sahibin', title: 'Yorum', type: 'Question', props: { question: 'Senin ev sahibin de yasal sınırın üstünde zam dayattı mı?', comment: 'Yasal oranı yatırdım, dava açamadı', at: 'senin ev', commentAt: 'aşağıya' } },

  { id: 'S13', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Hesap kapatılırsa B planı', icon: 'alert', variant: 'giant', color: '#DC2626' } },
  { id: 'S14', from: 'Ev sahibi seni', title: 'Bekleme', type: 'Warn', props: { big: 'BEKLEME!', title: 'Hesap kapanır veya para geri gelirse asla ödemeden bekleme', body: 'Amaç seni temerrüde düşürüp icra çekmek.', at: 'asla ödemeden' } },
  { id: 'S15', from: 'Hemen PTT', title: 'İki yol', type: 'Flow', props: { title: 'Parayı yine de resmi yoldan öde',
    nodes: [{ icon: 'post', title: 'PTT: Konutta Ödemeli', sub: 'ev sahibinin adresine', at: 'konutta ödemeli' }, { icon: 'gavel', title: 'Sulh Hukuk Mahkemesi', sub: 'Tevdi mahalli tayini', at: 'sulh hukuk' }, { icon: 'bank', title: 'Mahkeme hesabına yatır', at: 'mahkeme hesabına', color: '#16A34A' }] } },
  { id: 'S16', from: 'Çoğu rehber', title: 'Koruma kartı', type: 'Checklist', props: { title: 'Kiracı koruma kartı', at: 'tek kartta',
    items: [{ text: 'Tavan: 12 aylık TÜFE ortalaması', at: 'kritik noktaları' }, { text: '5 yıl dolmadan tespit/tahliye yok', at: 'senin için' }, { text: 'Gününde + açıklamalı EFT', at: 'yasal kira' }, { text: 'Hesap kapanırsa: PTT / tevdi mahalli', at: 'ekran görüntüsünü' }] } },
  { id: 'S17', from: 'Bu tür acil', title: 'Abone', type: 'Cta', props: { text: 'Acil anlar için rehber arşivin hazır olsun', at: 'abone ol' } },
  { id: 'S18', from: 'Süreci hukuken', title: 'Zırh', type: 'Statement', props: { kicker: 'Son kural', lines: [{ text: 'Süreci hukuken zırhla', at: 'hukuken', mark: ['zırhla'] }], icon: 'shield', hits: ['iletişimde'] } },

  { id: 'S19', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Yazılı iletişim kuralı', icon: 'msg' } },
  { id: 'S20', from: 'Ev sahibiyle zam', title: 'Yazılı', type: 'Sms', props: { title: 'Telefon değil, yazılı mesaj',
    messages: [{ from: 'Sen', text: 'Yasal 12 aylık TÜFE artışıyla kirayı her ay gününde yatırıyorum.', at: 'yazılı mesajla' }, { from: 'Ev sahibi', text: 'Bu rakamı kabul etmiyorum.', at: 'yasal oranda' }],
    verdict: { text: 'Ödeme iraden belge altında', at: 'belge altında', tone: 'ok' } } },
  { id: 'S21', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'Her ay gününde', sub: 'Doğru açıklamayla', at: 'her ay' }, { label: '5 yıl dolmadan', sub: 'Zam davası sonuçsuz', tone: 'ok', at: '5 yıl' }, { label: 'Tahliye yok', tone: 'ok', at: 'tahliye davasından' }] } },
  { id: 'S22', from: 'Kira artışında', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: 'Yasal tavanı korudun', at: 'kira artışında', mark: ['korudun'] }, { text: 'Sırada: internet aboneliğini cezasız kapat', at: 'internet veya', size: 54 }], big: { text: '0 ₺', at: 'cezasız kapatma', color: '#16A34A', sub: 'cayma bedeli' }, icon: 'wifi' } },
];
