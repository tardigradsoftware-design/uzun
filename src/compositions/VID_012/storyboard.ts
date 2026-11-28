/** VID_012 · Market raf/kasa fiyat farkı — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
  id: 'VID_012', title: 'Market Raf ve Kasa Fiyat Farkı Hakları Nelerdir? Etiket Şikayeti ve Para İadesi Rehberi', category: 'Tüketici hakları',
  steps: ['Kanıt fotoğrafı', 'Fişi al', 'HFA şikayeti', 'Farkı geri al', 'Gramaj kontrolü'],
  speed: { hookEnd: 'göstereceğim', hook: 1.3, body: 1.1 },
  accent: { a: '#E11D48', b: '#16A34A' },
  teaser: { text: 'Gizli gramaj oyununu yakala', from: 'üstelik', unlock: 'beşinci adım' },
  keywords: { etiket: '#FCD34D', kasa: '#FCA5A5', 'düşük fiyat': '#86EFAC', HFA: '#93C5FD' },
  thumb: { kicker: 'MARKETTE', lines: [{ text: 'RAF' }, { text: '≠ KASA', color: '#F87171' }, { text: 'FİYATI?' }], big: '₺', badge: 'DÜŞÜK OLAN GEÇERLİ' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Markette veya', title: 'Fiyat farkı', type: 'Hook', props: { mode: 'split',
    beats: [{ text: 'Rafta başka, kasada başka?', at: 'raftaki fiyat' }, { text: 'Bahaneyi KABUL ETME', at: 'kesinlikle kabul', color: '#F87171' }],
    items: [{ icon: 'tag', label: 'Raf: 49,90 ₺', sub: 'etiket', at: 'raftaki', color: '#4ADE80' }, { icon: 'receipt', label: 'Kasa: 64,90 ₺', sub: 'okutulan', at: 'kasada okutulan', color: '#F87171' }] } },
  { id: 'S02', from: '6502 sayılı', title: 'Düşük geçerli', type: 'Hook', props: { mode: 'reveal', riser: false,
    beats: [{ text: '6502 sayılı kanun madde 54', at: 'madde 54' }, { text: 'Kasada direnirlerse: 5 adım', at: 'kasada direnirlerse', color: '#FDE68A' }],
    reveal: { text: '49,90 ₺', at: 'düşük fiyat', color: '#4ADE80', sub: 'tüketici lehine olan geçerli' } } },
  { id: 'S03', from: 'Üstelik', title: 'Farkı al', type: 'Hook', props: { mode: 'countdown', riser: false,
    beats: [{ text: 'Sadece ceza değil…', at: 'sadece mağazaya' }, { text: 'FARKI KURUŞUNA KADAR GERİ AL', at: 'fazla ödediğin', color: '#4ADE80' }],
    count: { from: 0, to: 15, at: 'dördüncü adımda', until: 'kuruşuna', suffix: ' ₺' } } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Raftan ayrılmadan kanıt fotoğrafı çek', icon: 'camera' } },
  { id: 'S05', from: 'Farkı gördüğün', title: 'Kare', type: 'Cards', props: { title: 'Tek karede net okunmalı',
    cards: [{ icon: 'tag', title: 'Ürün adı + gramaj', at: 'ürünün adı' }, { icon: 'receipt', title: 'Barkod numarası', at: 'barkod numarası' }, { icon: 'money', title: 'Düşük raf fiyatı', at: 'düşük fiyatı', tone: 'ok' }], hits: ['fotoğraf çek'] } },
  { id: 'S06', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Sorumluya kanunu hatırlat, fişi al', icon: 'receipt', variant: 'giant' } },
  { id: 'S07', from: 'Mağaza müdürüne', title: 'Fiş', type: 'Doc', props: { title: 'KASA FİŞİ', subtitle: 'Örnek Market · Merkez Şb.', at: 'mağaza müdürüne',
    body: 'Ürün: Örnek Kahve 250 g\nBarkod: **869••••••••42**\nTutar: **64,90 TL**\n\nRaf etiketi: 49,90 TL', highlight: 'kasa fişini', side: [{ icon: 'scale', title: '“Düşük fiyat uygulanmalı”', sub: 'sakin şekilde söyle', at: 'sakin şekilde' }, { icon: 'receipt', title: 'Fişi asla atma', sub: 'barkod eşleşmesi en güçlü kanıt', at: 'kesinlikle atma', color: '#16A34A' }] } },
  { id: 'S08', from: 'Kasiyer veya mağaza', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Kasiyer', items: ['“Etiket eski kalmış”', '“Sistem ne diyorsa o”'], at: 'kasiyer veya' },
    right: { title: 'Senin cevabın', items: ['“Fiyat Etiketi Yönetmeliği gereği düşük fiyat”', '“Faturamı kesin”'], at: 'vereceğin net' } } },
  { id: 'S09', from: 'Şimdi ceza', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Ceza bildirimi', at: 'ceza bildirimine', mark: ['Ceza'] }], icon: 'alert', hits: ['ceza bildirimine'] } },

  { id: 'S10', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'HFA Mobil veya e-Devlet şikayeti aç', icon: 'phone' } },
  { id: 'S11', from: 'Telefonuna Haksız', title: 'HFA', type: 'Phone', props: { app: 'HFA Mobil · Ticaret Bakanlığı', appColor: '#B45309',
    items: [{ title: 'Yeni bildirim', at: 'hfa mobil' }, { title: 'Şikayet türü', sub: 'Etiket ve Kasa Fiyat Farkı', tone: 'ok', right: '✓', at: 'etiket ve kasa' }, { title: 'Şube adı + açık adres', sub: 'Örnek Market · Merkez Şb.', at: 'tam şube' }, { title: 'Ekler', sub: 'Raf fotoğrafı + kasa fişi', at: 'raf etiketi fotoğrafı' }],
    tap: { item: 3, at: 'yükleyerek gönder', action: 'Gönder' }, side: [{ icon: 'search', title: 'veya e-Devlet', sub: 'Haksız Fiyat Artışı Şikayet Bildirimi', at: 'e-devlet’te' }, { icon: 'gavel', title: 'Mağazaya idari para cezası', at: 'idari para', color: '#DC2626' }] } },
  { id: 'S12', from: 'Senin de başına', title: 'Yorum', type: 'Question', props: { question: 'Senin de rafta ucuz, kasada pahalı çıktı mı?', comment: 'Kasada farkı geri aldım!', at: 'senin de', commentAt: 'aşağıya' } },

  { id: 'S13', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Fazla ödediğin farkı geri al', icon: 'refund', variant: 'giant' } },
  { id: 'S14', from: 'Sadece ceza kestirmekle', title: 'İade', type: 'Calc', props: { title: 'Ceza yetmez: farkı da al', side: 'Aynı fiş ve fotoğrafla Tüketici Hakem Heyeti’ne ücretsiz bedel iadesi başvurusu.', at: 'aradaki farkı',
    items: [{ label: 'Kasada ödenen', value: 64.9 }, { label: 'Raf fiyatı', value: -49.9 }], totalLabel: 'İade edilecek fark', note: 'Temsilî tutarlar' } },
  { id: 'S15', from: 'Çoğu rehber', title: 'Özet kart', type: 'Checklist', props: { title: 'Etiket hakları özet kartı', at: 'tek kartta',
    items: [{ text: 'Raf fotoğrafı: ad + barkod + fiyat', at: 'kritik noktaları' }, { text: 'Kasa fişini sakla', at: 'senin için' }, { text: 'HFA Mobil: Etiket ve Kasa Fiyat Farkı', at: 'kasa başında' }, { text: 'Hakem heyeti: fark iadesi', at: 'ekran görüntüsünü' }] } },
  { id: 'S16', from: 'Yarın karşına', title: 'Abone', type: 'Cta', props: { text: 'Hukuki tuzaklarda hazırlıksız yakalanma', at: 'abone ol' } },
  { id: 'S17', from: 'Peki fiyat farkı dışında', title: 'Gramaj', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'Gizli gramaj oyunu', at: 'gizli gramaj', mark: ['gramaj'] }], icon: 'search', hits: ['gizli gramaj'] } },

  { id: 'S18', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Gramaj ve gizli zam kontrolü', icon: 'chart' } },
  { id: 'S19', from: 'Etikette birim', title: 'Birim fiyat', type: 'Compare', props: {
    wrong: { title: 'Gizli', items: ['Sadece paket fiyatı', 'Birim fiyat yok'], at: 'birim fiyatı gizleyen' },
    right: { title: 'Zorunlu', items: ['Kilo / litre fiyatı yazmalı', 'Aynı ekrandan bildir'], at: 'aynı ekrandan' } } },
  { id: 'S20', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'HFA bildirimi', at: 'hfa mobil' }, { label: 'Aynı hafta denetim', sub: 'Her etikete ayrı ceza', tone: 'danger', at: 'aynı hafta' }, { label: 'Fark iadesi', sub: 'Hakem heyetinden kesin', tone: 'ok', at: 'fark iaden' }] } },
  { id: 'S21', from: 'Market kasasında', title: 'Sıradaki', type: 'Statement', props: { kicker: 'Tamamlandı', lines: [{ text: 'Kasada fazla ödemeyeceksin', at: 'market kasasında', mark: ['ödemeyeceksin'] }, { text: 'Sırada: “kullanıcı hatası” bahanesi', at: 'kullanıcı hatası', size: 54 }], big: { text: '6 AY', at: '6 ay', color: '#16A34A', sub: 'ücretsiz sıfır ürün' }, icon: 'phone' } },
];
