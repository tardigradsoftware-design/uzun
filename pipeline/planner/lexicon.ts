/** Turkish + English lexicons for semantic scene planning. Stems are matched as word prefixes (Turkish is agglutinative). */
export const LEX = {
  sequence: ['önce', 'ilk', 'ilkin', 'sonra', 'ardından', 'daha sonra', 'sonunda', 'en sonunda', 'son olarak', 'ikinci', 'üçüncü', 'adım', 'aşama', 'evre', 'first', 'then', 'next', 'finally', 'step', 'stage', 'phase', 'afterwards', 'lastly'],
  contrast: ['ama', 'fakat', 'ancak', 'oysa', 'halbuki', 'buna karşın', 'aksine', 'yerine', 'öte yandan', 'diğer yandan', 'kıyasla', 'karşılaştır', 'fark', 'versus', 'but', 'however', 'whereas', 'instead', 'unlike', 'compared', 'on the other hand', 'vs'],
  definition: ['demektir', 'anlamına gel', 'olarak tanımlan', 'nedir', 'denir', 'adı verilir', 'is defined as', 'means', 'refers to', 'is called'],
  problem: ['sorun', 'problem', 'tehlike', 'risk', 'kriz', 'tehdit', 'zarar', 'kayıp', 'hata', 'engel', 'zorluk', 'çöküş', 'problem', 'danger', 'threat', 'crisis', 'risk', 'loss', 'failure'],
  solution: ['çözüm', 'çare', 'yöntem', 'yol', 'cevap', 'strateji', 'önlem', 'solution', 'answer', 'fix', 'method', 'remedy'],
  dramatic: ['ölüm', 'savaş', 'felaket', 'korku', 'şok', 'inanılmaz', 'tarihi', 'asla', 'sır', 'gizem', 'gerçek', 'death', 'war', 'disaster', 'shocking', 'secret', 'mystery', 'truth', 'never'],
  history: ['yüzyıl', 'tarih', 'imparatorluk', 'antik', 'savaş', 'devrim', 'kuruldu', 'yılında', 'dönem', 'çağ', 'century', 'empire', 'ancient', 'revolution', 'founded', 'era'],
  tech: ['yapay zeka', 'yapay zekâ', 'yazılım', 'algoritma', 'veri', 'teknoloji', 'bilgisayar', 'internet', 'dijital', 'kod', 'robot', 'çip', 'ai', 'software', 'algorithm', 'data', 'technology', 'digital', 'code', 'chip'],
  legal: ['hukuk', 'mahkeme', 'kanun', 'yasa', 'dava', 'sözleşme', 'hak', 'avukat', 'hakim', 'yargı', 'ceza', 'tazminat', 'madde', 'yönetmelik', 'law', 'court', 'legal', 'contract', 'rights', 'lawsuit'],
  business: ['ürün', 'müşteri', 'marka', 'şirket', 'pazar', 'satış', 'gelir', 'yatırım', 'girişim', 'product', 'customer', 'brand', 'company', 'market', 'sales', 'revenue', 'startup'],
  science: ['uzay', 'evren', 'gezegen', 'yıldız', 'atom', 'molekül', 'bilim', 'deney', 'fizik', 'biyoloji', 'space', 'universe', 'planet', 'star', 'science', 'physics'],
  nature: ['doğa', 'orman', 'hayvan', 'bitki', 'iklim', 'okyanus', 'çevre', 'nature', 'forest', 'animal', 'climate', 'ocean'],
  metaphor: {
    growth: ['büyü', 'artı', 'yüksel', 'gelişi', 'katlan', 'grow', 'increase', 'rise', 'scale'],
    network: ['ağ', 'bağlant', 'iletişim', 'internet', 'sosyal medya', 'network', 'connect', 'link'],
    convergence: ['bir araya', 'birleş', 'odakla', 'topla', 'merge', 'converge', 'unite', 'gather'],
    orbit: ['merkez', 'etrafında', 'ekosistem', 'çevresinde', 'center', 'around', 'ecosystem'],
    layers: ['katman', 'seviye', 'yapı', 'altyapı', 'layer', 'level', 'stack', 'infrastructure'],
    pathway: ['yolculuk', 'yol hari', 'hedef', 'rota', 'süreç', 'journey', 'path', 'roadmap', 'route', 'goal'],
    ripple: ['etki', 'yayıl', 'dalga', 'yankı', 'sonuç', 'impact', 'spread', 'wave', 'effect'],
    gears: ['mekanizma', 'sistem', 'otomasyon', 'işleyiş', 'çark', 'mechanism', 'system', 'automation', 'machine'],
    fragments: ['parçala', 'kırıl', 'bölün', 'dağıl', 'kaos', 'break', 'shatter', 'chaos', 'fragment'],
    balance: ['denge', 'adalet', 'terazi', 'eşit', 'balance', 'justice', 'equal', 'fair'],
  } as Record<string, string[]>,
  geo: {
    'Turkey': ['türkiye', 'turkey', 'türk'], 'United States of America': ['abd', 'amerika', 'usa', 'united states'], 'China': ['çin', 'china'], 'Japan': ['japonya', 'japan'], 'Germany': ['almanya', 'germany'], 'France': ['fransa', 'france'], 'United Kingdom': ['ingiltere', 'birleşik krallık', 'britain', 'uk'], 'Russia': ['rusya', 'russia'], 'India': ['hindistan', 'india'], 'Brazil': ['brezilya', 'brazil'], 'Italy': ['italya', 'italy'], 'Spain': ['ispanya', 'spain'], 'Canada': ['kanada', 'canada'], 'Australia': ['avustralya', 'australia'], 'Egypt': ['mısır', 'egypt'], 'Iran': ['iran'], 'Greece': ['yunanistan', 'greece'], 'Saudi Arabia': ['suudi arabistan', 'saudi'], 'South Korea': ['güney kore', 'south korea'], 'Mexico': ['meksika', 'mexico'], 'Netherlands': ['hollanda', 'netherlands'], 'Sweden': ['isveç', 'sweden'], 'Norway': ['norveç', 'norway'], 'Ukraine': ['ukrayna', 'ukraine'], 'Israel': ['israil', 'israel'], 'Iraq': ['irak', 'iraq'], 'Syria': ['suriye', 'syria'], 'Azerbaijan': ['azerbaycan', 'azerbaijan'], 'Pakistan': ['pakistan'], 'Indonesia': ['endonezya', 'indonesia'], 'Nigeria': ['nijerya', 'nigeria'], 'South Africa': ['güney afrika', 'south africa'], 'Argentina': ['arjantin', 'argentina'], 'Poland': ['polonya', 'poland'], 'Switzerland': ['isviçre', 'switzerland'],
  } as Record<string, string[]>,
  continents: ['avrupa', 'asya', 'afrika', 'amerika', 'okyanusya', 'antarktika', 'dünya genelinde', 'küresel', 'europe', 'asia', 'africa', 'global', 'worldwide'],
};

