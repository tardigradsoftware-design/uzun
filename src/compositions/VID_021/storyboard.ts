/** VID_021 · otomatik kurgu (scripts/auto-board.ts) — zamanlar seslendirmedeki ifadelerdir. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
 "id": "VID_021",
 "title": "Sahte İhtiyaç Tahliyesinde 1 Yıllık Kira Tazminatı Nasıl Alınır? (TBK 355 Rehberi)",
 "category": "Sahte İhtiyaç Tahliyesinde 1 Yıllık Kira Tazminatı…",
 "steps": [
  "En kritik ön şartı baştan…",
  "Üç yıl kiralama yasağını…",
  "İhlal delillerini eksiksiz…",
  "Zorunlu kira arabuluculuğuna…",
  "Tazminat hesabı ve dava"
 ],
 "speed": {
  "hookEnd": "alamazsın",
  "hook": 1.3,
  "body": 1.1
 },
 "accent": {
  "a": "#0D9488",
  "b": "#E11D48"
 },
 "theme": "dark",
 "thumb": {
  "kicker": "HAKKIN",
  "lines": [
   {
    "text": "EV SAHİBİ"
   },
   {
    "text": "İHTİYAÇ DEYİP",
    "color": "#F87171"
   },
   {
    "text": "BAŞKASINA KİRALADIYSA"
   }
  ],
  "big": "🏠",
  "badge": "1 YIL"
 }
};

export const BOARD: BoardEntry[] = [
  {"id":"S01","from":"Ev sahibin","title":"Cold open","type":"Montage","props":{"mode":"alarm","beats":[{"text":"Borçlar","at":"Borçlar","color":"#F87171"}],"reveal":{"text":"355 SANA","at":"355 sana","color":"#FDE68A"},"items":[]}},
  {"id":"S02","from":"Fakat evi","title":"Kanca","type":"Hook","props":{"mode":"stack","riser":false,"beats":[{"text":"Fakat evi boşaltırken tek bir ön","at":"Fakat evi"},{"text":"ön şartı kaçırırsan tek kuruş…","at":"ön şartı","color":"#FDE68A"}],"reveal":{"text":"TEK BİR ÖN","at":"tek bir","color":"#FDE68A"},"items":[{"icon":"alert","label":"boşaltırken tek bir ön","at":"boşaltırken tek"},{"icon":"clock","label":"ön şartı kaçırırsan tek","at":"ön şartı"},{"icon":"x","label":"kaçırırsan tek kuruş…","at":"kaçırırsan tek","color":"#F87171"}]}},
  {"id":"S03","from":"Başlangıçta en","title":"ADIM 1","type":"Step","props":{"n":1,"total":5,"title":"En kritik ön şartı baştan sağlamak","icon":"check","variant":"giant"}},
  {"id":"S04","from":"Yargıtay kararlarına","title":"Belge","type":"Doc","props":{"title":"İhtarname (temsili)","subtitle":"En kritik ön şartı baştan sağlamak","body":"Yargıtay kararlarına göre bu tazminatı alabilmen için evi sadece telefon konuşmasıyla kendi rızanla değil, ev sahibinin gönderdiği noter ihtarnamesi, arabuluculuk tutanağı, yazılı tahliye protokolü veya mahkeme kararı üzerine boşaltmış olman gerekir.","highlight":"noter ihtarnamesi","stamp":{"text":"KAYIT ALTINDA","at":"boşaltmış olman"},"at":"Yargıtay kararlarına"}},
  {"id":"S05","from":"Bu yüzden","title":"Belge","type":"Doc","props":{"title":"İhtarname (temsili)","subtitle":"En kritik ön şartı baştan sağlamak","body":"Bu yüzden ev sahibi ihtiyaç gerekçesiyle çıkmanı istediğinde mutlaka noterden veya yazılı olarak bildirmesini iste ve çıkarken anahtar teslim tutanağına İhtiyaç bildirimi üzerine tahliye edilmiştir notunu yaz.","highlight":"noterden veya","stamp":{"text":"KAYIT ALTINDA","at":"edilmiştir notunu"},"at":"Bu yüzden"}},
  {"id":"S06","from":"Devamında üç","title":"ADIM 2","type":"Step","props":{"n":2,"total":5,"title":"Üç yıl kiralama yasağını takip etmek","icon":"home","variant":"poster"}},
  {"id":"S07","from":"Ev sahibi","title":"Vurgu","type":"Statement","props":{"kicker":"Üç yıl kiralama yasağını takip etmek","lines":[{"text":"Ev sahibi seni çıkardığı tarihten itibaren tam üç yıl","at":"Ev sahibi","size":58},{"text":"boyunca haklı bir sebep olmadan evi senden başka birine kiraya veremez","at":"boyunca haklı","size":50}],"icon":"home"}},
  {"id":"S08","from":"Ev sahibin","title":"Hazır cevap","type":"Sms","props":{"title":"Ev sahibin","messages":[{"from":"Ev sahibin","text":"Oğlum vazgeçti ekonomik şartlar değişti evimi kime istersem kiralarım","at":"oğlum vazgeçti","scam":true},{"from":"Sen","text":"İhtiyaç gerekçesiyle çıkarıldığım için üç yıl kiralama yasağı vardır haklı sebep yoksa bir yıllık kira tazminatı ödemek zorundasınız","at":"İhtiyaç gerekçesiyle"}],"verdict":{"text":"Bu cümleyi aynen kullan","at":"için üç","tone":"ok"}}},
  {"id":"S09","from":"Şimdi mahkemede","title":"Geçiş","type":"Poster","props":{"kicker":"Sıradaki","beats":[{"text":"mahkemede çürütüle…","at":"mahkemede çürütülemez"},{"text":"çürütülemez…","at":"çürütülemez delilleri","serif":"geçiyoruz"}]}},
  {"id":"S10","from":"Bundan sonra","title":"ADIM 3","type":"Step","props":{"n":3,"total":5,"title":"İhlal delillerini eksiksiz toplamak","icon":"check","variant":"orb"}},
  {"id":"S11","from":"Eski evin","title":"Belge","type":"Doc","props":{"title":"İhtarname (temsili)","subtitle":"İhlal delillerini eksiksiz toplamak","body":"Eski evin ilan sitelerinde yeni kirayla yayınlandığını görürsen ilanın tarih, adres ve fiyat görünecek şekilde ekran görüntüsünü ve noter e-Tespit kaydını al.","highlight":"noter e-Tespit","stamp":{"text":"KAYIT ALTINDA","at":"e-Tespit kaydını"},"at":"Eski evin"}},
  {"id":"S12","from":"Eve yeni","title":"Kartlar","type":"Cards","props":{"title":"İhlal delillerini eksiksiz toplamak","cards":[{"icon":"home","title":"Yerleştiyse apartman…","sub":"fotoğrafı kapıcı veya komşu tanıklığı","at":"yerleştiyse apartman"},{"icon":"gavel","title":"Komşu tanıklığı ve","sub":"mahkeme aşamasında elektrik-su abonelik…","at":"komşu tanıklığı"},{"icon":"check","title":"Abonelik kayıtlarının…","sub":"kesin ispat sağlar","at":"abonelik kayıtlarının"}]}},
  {"id":"S13","from":"Senin veya","title":"Yorum","type":"Question","props":{"question":"Senin veya bir yakınının da ev sahibi kendim oturacağım deyip çıkardıktan sonra evi iki katı fiyata başkasına…","comment":"Aileme de gönderdim, çok işe yaradı.","at":"Senin veya","commentAt":"kiraladı"}},
  {"id":"S14","from":"Unutmaman gereken","title":"ADIM 4","type":"Step","props":{"n":4,"total":5,"title":"Zorunlu kira arabuluculuğuna başvurmak","icon":"search","variant":"orb"}},
  {"id":"S15","from":"Kanıtlarınla birlikte","title":"Vurgu","type":"Statement","props":{"kicker":"Zorunlu kira arabuluculuğuna başvurmak","lines":[{"text":"Kanıtlarınla birlikte adliyedeki Arabuluculuk Bürosu’na ücretsiz","at":"Kanıtlarınla birlikte","size":58},{"text":"başvur ve TBK 355 gereği tazminat talep et","at":"başvur ve","size":50,"mark":["ücretsiz"]}],"icon":"search"}},
  {"id":"S16","from":"Çoğu rehber","title":"Özet kart","type":"Checklist","props":{"title":"Özet kontrol kartı","at":"Çoğu rehber","items":[{"text":"En kritik ön şartı baştan sağlamak","at":"ama asıl"},{"text":"Üç yıl kiralama yasağını takip etmek","at":"kritik noktaları"},{"text":"İhlal delillerini eksiksiz toplamak","at":"kartta topladım"},{"text":"Zorunlu kira arabuluculuğuna başvurmak","at":"ve delil"},{"text":"Tazminat hesabı ve dava","at":"ekrandaki özet"}]}},
  {"id":"S17","from":"Hak kaybı","title":"Abone","type":"Cta","props":{"text":"Hak kaybı yaşadığın an bu rehberi tekrar aramak zorunda kalmamak","at":"abone ol"}},
  {"id":"S18","from":"Tüm deliller","title":"Vurgu","type":"Statement","props":{"kicker":"Zorunlu kira arabuluculuğuna başvurmak","lines":[{"text":"Tüm deliller toplandığında tazminatı","at":"Tüm deliller","size":58},{"text":"faiziyle almak için hangi sırayla başvuracaksın","at":"faiziyle almak","size":50}],"icon":"refund"}},
  {"id":"S19","from":"Kapanışta tazminat","title":"ADIM 5","type":"Step","props":{"n":5,"total":5,"title":"Tazminat hesabı ve dava","icon":"card","variant":"giant"}},
  {"id":"S20","from":"Arabuluculukta anlaşma","title":"Vurgu","type":"Statement","props":{"kicker":"Tazminat hesabı ve dava","lines":[{"text":"Arabuluculukta anlaşma olmazsa Sulh Hukuk Mahkemesi’nde dava aç ihlal…","at":"Arabuluculukta anlaşma","size":58},{"text":"son ödediğin bir yıllık kira bedelinden az olmamak üzere tazminatı…","at":"son ödediğin","size":50,"mark":["zorunda"]}],"icon":"search"}},
  {"id":"S21","from":"Süreç takvimi","title":"Takvim","type":"Timeline","props":{"title":"Süreç takvimi şöyledir","points":[{"label":"4 hafta sürer","sub":"anlaşma sağlanamazsa Sulh Hukuk…","at":"4"}]}},
  {"id":"S22","from":"Sahte ihtiyaç","title":"Sıradaki video","type":"NextVideo","props":{"id":"VID_009","at":"Ekrandaki videoda","recap":"Sahte ihtiyaç tahliyesinde 1 yıllık kira"}},
];
