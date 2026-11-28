/** VID_006 · Kredi kartı aidatı nakit iadesi — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

const THH = { name: 'Tüketici Hakem Heyeti Başvuru', brand: '#B45309', url: 'www.turkiye.gov.tr' };
export const META: Meta = {
  id: 'VID_006', title: 'Kredi Kartı Aidatı Nasıl Geri Alınır? 10 Yıla Kadar Geriye Dönük e-Devlet İade Rehberi', category: 'Bankacılık / Tüketici hakları',
  steps: ['Kesintiyi belgele', 'Yazılı talep', 'Hakem heyeti', 'Açıklama + belge', '10 yıl geriye'],
  speed: { hookEnd: 'geri alabilirsin', hook: 1.3, body: 1.1 },
  accent: { a: '#D97706', b: '#16A34A' },
  teaser: { text: 'Geriye dönük 10 yılın aidatı', from: 'üstelik', unlock: 'beşinci adım' },
  keywords: { aidat: '#FCD34D', nakit: '#86EFAC', puan: '#FCA5A5', ekstre: '#93C5FD' },
  thumb: { kicker: 'KREDİ KARTI', lines: [{ text: 'AİDATINI' }, { text: 'NAKİT', color: '#4ADE80' }, { text: 'GERİ AL' }], big: '10 YIL', bigColor: '#FACC15', badge: 'e-DEVLET' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'Kredi kartından', title: 'Aidat', type: 'Hook', props: { mode: 'reveal',
    beats: [{ text: 'Her yıl kesilen kart aidatı', at: 'kredi kartından' }, { text: 'Bankaya BIRAKMA', at: 'bankaya bırakmak', color: '#FCD34D' }],
    reveal: { text: '₺ NAKİT', at: 'zorunda değilsin', color: '#4ADE80' },
    items: [{ icon: 'card', label: 'Yıllık üyelik', sub: '−₺•••', at: 'yüksek üyelik', color: '#F87171' }, { icon: 'receipt', label: 'Ekstre', sub: 'kesinti', at: 'her yıl', color: '#FBBF24' }] } },
  { id: 'S02', from: 'Müşteri hizmetlerinin', title: 'Puan değil', type: 'Hook', props: { mode: 'split', riser: false,
    beats: [{ text: 'Puan teklifine HAYIR', at: 'puan veya', color: '#F87171' }, { text: '5 net adımda nakit iade', at: 'beş net', color: '#4ADE80' }],
    items: [{ icon: 'x', label: 'Puan / harcama sözü', sub: 'Banka teklifi', at: 'puan veya', color: '#F87171' }, { icon: 'money', label: 'Nakit iade', sub: 'Senin hakkın', at: 'nakit olarak', color: '#4ADE80' }] } },
  { id: 'S03', from: 'Üstelik', title: '10 yıl', type: 'Hook', props: { mode: 'countdown', riser: false,
    beats: [{ text: 'Sadece bu yıl değil…', at: 'sadece bu yıl' }, { text: 'GERİYE DÖNÜK', at: 'geriye dönük', color: '#FDE68A' }],
    count: { from: 2026, to: 2016, at: 'beşinci adımda', until: '10 yıllık' }, reveal: { text: '10 YIL', at: '10 yıllık', color: '#FDE68A', sub: 'tüm kart aidatları' } } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Kesintiyi belgele', icon: 'receipt' } },
  { id: 'S05', from: 'Mobil bankacılık', title: 'Ekstre', type: 'Phone', props: { app: 'Örnek Bank · Kartlarım', appColor: '#1E40AF',
    items: [{ title: 'Kartlarım ve Ekstrelerim', sub: 'Menü', at: 'kartlarım' }, { title: 'Dönem ekstresi · Mart', sub: 'Yıllık üyelik ücreti', right: '−₺•••', tone: 'danger', at: 'yıllık üyelik' }, { title: 'PDF olarak indir', at: 'pdf' }],
    tap: { item: 2, at: 'pdf', action: 'Ekstre PDF indirildi' }, side: [{ icon: 'phone', title: 'Mobil veya internet şubesi', at: 'mobil bankacılık' }, { icon: 'receipt', title: 'Aidatın kesildiği ayın ekstresi', sub: 'PDF olarak sakla', at: 'dönem ekstresini' }] } },
  { id: 'S06', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Bankaya yazılı nakit iade talebi aç', icon: 'msg', variant: 'giant', org: 'Telefon değil, yazılı kayıt' } },
  { id: 'S07', from: 'Telefonla aramak', title: 'Destek formu', type: 'Form', props: { portal: { name: 'Örnek Bank · İletişim / Destek Formu', brand: '#1E40AF', url: 'internetsube.ornekbank.com.tr' }, title: 'Yeni talep',
    fields: [{ label: 'Konu', value: 'Kart aidatı nakit iadesi', at: 'destek formu' }, { label: 'Açıklama', value: '6502 s. kanun · aidatsız kart sunulmadı · nakit iade', at: 'metne' }],
    submit: { label: 'Gönder', at: 'nakit olarak kartına' }, success: { title: 'Talep oluşturuldu' } } },
  { id: 'S08', from: 'Banka reddederse', title: 'Kayıt al', type: 'Warn', props: { big: 'KAYDET', title: 'Ret veya puan dayatması gelirse yanıtın ekran görüntüsünü al', at: 'banka reddederse', tone: 'warn' } },
  { id: 'S09', from: 'Banka temsilcisi', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'Temsilci', items: ['“Nakit iade edemeyiz”', '“Yarısını puan verelim”'], at: 'banka temsilcisi' },
    right: { title: 'Senin cevabın', items: ['“Puan veya harcama sözü kabul etmiyorum”', '“Tamamını nakit iade edin”'], at: 'vereceğin net' } } },
  { id: 'S10', from: 'Şimdi ücretsiz', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'Ücretsiz hakem heyeti', at: 'ücretsiz', mark: ['ücretsiz'] }], big: { text: '0 ₺', at: 'hakem heyeti', color: '#16A34A', sub: 'başvuru ücreti' }, icon: 'scale' } },

  { id: 'S11', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'e-Devlet’ten Tüketici Hakem Heyeti’ne gir', icon: 'gavel' } },
  { id: 'S12', from: 'e-Devlet arama', title: 'Arama', type: 'Search', props: { portal: 'edevlet', query: 'Tüketici Hakem Heyetlerine Başvuru', type: 'tüketici hakem', typeEnd: 'yaz', resultsAt: 'uygulamaya git', click: 'yeni başvuru', results: [{ title: 'Tüketici Hakem Heyetlerine Başvuru', org: 'Ticaret Bakanlığı' }] } },
  { id: 'S13', from: 'Şikayet Edilen Firma', title: 'Başvuru', type: 'Form', props: { portal: THH, breadcrumb: 'Tüketici Başvuruları  ›  Yeni Başvuru', title: 'Yeni başvuru',
    fields: [{ label: 'Şikayet edilen firma (vergi no)', value: 'Örnek Bank A.Ş. · ••••••3301', at: 'vergi numarasını' }, { label: 'Uyuşmazlık türü', value: 'Finansal Hizmetler', at: 'finansal hizmetler' }, { label: 'Talep türü', value: 'Bedel İadesi', at: 'bedel iadesi' }, { label: 'Tutar', value: '••• TL', at: 'tutar kutusuna' }],
    submit: { label: 'Devam', at: 'aidat miktarını' } } },
  { id: 'S14', from: 'Senin bankan da', title: 'Yorum', type: 'Question', props: { question: 'Senin bankan da puan verip kapatmaya çalıştı mı?', comment: 'Hakem heyetinden tam iade aldım!', at: 'senin bankan', commentAt: 'aşağıya' } },

  { id: 'S15', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Açıklamayı yaz, belgeleri yükle', icon: 'doc', variant: 'giant' } },
  { id: 'S16', from: 'Açıklama alanına', title: 'Açıklama', type: 'Doc', props: { title: 'BAŞVURU AÇIKLAMASI', subtitle: 'Tüketici Hakem Heyeti', at: 'açıklama alanına',
    body: 'Kesinti tarihi: ••.03.2026 · Kart: **•••• 4821**\n\nBanka iademi reddetmiştir. **Haksız kart aidatının iadesini** talep ederim.',
    highlight: 'son dört', stamp: { text: 'ONAYLANDI', at: 'başvuruyu onayla' }, side: [{ icon: 'receipt', title: 'Ekstre PDF', at: 'ekstre pdf' }, { icon: 'msg', title: 'Banka ret görüntüsü', at: 'ret görüntüsünü' }] } },
  { id: 'S17', from: 'Çoğu rehber', title: 'Özet kart', type: 'Checklist', props: { title: 'Kart aidatı iade özet kartı', at: 'tek kartta',
    items: [{ text: 'Ekstre PDF (aidat ayı)', at: 'kritik noktaları' }, { text: 'Yazılı talep: nakit, puan değil', at: 'senin için' }, { text: 'Finansal Hizmetler · Bedel İadesi', at: 'başvuru alanlarını' }, { text: 'Ekstre + ret görüntüsünü yükle', at: 'ekran görüntüsünü' }] } },
  { id: 'S18', from: 'Hak kaybı', title: 'Abone', type: 'Cta', props: { text: 'Bu rehberi tekrar aramak zorunda kalma', at: 'abone ol' } },
  { id: 'S19', from: 'Sadece son yılla', title: 'Geçmiş yıllar', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'Geçmiş yıllardaki kesintiler?', at: 'geçmiş yıllardaki', mark: ['kesintiler?'] }, { text: 'Tek hamlede geri al', at: 'tek hamlede' }], icon: 'refund', hits: ['tek hamlede'] } },

  { id: 'S20', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Geçmiş 10 yıllık aidatları unutma', icon: 'calendar' } },
  { id: 'S21', from: 'Sadece bu yıl değil', title: '10 yıl', type: 'Chart', props: { title: 'Son 10 yılın aidatları tek başvuruda', side: 'Ekstreleri bankadan iste, tamamı için ücretsiz nakit iade kararı çıkart.', at: 'son 10 yılda', unit: ' ₺',
    bars: [{ label: '2017', value: 180 }, { label: '2019', value: 260 }, { label: '2021', value: 390 }, { label: '2023', value: 640 }, { label: 'Toplam', value: 2950, tone: 'ok' }], note: 'Temsilî örnek · gerçek tutarlar karta göre değişir' } },
  { id: 'S22', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'Yazılı talep', sub: 'Bankaya', at: 'banka yazılı' }, { label: '7–15 iş günü', sub: 'Banka dönüşü', at: '7 ila' }, { label: 'Hakem heyeti', sub: '2–4 ayda nakit iade kararı', tone: 'ok', at: 'hakem heyeti' }] } },
  { id: 'S23', from: 'Kredi kartı aidatını', title: 'Sıradaki', type: 'Bank', props: { title: 'Kart aidatını bankaya bırakmadın', label: 'Aidat iadesi (temsilî)', amount: 640, at: 'bankaya bırakmadın',
    side: [{ icon: 'shield', title: 'Kredi hayat sigortası iaden', sub: 'Bankada bekliyor olabilir', at: 'hayat sigortası' }, { icon: 'refund', title: 'Kesintisiz geri al', sub: 'Sıradaki videoda', at: 'kesintisiz' }] } },
];