/** keyword stem → Lucide icon (PascalCase). Checked in order. */
export const ICONS: Array<[string[], string]> = [
  [['yapay zeka', 'yapay zekâ', 'zeka', 'beyin', 'ai', 'brain'], 'Brain'], [['veri', 'data', 'database'], 'Database'], [['para', 'maliyet', 'ücret', 'gelir', 'bütçe', 'money', 'cost', 'price'], 'Banknote'],
  [['zaman', 'süre', 'saat', 'time'], 'Clock'], [['insan', 'kişi', 'kullanıcı', 'toplum', 'halk', 'people', 'user'], 'Users'], [['dünya', 'küresel', 'global', 'world'], 'Globe'], [['enerji', 'güç', 'elektrik', 'energy', 'power'], 'Zap'],
  [['sağlık', 'hastane', 'tıp', 'health', 'medical'], 'HeartPulse'], [['güvenlik', 'koruma', 'security', 'protect'], 'ShieldCheck'], [['fikir', 'düşünce', 'idea'], 'Lightbulb'], [['büyüme', 'artış', 'growth'], 'TrendingUp'], [['düşüş', 'azal', 'decline'], 'TrendingDown'],
  [['ev', 'konut', 'home', 'house'], 'House'], [['şehir', 'kent', 'city'], 'Building2'], [['araba', 'araç', 'trafik', 'car'], 'Car'], [['telefon', 'mobil', 'phone'], 'Smartphone'], [['bilgisayar', 'computer', 'laptop'], 'Laptop'],
  [['su', 'water'], 'Droplet'], [['doğa', 'ağaç', 'orman', 'nature', 'tree'], 'Trees'], [['iklim', 'sıcaklık', 'climate'], 'ThermometerSun'], [['eğitim', 'okul', 'öğren', 'education', 'school', 'learn'], 'GraduationCap'], [['kitap', 'okuma', 'book'], 'BookOpen'],
  [['hukuk', 'adalet', 'yasa', 'kanun', 'law', 'justice'], 'Scale'], [['mahkeme', 'hakim', 'yargı', 'court', 'judge'], 'Gavel'], [['sözleşme', 'belge', 'dilekçe', 'evrak', 'contract', 'document'], 'FileText'], [['devlet', 'meclis', 'kurum', 'government'], 'Landmark'],
  [['iş', 'kariyer', 'meslek', 'job', 'work', 'business'], 'Briefcase'], [['fabrika', 'üretim', 'sanayi', 'factory', 'production'], 'Factory'], [['gıda', 'yemek', 'tarım', 'food', 'farm'], 'Wheat'], [['müzik', 'music'], 'Music'], [['film', 'sinema', 'video'], 'Film'],
  [['uzay', 'roket', 'space', 'rocket'], 'Rocket'], [['bilim', 'deney', 'araştırma', 'science', 'research'], 'FlaskConical'], [['ara', 'search', 'bul'], 'Search'], [['mesaj', 'konuşma', 'iletişim', 'message', 'chat'], 'MessageCircle'], [['e-posta', 'mail', 'email'], 'Mail'],
  [['kilit', 'şifre', 'gizlilik', 'lock', 'privacy'], 'Lock'], [['harita', 'konum', 'map', 'location'], 'MapPin'], [['hedef', 'amaç', 'target', 'goal'], 'Target'], [['başarı', 'ödül', 'kazan', 'success', 'win', 'award'], 'Trophy'], [['uyarı', 'risk', 'tehlike', 'warning', 'danger'], 'TriangleAlert'],
  [['kalp', 'sevgi', 'love', 'heart'], 'Heart'], [['hesap', 'matematik', 'calculate'], 'Calculator'], [['topla', 'collect', 'gather'], 'Inbox'], [['işle', 'process', 'analiz'], 'Cpu'], [['anla', 'understand', 'insight'], 'Lightbulb'], [['bağlan', 'connect', 'ağ'], 'Network'],
  [['kod', 'yazılım', 'software', 'code'], 'Code'], [['bulut', 'cloud'], 'Cloud'], [['grafik', 'istatistik', 'chart', 'stat'], 'ChartColumn'], [['karar', 'seçim', 'decision', 'choice'], 'GitBranch'], [['tarih', 'geçmiş', 'history'], 'Hourglass'], [['ses', 'voice', 'audio'], 'AudioLines'],
];

export const iconFor = (text: string, fallback = 'Sparkles'): string => {
  const t = text.toLocaleLowerCase('tr-TR');
  for (const [keys, icon] of ICONS) if (keys.some((k) => new RegExp(`(^|[^\\p{L}])${k}`, 'u').test(t))) return icon;
  return fallback;
};

export const has = (text: string, list: string[]) => { const t = ' ' + text.toLocaleLowerCase('tr-TR') + ' '; return list.filter((k) => new RegExp(`(^|[^\\p{L}])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'u').test(t)); };
