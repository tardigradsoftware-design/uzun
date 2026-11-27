/**
 * VID_003 — Kredi Hayat Sigortası İptali ve Para İadesi (creative pass).
 * Scenes are anchored to spoken phrases; timing comes from the real narration alignment.
 * Run: npx tsx projects/vid-003/director.ts
 */
import { join } from 'node:path';
import { directStoryboard, loadAlignment, writeDirected, SceneSpec } from '../../pipeline/director/anchors';
import { projectPaths } from '../../pipeline/lib/paths';

const P = projectPaths('vid-003');
const al = loadAlignment(P.alignment);

const chapter = (step: number, title: string, icon: string, cue: string, from: string): SceneSpec => ({
  from, type: 'chapter', props: { step, total: 5, title, icon, cue }, transitionIn: { kind: 'maskReveal' }, intent: `Bölüm kartı — adım ${step}`,
});

const scenes: SceneSpec[] = [
  // ── Açılış ──────────────────────────────────────────────────────────────
  { from: 'Bankadan ihtiyaç', type: 'title', intent: 'Kanca: paranın bankada kalmak zorunda olmadığı vaadi',
    props: { kicker: 'Kredi hayat sigortası', title: 'Bu para bankada kalmak zorunda değil', subtitle: 'İhtiyaç · Taşıt · Konut kredisi', variant: 'words' } },
  { from: 'Sigortacılık mevzuatına göre', type: 'editorial', transitionIn: { kind: 'blurDissolve' }, intent: 'Yasal dayanak — güven inşası',
    props: { kicker: 'Mevzuat', headline: 'Kredi hayat sigortası yasal olarak zorunlu değil', body: 'Şubeye gitmeden poliçeni iptal edip ödediğin primi geri alabilirsin.', highlight: [{ word: 'şubeye', kind: 'underline' }, { word: 'geri', kind: 'marker' }], icon: 'Scale' } },
  { from: 'Hiçbir detayı atlamadan', type: 'process', transitionIn: { kind: 'zoomThrough' }, intent: 'Yol haritası: 5 adımın tamamı tek bakışta',
    props: { title: '5 net adım', steps: [
      { title: 'Cayma hakkı', sub: '30 gün kuralı', icon: 'CalendarClock' },
      { title: 'Poliçeyi bul', sub: 'e-Devlet sorgusu', icon: 'Search' },
      { title: 'Yazılı talep', sub: 'Şubeye gitmeden', icon: 'FileText' },
      { title: 'Faiz blöfü', sub: 'Karşı önlem', icon: 'ShieldAlert' },
      { title: 'B planı', sub: 'Şikâyet + tahkim', icon: 'Gavel' },
    ] } },
  { from: 'Şubeye gitmeden paranı', type: 'reveal', style: 'dramatic', transitionIn: { kind: 'cut' }, intent: 'Gerilim: bankaların ortak taktiği',
    props: { kicker: 'Dikkat · 4. adım', word: 'Faiz blöfü', cue: 'blöfüyle', subline: 'Bankaların neredeyse tamamı bu taktikle vazgeçirmeye çalışıyor', sublineFirst: true } },

  // ── Adım 1 ──────────────────────────────────────────────────────────────
  chapter(1, '30 gün cayma hakkını kontrol et', 'CalendarClock', 'birinci', 'Birinci adım'),
  { from: 'Krediyi çektiğin', type: 'stat', transitionIn: { kind: 'zoomThrough' }, intent: 'Sayı: ilk 30 günde primin tamamı',
    props: { kicker: 'İlk 30 gün', value: 100, prefix: '%', label: 'prim iadesi — tek kuruş kesinti yok', context: 'Poliçenin kesildiği günden itibaren 30 gün içinde iptal başvurusu yaparsan.', cue: 'yüzde', visual: 'units', preValue: '30 gün' } },
  { from: 'Otuz günü geçtiysen', type: 'timeline', transitionIn: { kind: 'slide' }, intent: 'Süreç: 30 gün sonrası da kayıp değil, gün bazlı iade',
    props: { kicker: '30 günü geçtiysen', events: [
      { label: '0', title: 'Poliçe kesildi' },
      { label: '30', title: 'Tam iade süresi biter', cue: 'otuz' },
      { label: '30+', title: 'Kalan günler kadar iade', cue: 'kalan' },
    ] } },

  // ── Adım 2 ──────────────────────────────────────────────────────────────
  chapter(2, 'Poliçe numaranı ve şirketi tespit et', 'Search', 'ikinci', 'İkinci adım'),
  { from: 'e-Devlet’e gir', type: 'process', transitionIn: { kind: 'blurDissolve' }, intent: 'Tıklama yolu: e-Devlet üzerinden poliçe sorgusu',
    props: { title: 'e-Devlet’ten poliçeni bul', steps: [
      { title: 'e-Devlet’e gir', sub: 'Giriş yap', icon: 'LogIn', cue: 'gir' },
      { title: 'Arama çubuğu', sub: 'Hayat Sigortası Poliçe Sorgulama', icon: 'Search', cue: 'arama' },
      { title: 'SBM hizmeti', sub: 'Sigorta Bilgi ve Gözetim Merkezi', icon: 'MousePointerClick', cue: 'Sigorta Bilgi' },
    ] } },
  { from: 'Aktif poliçenin üzerine', type: 'list', transitionIn: { kind: 'wipe' }, intent: 'Not alınacak 3 bilgi',
    props: { title: 'Aktif poliçeden not al', layout: 'grid', items: [
      { text: 'Poliçe numarası', icon: 'Hash', cue: 'poliçe numarasını' },
      { text: 'Başlangıç tarihi', icon: 'CalendarDays', cue: 'başlangıç' },
      { text: 'Sigorta şirketinin tam adı', icon: 'Building2', cue: 'sigorta şirketinin' },
    ] } },
  { from: 'Banka temsilcisi sana', type: 'quote', transitionIn: { kind: 'whipPan' }, intent: 'Karşı taraf: bankanın klasik itirazı',
    props: { quote: 'Bu sigorta kredi şartıdır, iptal edemeyiz.', author: 'Banka temsilcisi', role: 'klasik itiraz', emphasis: ['şartıdır', 'edemeyiz'] } },
  { from: '6502 sayılı kanuna', type: 'editorial', transitionIn: { kind: 'splitPanels' }, intent: 'Cevap: kanuni dayanakla net yanıt',
    props: { kicker: 'Senin cevabın', headline: '“Sigorta zorunlu değildir.”', body: 'Yazılı iptal talebimi kayıt altına alın.', highlight: [{ word: 'Yazılı', kind: 'marker' }, { word: 'kayıt', kind: 'underline' }], sideNumber: { value: 6502, label: 'sayılı Tüketicinin Korunması Hakkında Kanun', plain: true, count: false } } },

  // ── Adım 3 ──────────────────────────────────────────────────────────────
  chapter(3, 'Yazılı iptal ve iade talebi gönder', 'Send', 'üçüncü', 'Şimdi şubeye gitmeden'),
  { from: 'Bankayı arayıp telefonda', type: 'comparison', transitionIn: { kind: 'blurDissolve' }, intent: 'Yanlış kanal vs doğru kanal',
    props: { left: { title: 'Telefon', items: ['Bankayı arama', 'İkna edilmeye çalışılırsın'], tone: 'negative' }, right: { title: 'Yazılı başvuru', items: ['Mobil uygulama › Poliçe İşlemleri', 'Resmî müşteri hizmetleri e-postası'], tone: 'positive' }, rightCue: 'doğrudan', vsLabel: '≠' } },
  { from: 'Metne T.C. kimlik', type: 'list', transitionIn: { kind: 'wipe' }, intent: 'Dilekçe kontrol listesi — tek tek işaretlenir',
    props: { kicker: 'Başvuru metni', title: 'Metne şunları yaz', layout: 'list', items: [
      { text: 'T.C. kimlik numaran', icon: 'IdCard', cue: 'kimlik' },
      { text: 'Poliçe numaran', icon: 'Hash', cue: 'poliçe numaranı' },
      { text: 'Cayma veya erken iptal hakkı kapsamında iptal', icon: 'FileX', cue: 'cayma' },
      { text: 'Primin kendi adına kayıtlı IBAN’a iadesi', icon: 'Banknote', cue: 'IBAN' },
    ] } },
  { from: 'Senin bankan da', type: 'question', transitionIn: { kind: 'blurDissolve' }, intent: 'Etkileşim sorusu',
    props: { question: 'Senin bankan da kredi hayat sigortasını iptal etmek istediğinde faiz artar blöfü yaptı mı?', emphasis: ['blöfü'] } },
  { from: 'Hangi bankada ne', type: 'statement', transitionIn: { kind: 'zoomThrough' }, intent: 'Yorum çağrısı',
    props: { kicker: 'Yorumlara yaz', variant: 'center', text: 'Hangi bankada ne yaşadığını aşağıya yaz, diğer izleyiciler de hazırlıklı olsun.', emphasis: ['aşağıya', 'yaz,'] } },

  // ── Adım 4 ──────────────────────────────────────────────────────────────
  chapter(4, 'Faiz artışı blöfüne karşı önlem al', 'ShieldAlert', 'dördüncü', 'Dördüncü adım'),
  { from: 'Banka iptal edersen', type: 'editorial', transitionIn: { kind: 'slide' }, intent: 'Sözleşme kontrolü: yazmıyorsa faiz değişemez',
    props: { kicker: 'Kredi sözleşmeni kontrol et', headline: 'Faiz farkı açıkça yazmıyorsa faizi değiştiremezler', body: 'Sözleşmede sigortalı ve sigortasız faiz oranı ayrı ayrı yazmalı.', highlight: [{ word: 'ayrı', kind: 'marker' }], icon: 'FileSearch' } },
  { from: 'Açıkça yazıyorsa bile', type: 'comparison', transitionIn: { kind: 'splitPanels' }, intent: 'Alternatif: dışarıdan daha ucuz, aynı teminatlı poliçe',
    props: { left: { title: 'Bankanın poliçesi', items: ['Pahalı prim'], tone: 'negative' }, right: { title: 'Dış acente', items: ['Aynı teminat', 'Çok daha ucuz', 'Dain-i mürtehin şerhiyle bankaya sun'], tone: 'positive' }, rightCue: 'dışarıdaki', vsLabel: '→' } },
  { from: 'Çoğu rehber burada', type: 'summaryCard', transitionIn: { kind: 'iris' }, intent: 'Ekran görüntüsü alınacak özet kart + abone çağrısı',
    props: { kicker: 'Özet kart', title: 'Kredi sigortası iade özet kartı', screenshotCue: 'ekran görüntüsünü', subscribeCue: 'abone', subscribeLabel: 'Abone ol', footer: 'Kaydet · süreleri ve başvuru sırasını kaçırma', rows: [
      { label: 'İlk 30 gün', value: 'Primin %100’ü iade', icon: 'CalendarClock', tone: 'positive' },
      { label: '30 gün sonrası', value: 'Kalan vade gün bazlı iade', icon: 'CalendarRange' },
      { label: 'Poliçe bilgisi', value: 'e-Devlet › Hayat Sigortası Poliçe Sorgulama', icon: 'Search' },
      { label: 'Başvuru', value: 'Sigorta şirketine yazılı: uygulama / e-posta', icon: 'Send' },
      { label: 'Dayanak', value: '6502 sayılı kanun: sigorta zorunlu değil', icon: 'Scale' },
      { label: 'Faiz blöfü', value: 'Sözleşmede fark yazmıyorsa faiz artamaz', icon: 'ShieldAlert', tone: 'negative' },
      { label: 'İade süresi', value: 'En geç 15 iş günü', icon: 'Timer' },
      { label: 'Ret gelirse', value: 'BDDK e-Şikâyet + Sigorta Tahkim', icon: 'Gavel' },
    ] } },
  { from: 'Peki sigorta şirketi', type: 'question', transitionIn: { kind: 'blurDissolve' }, intent: 'Gerilim sorusu → B planı',
    props: { question: 'Peki sigorta şirketi veya banka 15 iş günü içinde talebini reddederse paranı zorla nasıl alacaksın?', emphasis: ['reddederse'] } },

  // ── Adım 5 ──────────────────────────────────────────────────────────────
  chapter(5, 'B planı: paranı zorla al', 'Gavel', 'beşinci', 'Beşinci adım'),
  { from: 'Sigorta şirketi veya banka 15 iş günü içinde paranı', type: 'process', transitionIn: { kind: 'whipPan' }, intent: 'Şikâyet ve tahkim yolu',
    props: { title: 'İade gelmezse', steps: [
      { title: '15 iş günü', sub: 'Bekleme süresi doldu', icon: 'Timer', cue: '15' },
      { title: 'Belgeler', sub: 'Yazılı talep + poliçe çıktısı', icon: 'FolderOpen', cue: 'yazılı iptal' },
      { title: 'BDDK e-Şikâyet', sub: 'e-Devlet üzerinden', icon: 'Landmark', cue: 'BDDK' },
      { title: 'Sigorta Tahkim', sub: 'sigortatahkim.org', icon: 'Gavel', cue: 'Sigorta Tahkim' },
    ] } },
  { from: 'Süreç takvimi nettir', type: 'timeline', transitionIn: { kind: 'slide' }, intent: 'Takvim: 15 iş günü → 2–4 ay',
    props: { kicker: 'Süreç takvimi', events: [
      { label: '0', title: 'Yazılı başvuru', cue: 'yazılı başvurudan' },
      { label: '15', title: 'İş günü içinde iade', cue: '15' },
      { label: '2–4', title: 'Ayda bağlayıcı tahkim kararı', cue: 'ortalama' },
    ] } },

  // ── Kapanış ─────────────────────────────────────────────────────────────
  { from: 'Kredi hayat sigortası paranı', type: 'endScreen', transitionIn: { kind: 'lightSweep' }, intent: 'Köprü: VID_001 (unutulmuş paralar) bitiş ekranı',
    props: { kicker: 'Sırada', line: 'Unutulmuş başka paraların da olabilir', nextLabel: 'Sıradaki video', nextTitle: 'e-Devlet’te unutulmuş paralar', nextCue: 'ekrandaki', chips: [
      { text: 'Eski işyerlerinden BES kesintileri', icon: 'PiggyBank', cue: 'BES' },
      { text: 'SGK şahıs ödemeleri', icon: 'Landmark', cue: 'SGK' },
    ] } },
];

