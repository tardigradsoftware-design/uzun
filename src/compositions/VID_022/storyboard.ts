/** VID_022 · otomatik kurgu (scripts/auto-board.ts) — zamanlar seslendirmedeki ifadelerdir. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
 "id": "VID_022",
 "title": "Tahliye Taahhütnamesi Nasıl İptal Edilir? 7 Gün İtiraz ve Aile Konutu Kuralı",
 "category": "Tahliye Taahhütnamesi Nasıl İptal Edilir",
 "steps": [
  "Kira sözleşmesiyle aynı…",
  "Aile konutu kalkanını…",
  "Bir aylık hak düşürücü…",
  "İcra tahliye emri gelirse 7…",
  "Duran takipte dava süreci"
 ],
 "speed": {
  "hookEnd": "durdurabilirsin",
  "hook": 1.3,
  "body": 1.1
 },
 "accent": {
  "a": "#0D9488",
  "b": "#E11D48"
 },
 "theme": "dark",
 "teaser": {
  "text": "Peki itirazınla icra takibi durduğunda süreç nasıl ilerler…",
  "from": "Hemen evi",
  "unlock": "Son hamle"
 },
 "thumb": {
  "kicker": "HAKKIN",
  "lines": [
   {
    "text": "BOŞ TAHLİYE"
   },
   {
    "text": "TAAHHÜTNAMESİ İMZALADIYSAN",
    "color": "#F87171"
   },
   {
    "text": "BU 3"
   }
  ],
  "big": "🏠",
  "badge": "7 GÜN"
 }
};

export const BOARD: BoardEntry[] = [
  {"id":"S01","from":"Evi kiralarken","title":"Cold open","type":"Montage","props":{"mode":"alarm","beats":[],"reveal":{"text":"ÇIKARMAKLA TEHDİT","at":"çıkarmakla tehdit","color":"#FDE68A"},"items":[]}},
  {"id":"S02","from":"Hemen evi","title":"Kanca","type":"Hook","props":{"mode":"stack","riser":false,"beats":[{"text":"Hemen evi boşaltma her tahliye…","at":"Hemen evi"},{"text":"değildir ve doğru itirazlarla icra…","at":"değildir ve","color":"#FDE68A"}],"reveal":{"text":"TAKİBİNİ ANINDA…","at":"takibini anında","color":"#FDE68A"},"items":[{"icon":"alert","label":"boşaltma her tahliye…","at":"boşaltma her"},{"icon":"clock","label":"değildir ve doğru…","at":"değildir ve"},{"icon":"x","label":"itirazlarla icra takibini…","at":"itirazlarla icra","color":"#F87171"}]}},
  {"id":"S03","from":"İlk kural","title":"ADIM 1","type":"Step","props":{"n":1,"total":5,"title":"Kira sözleşmesiyle aynı tarih tuzağını kontrol etmek","icon":"search","variant":"giant"}},
  {"id":"S04","from":"Yargıtay’a göre","title":"Uyarı","type":"Warn","props":{"big":"TUZAK","title":"Yargıtay’a göre tahliye taahhütnamesi kira sözleşmesiyle aynı gün veya daha önce…","at":"kesinlikle"}},
  {"id":"S05","from":"Eğer boş","title":"Vurgu","type":"Statement","props":{"kicker":"Kira sözleşmesiyle aynı tarih tuzağını…","lines":[{"text":"Eğer boş kağıt imzaladıysan o gün çektiğin fotoğraf","at":"Eğer boş","size":58},{"text":"WhatsApp yazışması veya emlakçı şahitliği gibi tüm kayıtları mutlaka…","at":"WhatsApp yazışması","size":50}],"icon":"clock"}},
  {"id":"S06","from":"İkinci kritik","title":"ADIM 2","type":"Step","props":{"n":2,"total":5,"title":"Aile konutu kalkanını devreye sokmak","icon":"home","variant":"giant"}},
  {"id":"S07","from":"Evliysen ve","title":"Belge","type":"Doc","props":{"title":"Yazılı talep (temsili)","subtitle":"Aile konutu kalkanını devreye sokmak","body":"Evliysen ve o evde ailenle oturuyorsan, kira sözleşmesi tek eş üstüne olsa bile diğer eşin açık yazılı rızası alınmadan verilen tahliye taahhütnamesine karşı aile konutu itirazı yapılabilir.","highlight":"Evliysen ve","stamp":{"text":"KAYIT ALTINDA","at":"konutu itirazı"},"at":"Evliysen ve"}},
  {"id":"S08","from":"Bunun için","title":"Belge","type":"Doc","props":{"title":"Yazılı talep (temsili)","subtitle":"Aile konutu kalkanını devreye sokmak","body":"Bunun için eşin nüfus kayıt örneği ve ikametgahla ev sahibine evin aile konutu olduğunu yazılı bildirebilir veya icra aşamasında itiraz edebilir.","highlight":"Bunun için","stamp":{"text":"KAYIT ALTINDA","at":"aşamasında itiraz"},"at":"Bunun için"}},
  {"id":"S09","from":"Ev sahibin sana","title":"Hazır cevap","type":"Sms","props":{"title":"Ev sahibin","messages":[{"from":"Ev sahibin","text":"Elinde imzan var boş verdiysen senin sorunun bu hafta evi boşaltmak zorundasın","at":"elinde imzan","scam":true},{"from":"Sen","text":"Kira sözleşmesiyle aynı gün veya eş rızası olmadan alınan taahhütname geçersizdir yasal itiraz hakkımı kullanıyorum","at":"Kira sözleşmesiyle"}],"verdict":{"text":"Bu cümleyi aynen kullan","at":"gün veya","tone":"ok"}}},
  {"id":"S10","from":"Şimdi ev","title":"Sayılar","type":"Stats","props":{"title":"Aile konutu kalkanını devreye sokmak","stats":[{"value":1,"decimals":0,"suffix":" aylık","label":"süreye bakıyoruz","at":"1","icon":"clock"}]}},
  {"id":"S11","from":"Üçüncü hamle","title":"ADIM 3","type":"Step","props":{"n":3,"total":5,"title":"Bir aylık hak düşürücü süreyi kontrol etmek","icon":"search","variant":"orb"}},
  {"id":"S12","from":"Ev sahibi","title":"Vurgu","type":"Statement","props":{"kicker":"Bir aylık hak düşürücü süreyi kontrol…","lines":[{"text":"Ev sahibi taahhütnamede yazan tahliye tarihinden itibaren tam bir ay…","at":"Ev sahibi","size":58},{"text":"takibi başlatmaz veya tahliye davası açmazsa o taahhütname artık…","at":"takibi başlatmaz","size":50}],"icon":"gavel"}},
  {"id":"S13","from":"Senden de","title":"Yorum","type":"Question","props":{"question":"Senden de evi kiralarken kira kontratının yanında boş tarihli tahliye taahhütnamesi imzalaman istendi mi?","comment":"Ben de başvurdum, sonucu buraya yazacağım.","at":"Senden de","commentAt":"istendi"}},
  {"id":"S14","from":"Dördüncü detay","title":"ADIM 4","type":"Step","props":{"n":4,"total":5,"title":"İcra tahliye emri gelirse 7 gün içinde itiraz etmek","icon":"gavel","variant":"giant"}},
  {"id":"S15","from":"Tebligatı aldığın","title":"Sayılar","type":"Stats","props":{"title":"İcra tahliye emri gelirse 7 gün içinde itiraz…","stats":[{"value":7,"decimals":0,"suffix":" gün","label":"içinde ilgili icra dairesine…","at":"7","icon":"gavel"}]}},
  {"id":"S16","from":"Dilekçede taahhütnamenin","title":"Belge","type":"Doc","props":{"title":"Dilekçe (temsili)","subtitle":"İcra tahliye emri gelirse 7 gün içinde itiraz…","body":"Dilekçede taahhütnamenin kira sözleşmesiyle aynı gün boş alındığını, düzenleme ve tahliye tarihlerinin sonradan doldurulduğunu ve varsa imzaya veya aile konutu rızasına aykırılığı belirterek itiraz et; takip anında durur.","highlight":"Dilekçede taahhütnamenin","stamp":{"text":"KAYIT ALTINDA","at":"takip anında"},"at":"Dilekçede taahhütnamenin"}},
  {"id":"S17","from":"Çoğu rehber","title":"Özet kart","type":"Checklist","props":{"title":"Özet kontrol kartı","at":"Çoğu rehber","items":[{"text":"Kira sözleşmesiyle aynı tarih tuzağını kontrol…","at":"asıl farkı"},{"text":"Aile konutu kalkanını devreye sokmak","at":"noktaları senin"},{"text":"Bir aylık hak düşürücü süreyi kontrol etmek","at":"topladım 7"},{"text":"İcra tahliye emri gelirse 7 gün içinde itiraz…","at":"ve geçersizlik"},{"text":"Duran takipte dava süreci","at":"ekrandaki özet"}]}},
  {"id":"S18","from":"Yarın karşına","title":"Abone","type":"Cta","props":{"text":"Yarın karşına çıkabilecek hukuki tuzaklarda hazırlıksız yakalanmamak","at":"abone ol"}},
  {"id":"S19","from":"Peki itirazınla","title":"Soru","type":"Statement","props":{"kicker":"Peki ya…","lines":[{"text":"itirazınla icra takibi durduğunda süreç nasıl ilerler ve seni ne korur?","at":"itirazınla icra","size":64}],"icon":"question"}},
  {"id":"S20","from":"Son hamle","title":"ADIM 5","type":"Step","props":{"n":5,"total":5,"title":"Duran takipte dava süreci","icon":"gavel","variant":"giant"}},
  {"id":"S21","from":"Takip durduğunda","title":"Vurgu","type":"Statement","props":{"kicker":"Duran takipte dava süreci","lines":[{"text":"Takip durduğunda ev sahibi tahliye için Sulh Hukuk Mahkemesi’nde","at":"Takip durduğunda","size":58},{"text":"dava açmak zorunda kalır ve tüm delillerinle savunma hakkı kazanırsın","at":"dava açmak","size":50,"mark":["zorunda"]}],"icon":"gavel"}},
  {"id":"S22","from":"Süreç takvimi","title":"Takvim","type":"Timeline","props":{"title":"Süreç takvimi kritiktir","points":[{"label":"7 gün içinde","sub":"itiraz ettiğin an tahliye takibi","at":"7"}]}},
  {"id":"S23","from":"Boş tahliye","title":"Sıradaki video","type":"NextVideo","props":{"id":"VID_021","at":"Ekrandaki videoda","recap":"Boş tahliye taahhütnamesine karşı itiraz…"}},
];
