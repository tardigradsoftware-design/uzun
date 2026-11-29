/** VID_001 · otomatik kurgu (scripts/auto-board.ts) — zamanlar seslendirmedeki ifadelerdir. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
 "id": "VID_001",
 "title": "e-Devlet'te Adına Biriken Unutulmuş Paralar Nasıl Sorgulanır ve Hesaba Çekilir? (Adım Adım)",
 "category": "e-Devlet'te Adına Biriken Unutulmuş Paralar Nasıl…",
 "steps": [
  "SGK şahıs ödemelerini…",
  "Eski işyerlerinden kalan…",
  "Zamanaşımına uğrayan banka…",
  "SGK ödemelerini otomatik…",
  "B planı"
 ],
 "speed": {
  "hookEnd": "geçiyoruz",
  "hook": 1.3,
  "body": 1.1
 },
 "accent": {
  "a": "#DC2626",
  "b": "#2563EB"
 },
 "theme": "dark",
 "teaser": {
  "text": "Peki ekranda ödeme görünüyor ama PTT’ye aktarıldı ya da…",
  "from": "Üstelik çoğu",
  "unlock": "Son hamle"
 },
 "thumb": {
  "kicker": "E-DEVLET",
  "lines": [
   {
    "text": "E-DEVLET'TE UNUTTUĞUN"
   },
   {
    "text": "PARAN OLABİLİR",
    "color": "#F87171"
   },
   {
    "text": "1 DAKİKADA"
   }
  ],
  "big": "🔒",
  "badge": "ADIM ADIM"
 }
};

export const BOARD: BoardEntry[] = [
  {"id":"S01","from":"Şu an","title":"Cold open","type":"Montage","props":{"mode":"alarm","beats":[],"reveal":{"text":"OLAN PARAN","at":"olan paran","color":"#FDE68A"},"items":[]}},
  {"id":"S02","from":"Üstelik çoğu","title":"Kanca","type":"Hook","props":{"mode":"reveal","riser":false,"beats":[{"text":"Üstelik çoğu kişi sadece tek bir","at":"Üstelik çoğu"},{"text":"için asıl büyük birikimleri ve…","at":"için asıl","color":"#FDE68A"}],"reveal":{"text":"TEK BİR EKRANA","at":"tek bir","color":"#FDE68A"}}},
  {"id":"S03","from":"Şimdi üç","title":"Hook 3","type":"Hook","props":{"mode":"stack","riser":false,"beats":[{"text":"Şimdi üç farklı kaynağı tek…","at":"Şimdi üç"},{"text":"bu paraları doğrudan kendi…","at":"bu paraları","color":"#FDE68A"}],"reveal":{"text":"TEK SEFERDE TARAYIP","at":"tek seferde","color":"#FDE68A"},"items":[{"icon":"alert","label":"farklı kaynağı tek seferde","at":"farklı kaynağı"},{"icon":"clock","label":"bu paraları doğrudan kendi","at":"bu paraları"},{"icon":"x","label":"kendi IBAN’ına nasıl…","at":"kendi IBAN’ına","color":"#F87171"}]}},
  {"id":"S04","from":"İlk hamle","title":"ADIM 1","type":"Step","props":{"n":1,"total":5,"title":"SGK şahıs ödemelerini kontrol etmek","icon":"search","variant":"orb"}},
  {"id":"S05","from":"Tarayıcıdan veya","title":"Vurgu","type":"Statement","props":{"kicker":"SGK şahıs ödemelerini kontrol etmek","lines":[{"text":"Tarayıcıdan veya mobil uygulamadan e-Devlet’e","at":"Tarayıcıdan veya","size":58},{"text":"T.C kimlik numaran ve şifrenle giriş yap","at":"T.C kimlik","size":50}],"icon":"lock"}},
  {"id":"S06","from":"Üstteki arama","title":"Arama","type":"Search","props":{"portal":"edevlet","query":"Şahıs Ödemeleri Sorgulama","type":"Şahıs","typeEnd":"yaz","results":[{"title":"Şahıs Ödemeleri Sorgulama","org":"Sosyal Güvenlik Kurumu"}],"resultsAt":"ve Sosyal","click":"Açılan"}},
  {"id":"S07","from":"Hemen ardından","title":"ADIM 2","type":"Step","props":{"n":2,"total":5,"title":"Eski işyerlerinden kalan otomatik bireysel emeklilik…","icon":"search","variant":"orb"}},
  {"id":"S08","from":"Tekrar arama","title":"Arama","type":"Search","props":{"portal":"edevlet","query":"dön, Bireysel Emeklilik ve Otomatik Katılım Sistemlerinde…","type":"dön","typeEnd":"yaz","results":[{"title":"dön, Bireysel Emeklilik ve Otomatik Katılım Sistemlerinde Devlet…"}],"resultsAt":"ve Takasbank","click":"aç"}},
  {"id":"S09","from":"Geçmişte çalıştığın","title":"Vurgu","type":"Statement","props":{"kicker":"Eski işyerlerinden kalan otomatik…","lines":[{"text":"Geçmişte çalıştığın firmaların senin adına kesip unuttuğun otomatik…","at":"Geçmişte çalıştığın","size":58},{"text":"gör şirket uygulamasından veya çağrı merkezinden çıkış ya da…","at":"gör şirket","size":50}],"icon":"card"}},
  {"id":"S10","from":"Çoğu kişi","title":"Yanılgı","type":"Compare","props":{"wrong":{"title":"Yanılgı","items":["Çoğu kişi benim adıma ne para kalmış olabilir ki deyip bu iki ekranı açmadan…"],"at":"Çoğu kişi"},"right":{"title":"Gerçek","items":["Yıllar önce değişen işyerlerinden kalan küçük kesintiler birikerek binlerce liraya…"],"at":"oysa"}}},
  {"id":"S11","from":"Şimdi üçüncü","title":"Geçiş","type":"Poster","props":{"kicker":"Sıradaki","beats":[{"text":"üçüncü ve en","at":"üçüncü ve"},{"text":"çok unutulan banka","at":"çok unutulan","serif":"ekranına geçiyoruz"}]}},
  {"id":"S12","from":"Sıradaki hamle","title":"ADIM 3","type":"Step","props":{"n":3,"total":5,"title":"Zamanaşımına uğrayan banka hesaplarını kontrol etmek","icon":"search","variant":"orb"}},
  {"id":"S13","from":"Arama çubuğuna","title":"Arama","type":"Search","props":{"portal":"edevlet","query":"Mevduat ve Katılım Fonu Zamanaşımı Sorgulama","type":"Mevduat","typeEnd":"yaz","results":[{"title":"Mevduat ve Katılım Fonu Zamanaşımı Sorgulama"}]}},
  {"id":"S14","from":"Son on","title":"Vurgu","type":"Statement","props":{"kicker":"Zamanaşımına uğrayan banka hesaplarını…","lines":[{"text":"Son on yıldır işlem yapmadığın eski bir maaş ya da öğrenci hesabında…","at":"Son on","size":58},{"text":"varsa banka şubesiyle birlikte listelenir haziran ayından önce…","at":"varsa banka","size":50}],"icon":"search"}},
  {"id":"S15","from":"Senin e-Devlet","title":"Yorum","type":"Question","props":{"question":"Senin e-Devlet taramanda hiç beklemediğin bir SGK veya BES bakiyesi çıktı mı?","comment":"Kaydettim, lazım olacak.","at":"Senin e-Devlet","commentAt":"çıktı"}},
  {"id":"S16","from":"Atlamaman gereken","title":"ADIM 4","type":"Step","props":{"n":4,"total":5,"title":"SGK ödemelerini otomatik olarak banka hesabına…","icon":"search","variant":"orb"}},
  {"id":"S17","from":"Arama çubuğuna","title":"Arama","type":"Search","props":{"portal":"edevlet","query":"Şahıs Ödemeleri Banka Hesabı Tanımlama","type":"Şahıs","typeEnd":"yaz","results":[{"title":"Şahıs Ödemeleri Banka Hesabı Tanımlama"}],"resultsAt":"Yeni Hesap","click":"bas"}},
  {"id":"S18","from":"Böylece PTT","title":"Vurgu","type":"Statement","props":{"kicker":"SGK ödemelerini otomatik olarak banka…","lines":[{"text":"Böylece PTT şubelerinde sıra beklemeden","at":"Böylece PTT","size":58},{"text":"biriken tüm ödemeler doğrudan hesabına aktarılır","at":"biriken tüm","size":50}],"icon":"card"}},
  {"id":"S19","from":"Çoğu rehber","title":"Özet kart","type":"Checklist","props":{"title":"Özet kontrol kartı","at":"Çoğu rehber","items":[{"text":"SGK şahıs ödemelerini kontrol etmek","at":"asıl farkı"},{"text":"Eski işyerlerinden kalan otomatik bireysel…","at":"senin için"},{"text":"Zamanaşımına uğrayan banka hesaplarını kontrol…","at":"gördüğün üç"},{"text":"SGK ödemelerini otomatik olarak banka hesabına…","at":"IBAN tanımlama"},{"text":"B planı","at":"alıp yılda"}]}},
  {"id":"S20","from":"Hak kaybı","title":"Abone","type":"Cta","props":{"text":"Hak kaybı yaşadığın an bu rehberi tekrar aramak zorunda kalmamak","at":"abone ol"}},
  {"id":"S21","from":"Peki ekranda","title":"Soru","type":"Statement","props":{"kicker":"Peki ya…","lines":[{"text":"ekranda ödeme görünüyor ama PTT’ye aktarıldı ya da kuruma iade edildi yazıyorsa paranı…","at":"ekranda ödeme","size":64}],"icon":"question"}},
  {"id":"S22","from":"Son hamle","title":"ADIM 5","type":"Step","props":{"n":5,"total":5,"title":"B planı","icon":"check","variant":"orb"}},
  {"id":"S23","from":"Ekranda ödemen","title":"Belge","type":"Doc","props":{"title":"Dilekçe (temsili)","subtitle":"B planı","body":"Ekranda ödemen PTT’ye aktarıldı veya kuruma iade edildi görünüyorsa, nüfus cüzdanınla PTT şubesine gidip sorgulatabilir; kuruma döndüyse bağlı olduğun SGK merkezine dilekçe vererek yeniden hesabına yatırtabilirsin.","highlight":"dilekçe vererek","stamp":{"text":"KAYIT ALTINDA","at":"yeniden hesabına"},"at":"Ekranda ödemen"}},
  {"id":"S24","from":"Süreç net","title":"Sayılar","type":"Stats","props":{"title":"B planı","stats":[{"value":15,"decimals":0,"suffix":" iş günü","label":"içinde doğrudan banka hesabına…","at":"15","icon":"card"}]}},
  {"id":"S25","from":"Haklarını koruyan","title":"Abone","type":"Cta","props":{"text":"Haklarını koruyan ve tek kuruşunu sistemde bırakmayan yeni rehberler","at":"abone olmayı"}},
];
