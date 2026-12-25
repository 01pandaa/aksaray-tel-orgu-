export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  name: string;
  /** Arama başlığı */
  title: string;
  short: string;
  specLine: string;
  intro: string;
  body: string[];
  specs: [string, string][];
  uses: string[];
  faq: Faq[];
  /** Kapak sahnesi ve galeri sahneleri */
  cover: string;
  scenes: string[];
  related: string[];
  /** Ürün fotoğrafı (yoksa sahne kullanılır) */
  product?: string;
};

export const services: Service[] = [
  {
    slug: 'kafes-tel',
    name: 'Kafes Tel',
    title: 'Aksaray Kafes Tel ve Tel Örgü Montajı',
    short: 'Tarla, bahçe, kümes ve şantiye için galvanizli örgü tel.',
    specLine: '0,5–2,5 m yükseklik, 1,8–3,5 mm tel',
    intro:
      'Aksaray tel örgü denince akla ilk gelen sistem kafes teldir. Sıcak daldırma galvanizli telden örülür, eğimli arazide kendini zemine uydurur ve metre maliyeti panel sistemlere göre daha düşüktür.',
    body: [
      'Kafes telde fiyatı belirleyen üç şey var: tel kalınlığı, göz açıklığı ve yükseklik. Kümes için dar göz gerekir, büyükbaş için kalın tel. Bahçe sınırı içinse orta kalınlıkta, 5x5 veya 6x6 göz çoğu zaman yeterlidir.',
      'Örgü telin ömrünü montaj belirler. Köşe direkleri payandalanmaz, gergi teli çekilmezse en iyi tel bile iki kışta sarkar. Biz üst, orta ve alt gergi telini atar, köşe ve kapı direklerini betonlarız.',
    ],
    specs: [
      ['Malzeme', 'Sıcak daldırma galvanizli çelik tel'],
      ['Tel kalınlığı', '1,8 mm – 3,5 mm'],
      ['Göz açıklığı', '5x5 cm – 10x10 cm'],
      ['Yükseklik', '0,5 m – 2,5 m'],
      ['Teslim şekli', 'Rulo veya istenen ölçüde kesim'],
    ],
    uses: ['Tarla ve arazi çevresi', 'Meyve bahçesi ve bağ', 'Kümes ve ağıl', 'Fabrika içi bölme', 'Şantiye çevresi', 'Spor sahası'],
    faq: [
      { q: 'Kafes tel mi, panel çit mi daha uygun?', a: 'Uzun arazi sınırında ve eğimli zeminde kafes tel daha ekonomiktir. Görüntünün önemli olduğu, düz ve kısa cephelerde panel çit tercih edilir.' },
      { q: 'Kafes telin üstüne dikenli tel çekilir mi?', a: 'Evet. Direkler buna göre uzun seçilir ve örgünün üstüne bir ya da birkaç sıra dikenli tel eklenir. Ölçü gönderirken belirtmeniz yeterli.' },
      { q: 'Eski direklerimi kullanabilir miyim?', a: 'Direkler dik ve sağlamsa yalnızca tel yenilenebilir. Direklerin fotoğrafını WhatsApp’tan gönderin, durumuna bakıp söyleyelim.' },
    ],
    cover: 'merkez',
    scenes: ['sultanhani', 'agacoren', 'villa'],
    related: ['demir-direk', 'beton-direk', 'dikenli-tel'],
    product: 'kafes-tel',
  },
  {
    slug: 'jiletli-tel',
    name: 'Jiletli Tel',
    title: 'Aksaray Jiletli Tel Fiyatları ve Montajı',
    short: 'Fabrika, depo ve enerji sahası için tırmanmayı engelleyen helezon tel.',
    specLine: '45–96 cm helezon, BTO-22 ve CBT-65',
    intro:
      'Jiletli tel, duvarın ya da çitin üstüne helezon olarak açılan, üzerinde çelik bıçaklar bulunan güvenlik telidir. Tek başına çit değildir; mevcut çitin veya duvarın üst hattını aşılmaz hale getirir.',
    body: [
      'Jiletli tel fiyatları helezon çapına, bıçak tipine ve sıra sayısına göre değişir. BTO-22 kısa bıçaklıdır ve depo, fabrika, villa gibi yerlerin çoğunda yeterlidir. CBT-65 uzun bıçaklıdır, yüksek riskli sahalar için seçilir.',
      'Montajda helezonun eşit aralıkla açılması ve taşıyıcı gergi teline sık bağlanması gerekir. Aralıklı bağlanan helezon rüzgarda toplanır ve arada boşluk bırakır. Konsol olarak tek yönlü L ya da çift yönlü Y kol kullanılır.',
    ],
    specs: [
      ['Modeller', 'BTO-22 ve CBT-65'],
      ['Bıçak uzunluğu', '22 mm – 65 mm'],
      ['Helezon çapı', '45 cm – 96 cm'],
      ['Malzeme', 'Galvanizli çelik tel üzerine çelik bıçak'],
      ['Taşıyıcı', 'L veya Y konsol, duvar üstü ankraj'],
    ],
    uses: ['OSB ve fabrika çevresi', 'Depo ve lojistik sahası', 'Enerji ve boru hattı tesisi', 'Kamu ve askeri alan', 'Duvar üstü villa güvenliği'],
    faq: [
      { q: 'Jiletli tel metre fiyatı neye göre değişir?', a: 'Helezon çapı, bıçak tipi, sıra sayısı ve konsol gerekip gerekmediğine göre değişir. Uzunluğu ve duvarın fotoğrafını gönderirseniz net fiyat veririz.' },
      { q: 'Konut duvarına jiletli tel çekebilir miyim?', a: 'Teknik olarak mümkündür, ancak yola veya komşuya taşmaması ve ulaşılabilir yükseklikte olmaması gerekir. Belediyenizden ve site yönetiminizden izin durumunu sormanızı öneririz.' },
      { q: 'Dikenli telden farkı nedir?', a: 'Dikenli tel düz hat halinde çekilir ve sınır belirler. Jiletli tel ise hacimli bir helezondur, tutunmayı ve tırmanmayı engeller.' },
    ],
    cover: 'osb',
    scenes: ['merkez', 'eskil', 'ortakoy'],
    related: ['osb-guvenlik-citi', 'demir-direk', 'panel-cit'],
    product: 'jiletli-tel',
  },
  {
    slug: 'dikenli-tel',
    name: 'Dikenli Tel',
    title: 'Aksaray Dikenli Tel Fiyatları ve Tarla Çevirme',
    short: 'Tarla, mera ve arsa sınırı için en ekonomik çevirme.',
    specLine: '200 ve 400 m rulo, 1,6–2,5 mm tel',
    intro:
      'Dikenli tel, uzun arazi sınırlarını en düşük maliyetle çeviren sistemdir. Çift büküm galvanizli telin üzerine 7,5 ile 15 cm aralıkla diken sarılır, direkler arasına birkaç sıra gerilir.',
    body: [
      'Sıra sayısı ne tuttuğunuza bağlıdır. Yalnızca sınır belli olsun diyorsanız 3 sıra yeter. Büyükbaş için 4–5 sıra, küçükbaş için altı kafes tel üstü dikenli tel daha doğru sonuç verir, çünkü koyun ve keçi sıraların arasından geçebilir.',
      'Uzun hatta en sık yapılan hata direk aralığını fazla açmaktır. Tel ilk gün gergin durur, sıcak yazdan sonra bel verir. Direk aralığını zemine ve sıra sayısına göre keşifte belirleriz.',
    ],
    specs: [
      ['Rulo boyu', '200 m ve 400 m'],
      ['Tel kalınlığı', '1,6 mm – 2,5 mm'],
      ['Diken aralığı', '7,5 cm – 15 cm'],
      ['Diken tipi', 'Tek veya çift'],
      ['Kaplama', 'Galvanizli veya plastik kaplı'],
    ],
    uses: ['Tarla sınırı', 'Mera ve otlak', 'Bağ ve bahçe', 'Arsa sınırı', 'Orman kenarı'],
    faq: [
      { q: 'Bir dönüm tarlaya kaç metre dikenli tel gider?', a: 'Bir dönüm kare arazinin çevresi yaklaşık 127 metredir. 4 sıra çekilirse yaklaşık 510 metre tel gerekir. Arazi uzun ve dar olduğunda çevre artar, bu yüzden dönüm yerine çevre ölçüsü gönderin.' },
      { q: 'Dikenli tel hayvana zarar verir mi?', a: 'Gergin çekilmiş, görünür direkli hatta hayvan sınırı öğrenir. Gevşek tel tehlikelidir. At bulunan araziler için dikensiz sistem öneririz.' },
      { q: 'Beton direk mi demir direk mi kullanılmalı?', a: 'Uzun süre dokunulmayacak tarla sınırında beton direk paslanmadığı için öne çıkar. Taşlı ya da sonradan taşınabilecek hatta demir direk daha pratiktir.' },
    ],
    cover: 'ortakoy',
    scenes: ['eskil', 'gulagac', 'merkez'],
    related: ['tarim-arazisi-cevreleme', 'beton-direk', 'kafes-tel'],
    product: 'dikenli-tel',
  },
  {
    slug: 'panel-cit',
    name: '3D Panel Çit',
    title: 'Panel Çit Aksaray: 3D Panel Çit Fiyatı ve Montajı',
    short: 'Okul, site, fabrika ve villa için toz boyalı hazır panel.',
    specLine: '1–3 m yükseklik, 4–5 mm tel, RAL renk',
    intro:
      'Panel çit, yatay ve dikey çubukların kaynakla birleştiği hazır bir sistemdir. Üzerindeki V bükümler paneli sertleştirir. Galvaniz üstüne toz boya uygulandığı için hem düzgün görünür hem paslanmaya dayanır.',
    body: [
      'Panel çit en iyi sonucu düz zeminde verir. Eğim varsa paneller kademeli indirilir ve altta kalan üçgen boşluklar için ayrıca çözüm gerekir. Bu yüzden eğimli arsada keşif yapmadan fiyat vermek yanıltıcı olur.',
      'Renkte en çok yeşil, antrasit ve beyaz istenir, diğer RAL tonları sipariş üzerine çalışılır. Kapı, aynı panel ve renkle üretildiğinde cephe bütün görünür.',
    ],
    specs: [
      ['Yükseklik', '1 m – 3 m'],
      ['Çubuk kalınlığı', '4 mm – 5 mm'],
      ['Yüzey', 'Galvaniz üzeri toz boya'],
      ['Renk', 'RAL renk seçenekleri'],
      ['Yapı', '3D bükümlü kaynaklı panel'],
    ],
    uses: ['Okul ve kreş bahçesi', 'Site ve apartman çevresi', 'Fabrika ve tesis', 'Belediye parkı', 'Villa ve müstakil ev', 'Hastane ve kamu binası'],
    faq: [
      { q: 'Panel çit duvar üstüne monte edilir mi?', a: 'Evet. Duvar sağlamsa direkler flanşla ankrajlanır. Duvarın genişliğini ve fotoğrafını göndermeniz, uygun flanşı seçmemize yardımcı olur.' },
      { q: 'Okul için hangi yükseklik uygundur?', a: 'Topun dışarı kaçmaması ve tırmanmanın zorlaşması için genellikle yüksek paneller seçilir. Kesin ölçüyü bahçenin yol tarafına ve zemin kotuna göre belirleriz.' },
      { q: 'Panel zarar görürse tamamını değiştirmek gerekir mi?', a: 'Hayır. Sistem modülerdir, yalnızca hasarlı panel sökülüp yenisi takılır.' },
    ],
    cover: 'okul',
    scenes: ['villa', 'guzelyurt', 'osb'],
    related: ['demir-direk', 'panjur-cit', 'osb-guvenlik-citi'],
    product: 'panel-cit',
  },
  {
    slug: 'panjur-cit',
    name: 'Panjur Çit',
    title: 'Aksaray Panjur Çit ve Bahçe Kapısı',
    short: 'Villa, bahçe ve iş yeri için içeriyi göstermeyen lamelli çit.',
    specLine: '1,5–2,5 m yükseklik, alüminyum veya çelik',
    intro:
      'Panjur çit, çerçeve içine yatay dizilen lamellerden oluşur. Bahçenizi dışarıdan görünmez yapar, açılı lameller sayesinde havayı tamamen kesmez.',
    body: [
      'Kapalı yüzey rüzgarı daha çok karşılar. Aksaray gibi açık ovada panjur çitin direği, tel örgü direğinden kalın olmalı ve temeli derin atılmalıdır. Fiyat karşılaştırırken direk kesitini mutlaka sorun.',
      'Kapı ve çit aynı lamelle üretildiğinde cephe tek parça durur. Sürgülü ya da çift kanatlı kapı seçimi, girişteki eğime ve aracın dönüş alanına göre yapılır.',
    ],
    specs: [
      ['Yükseklik', '1,5 m – 2,5 m'],
      ['Lamel', 'Alüminyum veya çelik'],
      ['Yüzey', 'Toz boya, RAL renk seçenekleri'],
      ['Görüş', 'Dışarıdan içeriyi göstermez'],
      ['Kapı', 'Aynı sistemle kapı ve panel kombinasyonu'],
    ],
    uses: ['Villa ve konut girişi', 'Bahçe çevresi', 'Ofis ve ticari bina', 'Otopark çevresi', 'Teras ve balkon bölmesi', 'Havuz çevresi'],
    faq: [
      { q: 'Alüminyum mu çelik mi seçmeliyim?', a: 'Alüminyum hafiftir ve paslanmaz, çelik daha serttir ve genellikle daha uygun fiyatlıdır. Uzun cephede ve kapıda hangisinin doğru olduğunu ölçüye göre söyleriz.' },
      { q: 'Panjur çit mevcut duvarın üstüne yapılır mı?', a: 'Duvar taşıyabilecek durumdaysa yapılır. Kapalı yüzey rüzgar yükü getirdiği için duvarı keşifte görmemiz gerekir.' },
      { q: 'Bakım ister mi?', a: 'Yılda birkaç kez suyla yıkamak yeterlidir. Boya çizilirse aynı RAL kodunda rötuş yapılabilir.' },
    ],
    cover: 'villa',
    scenes: ['merkez', 'sariyahsi', 'guzelyurt'],
    related: ['cim-cit', 'panel-cit', 'demir-direk'],
    product: 'panjur-cit',
  },
  {
    slug: 'cim-cit',
    name: 'Çim Çit',
    title: 'Aksaray Çim Çit ve Yapay Yaprak Panel',
    short: 'Bahçe, teras ve kafe için yıl boyu yeşil kalan gizlilik çiti.',
    specLine: '1x1 m panel, UV dayanımlı yaprak',
    intro:
      'Çim çit, UV dayanımlı yapay yaprakların metal çerçeveye sabitlendiği bir paneldir. Sulama ve budama istemez, mevcut tel çitin üstüne de takılabilir.',
    body: [
      'En pratik kullanımı, elinizdeki tel örgüyü ya da panel çiti kapatmaktır. Direkleri değiştirmeden bahçeyi dışarıya kapatır ve sert görünümü yumuşatırsınız.',
      'Yaprak kalitesi güneşte belli olur. UV katkısı olmayan ürün birkaç yazda solar. Açık ve güneş alan cephelerde bunu özellikle sorun.',
    ],
    specs: [
      ['Panel ölçüsü', '1x1 m'],
      ['Yaprak', 'UV dayanımlı yapay yaprak'],
      ['Taşıyıcı', 'Metal panel çerçeve'],
      ['Montaj', 'Kanca sistemi'],
      ['Bakım', 'Sulama ve budama gerektirmez'],
    ],
    uses: ['Bahçe ve teras', 'Balkon kapatma', 'Havuz çevresi', 'Otel, kafe ve restoran', 'Çirkin duvarı gizleme', 'Etkinlik dekoru'],
    faq: [
      { q: 'Mevcut tel çitin üstüne takılır mı?', a: 'Evet, kancalarla bağlanır. Yüzey kapandığı için rüzgar yükü artar, zayıf direkler varsa önce onları güçlendiririz.' },
      { q: 'Kışın kar ve dondan etkilenir mi?', a: 'Yapay yaprak dondan zarar görmez. Yoğun kar yağdığında panelin üstünde biriken karı silkelemek yaprakların ezilmesini önler.' },
      { q: 'Kiralık evde kullanabilir miyim?', a: 'Kancalı montaj sökülebilir olduğu için uygundur. Taşınırken panelleri yanınızda götürebilirsiniz.' },
    ],
    cover: 'villa',
    scenes: ['merkez', 'sariyahsi', 'okul'],
    related: ['panjur-cit', 'panel-cit', 'kafes-tel'],
    product: 'cim-cit',
  },
  {
    slug: 'beton-direk',
    name: 'Beton Direk',
    title: 'Aksaray Beton Direk Fiyatları ve Dikimi',
    short: 'Tarla ve bağ için paslanmayan, çürümeyen direk.',
    specLine: '1,5–3 m boy, donatılı U veya kare kesit',
    intro:
      'Beton direk, içinde nervürlü demir donatı bulunan öngerilmeli direktir. Paslanmaz ve çürümez, bu yüzden yıllarca dokunulmayacak arazi sınırlarında ilk tercihtir.',
    body: [
      'Boy seçerken toprağa girecek kısmı hesaba katın. Çitin görünen yüksekliği 1,5 metre olacaksa direğin bundan uzun olması gerekir. Gömme derinliğini zeminin sertliği ve don derinliği belirler.',
      'Beton direğin zayıf tarafı ağırlığı ve yandan darbedir. Nakliye mesafesi fiyatı etkiler, traktör dönüş noktalarına denk gelen direkler korumalı yerleştirilir.',
    ],
    specs: [
      ['Boy', '1,5 m – 3 m'],
      ['Kesit', 'U profil veya kare'],
      ['Yapı', 'Nervürlü demir donatılı, öngerilmeli beton'],
      ['Dayanım', 'Paslanmaz, çürümez'],
      ['Uyum', 'Dikenli tel ve kafes tel'],
    ],
    uses: ['Tarla ve arsa sınırı', 'Mera çevirme', 'Bağ ve bahçe', 'Yol kenarı çiti', 'Kafes tel taşıyıcı'],
    faq: [
      { q: 'Beton direkler kaç metre arayla dikilir?', a: 'Tel tipine, sıra sayısına ve zemine göre değişir. Köşe, kapı ve yön değişen noktalarda payandalı direk kullanılır. Net aralığı keşifte veririz.' },
      { q: 'Yalnızca direk satın alabilir miyim?', a: 'Evet. Adedi, boyu ve teslim yerini WhatsApp’tan yazın, nakliye dahil fiyat verelim.' },
      { q: 'Direk dibine beton dökmek şart mı?', a: 'Sıkı toprakta ara direkler sıkıştırılarak dikilebilir. Köşe ve kapı direkleri ile gevşek zeminde beton gerekir.' },
    ],
    cover: 'gulagac',
    scenes: ['ortakoy', 'eskil', 'agacoren'],
    related: ['dikenli-tel', 'kafes-tel', 'demir-direk'],
    product: 'beton-direk',
  },
  {
    slug: 'demir-direk',
    name: 'Demir Direk',
    title: 'Aksaray Demir Direk ve Galvanizli Çit Direği',
    short: 'Tel örgü, panel ve jiletli tel için galvanizli boru direk.',
    specLine: '38–76 mm çap, 1,5–3 m boy',
    intro:
      'Demir direk, sıcak daldırma galvanizli çelik borudur. Panel çit ve kafes tel sistemlerinin omurgasını oluşturur, üstüne jiletli tel konsolu eklenebilir.',
    body: [
      'Çap seçimi çitin yüksekliğine ve rüzgarı ne kadar karşıladığına bağlıdır. Açık örgü telde ince boru yeter, çim çit veya panjur gibi kapalı yüzeylerde kalın kesit gerekir.',
      'Montaj üç şekilde yapılır: çakma, beton içine gömme ve duvar ya da beton zemine flanşlı. Duvar üstü işlerde flanşın dört noktadan ankrajlanması gerekir.',
    ],
    specs: [
      ['Çap', '38 mm – 76 mm'],
      ['Boy', '1,5 m – 3 m'],
      ['Kaplama', 'Sıcak daldırma galvaniz'],
      ['Montaj', 'Çakma, betona gömme veya flanşlı'],
      ['Ek parça', 'Üst jiletli tel konsolu'],
    ],
    uses: ['Kafes tel desteği', 'Panel çit direği', 'Jiletli tel taşıyıcı', 'OSB ve sanayi çevresi', 'Okul ve kamu binası'],
    faq: [
      { q: 'Galvanizli direk paslanır mı?', a: 'Galvaniz katmanı çeliği uzun süre korur. Kesilen ya da delinen noktalar soğuk galvaniz spreyle kapatılmazsa pas oradan başlar.' },
      { q: 'Duvar üstü için hangi direk gerekir?', a: 'Flanşlı direk kullanılır. Duvar genişliğini ve malzemesini gönderirseniz flanş ölçüsünü belirleriz.' },
      { q: 'Profil direk mi boru direk mi?', a: 'Panel çitte profil direk paneli daha düzgün taşır. Kafes telde boru direk daha ekonomiktir.' },
    ],
    cover: 'agacoren',
    scenes: ['osb', 'okul', 'sultanhani'],
    related: ['kafes-tel', 'panel-cit', 'jiletli-tel'],
    product: 'demir-direk',
  },
  {
    slug: 'osb-guvenlik-citi',
    name: 'OSB Güvenlik Çiti',
    title: 'Aksaray OSB Güvenlik Çiti ve Fabrika Çevre Güvenliği',
    short: 'Panel çit, konsol ve jiletli telin birleştiği tesis çözümü.',
    specLine: 'Panel çit, Y konsol ve jiletli tel birlikte',
    intro:
      'OSB güvenlik çiti tek bir ürün değil, bir sistemdir: sağlam direk, yüksek panel ya da örgü, üstte konsol ve jiletli tel, uygun yerlerde araç ve yaya kapısı.',
    body: [
      'İşe parselin zayıf noktalarından başlarız. Arka cephe, komşu parselle ortak hat, çöp ve hurda alanı gibi yerler ana girişten daha çok risk taşır. Her cepheye aynı çiti yapmak yerine bütçeyi bu noktalara kaydırmak daha akıllıcadır.',
      'Çalışan tesiste iş güvenliği ve sevkiyat saatleri önemlidir. Montajı cephe cephe planlar, kapıları en son değiştiririz. Böylece saha bir gün bile açıkta kalmaz.',
    ],
    specs: [
      ['Ana gövde', '3D panel çit veya kalın telli kafes tel'],
      ['Üst güvenlik', 'BTO-22 veya CBT-65 jiletli tel'],
      ['Konsol', 'Tek yönlü L veya çift yönlü Y'],
      ['Direk', 'Galvanizli, gömme veya flanşlı'],
      ['Kapı', 'Aynı sistemde araç ve yaya kapısı'],
    ],
    uses: ['Fabrika parseli', 'Depo ve lojistik', 'Trafo ve enerji sahası', 'Açık stok alanı', 'Araç parkı'],
    faq: [
      { q: 'Üretim durmadan montaj yapılabilir mi?', a: 'Evet. Cepheleri sıraya koyar, sevkiyat kapısını yoğun olmayan saate bırakırız. Tesisin giriş kurallarını keşifte öğreniriz.' },
      { q: 'OSB yönetiminden izin gerekir mi?', a: 'Yol cephesi, yükseklik ve parsel sınırı için OSB yönetiminin kuralları olabilir. Montaja başlamadan önce yönetimden teyit almanızı isteriz.' },
      { q: 'Teklif için hangi bilgiler gerekli?', a: 'Parselin çevre uzunluğu, istenen yükseklik, kapı sayısı ve birkaç cephe fotoğrafı ön teklif için yeterlidir. Kesin fiyatı ücretsiz keşiften sonra veririz.' },
    ],
    cover: 'osb',
    scenes: ['merkez', 'sultanhani', 'eskil'],
    related: ['jiletli-tel', 'panel-cit', 'demir-direk'],
  },
  {
    slug: 'tarim-arazisi-cevreleme',
    name: 'Tarım Arazisi Çevreleme',
    title: 'Aksaray Tarla ve Tarım Arazisi Çevirme',
    short: 'Altı örgü tel, üstü dikenli tel, uzun arazi için eksiksiz çevirme.',
    specLine: 'Beton direk, kafes tel ve dikenli tel birlikte',
    intro:
      'Tarla çevirmede tek ürün çoğu zaman yetmez. Altta kafes tel küçük hayvanı ve domuzu tutar, üstte dikenli tel büyükbaşı ve insanı durdurur, beton direk hattı yıllarca ayakta tutar.',
    body: [
      'Önce tapu sınırı netleşmeli. Aplikasyon yapılmadan çekilen çit komşuyla anlaşmazlık çıkarabilir ve sökülmesi gerekebilir. Sınır taşlarınız yerinde değilse önce kadastro ölçümünü öneririz.',
      'Kapı yerini traktöre ve biçerdövere göre seçin. Dar bırakılan kapı ilk hasatta sorun olur. Sulama borusunun, kanalın ve kuyunun yerini de montajdan önce işaretleriz.',
    ],
    specs: [
      ['Direk', 'Beton veya galvanizli demir'],
      ['Alt bölüm', 'Kafes tel, ihtiyaca göre göz açıklığı'],
      ['Üst bölüm', 'Bir veya birkaç sıra dikenli tel'],
      ['Köşe ve kapı', 'Payandalı ve betonlu direk'],
      ['Kapı', 'Traktör ve biçerdöver geçişine göre'],
    ],
    uses: ['Hububat tarlası', 'Sulu tarım arazisi', 'Meyve bahçesi ve bağ', 'Mera ve ağıl', 'Kuyu ve pompa çevresi'],
    faq: [
      { q: 'Kaç dönüm tarla ne kadar sürede çevrilir?', a: 'Süreyi dönüm değil çevre uzunluğu, zemin ve direk tipi belirler. Konumu gönderin, tahmini gün sayısını teklifle birlikte yazalım.' },
      { q: 'Yaban domuzuna karşı hangi çit gerekir?', a: 'Alt kenarı toprağa oturan ya da gömülen, kalın telli kafes tel gerekir. Yalnızca dikenli tel domuzu durdurmaz.' },
      { q: 'Ekili tarlada montaj yapılabilir mi?', a: 'Yapılabilir, ancak hat boyunca bir şerit ezilir. En rahat dönem hasat sonrası ile toprağın donmadığı aylardır.' },
    ],
    cover: 'eskil',
    scenes: ['ortakoy', 'gulagac', 'merkez'],
    related: ['dikenli-tel', 'beton-direk', 'kafes-tel'],
  },
];

export const serviceBySlug = (slug: string): Service => {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Hizmet bulunamadı: ${slug}`);
  return s;
};
