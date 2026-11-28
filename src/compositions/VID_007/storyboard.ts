/** VID_007 · İstifa eden işçinin kıdem tazminatı (haklı fesih) — kurgu verisi. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
  id: 'VID_007', title: 'İstifa Eden İşçi Kıdem Tazminatı Nasıl Alır? Haklı Fesih ve Noter İhtarname Rehberi', category: 'İş hukuku',
  steps: ['Haklı fesih şartı', 'Delil topla', 'İmza tuzağı', 'Noter ihtarı', 'Arabulucu / dava'],
  speed: { hookEnd: 'göstereceğim', hook: 1.3, body: 1.1 },
  accent: { a: '#4F46E5', b: '#16A34A' },
  teaser: { text: 'İşveren ödemezse faiziyle tahsil', from: 'ancak tek bir', unlock: 'beşinci adım' },
  keywords: { tazminat: '#86EFAC', 'haklı fesih': '#A5B4FC', noter: '#FCD34D', imzalama: '#FCA5A5' },
  thumb: { kicker: 'İSTİFA ETSEN BİLE', lines: [{ text: 'KIDEM' }, { text: 'TAZMİNATI', color: '#4ADE80' }, { text: 'ALABİLİRSİN' }], big: '₺', badge: 'MADDE 24' },
};

export const BOARD: BoardEntry[] = [
  { id: 'S01', from: 'İstifa eden işçi', title: 'Yanlış inanç', type: 'Hook', props: { mode: 'split',
    beats: [{ text: '“İstifa eden tazminat alamaz”', at: 'istifa eden' }, { text: 'TAMAMEN YANLIŞ', at: 'tamamen yanlıştır', color: '#F87171' }],
    items: [{ icon: 'x', label: 'Standart istifa', sub: 'Tazminat yanar', at: 'asla kıdem', color: '#F87171' }, { icon: 'gavel', label: 'Haklı fesih', sub: 'Tazminat senin', at: 'tamamen yanlıştır', color: '#4ADE80' }] } },
  { id: 'S02', from: 'İşveren yasal', title: 'Madde 24', type: 'Hook', props: { mode: 'reveal', riser: false,
    beats: [{ text: 'İşveren yükümlülüğünü ihlal ediyorsa', at: 'işveren yasal' }, { text: 'kendi çıkışını ver', at: 'kendi çıkışını', color: '#A5B4FC' }, { text: '5 net adım', at: 'beş net', color: '#FDE68A' }],
    reveal: { text: '₺ TAZMİNAT', at: 'kıdem tazminatını alabilirsin', color: '#4ADE80', sub: 'İş Kanunu madde 24' } } },
  { id: 'S03', from: 'Ancak tek bir', title: 'İmza tuzağı', type: 'Hook', props: { mode: 'alarm', riser: false,
    beats: [{ text: 'TEK BİR YANLIŞ İMZA', at: 'yanlış imzayla', color: '#F87171' }, { text: 'yılların tazminatı saniyede yanar', at: 'yılların' }],
    reveal: { text: 'O KAĞIT', at: 'tehlikeli kağıdı', color: '#FDE68A', sub: '3. adımda gösteriyorum' } } },

  { id: 'S04', from: 'Birinci adım', title: 'ADIM 1', type: 'Step', props: { n: 1, total: 5, title: 'Haklı fesih şartlarını doğrula', icon: 'scale', org: 'İş Kanunu md. 24' } },
  { id: 'S05', from: 'Maaşın sözleşmedeki', title: 'Şartlar', type: 'Cards', props: { title: 'Bunlardan biri varsa haklı fesih hakkın var',
    cards: [{ icon: 'clock', title: 'Maaş geç yatıyor', sub: '20 gün / düzenli gecikme', at: 'geç yatıyorsa' }, { icon: 'money', title: 'Elden ödeme, düşük sigorta', at: 'elden ödenip' }, { icon: 'calendar', title: 'Mesai / tatil ücreti yok', at: 'fazla mesailerin' }, { icon: 'alert', title: 'İzin yok · mobbing', at: 'yıllık izinlerin', tone: 'danger' }], hits: ['haklı fesih hakkın'] } },
  { id: 'S06', from: 'İkinci adım', title: 'ADIM 2', type: 'Step', props: { n: 2, total: 5, title: 'Ayrılmadan önce eksiksiz delil topla', icon: 'doc', variant: 'giant' } },
  { id: 'S07', from: 'e-Devlet’ten barkodlu', title: 'Hizmet dökümü', type: 'Search', props: { portal: 'edevlet', query: 'SGK Tescil ve Hizmet Dökümü', type: 'barkodlu', typeEnd: 'indir', resultsAt: 'indir', results: [{ title: 'SGK Tescil ve Hizmet Dökümü (Barkodlu)', org: 'Sosyal Güvenlik Kurumu' }] } },
  { id: 'S08', from: 'Banka maaş dekontlarını', title: 'Yedekle', type: 'Cards', props: { title: 'Hepsini kişisel telefonuna yedekle',
    cards: [{ icon: 'receipt', title: 'Maaş dekontları + bordrolar', at: 'banka maaş' }, { icon: 'calendar', title: 'Vardiya çizelgeleri', at: 'vardiya' }, { icon: 'msg', title: 'İş e-postaları + yazışmalar', at: 'iş e-postalarını' }, { icon: 'phone', title: 'Kişisel telefon / disk', sub: 'Şirket cihazına güvenme', at: 'kişisel telefonuna', tone: 'ok' }] } },
  { id: 'S09', from: 'İnsan kaynakları sana', title: 'Net cevap', type: 'Compare', props: {
    wrong: { title: 'İK', items: ['“İstifa dilekçeni ver”', '“Tazminatı sonra hallederiz”'], at: 'insan kaynakları' },
    right: { title: 'Senin cevabın', items: ['“Haklı fesih gerekçelerim mevcut”', '“Noter ihtarnamesi dışında imza yok”'], at: 'vereceğin net' } } },
  { id: 'S10', from: 'Şimdi tüm tazminatı', title: 'Geçiş', type: 'Statement', props: { kicker: 'Sıradaki', lines: [{ text: 'En büyük tuzak', at: 'en büyük', mark: ['tuzak'] }], big: { text: 'İMZA', at: 'tuzağa', color: '#DC2626', sub: 'tüm tazminatı yakabilir' }, icon: 'alert' } },

  { id: 'S11', from: 'Üçüncü adım', title: 'ADIM 3', type: 'Step', props: { n: 3, total: 5, title: 'En büyük tuzağa sakın düşme', icon: 'alert', color: '#DC2626' } },
  { id: 'S12', from: 'İnsan kaynaklarının önüne', title: 'O kağıt', type: 'Doc', props: { title: 'İSTİFA DİLEKÇESİ', subtitle: 'Örnek Ltd. Şti. İnsan Kaynakları’na', at: 'insan kaynaklarının',
    body: '**Kendi isteğimle istifa ediyorum.**\n\n**Hiçbir alacağım yoktur.**\n\nAd Soyad: A*** S****   İmza: ______',
    highlight: 'kendi isteğimle', side: [{ icon: 'x', title: 'KESİNLİKLE İMZALAMA', sub: 'Standart istifa dilekçesi', at: 'kesinlikle imzalama', color: '#DC2626' }, { icon: 'alert', title: 'İmzalarsan', sub: 'tüm tazminat hakkın yanar', at: 'o imzayı', color: '#DC2626' }] } },
  { id: 'S13', from: 'Senin işyerinde', title: 'Yorum', type: 'Question', props: { question: 'Senin işyerinde de maaş gecikmesi yüzünden ayrılan oldu mu?', comment: 'Bize de istifa imzalatmaya çalıştılar', at: 'senin işyerinde', commentAt: 'aşağıya' } },

  { id: 'S14', from: 'Dördüncü adım', title: 'ADIM 4', type: 'Step', props: { n: 4, total: 5, title: 'Noterden haklı fesih ihtarnamesi gönder', icon: 'doc', variant: 'giant', org: 'İşe gitmeyi bırakmadan önce' } },
  { id: 'S15', from: 'İşe gitmeyi bırakmadan', title: 'İhtarname', type: 'Doc', props: { title: 'İHTARNAME', subtitle: 'Örnek Noterliği aracılığıyla · Örnek Ltd. Şti.’ne', at: 'bir notere',
    body: 'İş Kanunu madde 24/II gereği iş sözleşmemi **haklı nedenle feshediyorum.** Gerekçeler: maaşın düzenli geç ödenmesi, ödenmeyen fazla mesai…\n\nKıdem tazminatım ile ödenmeyen mesai ve izin alacaklarımın **3 iş günü içinde IBAN numarama ödenmesini** talep ederim.',
    highlight: 'haklı nedenle', stamp: { text: 'NOTER ONAYLI', at: '3 iş' } } },
  { id: 'S16', from: 'Çoğu rehber', title: 'Özet kart', type: 'Checklist', props: { title: 'Haklı fesih adım kartı', at: 'tek kartta',
    items: [{ text: 'Md. 24 gerekçesi var mı?', at: 'kritik noktaları' }, { text: 'Hizmet dökümü + deliller yedekte', at: 'senin için' }, { text: 'Standart istifa dilekçesi imzalanmaz', at: 'haklı fesih sırasını' }, { text: 'Noter ihtarnamesi: 3 iş günü', at: 'ekran görüntüsünü' }] } },
  { id: 'S17', from: 'Yarın karşına', title: 'Abone', type: 'Cta', props: { text: 'Hukuki tuzaklarda hazırlıksız yakalanma', at: 'abone ol' } },
  { id: 'S18', from: 'Peki noter ihtarnamesine', title: 'Ödemezse', type: 'Statement', props: { kicker: 'Peki ya…', lines: [{ text: 'İşveren yine de ödemezse?', at: 'ödemeyi yapmazsa', mark: ['ödemezse?'] }, { text: 'En yüksek mevduat faiziyle tahsil', at: 'en yüksek' }], icon: 'money', hits: ['en yüksek'] } },

  { id: 'S19', from: 'Beşinci adım', title: 'ADIM 5', type: 'Step', props: { n: 5, total: 5, title: 'Arabuluculuk ve iş mahkemesi', icon: 'gavel' } },
  { id: 'S20', from: 'İşveren ödeme yapmazsa', title: 'Yol', type: 'Flow', props: { title: 'Ödeme yoksa izlenecek yol',
    nodes: [{ icon: 'building', title: 'Arabuluculuk Bürosu', sub: 'kimlik + ihtarname, ücretsiz', at: 'arabuluculuk bürosu' }, { icon: 'doc', title: 'Anlaşmama tutanağı', at: 'anlaşmama' }, { icon: 'gavel', title: 'İş mahkemesi', sub: 'dava aç', at: 'iş mahkemesinde' }, { icon: 'money', title: 'Faiziyle tahsil', sub: 'en yüksek mevduat faizi', at: 'mevduat faiziyle', color: '#16A34A' }] } },
  { id: 'S21', from: 'Süreç takvimi', title: 'Takvim', type: 'Timeline', props: { title: 'Süreç takvimi',
    points: [{ label: 'Noter ihtarı', at: 'noter ihtarı' }, { label: 'Arabuluculuk', sub: 'En fazla 3–4 hafta', tone: 'warn', at: 'zorunlu arabuluculuk' }, { label: 'İş mahkemesi', sub: 'Mevduat faizi işler', tone: 'ok', at: 'iş mahkemesi' }] } },
  { id: 'S22', from: 'Haklı fesihle', title: 'Sıradaki', type: 'Bank', props: { title: 'Kıdem tazminatın güvende', label: 'Kıdem tazminatı (temsilî)', amount: 84250, at: 'koruma altına',
    side: [{ icon: 'piggy', title: 'Eski şirketlerin BES kesintileri', sub: 'Senin adına unutulmuş olabilir', at: 'otomatik bes' }, { icon: 'shield', title: 'SGK şahıs ödemeleri', sub: 'e-Devlet’ten tara', at: 'sgk şahıs' }] } },
];