const sb = directStoryboard({
  alignment: al, slug: 'vid-003', audioSrc: 'projects/vid-003/narration.mp3', format: '1080p30',
  title: 'Kredi Hayat Sigortası İptali ve Para İadesi Nasıl Alınır? (Şubeye Gitmeden Adım Adım)',
  style: { name: 'infographic', overrides: { palette: 'midnightGold' } },
  captions: { mode: 'phrase' },
  globalFx: { grain: 0.03, vignette: 0.3 },
  scenes,
  chapters: [
    { from: 'Krediyi çektiğin', to: 'İkinci adım', label: 'ADIM 1/5 · Cayma hakkı' },
    { from: 'e-Devlet’e gir', to: 'Şimdi şubeye gitmeden', label: 'ADIM 2/5 · Poliçeyi bul' },
    { from: 'Bankayı arayıp', to: 'Dördüncü adım', label: 'ADIM 3/5 · Yazılı talep' },
    { from: 'Banka iptal edersen', to: 'Çoğu rehber', label: 'ADIM 4/5 · Faiz blöfü' },
    { from: 'Sigorta şirketi veya banka 15 iş günü içinde paranı', to: 'Kredi hayat sigortası paranı', label: 'ADIM 5/5 · B planı' },
  ],
});
writeDirected(join(P.work, 'storyboard.json'), sb);
