/** VID_014 · otomatik kurgu (scripts/auto-board.ts) — zamanlar seslendirmedeki ifadelerdir. */
import type { BoardEntry, Meta } from '../../library/board';

export const META: Meta = {
 "id": "VID_014",
 "title": "Kredi Kartı İzinsiz Çekim ve Chargeback (Ters İbraz) Nasıl Yapılır? Adım Adım İade",
 "category": "Kredi Kartı İzinsiz Çekim ve Chargeback (Ters…",
 "steps": [
  "Kartı saniyeler içinde…",
  "İşlemin dönem içine…",
  "3D Secure kuralını dilekçeye…",
  "Süreyi kaçırma",
  "Banka reddederse B planı"
 ],
 "speed": {
  "hookEnd": "alıyor",
  "hook": 1.3,
  "body": 1.1
 },
 "accent": {
  "a": "#16A34A",
  "b": "#2563EB"
 },
 "theme": "light",
 "teaser": {
  "text": "Peki banka harcama itirazını reddederse hangi ücretsiz üst…",
  "from": "Panikle sadece",
  "unlock": "Son olarak"
 },
 "thumb": {
  "kicker": "HAKKIN",
  "lines": [
   {
    "text": "KARTINDAN İZİNSİZ"
   },
   {
    "text": "PARA ÇEKİLDİYSE",
    "color": "#F87171"
   },
   {
    "text": "HEMEN BUNU"
   }
  ],
  "big": "💳",
  "badge": "ADIM ADIM"
 }
};

