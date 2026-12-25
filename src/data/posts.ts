export type Post = { slug: string; title: string; summary: string; category: string; date: string; updated: string; service: string; scene: string; gallery: [string, string][]; sections: { h: string; p: string[]; list?: string[] }[] };
const updated = '2026-12-25';
export const posts: Post[] = [
  {
    slug: 'jiletli-tel-nedir-cesitleri', title: 'Jiletli Tel Nedir? Çeşitleri ve Kullanım Alanları', category: 'Ürün rehberi', date: '2025-03-10', updated, service: 'jiletli-tel', scene: 'merkez', gallery: [['osb', 'jiletli-tel'], ['eskil', 'jiletli-tel']],
    summary: 'BTO-22 ile CBT-65 arasındaki fark, helezon çapı seçimi ve jiletli telin kullanılmaması gereken yerler.',
    sections: [
      { h: 'Jiletli tel nasıl çalışır?', p: ['Jiletli tel, çelik bir çekirdek telin üzerine sıkılmış bıçaklı şeritten oluşur. Helezon halinde açıldığı için tutunacak düz bir yer bırakmaz. Amacı yaralamak değil, tırmanmayı baştan vazgeçirecek kadar zorlaştırmaktır.'] },
      { h: 'BTO-22 ve CBT-65 farkı', p: ['Rakam, bıçağın milimetre olarak uzunluğunu anlatır. BTO-22 kısa ve sık bıçaklıdır. Depo, fabrika, şantiye ve duvar üstü işlerin çoğunda yeterlidir. CBT-65 uzun bıçaklıdır ve uzaktan bakıldığında bile caydırıcıdır; enerji tesisi ve yüksek riskli sahalarda seçilir.'] },
      { h: 'Helezon çapını neye göre seçmeli?', p: ['Çap büyüdükçe engel yükselir ama rüzgar ve kar yükü de artar.'], list: ['45 cm: alçak duvar ve dar konsol', '60–70 cm: fabrika ve depo çevresinde yaygın ölçü', '90 cm ve üzeri: geniş hat veya zemine serilen ikinci engel'] },
      { h: 'Nerede kullanılmamalı?', p: ['Çocukların oynadığı bahçede, yaya kaldırımına taşan cephede ve hayvan geçen hatta jiletli tel doğru seçim değildir. Bu yerlerde yüksek panel çit veya kafes tel aynı işi daha güvenli yapar.'] },
    ],
  },
  {
    slug: 'panel-cit-mi-dikenli-tel-mi', title: 'Panel Çit mi, Dikenli Tel mi? Doğru Seçimi Yapın', category: 'Karşılaştırma', date: '2025-02-20', updated, service: 'panel-cit', scene: 'villa', gallery: [['merkez', 'panel-cit'], ['merkez', 'dikenli-tel']],
    summary: 'İki sistem aynı işi yapmaz. Arazinin uzunluğu, zemini ve kullanım amacına göre hangisinin mantıklı olduğunu anlatıyoruz.',
    sections: [
      { h: 'Önce amacı belirleyin', p: ['Dikenli tel sınır çizer, panel çit alan kapatır. Dört sıra dikenli telin arasından bir insan zorlanmadan geçebilir. Panel çit ise geçişi fiilen engeller. İçeride korunacak bir şey varsa karşılaştırma büyük ölçüde burada biter.'] },
      { h: 'Panel çit ne zaman mantıklı?', p: ['Cephe kısa, zemin düz ve görüntü önemliyse panel çit öne çıkar.'], list: ['Ev, site ve villa çevresi', 'Okul, park ve kamu binası', 'Fabrikanın yola bakan yüzü'] },
      { h: 'Dikenli tel ne zaman mantıklı?', p: ['Yüzlerce metrelik tarla ya da mera sınırında panel çitin maliyeti arazinin getirisini aşar. Burada beton direk ve 3–5 sıra dikenli tel işi görür.'] },
      { h: 'Arada kalanlar için üçüncü yol', p: ['Hem ekonomik olsun hem geçiş olmasın diyorsanız kafes tel iyi bir orta noktadır. Üstüne iki sıra dikenli tel eklendiğinde hem hayvana hem insana karşı çalışır. Ölçünüzü gönderin, üç sistemi aynı uzunluk için karşılaştırıp yazalım.'] },
    ],
  },
  {
    slug: 'cit-montaj-oncesi-bilinmesi-gerekenler', title: 'Çit Montajı Öncesi Bilmeniz Gereken 7 Şey', category: 'Rehber', date: '2025-01-15', updated, service: 'demir-direk', scene: 'agacoren', gallery: [['sultanhani', 'demir-direk'], ['villa', 'demir-direk']],
    summary: 'Tapu sınırından kapı genişliğine, montaj gününden önce netleşmesi gereken yedi konu.',
    sections: [
      { h: '1. Sınırınız kesin mi?', p: ['Eski çitin ya da ağaç sırasının sınır olduğunu varsaymayın. Köşe taşları yoksa aplikasyon yaptırın. Yanlış yere çekilen çit, komşu davasıyla sökülebilir.'] },
      { h: '2. İzin gerekiyor mu?', p: ['Yol cephesinde, sit alanında, kıyıda ve OSB’de özel kurallar olabilir. Belediyeye ya da ilgili kuruma sormak bir telefonluk iştir.'] },
      { h: '3. Çevre ölçüsünü doğru alın', p: ['Dönüm değil, çevre uzunluğu gerekir. Telefonunuzdaki harita uygulamasıyla köşeleri işaretleyip yaklaşık ölçüyü bulabilirsiniz.'] },
      { h: '4. Zemini tanıyın', p: ['Kaya, dolgu, bataklık ve beton zeminin her biri farklı direk ister. Birkaç fotoğraf bunu anlamamıza yeter.'] },
      { h: '5. Yer altında ne var?', p: ['Sulama borusu, elektrik kablosu, doğal gaz ve kanalizasyon hattını önceden işaretleyin.'] },
      { h: '6. Kapıyı büyük düşünün', p: ['Bugün otomobil giren kapıdan yarın kamyon ya da biçerdöver girmesi gerekebilir. Sonradan büyütmek, baştan büyük yapmaktan pahalıdır.'] },
      { h: '7. Teklifte neyi sormalı?', p: ['Metre fiyatı tek başına bir şey söylemez.'], list: ['Tel ve direk kalınlığı kaç milimetre?', 'Direkler kaç metre arayla dikilecek?', 'Köşe direkleri payandalı ve betonlu mu?', 'Kapı, nakliye ve işçilik fiyata dahil mi?'] },
    ],
  },
  {
    slug: 'aksaray-osb-guvenlik-cit-sistemleri', title: 'Aksaray OSB ve Fabrikalar İçin Güvenlik Çit Sistemleri', category: 'Sanayi', date: '2024-12-05', updated, service: 'osb-guvenlik-citi', scene: 'osb', gallery: [['osb', 'jiletli-tel'], ['osb', 'panel-cit']],
    summary: 'Fabrika parselinde her cepheye aynı çiti yapmak neden pahalı ve zayıf bir çözümdür?',
    sections: [
      { h: 'Çevreyi yürüyerek başlayın', p: ['Parselin etrafında gece bir tur atın. Işık almayan köşe, duvara yaslanmış palet, çitin altından geçen yağmur kanalı gibi noktalar hemen göze çarpar. Güvenlik bütçesinin gideceği yer burasıdır.'] },
      { h: 'Cepheye göre çözüm', p: ['Her cephenin riski farklıdır, çözümü de öyle olmalı.'], list: ['Yol cephesi: 3D panel çit ve kontrollü kapı', 'Arka cephe: panel veya örgü, Y konsol ve jiletli tel', 'Komşu parsel: ortak karar alınmış yüksek panel', 'İç sahalar: hurda, tüp ve stok için kafes tel bölme'] },
      { h: 'Kapı en zayıf halkadır', p: ['Üç metrelik çitin ortasında altı boş bir kapı varsa sistem çalışmıyor demektir. Alt boşluğu, menteşeyi ve kilit karşılığını çitle aynı seviyede düşünmek gerekir.'] },
      { h: 'Üretim durmadan montaj', p: ['Eski çiti tek seferde sökmek yerine bölüm bölüm ilerlemek sahayı açıkta bırakmaz. Sevkiyat kapısı en son ve en sakin saatte değiştirilir.'] },
    ],
  },
  {
    slug: 'galvaniz-tel-bakimi-uzun-omur', title: 'Galvanizli Tel Çit Bakımı: Çitinizin Ömrünü Uzatın', category: 'Bakım', date: '2024-11-18', updated, service: 'kafes-tel', scene: 'sultanhani', gallery: [['eskil', 'kafes-tel'], ['agacoren', 'kafes-tel']],
    summary: 'Yılda iki kez yarım saat ayırarak tel çitin sarkmasını ve paslanmasını geciktirebilirsiniz.',
    sections: [
      { h: 'İlkbahar kontrolü', p: ['Kış sonunda direkler don yüzünden oynamış olabilir. Direkleri elle sallayın, oynayanın dibini sıkıştırın. Gergi tellerini kontrol edip gevşeyeni gerdirin.'] },
      { h: 'Pas nereden başlar?', p: ['Galvaniz kaplama bozulmadıkça çelik korunur. Pas hemen her zaman kesilen uçta, kaynak yerinde ve toprağa değen alt kenarda başlar. Bu noktaları tel fırçayla temizleyip soğuk galvaniz spreyi sıkmak yeterlidir.'] },
      { h: 'Otu ve toprağı telden uzak tutun', p: ['Tele sarılan ot nemi tutar, rüzgarda yük bindirir. Tarlada biriken toprak alt kenarı gömer. Yılda bir kez hat boyunu temizlemek ömrü belirgin şekilde uzatır.'] },
      { h: 'Eskil gibi tuzlu alanlarda', p: ['Tuz Gölü’ne yakın arazilerde kontrolü sıklaştırın. Telin alt kenarını zeminden birkaç santim yukarıda tutun ve toprağa giren metal için beton temel kullanın.'] },
    ],
  },
  {
    slug: 'tarla-bahce-cit-secimi', title: 'Tarla ve Bahçe İçin En Uygun Çit Sistemi Nasıl Seçilir?', category: 'Tarım', date: '2024-10-30', updated, service: 'tarim-arazisi-cevreleme', scene: 'gulagac', gallery: [['ortakoy', 'tarim-arazisi-cevreleme'], ['agacoren', 'dikenli-tel']],
    summary: 'Koyun, sığır, domuz ya da yalnızca sınır: neye karşı çevirdiğiniz çitin tipini belirler.',
    sections: [
      { h: 'Neye karşı çeviriyorsunuz?', p: ['Doğru soru “hangi çit iyi” değil, “neyi durduracak” sorusudur.'], list: ['Yalnızca sınır: 3 sıra dikenli tel', 'Büyükbaş: 4–5 sıra dikenli tel', 'Koyun ve keçi: kafes tel, üstte dikenli tel', 'Yaban domuzu: alt kenarı gömülü kalın kafes tel', 'Tavuk ve küçük hayvan: dar gözlü kafes tel'] },
      { h: 'Direk seçimi', p: ['Düz ve uzak tarlada beton direk, eğimli ve taşlı arazide demir direk kullanın. İkisini birleştirmek de mümkündür: köşe ve kapıya beton, araya demir.'] },
      { h: 'Metraj nasıl hesaplanır?', p: ['Kare şeklinde 10 dönüm bir tarlanın çevresi yaklaşık 400 metredir. Aynı 10 dönüm uzun ve dar olursa çevre çok artar. Bu yüzden teklif isterken çevre uzunluğunu yazın.'] },
      { h: 'Ne zaman yaptırmalı?', p: ['Hasat sonrası en rahat dönemdir. Donlu toprakta beton tutmaz, ekili tarlada ise hat boyunca bir şerit ezilir. Fidan dikecekseniz çiti fidandan önce bitirin.'] },
    ],
  },
];
