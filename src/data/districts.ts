import type { Faq } from './services';

/**
 * İlçe ve bölge sayfalarının TEK veri kaynağı.
 * Yeni bölge eklemek için bu diziye bir kayıt ekleyin: /bolgeler/<slug>/ sayfası,
 * 10 hizmet alt sayfası, sitemap, menü ve footer bağlantıları kendiliğinden oluşur.
 */
export type District = {
  slug: string;
  name: string;
  /** "Eskil'de" */
  loc: string;
  /** "Eskil'e" */
  dat: string;
  /** "Eskil'in" */
  gen: string;
  kind: 'ilçe' | 'sanayi bölgesi' | 'il merkezi';
  profile: string;
  title: string;
  lead: string;
  body: string[];
  ground: string;
  settlements: string[];
  neighbors: string[];
  /** Önerilen çitler: ilki kapak görselini de belirler */
  recommended: { service: string; why: string }[];
  faq: Faq[];
  /** Hizmet × ilçe sayfalarının özgün metni */
  notes: Record<string, string>;
};

export const districts: District[] = [
  {
    slug: 'merkez',
    name: 'Aksaray Merkez',
    loc: "Aksaray Merkez'de",
    dat: "Aksaray Merkez'e",
    gen: "Aksaray Merkez'in",
    kind: 'il merkezi',
    profile: 'Konut, okul, iş yeri ve ova köylerinde sulu tarım',
    title: 'Aksaray Merkez Tel Örgü ve Tel Çit Montajı',
    lead: 'İş yerimiz Bahçesaray Mahallesi’nde. Merkezdeki işlerin çoğuna aynı gün keşfe çıkabiliyoruz.',
    body: [
      'Merkezde iki ayrı iş türü var. Şehir içinde müstakil ev, site, okul ve iş yeri cepheleri öne çıkar; burada görüntü ve komşu mesafesi önemlidir. Ova köylerine çıkınca iş tarla, ağıl ve kuyu çevresine döner; orada metre maliyeti ve direğin ömrü konuşulur.',
      'Şehir içinde kaldırım ve imar hattı, montajdan önce netleşmesi gereken ilk konudur. Yol cephesindeki çitlerde yükseklik ve malzeme için Aksaray Belediyesi’nden bilgi almanızı öneririz.',
    ],
    ground: 'Ova kesiminde toprak derin ve kazması kolaydır. Hasan Dağı eteklerine doğru volkanik taş artar, direk çukurları kırıcıyla açılabilir.',
    settlements: ['Taşpınar', 'Helvadere', 'Yenikent', 'Yeşilova', 'Yeşiltepe', 'Topakkaya', 'Sağlık', 'Bağlıkaya'],
    neighbors: ['osb', 'eskil', 'sultanhani', 'gulagac', 'guzelyurt', 'ortakoy'],
    recommended: [
      { service: 'panel-cit', why: 'Site, okul ve müstakil ev cephelerinde düzgün görünür, kısa sürede takılır.' },
      { service: 'kafes-tel', why: 'Bahçe, boş arsa ve ova köylerindeki araziler için ekonomik çözümdür.' },
      { service: 'panjur-cit', why: 'Bitişik ve yola yakın evlerde bahçeyi dışarıya kapatır.' },
      { service: 'jiletli-tel', why: 'Depo ve sanayi sitesi duvarlarının üst hattını kapatır.' },
    ],
    faq: [
      { q: 'Aksaray Merkez’de keşif ücretli mi?', a: 'Hayır, keşif ücretsizdir. Konumu ve birkaç fotoğrafı WhatsApp’tan gönderirseniz keşfe hazırlıklı geliriz.' },
      { q: 'Boş arsamın etrafını en ucuza nasıl çeviririm?', a: 'Çöp ve araç girişini engellemek yetiyorsa orta yükseklikte kafes tel, yalnızca sınır belli olsun istiyorsanız dikenli tel en ekonomik seçenektir.' },
      { q: 'İş yerinize gelip ürünleri görebilir miyim?', a: 'Evet. Bahçesaray Mah. 8627. Sk. No:3/E/1 adresindeyiz. Gelmeden önce aramanız yeterli.' },
    ],
    notes: {
      'kafes-tel': 'Merkezde kafes teli en çok boş arsa, okul arkası, halı saha kenarı ve Yeşilova ile Yenikent tarafındaki bahçeler için kuruyoruz. Şehir içi arsada 1,5 metre ve üstü, köy bahçesinde ise hayvan türüne göre ölçü seçiyoruz. Bitişik parsellerde komşu duvarına yaslanan hatlarda direk aralığını duvarın durumuna göre ayarlıyoruz.',
      'jiletli-tel': 'Sanayi sitesi, depo ve şantiye duvarlarında jiletli tel talebi alıyoruz. Şehir içinde helezonun kaldırıma taşmaması gerekir, bu nedenle konsolu parselin içine bakacak şekilde kuruyoruz. Alçak duvarda önce duvarı panel ya da örgüyle yükseltip helezonu onun üstüne açmak daha doğru olur.',
      'dikenli-tel': 'Şehir içinde dikenli tel önermiyoruz; yaya geçen cephede yaralanma riski taşır. Merkeze bağlı ova köylerinde ise tarla sınırının standart çözümü budur. Topakkaya ve Yeşiltepe çevresindeki uzun parsellerde 400 metrelik ruloyla ek sayısını azaltıyoruz.',
      'panel-cit': 'Merkezde panel çit; okul bahçesi, site çevresi ve villa cephesinde düzgün görünümüyle öne çıkar, antrasit ve yeşil en güvenli renk seçimleridir. Yeni yapılaşan mahallelerde bahçe kotu yoldan yüksek kalabiliyor; bu durumda direkleri istinat duvarının üstüne flanşla bağlıyoruz.',
      'panjur-cit': 'Müstakil evlerin birbirine yakın olduğu mahallelerde panjur çit bahçeyi komşudan ve yoldan ayırır. Cephe genellikle kısa olduğu için kapı ve çiti birlikte üretiyoruz, böylece lamel hizası bozulmuyor. Sürgülü kapı isteyenler için giriş eğimini keşifte ölçüyoruz.',
      'cim-cit': 'Balkon, teras, kafe bahçesi ve zemin kat daire önleri merkezde çim çitin en sık kullanıldığı yerler. Apartmanda ortak alana denk gelen cephe için yönetimden onay almanız gerekir. Var olan demir korkuluğa kancayla takılabildiği için çoğu balkon birkaç saatte biter.',
      'beton-direk': 'Şehir içinde beton direk seyrek kullanılır, asıl yeri ova köyleridir. İş yerimiz merkezde olduğu için yakın köylere nakliye payı düşük kalıyor. Bağ ve sulu arazide direği sulama hattına çarpmayacak şekilde kaydırarak diziyoruz.',
      'demir-direk': 'Merkezde panel ve kafes telin taşıyıcısı neredeyse her zaman galvanizli demir direktir. Beton zeminli otopark ve iş yeri önlerinde flanşlı, bahçe toprağında gömme montaj yapıyoruz. Yalnızca eğilmiş birkaç direğin değişimi gibi küçük işlere de bakıyoruz.',
      'osb-guvenlik-citi': 'OSB dışında kalan depo, galeri, akaryakıt ve sanayi sitesi parselleri de fabrika tipi güvenlik ister. Şehir içi parselde yol cephesini panel çitle düzgün tutup arka ve yan cephelerde jiletli tel eklemek hem görüntüyü hem bütçeyi korur.',
      'tarim-arazisi-cevreleme': 'Merkeze bağlı köylerde pancar, buğday ve yem bitkisi tarlaları ile kuyu başlarını çeviriyoruz. Referanslarımız arasında 50 dönümlük bir merkez arazisi var. Kuyu ve pompanın olduğu köşeyi ayrıca örgü telle kapatmak hırsızlığa karşı ucuz bir önlemdir.',
    },
  },
  {
    slug: 'osb',
    name: 'Aksaray OSB',
    loc: "Aksaray OSB'de",
    dat: "Aksaray OSB'ye",
    gen: "Aksaray OSB'nin",
    kind: 'sanayi bölgesi',
    profile: 'Fabrika, depo, lojistik ve açık stok sahaları',
    title: 'Aksaray OSB Güvenlik Çiti ve Fabrika Tel Örgü Montajı',
    lead: 'Fabrika ve depo parsellerinde panel çit, konsol, jiletli tel ve kapıyı tek elden kuruyoruz.',
    body: [
      'Organize sanayide çit bir güvenlik ekipmanıdır. Gece boş kalan arka cepheler, hurda ve malzeme stok alanları, komşu parselle ortak hatlar en çok zorlanan yerlerdir. Planı ana girişten değil bu noktalardan başlatırız.',
      'Tesis çalışırken montaj yaparız. Sevkiyat saatlerini, iş güvenliği eğitimini ve saha giriş kurallarını keşif sırasında öğrenir, cepheleri buna göre sıraya koyarız.',
    ],
    ground: 'Parsellerin büyük bölümü beton veya sıkıştırılmış dolgudur. Betonda flanşlı, dolguda geniş betonlu direk kullanırız.',
    settlements: ['Fabrika parselleri', 'Depo ve lojistik sahaları', 'Açık stok alanları', 'Trafo ve enerji sahaları'],
    neighbors: ['merkez', 'sultanhani', 'gulagac', 'eskil'],
    recommended: [
      { service: 'osb-guvenlik-citi', why: 'Panel, konsol ve jiletli teli tek projede birleştirir.' },
      { service: 'jiletli-tel', why: 'Var olan duvar ya da çitin üstünü söküm yapmadan güçlendirir.' },
      { service: 'panel-cit', why: 'Yol cephesinde kurumsal görünüm sağlar, hasarlı panel tek tek değişir.' },
      { service: 'demir-direk', why: 'Beton sahada flanşla sabitlenir, üstüne konsol takılır.' },
    ],
    faq: [
      { q: 'Fatura ve teklif yazısı veriyor musunuz?', a: 'Teklifi yazılı isteyebilirsiniz. Fatura bilgilerinizi baştan iletmeniz işi hızlandırır.' },
      { q: 'Mevcut çitimizi sökmeden güçlendirebilir misiniz?', a: 'Direkler sağlamsa üstüne konsol ve jiletli tel ekleriz. Zayıf direkleri tek tek değiştirip kalan hattı koruyabiliriz.' },
      { q: 'Araç kapısı da yapıyor musunuz?', a: 'Evet, çitle aynı panelden araç ve yaya kapısı kuruyoruz. Tır dönüş alanını keşifte ölçeriz.' },
    ],
    notes: {
      'kafes-tel': 'OSB’de kafes teli çoğunlukla tesis içi bölme olarak kuruyoruz: hurda alanı, tüp kafesi, malzeme stok sahası ve atık bölgesi gibi. Sık göz ve kalın tel seçmek elle uzanmayı ve küçük parçaların dışarı çıkmasını engeller. Dış sınırda ise jiletli telle birlikte öneriyoruz.',
      'jiletli-tel': 'Fabrika çevresinde jiletli tel, çoğunlukla sonradan eklenen bir güçlendirme. Mevcut panel ya da duvar yerinde kalır, üstüne Y konsol ve helezon gelir. Kamera direklerinin ve aydınlatmanın önünü kapatmayacak yüksekliği güvenlik sorumlunuzla birlikte belirliyoruz.',
      'dikenli-tel': 'Dikenli tel tek başına sanayi parseli için zayıf kalır; pense ile kolay kesilir ve araya girilebilir. Boş duran genişleme parsellerinde sınırı belli etmek için kullanılabilir. Üretim başlayan parselde panel ve jiletli tele geçmenizi öneririz.',
      'panel-cit': 'Yol cephesinde panel çit, tesisin dışarıdan ilk görülen yüzüdür. Kurumsal renge yakın RAL tonu seçilebilir. Forklift ya da tır çarpması gibi durumlarda yalnızca o panel değiştiği için bakım maliyeti düşük kalır.',
      'panjur-cit': 'İdari bina önü, misafir otoparkı ve dışarıdan görünmesi istenmeyen stok sahası için panjur çit kullanıyoruz. Tüm parseli panjurla çevirmek gereksiz masraftır. Görünen 20–30 metreyi panjur, kalanını panel yapmak çoğu tesis için yeterli.',
      'cim-cit': 'Fabrikalarda çim çit yemekhane bahçesi, dinlenme alanı ve idari giriş için isteniyor. Klima dış üniteleri ve jeneratör gibi görüntüyü bozan ekipmanı da kapatır. Isı yayan cihazların önünde hava payı bırakıyoruz.',
      'beton-direk': 'Beton direk OSB’de daha çok parselin tarla ya da boş alanla birleştiği arka hatta tercih ediliyor. Konsol ve flanş gereken cephelerde demir direk daha uygundur. Dolgu zeminde direk yatmasın diye temeli geniş açıyoruz.',
      'demir-direk': 'Beton kaplı sahada direği kırmadan, dört noktadan ankrajlı flanşla sabitliyoruz. Jiletli tel düşünülüyorsa konsollu direği baştan seçmek sonradan kaynak yapmaktan ucuza gelir. Araç yolu kenarındaki direkler için kalın çap ve bariyer öneriyoruz.',
      'osb-guvenlik-citi': 'Aksaray OSB güvenlik çiti projelerinde önce parselin çevresini yürüyüp zayıf noktaları işaretliyoruz. Ardından cephe cephe farklı çözüm çıkarıyoruz: yolda panel, arkada konsollu jiletli tel, stok alanında iç bölme. Referanslarımız arasında OSB çevre güvenlik projesi bulunuyor.',
      'tarim-arazisi-cevreleme': 'OSB çevresindeki genişleme alanı ve kiralık tarlalarda sanayi parseli ile ekili arazi yan yana geliyor. Tarafları ayırmak için altı örgü, üstü dikenli tel yeterli oluyor. Fabrika tarafına bakan yüzde ise jiletli tel eklemek iki amacı birden karşılar.',
    },
  },
  {
    slug: 'ortakoy',
    name: 'Ortaköy',
    loc: "Ortaköy'de",
    dat: "Ortaköy'e",
    gen: "Ortaköy'ün",
    kind: 'ilçe',
    profile: 'Kuru hububat tarımı, küçükbaş hayvancılık ve ilçe merkezinde konut',
    title: 'Ortaköy Tel Örgü ve Tarla Çiti Montajı',
    lead: 'Ortaköy’de buğday tarlası, ağıl ve müstakil ev bahçesi için uygun çit kuruyoruz.',
    body: [
      'İlin kuzeydoğusundaki Ortaköy’de iş çoğunlukla ikiye ayrılıyor: köylerde geniş kuru tarım parselleri ve ağıllar, ilçe merkezinde bahçeli evler ve okullar. Kuru tarlada dönüm başı gelir sınırlı olduğu için çit maliyetini düşük tutmak gerekir.',
      'Küçükbaş hayvan bulunan yerde yalnızca dikenli tel çekmek iş görmez. Koyun sıraların arasından geçer, yünü takılır. Altına kafes tel koymak ilk maliyeti artırır ama sürüyü gerçekten tutar.',
    ],
    ground: 'Hafif dalgalı bozkır arazisi, yer yer kireçli ve sert. Yazın kuruyan toprakta çukur açmak zorlaşır, ilkbahar ve sonbahar daha elverişlidir.',
    settlements: ['Ortaköy merkez', 'İlçeye bağlı köyler ve yaylalar'],
    neighbors: ['agacoren', 'sariyahsi', 'gulagac', 'merkez'],
    recommended: [
      { service: 'dikenli-tel', why: 'Geniş hububat parsellerini en düşük metre maliyetiyle çevirir.' },
      { service: 'kafes-tel', why: 'Koyun ve keçinin geçemeyeceği ağıl ve bahçe çiti sağlar.' },
      { service: 'beton-direk', why: 'Yıllarca bakılmayan uzak tarlada paslanma derdi bırakmaz.' },
      { service: 'panel-cit', why: 'İlçe merkezinde okul ve ev cepheleri için düzgün görünür.' },
    ],
    faq: [
      { q: 'Ortaköy köylerine keşfe geliyor musunuz?', a: 'Evet. Aynı bölgede birkaç işi birleştirdiğimizde tarih daha erkene gelebiliyor. Köy adını ve konumu yazmanız yeterli.' },
      { q: 'Koyun ağılı için hangi yükseklik gerekir?', a: 'Koyun için 1,2 metre civarı çoğu zaman yeter, keçi varsa daha yüksek olmalı. Kurt ve başıboş köpek riski varsa üstüne dikenli tel ekliyoruz.' },
      { q: 'Tarlayı hasattan önce mi sonra mı çevirmeliyim?', a: 'Hasattan sonra daha rahattır, ekin ezilmez ve araç hat boyunca ilerler. Toprak donmadan bitirmek için eylül ve ekim uygundur.' },
    ],
    notes: {
      'kafes-tel': 'Ortaköy’de kafes teli en çok ağıl, kümes ve ev bahçesi için istiyorlar. Kuzu ve oğlak için göz açıklığını dar tutuyoruz, çünkü büyük gözlü telde başları sıkışabiliyor. Dalgalı arazide örgü tel zemine uyduğu için altta boşluk kalmıyor.',
      'jiletli-tel': 'İlçede jiletli tele çok sık gerek duyulmaz. Tarım makinesi parkı, akaryakıt istasyonu, kooperatif deposu ve kapalı kamu alanları için kuruyoruz. Hayvan geçen hatta kullanmıyoruz; bıçaklar ciddi yaralanmaya yol açar.',
      'dikenli-tel': 'Buğday ve arpa parselleri için Ortaköy’de ilk önerimiz dikenli tel. Sınırı belirlemek için 3 sıra, büyükbaş geçiyorsa 5 sıra çekiyoruz. Rüzgara açık sırtlarda direk aralığını daraltmak, telin birkaç yıl sonra bel vermesini önler.',
      'panel-cit': 'İlçe merkezindeki okul, sağlık ocağı, park ve müstakil ev cephelerinde panel çit düzgün bir sonuç verir. Kısa cepheli işlerde ekip bir günde bitirebildiği için nakliyeyi başka bir Ortaköy işiyle birleştirip maliyeti düşürüyoruz.',
      'panjur-cit': 'Yazın köyüne dönen ailelerin yeni yaptırdığı evlerde panjur çit ve bahçe kapısı talebi var. Yılın bir bölümünde boş kalan evde kapalı cephe, içerinin görünmesini de engeller. Bozkır rüzgarına karşı direği kalın seçiyoruz.',
      'cim-cit': 'Bozkır ikliminde canlı çit yetiştirmek su ve sabır ister. Çim çit, Ortaköy’de bahçesini hemen yeşil görmek isteyenlere kestirme bir çözüm sunar. Var olan tel örgünün üstüne takılabiliyor, ayrıca sulama hattı gerekmiyor.',
      'beton-direk': 'Köyden uzak hububat tarlalarında beton direk uzun vadede ucuza gelir; boyası dökülmez, sökülüp götürülmesi zordur. Sert ve kireçli zeminde çukurları burgu yerine kırıcıyla açmamız gerekebiliyor, bunu keşifte görüp fiyata yazıyoruz.',
      'demir-direk': 'Taşlı ve dalgalı yerlerde demir direği çakarak hızlı ilerliyoruz. Yıllık kiralanan tarlada da mantıklı, çünkü iş bitince sökülüp başka parsele taşınabiliyor. Köşelere mutlaka payanda koyuyoruz.',
      'osb-guvenlik-citi': 'Ortaköy’de küçük sanayi, un ve yem deposu, lisanslı depo gibi tesisler fabrika tipi çevre güvenliği isteyebiliyor. Parsel OSB’deki kadar büyük olmadığından panel çit, konsol ve tek sıra jiletli tel genellikle yeterli.',
      'tarim-arazisi-cevreleme': 'Ortaköy’de tarla çevirirken önce şunu soruyoruz: hayvan mı içeride kalacak, yoksa dışarıda mı? Ekini sürüden korumak için altı örgülü sistem, yalnızca sınır için dikenli tel öneriyoruz. İkisini aynı parselde cepheye göre karıştırmak da mümkün.',
    },
  },
  {
    slug: 'eskil',
    name: 'Eskil',
    loc: "Eskil'de",
    dat: "Eskil'e",
    gen: "Eskil'in",
    kind: 'ilçe',
    profile: 'Tuz Gölü güneyinde sulu tarım ve büyükbaş hayvancılık',
    title: 'Eskil Tel Örgü, Tarla ve Çiftlik Çiti',
    lead: 'Eskil ovasındaki geniş parseller, besi çiftlikleri ve kuyu başları için tuzlu zemine uygun çit.',
    body: [
      'Eskil düz ve geniş bir ovada, Tuz Gölü’nün güneyinde. Parseller büyük, hatlar uzun. Burada metrede yapılan küçük bir tasarruf toplamda ciddi fark yaratır; aynı şekilde yanlış malzeme seçimi de pahalıya patlar.',
      'Tuz Gölü’ne yakın kesimlerde toprak tuzlu olabilir ve tuz metali hızla yer. Bu nedenle toprağa giren bölümde beton direk, telde ise kalın galvaniz öneriyoruz. Ucuz ve ince galvanizli tel burada kısa sürede paslanır.',
    ],
    ground: 'Düz, derin ve kazması kolay ova toprağı. Göle yakın bölümlerde tuzluluk ve kışın su tutma görülebilir.',
    settlements: ['Eskil merkez', 'Eşmekaya', 'İlçeye bağlı yayla ve köyler'],
    neighbors: ['sultanhani', 'merkez', 'osb'],
    recommended: [
      { service: 'tarim-arazisi-cevreleme', why: 'Uzun ova parselinde örgü tel, dikenli tel ve beton direği birleştirir.' },
      { service: 'beton-direk', why: 'Tuzlu toprakta paslanacak metal bırakmaz.' },
      { service: 'dikenli-tel', why: 'Büyük parselde ve besi padoğunda ekonomik hat sağlar.' },
      { service: 'jiletli-tel', why: 'Kuyu, pompa ve makine parkını hırsızlığa karşı korur.' },
    ],
    faq: [
      { q: 'Tuzlu toprakta tel çit ne kadar dayanır?', a: 'Galvaniz kalınlığına ve telin toprağa değip değmediğine bağlıdır. Beton direk kullanıp telin alt kenarını zeminden biraz yukarıda bırakmak ömrü belirgin şekilde uzatır.' },
      { q: 'Besi çiftliği için hangi çiti önerirsiniz?', a: 'Padok içinde hayvanın yaslanacağı yerde boru korkuluk, dış çevrede 5 sıra dikenli tel ya da altı örgülü sistem öneririz. Hayvan sayısını ve yaşını bilmek doğru seçim için önemli.' },
      { q: 'Uzun parsellerde metre fiyatı düşer mi?', a: 'Nakliye ve kurulum sabit giderleri daha çok metreye bölündüğü için birim maliyet genellikle azalır. Net rakam için parselin çevre uzunluğunu gönderin.' },
    ],
    notes: {
      'kafes-tel': 'Eskil’de kafes tel, buzağı bölmesi, silaj ve yem alanı, kuyu çevresi için kullanılıyor. Telin alt kenarı tuzlu toprağa gömülürse çürüme oradan başlar; bu yüzden alt gergiyi zeminden birkaç santim yukarıda bitiriyoruz. Kalın galvanizli tel burada masraf değil, tasarruftur.',
      'jiletli-tel': 'Ovada ev ve köyden uzak kuyular, trafolar ve traktör parkları gece korumasız kalıyor. Küçük bir alanı yüksek örgü ve jiletli telle kapatmak, tüm tarlayı pahalı çitle çevirmekten çok daha etkili. Güneş enerjisi sahaları için de aynı sistemi kuruyoruz.',
      'dikenli-tel': 'Düz ovada uzun ve kesintisiz hat çekmek mümkün, 400 metrelik rulolar burada işe yarıyor. Büyükbaş için 5 sıra ve çift diken öneriyoruz. Yaz sıcağıyla kış ayazı arasındaki fark teli gevşettiği için uzun hatlara ara gergi noktası koyuyoruz.',
      'panel-cit': 'İlçe merkezinde okul, park, belediye alanı ve ev önleri için panel çit uygundur. Zemin düz olduğu için paneller kademesiz, tek çizgide ilerler. Göle yakın yerlerde boyalı panelin çizilen noktalarını rötuşlamayı ihmal etmeyin.',
      'panjur-cit': 'Eskil ovası rüzgara tamamen açıktır ve panjur çit rüzgarı yelken gibi karşılar. Burada direği sık ve kalın, temeli derin yapıyoruz. Tuzlu ortamda çelik yerine alüminyum lamel seçmek uzun vadede daha az sorun çıkarır.',
      'cim-cit': 'Tuzlu ve kurak toprakta bahçe bitkisi yetiştirmek zahmetli olduğundan çim çit Eskil’de ilgi görüyor. Rüzgar aldığı için panelleri yalnızca kancaya bırakmıyor, telle de bağlıyoruz. Güneş gören güney cephede UV dayanımlı yaprak şart.',
      'beton-direk': 'Eskil’de beton direk ilk önerimiz. Tuzlu toprak demir direğin toprağa girdiği yeri kemirir, beton ise bundan çok daha az etkilenir. Toprak yumuşak olduğu için çukur açmak kolay; kışın su tutan yerlerde ise tabanına çakıl seriyoruz.',
      'demir-direk': 'Demir direği Eskil’de merkezdeki kısa cephelerde ve beton zeminli çiftlik avlusunda kullanıyoruz. Tuzlu toprağa doğrudan çakmak yerine beton temel içine alıyor, boğaz kısmını koruyucu ile kaplıyoruz.',
      'osb-guvenlik-citi': 'Süt toplama, yem fabrikası, tarım makinesi bayisi ve enerji sahası gibi tesisler Eskil’de sanayi tipi çit isteyen yerler. Çevre tamamen açık olduğu için dört cephe de eşit risk taşıyor, arka cepheyi zayıf bırakmıyoruz.',
      'tarim-arazisi-cevreleme': 'Pancar, mısır ve yonca ekilen sulu parsellerde çit, damla sulama borusu ve pivot hattıyla birlikte planlanmalı. Kapıyı biçerdöver ve silaj makinesinin geçeceği genişlikte bırakıyoruz. Tuzlu kesimlerde beton direk ve kalın galvanizli tel kullanıyoruz.',
    },
  },
  {
    slug: 'sultanhani',
    name: 'Sultanhanı',
    loc: "Sultanhanı'nda",
    dat: "Sultanhanı'na",
    gen: "Sultanhanı'nın",
    kind: 'ilçe',
    profile: 'Kervansaray turizmi, halı atölyeleri ve ova tarımı',
    title: 'Sultanhanı Tel Örgü ve Tel Çit Montajı',
    lead: 'Aksaray Konya yolundaki Sultanhanı’nda tarla, atölye, dinlenme tesisi ve ev bahçesi için çit.',
    body: [
      'Sultanhanı, Selçuklu kervansarayı ve halı onarım atölyeleriyle tanınıyor. İlçe Aksaray Konya yolu üzerinde olduğu için tarla işlerinin yanında yol kenarı tesisleri, otopark ve atölye çevresi için de çit gerekiyor.',
      'Kervansaray çevresinde koruma kuralları geçerli olabilir. Tarihi yapıya yakın parsellerde çit yaptırmadan önce belediyeden izin durumunu öğrenmek gerekir.',
    ],
    ground: 'Düz ve kurak ova. Toprak kolay kazılır, yazın tozlaşan üst katman yüzünden direk temelini biraz derin tutuyoruz.',
    settlements: ['Sultanhanı merkez', 'Konya yolu üzerindeki tesisler', 'Çevredeki tarım arazileri'],
    neighbors: ['eskil', 'merkez', 'osb'],
    recommended: [
      { service: 'kafes-tel', why: 'Tarla, atölye arkası ve otopark için tek sistemle çözüm verir.' },
      { service: 'panel-cit', why: 'Yola bakan tesis ve iş yerlerinde derli toplu görünür.' },
      { service: 'dikenli-tel', why: 'Ova tarlalarının uzun sınırını ucuza çevirir.' },
      { service: 'cim-cit', why: 'Turist ağırlayan bahçe ve teraslarda sıcak bir görüntü sağlar.' },
    ],
    faq: [
      { q: 'Kervansaray yakınında çit yaptırabilir miyim?', a: 'Tarihi yapı çevresinde yükseklik ve malzeme sınırı olabilir. Belediyeden yazılı bilgi aldıktan sonra buna uygun sistemi birlikte seçeriz.' },
      { q: 'Dinlenme tesisi otoparkı için ne önerirsiniz?', a: 'Yol cephesinde panel çit, arka ve yan cephede kafes tel dengeli bir çözümdür. Araç çarpma riski olan köşelere bariyer ekleriz.' },
      { q: 'Konya tarafındaki arazimize de gelir misiniz?', a: 'Evet, Konya hizmet verdiğimiz iller arasında. Sultanhanı işleriyle birleştirerek program yapabiliyoruz.' },
    ],
    notes: {
      'kafes-tel': 'Sultanhanı’nda aynı müşterinin hem tarlası hem atölye arkası olabiliyor, kafes tel ikisine de uyuyor. Halı yıkama ve kurutma alanlarında tel örgü, havayı kesmeden alanı kapatır. Ova rüzgarında gergi telini üç sıra atıyoruz.',
      'jiletli-tel': 'Konya yoluna yakın depo, akaryakıt ve tır parkı sahalarında jiletli tel gece güvenliği için isteniyor. Turistlerin yürüdüğü merkezde ise hem görüntü hem yaralanma riski yüzünden önermiyoruz.',
      'dikenli-tel': 'Düz ova parsellerinde dikenli tel hızlı ilerler. Yol kenarındaki tarlada araç ışığında direklerin görünmesi için hattı yoldan biraz içeride kuruyoruz. Yola ait şeride taşmamak için sınır ölçüsü önemli.',
      'panel-cit': 'Dinlenme tesisi, restoran, halı mağazası ve okul cephelerinde panel çit tercih ediliyor. Taş binaların bulunduğu merkezde parlak renkler yerine antrasit ya da toprağa yakın tonlar çevreyle daha iyi uyuşuyor.',
      'panjur-cit': 'Ana yola bakan ev ve pansiyonlarda panjur çit, toz ile bakışı aynı anda keser. Gürültüyü tamamen durdurmaz ama bahçeyi oturulur hale getirir. Yoldan geçen ağır taşıtların rüzgarına karşı direkleri güçlü seçiyoruz.',
      'cim-cit': 'Turist ağırlayan kafe, avlu ve teraslarda çim çit fotoğrafta da hoş duruyor. Beton duvarları ve tel örgüyü kapatmak için kullanıyoruz. Yaz tozunu almak için ayda bir hortumla yıkamak yeterli.',
      'beton-direk': 'Uzun ve düz ova hattında beton direkler ip gibi dizildiğinde hem sağlam hem düzgün görünür. Nakliye aracı tarla kenarına kadar girebildiği için dağıtım kolay. Yola yakın köşelerde direği darbeye karşı işaretliyoruz.',
      'demir-direk': 'Tesis otoparkı ve atölye avlusu gibi beton zeminlerde flanşlı demir direk kullanıyoruz. İleride panel ya da jiletli tel eklenecekse direği şimdiden ona uygun boyda seçmek ikinci masrafı önler.',
      'osb-guvenlik-citi': 'Yol üzerindeki depo, soğuk hava tesisi ve tır parkları sanayi tipi güvenlik gerektirir. Ana yoldan her an ulaşılabildiği için giriş kapısını çitin en güçlü noktası olarak planlıyoruz.',
      'tarim-arazisi-cevreleme': 'Sultanhanı ovasında hububat ve sulu tarım iç içe. Çobanların geçtiği güzergaha bakan cephede altı örgülü sistem, diğer cephelerde dikenli tel kullanarak bütçeyi dengeliyoruz. Kuyu başını ayrıca kapatmanızı öneriyoruz.',
    },
  },
  {
    slug: 'gulagac',
    name: 'Gülağaç',
    loc: "Gülağaç'ta",
    dat: "Gülağaç'a",
    gen: "Gülağaç'ın",
    kind: 'ilçe',
    profile: 'Patates ve hububat tarımı, bahçecilik ve yeraltı şehri turizmi',
    title: 'Gülağaç Tel Örgü ve Bahçe Çiti Montajı',
    lead: 'Gülağaç, Demirci, Gülpınar ve Saratlı’da tarla, bahçe ve ev çevresi için tel örgü.',
    body: [
      'Gülağaç’ta parseller ovaya göre daha küçük, ürün ise daha değerli. Patates, kabak çekirdeği ve bahçe ürünlerinde tarlaya giren bir sürü ya da yaban domuzu bir gecede ciddi zarar verebilir. Bu yüzden burada altı kapalı sistemleri daha çok öneriyoruz.',
      'Saratlı yeraltı şehri çevresinde ve eski yerleşimlerde kazı yaparken dikkatli olmak gerekir. Koruma alanına yakın parsellerde direk çukuru açmadan önce izin sorulmalıdır.',
    ],
    ground: 'Volkanik kökenli, hafif ve geçirgen toprak. Kazması kolaydır ama direği sıkı tutmaz, köşelerde beton şarttır.',
    settlements: ['Gülağaç merkez', 'Demirci', 'Gülpınar', 'Saratlı'],
    neighbors: ['guzelyurt', 'merkez', 'ortakoy', 'osb'],
    recommended: [
      { service: 'beton-direk', why: 'Hafif toprakta ağırlığıyla yerinde durur, sulamadan etkilenmez.' },
      { service: 'kafes-tel', why: 'Değerli ürünü sürü ve yaban hayvanından korur.' },
      { service: 'tarim-arazisi-cevreleme', why: 'Patates ve sebze tarlası için altı kapalı, üstü dikenli çözümdür.' },
      { service: 'panel-cit', why: 'Belde merkezlerinde ev, okul ve park için uygundur.' },
    ],
    faq: [
      { q: 'Yaban domuzu patates tarlasına giriyor, ne yapmalıyım?', a: 'Kalın telli kafes teli alt kenarı toprağa gömülecek şekilde kurmak gerekir. Yalnızca dikenli tel çekmek domuzu durdurmaz.' },
      { q: 'Demirci ve Saratlı’ya da geliyor musunuz?', a: 'Evet, Gülağaç’ın bütün beldelerine ve köylerine keşfe geliyoruz.' },
      { q: 'Toprak yumuşak, direkler yatar mı?', a: 'Köşe ve kapı direklerini betonlar, uzun hatlara ara payanda koyarız. Yatma genellikle bu ikisi atlandığında olur.' },
    ],
    notes: {
      'kafes-tel': 'Gülağaç’ta kafes telin görevi çoğunlukla ürünü korumak. Tavşan ve küçük hayvan için dar göz, domuz için kalın tel gerekiyor. Alt kenarı 20–30 santim toprağa gömmek, hafif toprakta kazarak girmeyi zorlaştırır.',
      'jiletli-tel': 'Patates deposu, soğuk hava deposu ve tarım makinesi parkı gibi noktalarda jiletli tel kullanıyoruz. Köy içinde ve hayvan geçen yol kenarında ise tercih etmiyoruz. Küçük bir depo çevresi için tek sıra 45 santimlik helezon çoğu zaman yeterli.',
      'dikenli-tel': 'Hububat parsellerinde dikenli tel yeterli olsa da patates ve sebze ekilen yerde tek başına koruma sağlamaz. Bu parsellerde örgü telin üstüne iki sıra olarak ekliyoruz. Küçük parsellerde 200 metrelik rulo firesiz iş çıkarıyor.',
      'panel-cit': 'Demirci ve Gülpınar’da okul, belediye parkı ve yeni ev cephelerinde panel çit kuruyoruz. Eğimli sokakta panelleri kademeli indiriyor, altta kalan boşluğu ek parçayla kapatıyoruz.',
      'panjur-cit': 'Belde merkezlerinde evler sokağa yakın olduğu için panjur çit, avluyu geçenlerin bakışından ayırır. Eski taş duvarın üstüne kurulacaksa önce duvarın sağlamlığına bakıyoruz, gerekirse direği duvarın arkasına alıyoruz.',
      'cim-cit': 'Saratlı ve çevresinde ziyaretçi ağırlayan işletmeler ile ev terasları için çim çit pratik bir seçenek. Taş duvarı delmeden, mevcut korkuluğa bağlayarak kurabiliyoruz. Kışın kar yükünü almaması için dik cephelerde kullanıyoruz.',
      'beton-direk': 'Volkanik hafif toprakta ince demir direk zamanla oynar, beton direk ağırlığıyla yerinde kalır. Sulanan parselde paslanma derdi de olmaz. Patates sökümünde makinenin döneceği başlıklarda direği hattın gerisine alıyoruz.',
      'demir-direk': 'Dar ve küçük parsellerde demir direk az yer kaplar, elle taşınabilir. Hafif toprakta çakma yöntemi yeterli tutunma vermediği için gömme ve betonlu montaj öneriyoruz.',
      'osb-guvenlik-citi': 'Patates paketleme ve soğuk hava depoları hasat döneminde yoğun araç trafiği görür. Bu tesislerde geniş araç kapısı, panel çit ve arka cephede jiletli tel içeren bir plan yapıyoruz.',
      'tarim-arazisi-cevreleme': 'Gülağaç’ta tarla çevirme, çoğu zaman domuz ve sürüye karşı ürün koruma demek. Altı gömülü kafes tel, üstte iki sıra dikenli tel ve beton direk birleşimi bu iş için en dengeli çözüm. Ekim öncesi mart ayı ve hasat sonrası sonbahar uygun dönemler.',
    },
  },
  {
    slug: 'guzelyurt',
    name: 'Güzelyurt',
    loc: "Güzelyurt'ta",
    dat: "Güzelyurt'a",
    gen: "Güzelyurt'un",
    kind: 'ilçe',
    profile: 'Ihlara Vadisi turizmi, taş evler, pansiyon ve küçük bahçeler',
    title: 'Güzelyurt ve Ihlara Tel Örgü, Bahçe Çiti',
    lead: 'Güzelyurt, Ihlara ve Selime’de pansiyon, taş ev, bağ ve bahçe için dokuya uygun çit.',
    body: [
      'Güzelyurt’ta çit yalnızca güvenlik değil, görüntü işidir. Taş evlerin ve vadinin olduğu yerde parlak renkli yüksek çit kötü durur. Mat koyu tonlu panel, alçak örgü ya da taş duvar üstü sade korkuluk daha doğru seçimdir.',
      'İlçenin önemli bir bölümü koruma alanlarına yakındır. Sit alanı ya da koruma bölgesinde kazı ve çit için izin gerekebilir. İşe başlamadan önce belediyeye ve koruma kuruluna danışmanızı istiyoruz.',
    ],
    ground: 'Kayalık ve eğimli. Tüf kaya kolay oyulur, sert volkanik taşta ise karotla delik açıp direği kimyasal dübelle sabitleriz.',
    settlements: ['Güzelyurt merkez', 'Ihlara', 'Selime'],
    neighbors: ['gulagac', 'merkez'],
    recommended: [
      { service: 'panel-cit', why: 'Mat koyu renkte taş dokunun önüne geçmeden bahçeyi korur.' },
      { service: 'cim-cit', why: 'Pansiyon ve kafe teraslarında sert duvarları yumuşatır.' },
      { service: 'kafes-tel', why: 'Eğimli bağ ve bahçede zemine uyum sağlar.' },
      { service: 'panjur-cit', why: 'Konaklama işletmelerinde misafir bahçesini dışarıya kapatır.' },
    ],
    faq: [
      { q: 'Sit alanında çit yaptırabilir miyim?', a: 'İzin durumuna bağlıdır. Belediye ve ilgili koruma kurulundan onay almadan kazı yapmıyoruz. Onaydan sonra belirtilen yükseklik ve malzemeye göre çalışırız.' },
      { q: 'Kayalık zemine direk nasıl dikiliyor?', a: 'Karot makinesiyle delik açıp direği ankrajlıyoruz ya da flanşla kayaya sabitliyoruz. Zemini görmek için keşif şart.' },
      { q: 'Pansiyonum sezonda açık, montaj ne zaman yapılır?', a: 'Gürültülü işleri misafir çıkış saatinden sonraya alıyor ya da sezon dışına planlıyoruz. Kasım ile mart arası daha sakindir.' },
    ],
    notes: {
      'kafes-tel': 'Eğimli ve teraslı bağlarda kafes tel, panele göre çok daha rahat uygulanıyor çünkü zeminle birlikte iniyor. Vadiye bakan bahçelerde manzarayı kapatmaması da artısı. Yeşil plastik kaplı tel, taş ve bitki dokusunda neredeyse kayboluyor.',
      'jiletli-tel': 'Güzelyurt’un turistik dokusunda jiletli tel önermiyoruz; hem görüntüyü bozar hem de yürüyüş yapan ziyaretçi için tehlikelidir. Yalnızca yerleşim dışındaki su deposu, trafo gibi kapalı alanlarda kullanılabilir.',
      'dikenli-tel': 'Yerleşimden uzak tarla ve meralarda dikenli tel kullanılabilir. Yürüyüş rotalarına yakın hatlarda ise dikensiz gergi teli ya da örgü tel daha güvenli. Kayalık sırtlarda direk yerlerini eşit aralığa göre değil, tutunacak zemine göre seçiyoruz.',
      'panel-cit': 'Panel çiti Güzelyurt’ta mat antrasit ya da kahverengi tonlarda ve mümkün olduğunca alçak öneriyoruz. Eğimli sokaklarda panelleri taş duvarın üstünde kademeli kuruyoruz. Koruma bölgesindeyseniz renk ve yüksekliği önce belediyeye sormalısınız.',
      'panjur-cit': 'Butik otel ve pansiyonların havuz başı, kahvaltı bahçesi ve oda önü teraslarında panjur çit mahremiyet sağlar. Ahşap görünümlü boya taş yapıların yanında metalik renkten daha doğal duruyor. Sokak cephesi için yerel izin kuralları belirleyici.',
      'cim-cit': 'Kafe, teras ve oda balkonlarında çim çit talebi yüksek. Taş duvara delik açmadan, korkuluğa ya da ince çerçeveye asarak kuruyoruz. Sezon bitince sökülüp saklanabilmesi işletmeler için avantaj.',
      'beton-direk': 'Kayalık yamaçta ağır beton direği taşımak ve dikmek zahmetli, bu yüzden Güzelyurt’ta daha çok düz bağ ve tarla kenarında öneriyoruz. Araç giremeyen teraslarda demir direğe geçmek işçiliği belirgin şekilde azaltır.',
      'demir-direk': 'Güzelyurt’un arazisine en uygun direk bu. Hafif olduğu için dik yamaca elle çıkıyor, kayaya karot ya da flanşla sabitleniyor. Görünür cephede galvaniz grisi yerine boyalı direk seçerseniz taşla daha iyi uyuşur.',
      'osb-guvenlik-citi': 'İlçede sanayi parseli az olsa da su arıtma, trafo, belediye deposu ve otopark gibi alanlar kontrollü çevre ister. Turistik görünümü korumak için jiletli tel yerine yüksek ve sık gözlü koyu renk panel öneriyoruz.',
      'tarim-arazisi-cevreleme': 'Ihlara ve Selime çevresinde parseller küçük, eğimli ve sulu. Burada tarla çevirme daha çok bağ ve sebze bahçesi koruma işidir. Sulama kanalı boyunca bakım geçişi bırakıyor, direkleri kanal kenarından uzak tutuyoruz.',
    },
  },
  {
    slug: 'sariyahsi',
    name: 'Sarıyahşi',
    loc: "Sarıyahşi'de",
    dat: "Sarıyahşi'ye",
    gen: "Sarıyahşi'nin",
    kind: 'ilçe',
    profile: 'Hirfanlı Barajı kıyısında hobi bahçesi, yazlık ev ve hububat',
    title: 'Sarıyahşi Tel Örgü, Arsa ve Hobi Bahçesi Çiti',
    lead: 'Hirfanlı Barajı kıyısındaki yazlık, arsa ve hobi bahçeleri ile köy arazileri için çit.',
    body: [
      'İlin kuzey ucundaki Sarıyahşi’de baraj kıyısı işin rengini değiştiriyor. Yıl boyu oturulmayan evler, küçük arsalar ve hobi bahçeleri var. Sahibi uzaktayken yerinde duracak, bakım istemeyen bir çit gerekiyor.',
      'Barajın su seviyesi mevsime göre değişir. Kıyıya yakın parselde koruma bandı ve su altında kalma ihtimali olabilir. Çit hattını çizmeden önce tapu sınırını ve kıyı mesafesini netleştirmek gerekir.',
    ],
    ground: 'Kıyıda nemli ve yumuşak, yamaçlarda taşlı. Kıyı parsellerinde direk temelini büyütür, nemden etkilenmeyecek kaplama seçeriz.',
    settlements: ['Sarıyahşi merkez', 'Hirfanlı Barajı kıyısı', 'İlçeye bağlı köyler'],
    neighbors: ['agacoren', 'ortakoy'],
    recommended: [
      { service: 'panjur-cit', why: 'Boş kalan yazlığın bahçesini dışarıdan görünmez yapar.' },
      { service: 'kafes-tel', why: 'Hobi bahçesi ve küçük arsayı uygun fiyata çevirir.' },
      { service: 'panel-cit', why: 'Yazlık ev cephesinde bakım istemeden düzgün kalır.' },
      { service: 'cim-cit', why: 'Teras ve kıyı bahçesinde hızlı mahremiyet sağlar.' },
    ],
    faq: [
      { q: 'Montaj sırasında orada olmam gerekir mi?', a: 'Sınır köşeleri işaretliyse şart değil. Hat başlangıcını görüntülü aramayla onaylatır, bitince fotoğraf göndeririz.' },
      { q: 'Hobi bahçesi için en uygun çit hangisi?', a: '1,5 metre civarı kafes tel ve demir direk çoğu hobi bahçesi için yeterlidir. Mahremiyet isterseniz yalnızca oturma alanına çim çit ekleyebilirsiniz.' },
      { q: 'Baraj kıyısındaki arsama çit çekebilir miyim?', a: 'Kıyı koruma bandı ve kamulaştırma sınırı nedeniyle önce belediyeden ve ilgili kurumdan bilgi almanız gerekir. Sınır netleşince montaja başlarız.' },
    ],
    notes: {
      'kafes-tel': 'Sarıyahşi’de kafes tel talebinin çoğu hobi bahçesi ve arsa sahiplerinden geliyor. Küçük parselde kapı ve köşe sayısı metreye göre fazla olduğu için fiyatı yalnızca uzunlukla hesaplamak yanıltır. Komşu arsalar birlikte yaptırdığında ortak hat maliyeti paylaşılabiliyor.',
      'jiletli-tel': 'Kışın boş kalan yazlıklar için jiletli tel soran oluyor. Biz önce yüksek panel çit ve sağlam kapı öneriyoruz, çünkü yazın çocukların oynadığı bahçede jiletli tel risklidir. Pompa istasyonu ve tekne parkı gibi alanlarda ise uygundur.',
      'dikenli-tel': 'Baraj yamaçlarındaki hububat ve mera alanlarında dikenli tel hâlâ en ekonomik hat. Göle inen hayvan yolunu tamamen kapatmak yerine kapılı geçiş bırakıyoruz. Nemli kıyı şeridinde kalın galvanizli ya da plastik kaplı tel seçiyoruz.',
      'panel-cit': 'Yazlık ev önünde panel çit hem temiz görünür hem manzarayı kapatmaz. Göle bakan cephede düşük, yol cephesinde yüksek panel kullanmak iyi bir denge sağlıyor. Eğimli kıyı arsalarında kademeli montaj yapıyoruz.',
      'panjur-cit': 'Sahibi yılın çoğunda uzakta olan evlerde panjur çit, içeride kimse olmadığını belli etmez. Yol cephesine panjur, göl cephesine açık panel yapmak manzarayı korur. Kıyı rüzgarına karşı direk aralığını kısa tutuyoruz.',
      'cim-cit': 'Komşu parsellerin bitişik olduğu hobi bahçelerinde oturma alanını ayırmak için çim çit ideal. Sahibi haftalarca gelmese bile kurumaz, sulama istemez. Mevcut tel örgüye takıldığı için genellikle yarım günde biter.',
      'beton-direk': 'Nemli kıyı toprağında beton direk paslanmadığı için güven verir. Yumuşak zeminde temeli geniş açıyor, tabana çakıl koyuyoruz. Suyun yükselebildiği şeride direk dikmiyoruz.',
      'demir-direk': 'Hobi bahçesi ve arsa çitlerinde galvanizli demir direk taşıması kolay bir seçenek. Nem alan kıyıda kesim yerlerini soğuk galvanizle kapatmayı atlamıyoruz. Sonradan çim çit eklenecekse kalın çap seçmek gerekir.',
      'osb-guvenlik-citi': 'Sarıyahşi’de sulama kooperatifi, balık üretim tesisi ve enerji sahası gibi yerler çevre güvenliği istiyor. Bu alanlar yerleşime uzak olduğundan kapı kilidini, menteşeyi ve alt boşluğu çit kadar önemsiyoruz.',
      'tarim-arazisi-cevreleme': 'Baraj çevresindeki tarlalarda sorun genellikle suya inen sürüler. Geçiş güzergahına bakan cephede altı örgülü sistem kurup diğer cephelerde dikenli tel kullanıyoruz. Taşlı yamaçta direk yerlerini keşifte tek tek işaretliyoruz.',
    },
  },
  {
    slug: 'agacoren',
    name: 'Ağaçören',
    loc: "Ağaçören'de",
    dat: "Ağaçören'e",
    gen: "Ağaçören'in",
    kind: 'ilçe',
    profile: 'Engebeli arazide küçükbaş hayvancılık, meyve bahçesi ve hububat',
    title: 'Ağaçören Tel Örgü, Ağıl ve Mera Çiti',
    lead: 'Ağaçören’in eğimli arazisinde ağıl, mera, meyve bahçesi ve köy evi çevresi için tel örgü.',
    body: [
      'Ağaçören ilin kuzeyinde, engebeli ve yüksek bir ilçe. Burada çitin düşmanı eğimdir. Düz ova hesabıyla çekilen tel, her tepe ve çukurda ya havada kalır ya da toprağa gömülür. Direk yerleri araziye bakılarak seçilmelidir.',
      'Kışları sert geçer. Direk temeli don derinliğinin altına inmezse toprak donup çözüldükçe direği yukarı iter. Bu yüzden Ağaçören’de temeli ovadaki işlerden daha derin açıyoruz.',
    ],
    ground: 'Taşlı, eğimli ve yer yer kayalık. Bazı noktalarda çakma direk ya da karotla delme gerekir.',
    settlements: ['Ağaçören merkez', 'İlçeye bağlı köyler ve yaylalar'],
    neighbors: ['sariyahsi', 'ortakoy'],
    recommended: [
      { service: 'demir-direk', why: 'Taşlı yamaca elle taşınır, çakılarak hızla dikilir.' },
      { service: 'kafes-tel', why: 'Eğimle birlikte iner, koyun ve keçiyi içeride tutar.' },
      { service: 'dikenli-tel', why: 'Mera ve otlak sınırında uzun hattı ucuza kapatır.' },
      { service: 'tarim-arazisi-cevreleme', why: 'Meyve bahçesini sürüden ve yaban hayvanından korur.' },
    ],
    faq: [
      { q: 'Çok eğimli araziye tel örgü çekilir mi?', a: 'Evet. Direk aralığını eğime göre daraltır, tepe ve çukur noktalarına ek direk koyarız. Çok dik yerde teli keserek parça parça ilerleriz.' },
      { q: 'Keçi için ne kadar yüksek çit gerekir?', a: 'Keçi tırmandığı ve atladığı için 1,5 metre ve üzeri öneriyoruz. Çitin yakınında üstüne çıkabileceği taş ya da yem balyası bırakmayın.' },
      { q: 'Kışın montaj yapıyor musunuz?', a: 'Toprak donmadıysa yapıyoruz. Donlu zeminde dökülen beton zayıf kalır, bu nedenle aralık ve şubat arası hava durumuna göre tarih veriyoruz.' },
    ],
    notes: {
      'kafes-tel': 'Ağaçören’de kafes telin en büyük artısı eğime uyması. Koyun ve keçi ağıllarında dar gözlü örgüyü alt gergiyle zemine yaklaştırıyoruz. Çukurda kalan boşluğu taşla değil ek tel parçasıyla kapatmak daha kalıcı.',
      'jiletli-tel': 'Engebeli arazide helezonun düzgün açılması zordur, bu yüzden jiletli teli yalnızca düz ve küçük alanlarda öneriyoruz: trafo, su deposu, belediye makine parkı gibi. Mera ve ağıl çevresinde hayvan yaralanacağı için kullanmıyoruz.',
      'dikenli-tel': 'Mera ve yayla sınırlarında dikenli tel hem hafif hem taşıması kolay. Tepe noktalarında tel yukarı çeker, çukurda direği topraktan kaldırır; bu noktalara ağır ya da betonlu direk koyuyoruz. Küçükbaş varsa sıra sayısını artırıyoruz.',
      'panel-cit': 'Panel çit eğimi sevmez, Ağaçören’de ilçe merkezindeki düz ev, okul ve park cephelerinde kullanıyoruz. Eğimli parselde altta basamaklı bir duvar varsa panel düzgün oturur. Yoksa örgü tel hem ucuz hem daha doğru olur.',
      'panjur-cit': 'Yazın dönülen köy evlerinde yol cephesi için panjur çit ve kapı yapıyoruz. Yamaçtaki evlerde paneli kademeli indirmek gerektiği için ölçüyü mutlaka yerinde alıyoruz. Kar yükü ve rüzgar nedeniyle direk temelini derin tutuyoruz.',
      'cim-cit': 'Köy evi terası, balkon ve oturma köşesi için çim çit hızlı bir çözüm. Ağaçören’in karlı kışında panel üstünde biriken karı silkelemek yaprağın ömrünü uzatır. Rüzgar alan sırtta tüm cephe yerine kısa bölümlerde kullanmanızı öneririz.',
      'beton-direk': 'Aracın yanaşabildiği tarla kenarında beton direk iyi sonuç verir. Dik yamaçta ise taşıma maliyeti direğin fiyatını geçebilir. Çoğu işte köşe ve kapıya beton, araya demir direk koyarak iki sistemi birleştiriyoruz.',
      'demir-direk': 'Taşlı ve eğimli arazide işin yükünü demir direk çekiyor. Çakma yöntemiyle beton beklemeden ilerliyoruz, kayaya denk gelen yerde karotla delip sabitliyoruz. Don hareketine karşı köşe direklerini derin betonluyoruz.',
      'osb-guvenlik-citi': 'Ağaçören’de sanayi yok denecek kadar az, fakat maden sahası, enerji tesisi ve belediye şantiyesi gibi yerler çevre güvenliği istiyor. Engebeli sahada panel yerine kalın telli örgü ve düz bölümlerde jiletli tel öneriyoruz.',
      'tarim-arazisi-cevreleme': 'Ceviz, badem ve meyve bahçesi kuranlar fidanı ilk yıllarda sürüden korumak zorunda. Dikimden önce çiti bitirmek en doğru sıra. Eğimli bahçede kafes tel ve demir direk, düz tarlada beton direk ve dikenli tel öneriyoruz.',
    },
  },
];

export const districtBySlug = (slug: string): District => {
  const d = districts.find((x) => x.slug === slug);
  if (!d) throw new Error(`Bölge bulunamadı: ${slug}`);
  return d;
};

/** Bağlantı metni: "Eskil kafes tel". OSB sayfasında "OSB OSB" tekrarını önler. */
export const pairLabel = (d: District, serviceName: string): string => {
  const n = serviceName.toLocaleLowerCase('tr').replace('osb', 'OSB').replace('3d', '3D');
  return d.slug === 'osb' && n.startsWith('OSB') ? `Aksaray ${n}` : `${d.name} ${n}`;
};