export const BOARD: BoardEntry[] = [
  {"id":"S01","from":"Telefonuna bir","title":"Cold open","type":"Montage","props":{"mode":"alarm","beats":[{"text":"Hiç","at":"Hiç","color":"#F87171"}],"reveal":{"text":"BİNLERCE LİRA","at":"binlerce lira","color":"#FDE68A"},"items":[]}},
  {"id":"S02","from":"Panikle sadece","title":"Kanca","type":"Hook","props":{"mode":"split","riser":false,"beats":[{"text":"Panikle sadece bankayı arayıp…","at":"Panikle sadece"},{"text":"ibraz yani chargeback sürecini…","at":"ibraz yani","color":"#FDE68A"}],"reveal":{"text":"İADEN AYLARCA SÜRÜNÜR","at":"iaden aylarca","color":"#FDE68A"},"items":[{"icon":"alert","label":"Panikle sadece bankayı…","sub":"beklemek yetmez bankacılıkta","at":"Panikle sadece","color":"#F87171"},{"icon":"shield","label":"bankacılıkta ters ibraz…","sub":"chargeback sürecini doğru kurmazsan…","at":"bankacılıkta ters","color":"#4ADE80"}]}},
  {"id":"S03","from":"Özellikle 3D","title":"Hook 3","type":"Hook","props":{"mode":"stack","riser":false,"beats":[{"text":"Özellikle 3D Secure kuralını…","at":"Özellikle 3D"},{"text":"işleyenler parayı çok daha hızlı…","at":"işleyenler parayı","color":"#FDE68A"}],"reveal":{"text":"3D SECURE KURALINI","at":"3D Secure","color":"#FDE68A"},"items":[{"icon":"alert","label":"Secure kuralını dilekçeye…","at":"Secure kuralını"},{"icon":"clock","label":"işleyenler parayı çok daha","at":"işleyenler parayı"},{"icon":"x","label":"çok daha hızlı geri","at":"çok daha","color":"#F87171"}]}},
  {"id":"S04","from":"Öncelikle kartı","title":"ADIM 1","type":"Step","props":{"n":1,"total":5,"title":"Kartı saniyeler içinde kalıcı kapatmak","icon":"card","variant":"orb"}},
  {"id":"S05","from":"Bilgin dışında","title":"Panel","type":"Form","props":{"portal":"edevlet","title":"Kartı saniyeler içinde kalıcı kapatmak","fields":[{"label":"İşlem","value":"Bilgin dışında harcama SMS’i geldiği an mobil","at":"Bilgin dışında"}],"submit":{"label":"Kart Ayarları","at":"Kartlarım ve"},"success":{"title":"İşlem kaydedildi","sub":"Temsili eğitim ekranı"}}},
  {"id":"S06","from":"Bunun yanında","title":"ADIM 2","type":"Step","props":{"n":2,"total":5,"title":"İşlemin dönem içine düşmesini bekle ve itiraz formu…","icon":"gavel","variant":"orb"}},
  {"id":"S07","from":"Harcama provizyondan","title":"Panel","type":"Form","props":{"portal":"banka","title":"İşlemin dönem içine düşmesini bekle ve itiraz…","fields":[{"label":"İşlem","value":"Harcama provizyondan çıkıp Dönem İçi Hareketler…","at":"Harcama provizyondan"}],"submit":{"label":"Harcama İtirazı","at":"Harcama provizyondan"},"success":{"title":"İşlem kaydedildi","sub":"Temsili eğitim ekranı"}}},
  {"id":"S08","from":"Gerekçe kutusunda","title":"Vurgu","type":"Statement","props":{"kicker":"İşlemin dönem içine düşmesini bekle ve…","lines":[{"text":"Gerekçe kutusunda haberin olmayan işlemse Kart bilgim dışında harcama","at":"Gerekçe kutusunda","size":58},{"text":"yapıldı ürün gelmediyse Mal veya hizmet teslim edilmedi seçeneğini…","at":"yapıldı ürün","size":50}],"icon":"card"}},
  {"id":"S09","from":"Banka temsilcisi","title":"Hazır cevap","type":"Sms","props":{"title":"Banka temsilcisi","messages":[{"from":"Banka temsilcisi","text":"Kart şifrenizle işlem yapılmış bu harcama sizin sorumluluğunuzda iade çıkmaz","at":"kart şifrenizle","scam":true},{"from":"Sen","text":"İşlem 3D Secure SMS onayım olmadan gerçekleşmiştir harcama itirazımı yazılı olarak kayıt altına alın","at":"İşlem 3D"}],"verdict":{"text":"Bu cümleyi aynen kullan","at":"SMS onayım","tone":"ok"}}},
  {"id":"S10","from":"Şimdi dilekçeye","title":"Geçiş","type":"Poster","props":{"kicker":"Sıradaki","beats":[{"text":"dilekçeye mutlaka…","at":"dilekçeye mutlaka"},{"text":"yazacağın o kritik","at":"yazacağın o","serif":"kurala geçiyoruz"}]}},
  {"id":"S11","from":"Gelelim asıl","title":"ADIM 3","type":"Step","props":{"n":3,"total":5,"title":"3D Secure kuralını dilekçeye mutlaka yazmak","icon":"doc","variant":"poster"}},
  {"id":"S12","from":"Telefonuna 3D","title":"Belge","type":"Doc","props":{"title":"Dilekçe (temsili)","subtitle":"3D Secure kuralını dilekçeye mutlaka yazmak","body":"Telefonuna 3D Secure tek kullanımlık şifre gelmeden kartından para çekildiyse, Yargıtay kararlarına göre güvenlik zaafı bankaya aittir; dilekçende 3D Secure onayı olmadan işlem yapıldığını açıkça vurgula.","highlight":"dilekçende 3D","stamp":{"text":"KAYIT ALTINDA","at":"yapıldığını açıkça"},"at":"Telefonuna 3D"}},
  {"id":"S13","from":"Senin veya","title":"Yorum","type":"Question","props":{"question":"Senin veya bir yakınının kartından haberin olmadan internet alışverişi çekildiği oldu mu?","comment":"Kaydettim, lazım olacak.","at":"Senin veya","commentAt":"oldu"}},
  {"id":"S14","from":"Bir diğer","title":"ADIM 4","type":"Step","props":{"n":4,"total":5,"title":"Süreyi kaçırma","icon":"clock","variant":"poster"}},
  {"id":"S15","from":"Ters ibraz","title":"Sayılar","type":"Stats","props":{"title":"Süreyi kaçırma","stats":[{"value":120,"decimals":0,"suffix":" güne","label":"kadar yapılabilir ancak ilk 30…","at":"120","icon":"clock"},{"value":30,"decimals":0,"suffix":" gün","label":"içinde başvurmak süreci çok…","at":"30","icon":"clock"}]}},
  {"id":"S16","from":"Çoğu rehber","title":"Özet kart","type":"Checklist","props":{"title":"Özet kontrol kartı","at":"Çoğu rehber","items":[{"text":"Kartı saniyeler içinde kalıcı kapatmak","at":"ama asıl"},{"text":"İşlemin dönem içine düşmesini bekle ve itiraz…","at":"kritik noktaları"},{"text":"3D Secure kuralını dilekçeye mutlaka yazmak","at":"kartta topladım"},{"text":"Süreyi kaçırma","at":"sırasını unutmamak"},{"text":"Banka reddederse B planı","at":"ibraz kontrol"}]}},
  {"id":"S17","from":"Bu tür","title":"Abone","type":"Cta","props":{"text":"Bu tür acil anlarda elinin altında net bir rehber arşivi olması","at":"abone ol"}},
  {"id":"S18","from":"Peki banka","title":"Soru","type":"Statement","props":{"kicker":"Peki ya…","lines":[{"text":"banka harcama itirazını reddederse hangi ücretsiz üst hakem heyetine gideceksin?","at":"banka harcama","size":64}],"icon":"question"}},
  {"id":"S19","from":"Son olarak","title":"ADIM 5","type":"Step","props":{"n":5,"total":5,"title":"Banka reddederse B planı","icon":"card","variant":"orb"}},
  {"id":"S20","from":"Banka itirazına","title":"Resmi yol","type":"Flow","props":{"title":"Banka reddederse B planı","nodes":[{"icon":"gavel","title":"Hakem Heyeti","at":"Hakem Heyeti’ne"},{"icon":"lock","title":"e-Devlet","at":"e-Devlet’ten"}]}},
  {"id":"S21","from":"Süreç takvimi","title":"Takvim","type":"Timeline","props":{"title":"Süreç takvimi şöyledir","points":[{"label":"45 gün içinde","sub":"tamamlar haksız ret gelirse TBB","at":"45"},{"label":"90 günde ücretsiz","sub":"ve bağlayıcı karar verir","at":"90"}]}},
  {"id":"S22","from":"Kredi kartındaki","title":"Sıradaki video","type":"NextVideo","props":{"id":"VID_006","at":"Ekrandaki videoda","recap":"Kredi kartındaki izinsiz çekimi ters…"}},
];
