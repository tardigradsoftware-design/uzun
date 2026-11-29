/** VID_023 · otomatik kurgu (scripts/auto-board.ts) — zamanlar seslendirmedeki ifadelerdir. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
 "id": "VID_023",
 "title": "Elden Maaş ve Eksik SGK Primi Nasıl İspatlanır? Şikayet ve Tazminat Rehberi",
 "category": "Elden Maaş ve Eksik SGK Primi Nasıl İspatlanır",
 "steps": [
  "Elden ödemeyi ispatlayacak…",
  "Kimliğini gizleyerek resmi…",
  "Haklı fesihle gerçek maaştan…"
 ],
 "speed": {
  "hookEnd": "demektir",
  "hook": 1.3,
  "body": 1.1
 },
 "accent": {
  "a": "#16A34A",
  "b": "#2563EB"
 },
 "theme": "dark",
 "teaser": {
  "text": "Peki geçmiş yıllarda eksik yatan tüm sigorta primlerini…",
  "from": "Üstelik işten",
  "unlock": "Dördüncü nokta"
 },
 "thumb": {
  "kicker": "SGK",
  "lines": [
   {
    "text": "MAAŞIN ELDEN"
   },
   {
    "text": "YATIYORSA TAZMİNATIN",
    "color": "#F87171"
   },
   {
    "text": "VE EMEKLİLİĞİN"
   }
  ],
  "big": "💼",
  "badge": "ADIM ADIM"
 }
};

export const BOARD: BoardEntry[] = [
  {"id":"S01","from":"Patronun maaşının","title":"Cold open","type":"Montage","props":{"mode":"alarm","beats":[],"reveal":{"text":"YARI YARIYA","at":"yarı yarıya","color":"#FDE68A"},"items":[]}},
  {"id":"S02","from":"Üstelik işten","title":"Kanca","type":"Hook","props":{"mode":"reveal","riser":false,"beats":[{"text":"Üstelik işten atılma korkusu…","at":"Üstelik işten"},{"text":"gizleyerek resmi müfettiş denetimi…","at":"gizleyerek resmi","color":"#FDE68A"}],"reveal":{"text":"YASAL YOLU VAR","at":"yasal yolu","color":"#FDE68A"}}},
  {"id":"S03","from":"İlk nokta","title":"Hook 3","type":"Hook","props":{"mode":"stack","riser":false,"beats":[{"text":"İlk nokta e-Devlet’ten gerçek prim…","at":"İlk nokta"},{"text":"çubuğuna SGK Tescil ve Hizmet…","at":"çubuğuna SGK","color":"#FDE68A"}],"reveal":{"text":"OLUŞTUR BUTONUNA BAS","at":"Oluştur butonuna","color":"#FDE68A"},"items":[{"icon":"alert","label":"e-Devlet’ten gerçek prim…","at":"e-Devlet’ten gerçek"},{"icon":"clock","label":"çubuğuna SGK Tescil ve","at":"çubuğuna SGK"},{"icon":"x","label":"Barkodlu Belge Oluştur…","at":"Barkodlu Belge","color":"#F87171"}]}},
  {"id":"S04","from":"Her ayın","title":"Hook 3","type":"Hook","props":{"mode":"split","riser":false,"beats":[{"text":"Her ayın karşısındaki Prime Esas…","at":"Her ayın"},{"text":"tutara bak gerçek maaşından…","at":"tutara bak","color":"#FDE68A"}],"reveal":{"text":"BİLDİRİMİ YAPILIYOR…","at":"bildirimi yapılıyor","color":"#FDE68A"},"items":[{"icon":"alert","label":"Her ayın karşısındaki…","sub":"Esas Kazanç sütunundaki brüt tutara bak","at":"Her ayın","color":"#F87171"},{"icon":"shield","label":"gerçek maaşından düşükse…","sub":"sigorta bildirimi yapılıyor demektir","at":"gerçek maaşından","color":"#4ADE80"}]}},
  {"id":"S05","from":"İkinci nokta","title":"ADIM 1","type":"Step","props":{"n":1,"total":3,"title":"Elden ödemeyi ispatlayacak delilleri işten…","icon":"check","variant":"giant"}},
  {"id":"S06","from":"İşe girerken","title":"Belge","type":"Doc","props":{"title":"Yazılı talep (temsili)","subtitle":"Elden ödemeyi ispatlayacak delilleri işten…","body":"İşe girerken insan kaynaklarından gelen maaş teklifi e-postasını, elden ödeme günlerinde gelen WhatsApp mesajlarını, o tarihlerde kendi banka hesabına bankamatikten yatırdığın düzenli nakit dekontlarını ve varsa şirket içi imzalı elden ödeme pusulalarının…","highlight":"e-postasını elden","stamp":{"text":"KAYIT ALTINDA","at":"pusulalarının fotoğrafını"},"at":"İşe girerken"}},
  {"id":"S07","from":"Patronun sana","title":"Hazır cevap","type":"Sms","props":{"title":"Patronun","messages":[{"from":"Patronun","text":"Sigortanı yüksek gösterirsek eline daha az para geçer bu senin iyiliğin için","at":"sigortanı yüksek","scam":true},{"from":"Sen","text":"Eksik prim hem kıdem tazminatımı hem emekli maaşımı yakıyor maaşımın tamamının gerçek tutardan yatırılmasını istiyorum","at":"Eksik prim"}],"verdict":{"text":"Bu cümleyi aynen kullan","at":"kıdem tazminatımı","tone":"ok"}}},
  {"id":"S08","from":"Şimdi kimliğini","title":"Geçiş","type":"Poster","props":{"kicker":"Sıradaki","beats":[{"text":"kimliğini gizleyer…","at":"kimliğini gizleyerek"},{"text":"resmi denetim…","at":"resmi denetim","serif":"adımına geçiyoruz"}]}},
  {"id":"S09","from":"Üçüncü nokta","title":"ADIM 2","type":"Step","props":{"n":2,"total":3,"title":"Kimliğini gizleyerek resmi denetim başlatmak","icon":"check","variant":"poster"}},
  {"id":"S10","from":"ALO 170","title":"Resmi yol","type":"Flow","props":{"title":"Kimliğini gizleyerek resmi denetim başlatmak","nodes":[{"icon":"building","title":"CİMER","at":"CİMER"},{"icon":"building","title":"ALO 170","at":"ALO 170"},{"icon":"lock","title":"e-Devlet","at":"e-Devlet’te"}]}},
  {"id":"S11","from":"Senin çalıştığın","title":"Yorum","type":"Question","props":{"question":"Senin çalıştığın veya daha önce çalıştığın işyerinde de maaşın asgari ücret kısmı bankaya, kalanı elden mi…","comment":"Bunu hiç bilmiyordum, hemen kontrol ediyorum.","at":"Senin çalıştığın","commentAt":"mi"}},
  {"id":"S12","from":"Dördüncü nokta","title":"ADIM 3","type":"Step","props":{"n":3,"total":3,"title":"Haklı fesihle gerçek maaştan kıdem tazminatı almak","icon":"refund","variant":"giant"}},
  {"id":"S13","from":"SGK priminin","title":"Vurgu","type":"Statement","props":{"kicker":"Haklı fesihle gerçek maaştan kıdem…","lines":[{"text":"SGK priminin gerçek ücret üzerinden yatırılmaması İş","at":"SGK priminin","size":58},{"text":"Kanunu madde 24/2 gereği kesin haklı fesih sebebidir","at":"Kanunu madde","size":50,"mark":["24/2"]}],"icon":"refund"}},
  {"id":"S14","from":"Noterden bu","title":"Resmi yol","type":"Flow","props":{"title":"Haklı fesihle gerçek maaştan kıdem tazminatı…","nodes":[{"icon":"gavel","title":"iş mahkemesi","at":"iş mahkemesine"},{"icon":"doc","title":"Noter","at":"Noterden"}]}},
  {"id":"S15","from":"Çoğu rehber","title":"Özet kart","type":"Checklist","props":{"title":"Özet kontrol kartı","at":"Çoğu rehber","items":[{"text":"Elden ödemeyi ispatlayacak delilleri işten…","at":"yaratan tüm"},{"text":"Kimliğini gizleyerek resmi denetim başlatmak","at":"kartta topladım"},{"text":"Haklı fesihle gerçek maaştan kıdem tazminatı…","at":"adımını unutmamak"}]}},
  {"id":"S16","from":"Tek bir","title":"Abone","type":"Cta","props":{"text":"Tek bir hak kaybında binlerce lira ödememek ve yeni rehberleri…","at":"abone ol"}},
  {"id":"S17","from":"Peki geçmiş","title":"Soru","type":"Statement","props":{"kicker":"Peki ya…","lines":[{"text":"geçmiş yıllarda eksik yatan tüm sigorta primlerini işverene geriye dönük nasıl…","at":"geçmiş yıllarda","size":64}],"icon":"question"}},
  {"id":"S18","from":"Son nokta","title":"Vurgu","type":"Statement","props":{"kicker":"Haklı fesihle gerçek maaştan kıdem…","lines":[{"text":"Son nokta geriye dönük","at":"Son nokta","size":58},{"text":"5 yıllık hizmet tespit davası","at":"5 yıllık","size":50,"mark":["5"]}],"icon":"gavel"}},
  {"id":"S19","from":"İşten ayrıldıktan","title":"Vurgu","type":"Statement","props":{"kicker":"Haklı fesihle gerçek maaştan kıdem…","lines":[{"text":"İşten ayrıldıktan itibaren 5 yıl içinde prim düzeltme","at":"İşten ayrıldıktan","size":58},{"text":"davası açarak eksik yatan tüm sigorta primlerini işverene faiziyle…","at":"davası açarak","size":50,"mark":["5"]}],"icon":"search"}},
  {"id":"S20","from":"Süreç takvimi","title":"Takvim","type":"Timeline","props":{"title":"Süreç takvimi şöyledir","points":[{"label":"4 haftada biter","sub":"ve 5 yıl geriye dönük","at":"4"},{"label":"5 yıl geriye","sub":"dönük primlerin işverenden tahsil…","at":"5"}]}},
  {"id":"S21","from":"Elden maaş","title":"Sıradaki video","type":"NextVideo","props":{"id":"VID_007","at":"Ekrandaki videoda","recap":"Elden maaş ve eksik SGK primini"}},
];
