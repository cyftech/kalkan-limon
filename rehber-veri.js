/* Gezi rehberinin ÖRNEK içeriği: yayından önce acente doğrulamalı (panel gelince oradan gelecek).
   yer:  günlerin uğradığı yerler (konum, fotoğraf, tanıtım, ipucu)
   semt: kalınacak semtler
   gun:  öncelik sırasıyla yedi gün. dur: haritada uğranan yerler, foto: yer adı ya da dosya yolu, km: gidiş dönüş
   bil:  gitmeden bilinecekler */
(function () {
  var D = {};
  Object.keys(KL.duraklar).forEach(function (b) { D[b] = {}; KL.duraklar[b].forEach(function (d) { D[b][d.ad] = d; }); });
  function yer(b, ad, ek) { return Object.assign({ ad: ad }, D[b][ad], ek); }

  KL.gezi_rehberi = {
    kalkan: {
      konum: [36.2655, 29.4140], ek: '’da',
      giris: 'Küçük bir kasaba, ama bir saatlik yol içinde uzun bir kumsal, iki antik kent, bir kanyon ve serin bir yayla var.',
      yer: [
        yer('Kalkan', 'Kaputaş Plajı', { ipucu: 'Merdiven dik, çantayı hafif tutun. Öğlen park yeri kalmaz.' }),
        yer('Kalkan', 'Patara', { ipucu: 'Gölge az; şemsiye ve su alın. Plaj yuvalama döneminde akşam kapanır.' }),
        yer('Kalkan', 'Xanthos', { ipucu: 'Patara ile aynı güne koyun: önce kent, sonra kumsal.' }),
        { ad: 'Bezirgan Yaylası', km: 17, konum: [36.2770, 29.4600], foto: 'medya/durak-bezirgan.webp', yazi: 'Ahşap tahıl ambarlarıyla bilinen yüksek ova. Sahil yanarken burası serindir.', ipucu: 'Köy kahvaltısı için sabah çıkın, akşama ince bir hırka alın.' },
        yer('Kalkan', 'Kaş', { ipucu: 'Yolda Kaputaş’a uğrayın, gün batımını antik tiyatroda izleyin.' }),
        { ad: 'Saklıkent', km: 45, konum: [36.4730, 29.4030], foto: 'medya/durak-saklikent.webp', yazi: 'Dar kanyonda buz gibi suyun içinde yürünür; yazın en serin durak.', ipucu: 'Su ayakkabısı ve yedek kıyafet alın.' }],
      semt: [
        { ad: 'Merkez', yazi: 'Eski sokaklar, marina ve lokantalar kapınızda. Sokaklar dik; akşam dönüşü yokuş çıkılır.', arac: 'Gerekmez' },
        { ad: 'Kalamar', yazi: 'Villaların en yoğun olduğu yamaç. Koyu karşıdan görür, akşamları sessizdir.', arac: 'İyi olur' },
        { ad: 'Kışla', yazi: 'Koyun karşı kıyısı. Denize inen teraslar ve gün batımı bu tarafta.', arac: 'İyi olur' },
        { ad: 'İslamlar', yazi: 'Kasabanın üstünde, zeytinlikler içinde bir köy. Yazın aşağıdan serin olur; alabalık lokantalarıyla bilinir.', arac: 'Şart' }],
      gun: [
        { ad: 'Varış ve eski kasaba', foto: 'medya/bolge-kalkan.webp', km: 0, s: 'Villaya yerleşme, havuz başında dinlenme', o: 'Begonvilli sokaklardan marinaya yürüyüş', a: 'Teras lokantada gün batımı' },
        { ad: 'Kaputaş ve Kaş', dur: ['Kaputaş Plajı', 'Kaş'], foto: 'Kaputaş Plajı', km: 54, s: 'Kalabalık gelmeden Kaputaş’ta deniz', o: 'Sahil yolundan Kaş, çarşı ve kahve molası', a: 'Antik tiyatroda gün batımı, Kaş’ta yemek' },
        { ad: 'Xanthos ve Patara', dur: ['Xanthos', 'Patara'], foto: 'Patara', km: 45, s: 'Serinlikte Xanthos antik kenti', o: 'Patara kenti, ardından uzun kumsal', a: 'Villada mangal' },
        { ad: 'Tekne günü', foto: 'medya/bolge-fethiye.webp', km: 0, s: 'Marinadan tekneye biniş', o: 'Koylarda yüzme molaları, teknede öğle yemeği', a: 'Kasabada hafif bir akşam yemeği' },
        { ad: 'Bezirgan Yaylası', dur: ['Bezirgan Yaylası'], foto: 'Bezirgan Yaylası', km: 34, s: 'Köy kahvaltısı ve ahşap ambarlar', o: 'Likya Yolu’nun kısa bir parçasında yürüyüş', a: 'İslamlar’da alabalık' },
        { ad: 'Saklıkent', dur: ['Saklıkent'], foto: 'Saklıkent', km: 90, s: 'Yola erken çıkış', o: 'Kanyonda yürüyüş, dere kenarında yemek', a: 'Villada sakin bir akşam' },
        { ad: 'Boş gün', foto: 'medya/villa-zeytin-1.webp', km: 0, s: 'Geç kahvaltı', o: 'Havuz, kitap ve uyku', a: 'Son akşam yemeği için marina' }],
      bil: [['Nasıl gidilir?', 'Dalaman Havalimanı’ndan yaklaşık 115 km, 2 saat. Transfer en rahat yol; otobüsle gelmek için çoğu zaman Fethiye’de aktarma gerekir.'], ['Ne zaman gelinir?', 'En rahat aylar eylül ve ekim: deniz hâlâ 24–27 derece, kalabalık azalmış olur.']]
    },
    kas: {
      konum: [36.1995, 29.6390], ek: '’ta',
      giris: 'Denizi en berrak, akşamları en canlı durak. Sabah tekneyle bir koya, akşam çarşıya.',
      yer: [
        { ad: 'Limanağzı', kisa: 'tekneyle', konum: [36.1880, 29.6560], foto: 'medya/durak-limanagzi.webp', yazi: 'Kaş limanından küçük teknelerle geçilen koy. Su berrak, kıyısı ağaç gölgeli.', ipucu: 'Son dönüş teknesinin saatini giderken sorun.' },
        yer('Kaş', 'Kekova', { ipucu: 'Batık kentin üstünde yüzülmez, kıyısından tekneyle geçilir.' }),
        { ad: 'Antik tiyatro', kisa: 'yürüyerek', konum: [36.1995, 29.6345], foto: 'medya/durak-kas-tiyatro.webp', yazi: 'Denize bakan küçük tiyatro. Kasabada gün batımının en sevilen yeri.', ipucu: 'Taş basamak serttir, oturmak için bir örtü alın.' },
        yer('Kaş', 'Kaputaş Plajı', { ipucu: 'Merdiven dik, çantayı hafif tutun. Öğlen park yeri kalmaz.' }),
        yer('Kaş', 'Kalkan', { ipucu: 'Teras lokantalarda yazın önceden yer ayırtın.' }),
        yer('Kaş', 'Patara', { ipucu: 'Gölge az; şemsiye ve su alın.' })],
      semt: [
        { ad: 'Merkez', yazi: 'Çarşı, meydan ve liman yürüme mesafesinde. Yazın akşamları hareketli ve biraz gürültülü.', arac: 'Gerekmez' },
        { ad: 'Çukurbağ Yarımadası', yazi: 'Villaların çoğu burada. Kıyı kayalık, denize merdivenle inilir.', arac: 'İyi olur' },
        { ad: 'Küçükçakıl', yazi: 'Merkezin hemen yanında, küçük çakıl plajın üstü. Hem denize hem çarşıya yürünür.', arac: 'Gerekmez' },
        { ad: 'Çukurbağ Köyü', yazi: 'Kaş’ın üstündeki köy. Bahçeler geniş, akşamlar serin; denize inmek için yola çıkılır.', arac: 'Şart' }],
      gun: [
        { ad: 'Varış ve çarşı', foto: 'medya/bolge-kas.webp', km: 0, s: 'Villaya yerleşme', o: 'Uzun Çarşı ve liman yürüyüşü', a: 'Antik tiyatroda gün batımı' },
        { ad: 'Kekova', dur: ['Kekova'], foto: 'Kekova', km: 66, s: 'Üçağız’a yolculuk, tekneye biniş', o: 'Batık kent, Kaleköy ve yüzme molası', a: 'Kaş’ta balık' },
        { ad: 'Limanağzı', dur: ['Limanağzı'], foto: 'Limanağzı', km: 0, s: 'Küçük tekneyle koya geçiş', o: 'Ağaç gölgesinde deniz', a: 'Villada mangal' },
        { ad: 'Kaputaş ve Kalkan', dur: ['Kaputaş Plajı', 'Kalkan'], foto: 'Kaputaş Plajı', km: 54, s: 'Kalabalık gelmeden Kaputaş', o: 'Kalkan’ın begonvilli sokakları', a: 'Terasta akşam yemeği' },
        { ad: 'Meis Adası', dur: [{ ad: 'Meis', konum: [36.1500, 29.5930], yazi: 'Kaş’ın tam karşısında, renkli evleri limana dizilmiş küçük bir Yunan adası.' }], foto: 'medya/durak-kas-tiyatro.webp', km: 0, s: 'Feribotla adaya geçiş', o: 'Renkli liman ve kısa bir yürüyüş', a: 'Akşam feribotuyla dönüş', ipucu: 'Pasaport ve vize durumunuzu tatilden önce kontrol edin; sefer günleri değişir.' },
        { ad: 'Patara', dur: ['Patara'], foto: 'Patara', km: 84, s: 'Antik kent', o: 'Uzun kumsalda deniz', a: 'Dönüşte Kalkan’da yemek' },
        { ad: 'Dalış ya da boş gün', foto: 'medya/koy-kusbakisi.webp', km: 0, s: 'Deneme dalışı ya da geç kahvaltı', o: 'Havuz başı', a: 'Çarşıda son akşam' }],
      bil: [['Nasıl gidilir?', 'Dalaman Havalimanı’ndan yaklaşık 160 km, 2,5 saat. Yolun son bölümü virajlı sahil yoludur; gündüz gelmek daha keyifli.'], ['Ne zaman gelinir?', 'Dalış için en berrak su eylül ve ekimde. Temmuz ve ağustosta çarşı kalabalıktır.']]
    },
    fethiye: {
      konum: [36.6210, 29.1160], ek: '’de',
      giris: 'Havalimanına en yakın bölge. Sığ deniz, vadiler, kanyon ve antik kentler bir arada; çocuklu aileler için en kolay rota.',
      yer: [
        yer('Fethiye', 'Ölüdeniz', { ipucu: 'Çocuklar için lagün tarafı daha sakindir.' }),
        yer('Fethiye', 'Kayaköy', { ipucu: 'Taş yollar için kapalı ayakkabı giyin.' }),
        yer('Fethiye', 'Kelebekler Vadisi', { ipucu: 'Yukarıdan inen patika tehlikelidir, tekneyi tercih edin.' }),
        { ad: 'Kabak Koyu', km: 30, konum: [36.4610, 29.1240], foto: 'medya/durak-kabak.webp', yazi: 'Çam ormanının denize indiği sakin koy. Yolu dar, manzarası geniş.', ipucu: 'Koya son bölüm yürüyerek ya da servisle inilir.' },
        { ad: 'Tlos', km: 40, konum: [36.5540, 29.4200], foto: 'medya/durak-tlos.webp', yazi: 'Kayaya oyulmuş Likya mezarları ve vadiye bakan bir kale.', ipucu: 'Saklıkent ile aynı güne koyun, yolları yakındır.' },
        yer('Fethiye', 'Saklıkent', { ipucu: 'Su ayakkabısı ve yedek kıyafet alın.' })],
      semt: [
        { ad: 'Çalış', yazi: 'Düz ve uzun bir sahil, gün batımına bakan yürüyüş yolu. Rüzgârı boldur.', arac: 'Gerekmez' },
        { ad: 'Ovacık', yazi: 'Ölüdeniz ile Fethiye arasında. Market ve lokanta yakın, villa bahçeleri geniş.', arac: 'İyi olur' },
        { ad: 'Kayaköy', yazi: 'Terk edilmiş taş evlerin yanındaki vadi. Akşamları sessiz, çevresi yürüyüş yolu dolu.', arac: 'Şart' },
        { ad: 'Faralya', yazi: 'Kelebekler Vadisi’nin üstünde. Manzara çok güçlü, yol dar ve virajlı.', arac: 'Şart' }],
      gun: [
        { ad: 'Varış ve kordon', foto: 'medya/bolge-fethiye.webp', km: 0, s: 'Villaya yerleşme', o: 'Fethiye kordonu ve eski çarşı', a: 'Çalış’ta gün batımı' },
        { ad: 'Ölüdeniz ve Kayaköy', dur: ['Ölüdeniz', 'Kayaköy'], foto: 'Kayaköy', km: 30, s: 'Kalabalık gelmeden Ölüdeniz’de deniz', o: 'İkindi serinliğinde Kayaköy', a: 'Köyde akşam yemeği' },
        { ad: 'Tlos ve Saklıkent', dur: ['Tlos', 'Saklıkent'], foto: 'Tlos', km: 90, s: 'Tlos kalesi ve kaya mezarları', o: 'Saklıkent’te kanyon yürüyüşü', a: 'Villada sakin bir akşam' },
        { ad: '12 Adalar tekne turu', foto: 'medya/koy-kusbakisi.webp', km: 0, s: 'Limandan tekneye biniş', o: 'Adalar arasında yüzme molaları', a: 'Balık pazarında yemek' },
        { ad: 'Kelebekler Vadisi', dur: ['Kelebekler Vadisi'], foto: 'Kelebekler Vadisi', km: 28, s: 'Ölüdeniz’den tekneyle vadiye', o: 'Kumsal ve küçük şelale yürüyüşü', a: 'Villada mangal' },
        { ad: 'Kabak Koyu', dur: ['Kabak Koyu'], foto: 'Kabak Koyu', km: 60, s: 'Faralya üzerinden manzaralı yol', o: 'Çamların altında deniz', a: 'Dönüşte Faralya’da gün batımı' },
        { ad: 'Boş gün', foto: 'medya/villa-mavi-koy-1.webp', km: 0, s: 'Geç kahvaltı', o: 'Havuz ve dinlenme', a: 'Kordonda son akşam' }],
      bil: [['Nasıl gidilir?', 'Dalaman Havalimanı’ndan yaklaşık 50 km, 45 dakika. Gece inen uçaklar için en rahat bölge.'], ['Ne zaman gelinir?', 'Çocuklu aileler için haziran ve eylül: deniz sıcak, hava daha yumuşak.']]
    },
    marmaris: {
      konum: [36.8510, 28.2740], ek: '’te',
      giris: 'Çamların denize indiği koylar, hareketli bir marina ve biraz ötede sessiz yarımada köyleri.',
      yer: [
        yer('Marmaris', 'İçmeler', { ipucu: 'Merkezden sahil yoluyla yürünebilir ya da deniz taksisiyle geçilir.' }),
        { ad: 'Turunç', km: 20, konum: [36.7750, 28.2480], foto: 'medya/durak-turunc.webp', yazi: 'Dağın ardında, çamlarla çevrili küçük bir koy ve köy.', ipucu: 'Yol virajlıdır; tekneyle gitmek daha keyifli.' },
        yer('Marmaris', 'Kızkumu', { ipucu: 'Deniz ayakkabısı giyin, kum şeridin dışı derindir.' }),
        yer('Marmaris', 'Selimiye', { ipucu: 'İskele masaları için yazın önceden yer ayırtın.' }),
        { ad: 'Dalyan', km: 90, konum: [36.8340, 28.6420], foto: 'medya/durak-dalyan.webp', yazi: 'Nehir kıyısında kaya mezarları, tekneyle İztuzu kumsalı.', ipucu: 'Sazlıkların arasından giden tekneye sabah binin, öğlen sıcak olur.' }],
      semt: [
        { ad: 'Merkez', yazi: 'Marina, kale ve çarşı bir arada. Bölgenin en hareketli yeri, yazın kalabalık.', arac: 'Gerekmez' },
        { ad: 'İçmeler', yazi: 'Merkeze sahil yoluyla bağlı, daha derli toplu bir koy. Plajı sığ başlar.', arac: 'Gerekmez' },
        { ad: 'Turunç', yazi: 'Virajlı bir yolun sonunda küçük bir koy. Merkezden sakin, akşamları sessiz.', arac: 'İyi olur' },
        { ad: 'Selimiye', yazi: 'Bozburun Yarımadası’nda balık lokantaları ve iskeleleriyle bilinen köy. Merkeze uzak, zaten amaç da o.', arac: 'Şart' }],
      gun: [
        { ad: 'Varış ve marina', foto: 'medya/bolge-marmaris.webp', km: 0, s: 'Villaya yerleşme', o: 'Kale ve eski sokaklar', a: 'Marinada yemek' },
        { ad: 'Kızkumu ve Selimiye', dur: ['Kızkumu', 'Selimiye'], foto: 'Kızkumu', km: 90, s: 'Yarımada yolunda çam ormanı', o: 'Kızkumu’nda denizin içinde yürüyüş', a: 'Selimiye’de iskelede balık' },
        { ad: 'Turunç', dur: ['Turunç'], foto: 'Turunç', km: 40, s: 'Tekneyle ya da dağ yolundan koya', o: 'Deniz ve köyde öğle yemeği', a: 'Villada mangal' },
        { ad: 'Dalyan ve İztuzu', dur: ['Dalyan'], foto: 'Dalyan', km: 180, s: 'Nehirde tekne, kaya mezarları', o: 'İztuzu kumsalında deniz', a: 'Nehir kıyısında yemek' },
        { ad: 'Koy koy tekne turu', foto: 'medya/koy-kusbakisi.webp', km: 0, s: 'Limandan tekneye biniş', o: 'Koylarda yüzme molaları', a: 'Sahil yolunda yürüyüş' },
        { ad: 'İçmeler', dur: ['İçmeler'], foto: 'İçmeler', km: 16, s: 'Sahil yolundan İçmeler’e yürüyüş', o: 'Sığ plajda deniz', a: 'Deniz taksisiyle dönüş' },
        { ad: 'Boş gün', foto: 'medya/villa-sedir-1.webp', km: 0, s: 'Geç kahvaltı', o: 'Havuz ve dinlenme', a: 'Marinada son akşam' }],
      bil: [['Nasıl gidilir?', 'Dalaman Havalimanı’ndan yaklaşık 95 km, 1,5 saat. Otobüs ve transfer seçenekleri bol.'], ['Ne zaman gelinir?', 'Koylar için haziran ve eylül en rahat aylar. Deniz yazın 25–26 derece.']]
    }
  };
})();
