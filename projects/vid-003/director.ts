/**
 * VID_003 — Kredi Hayat Sigortası İptali ve Para İadesi (creative pass v2: light legal theme + UI walkthroughs).
 * Scenes anchor to spoken phrases; timing comes from the real narration alignment.
 * Interface facts: data/interfaces/verified.json. Placeholders (XXXX, GG.AA.YYYY) — never invented personal data.
 * Run: npx tsx projects/vid-003/director.ts
 */
import { join } from 'node:path';
import { directStoryboard, loadAlignment, writeDirected, SceneSpec } from '../../pipeline/director/anchors';
import { projectPaths } from '../../pipeline/lib/paths';
import { artDirection } from '../../pipeline/director/artDirection';
import { analyzeContent } from '../../pipeline/analysis/contentAnalysis';
import { readFileSync } from 'node:fs';

const P = projectPaths('vid-003');
const al = loadAlignment(P.alignment);

const chapter = (step: number, title: string, icon: string, cue: string, from: string): SceneSpec => ({
  from, type: 'chapter', props: { step, total: 5, title, icon, cue }, transitionIn: { kind: 'maskReveal' }, intent: `Bölüm kartı — adım ${step}`,
});

const scenes: SceneSpec[] = [
  // ── Açılış ──
  { from: 'Bankadan ihtiyaç', type: 'title', intent: 'Kanca',
    props: { kicker: 'Kredi hayat sigortası', title: 'Bu para bankada kalmak zorunda değil', subtitle: 'İhtiyaç · Taşıt · Konut kredisi', variant: 'words', particles: false } },
  { from: 'Sigortacılık mevzuatına göre', type: 'editorial', transitionIn: { kind: 'blurDissolve' }, intent: 'Yasal dayanak',
    props: { kicker: 'Mevzuat', headline: 'Kredi hayat sigortası yasal olarak zorunlu değil', body: 'Şubeye gitmeden poliçeni iptal edip ödediğin primi geri alabilirsin.', highlight: [{ word: 'şubeye', kind: 'underline' }, { word: 'geri', kind: 'marker' }], icon: 'Scale' } },
  { from: 'Hiçbir detayı atlamadan', type: 'process', transitionIn: { kind: 'zoomThrough' }, intent: 'Yol haritası',
    props: { title: '5 net adım', steps: [
      { title: 'Cayma hakkı', sub: '30 gün kuralı', icon: 'CalendarClock' }, { title: 'Poliçeyi bul', sub: 'e-Devlet sorgusu', icon: 'Search' },
      { title: 'Yazılı talep', sub: 'Şubeye gitmeden', icon: 'FileText' }, { title: 'Faiz blöfü', sub: 'Karşı önlem', icon: 'ShieldAlert' }, { title: 'B planı', sub: 'Şikâyet + tahkim', icon: 'Gavel' },
    ] } },
  { from: 'Şubeye gitmeden paranı', type: 'warning', transitionIn: { kind: 'whipPan' }, intent: 'Uyarı: bankaların ortak taktiği',
    props: { kicker: 'Dikkat · 4. adım', title: 'Faiz artışı blöfü', text: 'Bankaların neredeyse tamamı müşteriyi bu söylemle vazgeçirmeye çalışıyor.', cue: 'blöfüyle', claim: { who: 'Banka', text: 'İptal edersen faizin artar', strikeCue: 'vazgeçirmeye' } } },

  // ── Adım 1 ──
  chapter(1, '30 gün cayma hakkını kontrol et', 'CalendarClock', 'birinci', 'Birinci adım'),
  { from: 'Krediyi çektiğin', type: 'stat', transitionIn: { kind: 'zoomThrough' }, intent: 'İlk 30 günde primin tamamı',
    props: { kicker: 'İlk 30 gün', value: 100, prefix: '%', label: 'prim iadesi — tek kuruş kesinti yok', context: 'Poliçenin kesildiği günden itibaren 30 gün içinde iptal başvurusu yaparsan.', cue: 'yüzde', visual: 'units', preValue: '30 gün' } },
  { from: 'Otuz günü geçtiysen', type: 'calculation', transitionIn: { kind: 'slide' }, intent: 'Gün bazlı iade mantığı (sembolik, rakamsız)',
    props: { kicker: '30 günü geçtiysen de vazgeçme', title: 'Kalan vade kadar iade', ops: ['→'], terms: [{ label: 'Kalan vade günleri', sub: 'poliçenin kalan süresi', cue: 'kalan' }, { label: 'Gün bazlı hesap', sub: 'günlük prim karşılığı', cue: 'hesaplanıp' }], result: { label: 'İade', sub: 'hesabına', cue: 'iade' } } },

  // ── Adım 2 ──
  chapter(2, 'Poliçe numaranı ve şirketi tespit et', 'Search', 'ikinci', 'İkinci adım'),
  { from: 'e-Devlet’e gir', type: 'walkthrough', transitionIn: { kind: 'blurDissolve' }, captionPosition: 'top', intent: 'e-Devlet poliçe sorgusu — doğrulanmış hizmet adı',
    props: { device: 'browser', skin: 'edevlet', homeTitle: 'Hizmet ara', tiles: ['Kurumlar', 'Belgelerim', 'Başvurularım', 'Bildirimler'],
      side: { kicker: 'e-Devlet', title: 'Poliçeni bul', points: [{ text: 'e-Devlet’e giriş yap', cue: 'gir' }, { text: '“Hayat Sigortası Poliçe Sorgulama” yaz', cue: 'arama' }, { text: 'SBM hizmetini aç', cue: 'Sigorta Bilgi' }, { text: 'Aktif poliçeye tıkla', cue: 'aktif' }, { text: 'Numara, tarih, şirket: not et', cue: 'poliçe numarasını' }] },
      steps: [
        { kind: 'home', cue: 'gir' },
        { kind: 'type', text: 'Hayat Sigortası Poliçe Sorgulama', cue: 'arama' },
        { kind: 'results', items: ['Hayat Sigortası Poliçe ve Tazminat Bilgileri Sorgulama · Sigorta Bilgi ve Gözetim Merkezi', 'Hayat Sigortası Poliçe ve Tazminat Bilgileri Sorgulama (Mirasçısı Olduğunuz Kişi Adına)'], pick: 0, cue: 'Hayat Sigortası Poliçe Sorgulama' },
        { kind: 'open', cue: 'hizmetini' },
        { kind: 'page', heading: 'Hayat Sigortası Poliçe ve Tazminat Bilgileri', breadcrumb: 'e-Devlet › Sigorta Bilgi ve Gözetim Merkezi', cards: [
          { title: 'Kredi hayat sigortası', tag: 'Aktif', fields: [{ label: 'Poliçe numarası', value: 'XXXXXXXX' }, { label: 'Başlangıç tarihi', value: 'GG.AA.YYYY' }, { label: 'Sigorta şirketi', value: 'Şirketin tam adı' }] },
          { title: 'Geçmiş poliçe', fields: [{ label: 'Durum', value: 'Sona ermiş' }] },
        ], cue: 'aktif' },
        { kind: 'tap', target: 'card:0', cue: 'tıkla' },
        { kind: 'focus', target: 'card:0:0', note: 'Poliçe numarasını not et', cue: 'poliçe numarasını' },
        { kind: 'focus', target: 'card:0:1', note: 'Başlangıç tarihini not et', cue: 'başlangıç' },
        { kind: 'focus', target: 'card:0:2', note: 'Şirketin tam adını not et', cue: 'sigorta şirketinin' },
      ] } },
  { from: 'Banka temsilcisi sana', type: 'quote', transitionIn: { kind: 'whipPan' }, intent: 'Bankanın klasik itirazı',
    props: { quote: 'Bu sigorta kredi şartıdır, iptal edemeyiz.', author: 'Banka temsilcisi', role: 'klasik itiraz', emphasis: ['şartıdır', 'edemeyiz'] } },
  { from: '6502 sayılı kanuna', type: 'editorial', transitionIn: { kind: 'splitPanels' }, intent: 'Kanuni dayanakla cevap',
    props: { kicker: 'Senin cevabın', headline: '“Sigorta zorunlu değildir.”', body: 'Yazılı iptal talebimi kayıt altına alın.', highlight: [{ word: 'Yazılı', kind: 'marker' }, { word: 'kayıt', kind: 'underline' }], sideNumber: { value: 6502, label: 'sayılı Tüketicinin Korunması Hakkında Kanun', plain: true, count: false } } },

  // ── Adım 3 ──
  chapter(3, 'Yazılı iptal ve iade talebi gönder', 'Send', 'üçüncü', 'Şimdi şubeye gitmeden'),
  { from: 'Bankayı arayıp telefonda', type: 'warning', transitionIn: { kind: 'blurDissolve' }, intent: 'Yanlış kanal uyarısı',
    props: { tone: 'caution', kicker: 'Telefonla değil', title: 'Bankayı arayıp ikna edilmeye çalışma', cue: 'bankayı' } },
  { from: 'Doğrudan ilgili sigorta', type: 'walkthrough', transitionIn: { kind: 'zoomThrough' }, captionPosition: 'top', intent: 'Sigorta şirketi uygulaması — Poliçe İşlemleri (temsilî)',
    props: { device: 'phone', skin: 'insurer', homeTitle: 'Hoş geldiniz', tiles: ['Poliçe İşlemleri', 'Hasar', 'Belgelerim', 'İletişim'],
      side: { kicker: 'Yazılı başvuru', title: 'Doğrudan sigorta şirketine', points: [{ text: 'Mobil uygulama › Poliçe İşlemleri', cue: 'mobil' }, { text: 'veya resmî müşteri hizmetleri e-postası', cue: 'e-posta' }, { text: 'Yazılı başvuruyu yap', cue: 'yazılı başvuru' }] },
      steps: [
        { kind: 'home', cue: 'doğrudan' },
        { kind: 'page', heading: 'Poliçe İşlemleri', cards: [{ title: 'Kredi hayat sigortası', tag: 'Aktif', fields: [{ label: 'İşlem', value: 'İptal talebi' }, { label: 'Kanal', value: 'Yazılı başvuru' }] }], cue: 'Poliçe İşlemleri' },
        { kind: 'tap', target: 'card:0', cue: 'bölümünden' },
        { kind: 'toast', text: 'Alternatif: resmî e-posta adresi', tone: 'info', cue: 'e-posta' },
      ] } },
  { from: 'Metne T.C. kimlik', type: 'document', transitionIn: { kind: 'wipe' }, intent: 'Dilekçe: metinde olması gerekenler',
    props: { docTitle: 'Poliçe iptal ve prim iade talebi', to: 'İlgili Sigorta Şirketine', from: 'Ad Soyad', side: { kicker: 'Başvuru metni', title: 'Bunları mutlaka yaz' },
      lines: [
        { label: 'T.C. kimlik numarası', text: 'XXXXXXXXXXX', cue: 'kimlik' },
        { label: 'Poliçe numarası', text: 'XXXXXXXX', cue: 'poliçe numaranı' },
        { label: 'Talep', text: '30 gün cayma hakkım / erken iptal hakkım kapsamında poliçenin iptalini talep ediyorum.', cue: 'cayma' },
        { label: 'İade', text: 'Prim bedelinin adıma kayıtlı IBAN numarama iadesini talep ediyorum.', cue: 'IBAN', highlight: true },
      ], stamp: { text: 'Gönderildi', cue: 'gönder' } } },
  { from: 'Senin bankan da', type: 'question', transitionIn: { kind: 'blurDissolve' }, intent: 'Etkileşim sorusu',
    props: { question: 'Senin bankan da kredi hayat sigortasını iptal etmek istediğinde faiz artar blöfü yaptı mı?', emphasis: ['blöfü'] } },
  { from: 'Hangi bankada ne', type: 'statement', transitionIn: { kind: 'zoomThrough' }, intent: 'Yorum çağrısı',
    props: { kicker: 'Yorumlara yaz', variant: 'center', text: 'Hangi bankada ne yaşadığını aşağıya yaz, diğer izleyiciler de hazırlıklı olsun.', emphasis: ['aşağıya', 'yaz,'] } },

  // ── Adım 4 ──
  chapter(4, 'Faiz artışı blöfüne karşı önlem al', 'ShieldAlert', 'dördüncü', 'Dördüncü adım'),
  { from: 'Banka iptal edersen', type: 'decision', transitionIn: { kind: 'slide' }, intent: 'Karar ağacı: sözleşmede faiz farkı yazıyor mu?',
    props: { title: 'Kredi sözleşmeni kontrol et', root: { text: 'Sözleşmede sigortalı-sigortasız faiz farkı açıkça yazıyor mu?', cue: 'sözleşmeni', children: [
      { edge: 'Hayır', node: { text: 'Faizi değiştiremezler', tone: 'positive', cue: 'yazmıyorsa' } },
      { edge: 'Evet', node: { text: 'Pahalı poliçeyi iptal et', tone: 'neutral', cue: 'pahalı', children: [
        { edge: 'Dış acente', node: { text: 'Aynı teminatlı, çok daha ucuz poliçe', tone: 'positive', cue: 'dışarıdaki', children: [
          { edge: 'Bankaya sun', node: { text: 'Dain-i mürtehin şerhi', tone: 'positive', cue: 'dain-i' } },
        ] } },
      ] } },
    ] } } },
  { from: 'Çoğu rehber burada', type: 'summaryCard', transitionIn: { kind: 'iris' }, intent: 'Ekran görüntüsü özet kartı + abone çağrısı',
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

  // ── Adım 5 ──
  chapter(5, 'B planı: paranı zorla al', 'Gavel', 'beşinci', 'Beşinci adım'),
  { from: 'Sigorta şirketi veya banka 15 iş günü içinde paranı', type: 'walkthrough', transitionIn: { kind: 'whipPan' }, captionPosition: 'top', intent: 'BDDK e-Şikâyet başvurusu (temsilî) + Sigorta Tahkim',
    props: { device: 'browser', skin: 'edevlet', homeTitle: 'Hizmet ara',
      side: { kicker: 'İade gelmezse', title: 'Şikâyet ve tahkim', points: [{ text: '15 iş günü doldu', cue: '15' }, { text: 'Yazılı talep + poliçe çıktısı hazır', cue: 'yazılı iptal' }, { text: 'e-Devlet › BDDK e-Şikâyet', cue: 'BDDK' }, { text: 'sigortatahkim.org › Tahkim başvurusu', cue: 'sigortatahkim' }] },
      steps: [
        { kind: 'home', cue: '15' },
        { kind: 'type', text: 'BDDK e-Şikayet', cue: 'BDDK' },
        { kind: 'form', heading: 'BDDK e-Şikâyet', fields: [{ label: 'Şikâyet edilen kuruluş', value: 'Banka / sigorta şirketi' }, { label: 'Ekler', value: 'Yazılı iptal talebi, poliçe çıktısı' }], button: 'Şikâyeti gönder', cue: 'ekranına' },
        { kind: 'submit', cue: 'sigortatahkim' },
        { kind: 'toast', text: 'Sigorta Tahkim Komisyonu: sigortatahkim.org', tone: 'info', cue: 'Komisyonu' },
      ] } },
  { from: 'Süreç takvimi nettir', type: 'timeline', transitionIn: { kind: 'slide' }, intent: 'Takvim: 15 iş günü → 2–4 ay',
    props: { kicker: 'Süreç takvimi', events: [
      { label: '0', title: 'Yazılı başvuru', cue: 'yazılı başvurudan' }, { label: '15', title: 'İş günü içinde iade', cue: '15' }, { label: '2–4', title: 'Ayda bağlayıcı tahkim kararı', cue: 'ortalama' },
    ] } },

  // ── Kapanış ──
  { from: 'Kredi hayat sigortası paranı', type: 'endScreen', transitionIn: { kind: 'lightSweep' }, intent: 'VID_001 bitiş ekranı',
    props: { kicker: 'Sırada', line: 'Unutulmuş başka paraların da olabilir', nextLabel: 'Sıradaki video', nextTitle: 'e-Devlet’te unutulmuş paralar', nextCue: 'ekrandaki', chips: [
      { text: 'Eski işyerlerinden BES kesintileri', icon: 'PiggyBank', cue: 'BES' }, { text: 'SGK şahıs ödemeleri', icon: 'Landmark', cue: 'SGK' },
    ] } },
];

const sb = directStoryboard({
  alignment: al, slug: 'vid-003', audioSrc: 'projects/vid-003/narration.mp3', format: '1080p30',
  title: 'Kredi Hayat Sigortası İptali ve Para İadesi Nasıl Alınır? (Şubeye Gitmeden Adım Adım)',
  style: { name: 'legal', typo: artDirection('VID_003', analyzeContent('VID_003', readFileSync(P.script, 'utf8'))) },
  captions: { mode: 'phrase', emphasis: true },
  globalFx: {},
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
