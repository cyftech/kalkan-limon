/* Kalkan Limon - iç sayfaların ortak parçaları ve örnek veri.
   Örnek veridir; panel gelince sunucudan gelecek. */
(function () {
  var KL = window.KL = {};

  KL.aylar = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  KL.carpan = [1, 1, 1, 1.15, 1.3, 1.6, 2.1, 2.1, 1.6, 1.25, 1, 1];
  KL.tl = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  KL.ayFiyat = function (v, a) { return Math.round(v.fiyat * KL.carpan[a] / 100) * 100; };

  KL.villalar = [
    { id: 'zeytin', ad: 'Villa Zeytin', bolge: 'Kalkan', oda: 3, banyo: 3, kisi: 6, oz: ['Isıtmalı havuzlu', 'Deniz manzaralı'], fiyat: 9500, havuz: '8 × 4 m özel, ısıtmalı', deniz: '1,2 km', merkez: '900 m', havalimani: 'Dalaman 115 km', konum: [36.2650, 29.4180],
      tanitim: 'Kalkan koyuna bakan yamaçta, zeytin ağaçları arasında üç yatak odalı bir villa. Sonsuzluk havuzunun kenarından gün batımını izleyebilir, akşam yemeğini bahçedeki pergolanın altında yiyebilirsiniz. Kalkan merkezine yürüyerek 12 dakika.' },
    { id: 'begonvil', ad: 'Villa Begonvil', bolge: 'Kaş', oda: 2, banyo: 2, kisi: 4, oz: ['Balayı', 'Muhafazakar'], fiyat: 7000, havuz: '6 × 3 m özel, dışarıdan görünmez', deniz: '2 km', merkez: '1,5 km', havalimani: 'Dalaman 160 km', konum: [36.2010, 29.6400],
      tanitim: 'Etrafı yüksek duvarlar ve begonvillerle çevrili, dışarıdan görünmeyen havuzlu bir balayı villası. İki çift ya da küçük bir aile için uygun.' },
    { id: 'mavi-koy', ad: 'Villa Mavi Koy', bolge: 'Fethiye', oda: 5, banyo: 4, kisi: 10, oz: ['Kalabalık aileler', 'Denize yakın'], fiyat: 12000, havuz: '10 × 5 m özel, çocuk havuzu var', deniz: '300 m', merkez: '4 km', havalimani: 'Dalaman 55 km', konum: [36.6200, 29.1100],
      tanitim: 'Kalabalık aileler için beş yatak odalı, geniş bahçeli bir villa. Denize yürüyerek beş dakika, çocuk havuzu ve oyun alanı var.' },
    { id: 'sedir', ad: 'Villa Sedir', bolge: 'Marmaris', oda: 4, banyo: 3, kisi: 8, oz: ['Muhafazakar', 'Isıtmalı havuzlu'], fiyat: 8500, havuz: '8 × 4 m özel, ısıtmalı, korunaklı', deniz: '1,8 km', merkez: '2,5 km', havalimani: 'Dalaman 95 km', konum: [36.8500, 28.2600],
      tanitim: 'Çam ormanının içinde, korunaklı havuzlu dört yatak odalı bir villa. Sessiz bir tatil isteyen aileler için.' },
    { id: 'lavanta', ad: 'Villa Lavanta', bolge: 'Kalkan', oda: 2, banyo: 2, kisi: 4, oz: ['Balayı', 'Deniz manzaralı'], fiyat: 8000, havuz: '7 × 3 m özel', deniz: '1,5 km', merkez: '1,2 km', havalimani: 'Dalaman 115 km', konum: [36.2700, 29.4100],
      tanitim: 'Kalkan’ın yukarısında, koyu tepeden gören iki yatak odalı bir villa. Çiftler için.' },
    { id: 'cinar', ad: 'Villa Çınar', bolge: 'Fethiye', oda: 3, banyo: 2, kisi: 6, oz: ['Muhafazakar', 'Denize yakın'], fiyat: 6500, havuz: '7 × 3,5 m özel, korunaklı', deniz: '600 m', merkez: '3 km', havalimani: 'Dalaman 50 km', konum: [36.6100, 29.0900],
      tanitim: 'Ölüdeniz yolunda, korunaklı havuzlu üç yatak odalı bir villa.' },
    { id: 'palmiye', ad: 'Villa Palmiye', bolge: 'Kaş', oda: 4, banyo: 4, kisi: 8, oz: ['Kalabalık aileler', 'Isıtmalı havuzlu'], fiyat: 10500, havuz: '9 × 4 m özel, ısıtmalı', deniz: '800 m', merkez: '1 km', havalimani: 'Dalaman 160 km', konum: [36.1990, 29.6300],
      tanitim: 'Kaş yarımadasında, dört yatak odalı ve her odası banyolu bir villa.' },
    { id: 'hasir', ad: 'Villa Hasır', bolge: 'Marmaris', oda: 3, banyo: 2, kisi: 6, oz: ['Denize yakın', 'Balayı'], fiyat: 7500, havuz: '6 × 3 m özel', deniz: '400 m', merkez: '3 km', havalimani: 'Dalaman 95 km', konum: [36.8400, 28.2500],
      tanitim: 'İçmeler’e yakın, denize yürüme mesafesinde üç yatak odalı bir villa.' }
  ];
  KL.villalar.forEach(function (v) { v.foto = [1, 2, 3, 4].map(function (k) { return 'medya/villa-' + v.id + '-' + k + '.webp'; }); });
  /* Örnek doluluk: villaya göre sabit, yaz aylarında daha dolu. Panel gelince gerçek takvimden gelecek. */
  KL.dolu = function (v, d) {
    var tohum = v.id.split('').reduce(function (x, c) { return x + c.charCodeAt(0); }, 0), hafta = Math.floor((Math.floor(d.getTime() / 864e5) + tohum) / 6);
    var oran = [.1, .1, .12, .15, .2, .3, .38, .38, .28, .18, .1, .12][d.getMonth()], x = Math.sin(hafta * 12.9898 + tohum) * 43758.5453;
    return (x - Math.floor(x)) < oran;
  };
  /* Bu gecelerin hepsinde boş ve yeterince büyük villalar, toplam fiyata göre: [{ v, t }] */
  KL.musait = function (giris, cikis, kisi) {
    return KL.villalar.map(function (v) {
      var t = 0; if (v.kisi < kisi) return null;
      for (var d = new Date(giris); d < cikis; d.setDate(d.getDate() + 1)) { if (KL.dolu(v, d)) return null; t += KL.ayFiyat(v, d.getMonth()); }
      return { v: v, t: t };
    }).filter(Boolean).sort(function (x, y) { return x.t - y.t; });
  };
  /* Bugünden sonraki ilk boş hafta (cumartesiden cumartesiye) */
  KL.ilkBos = function (v) {
    var bugun = new Date(); bugun.setHours(0, 0, 0, 0);
    var d = new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate() + ((6 - bugun.getDay() + 7) % 7 || 7));
    for (var h = 0; h < 52; h++, d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7)) {
      var bos = true;
      for (var g = 0; g < 7; g++) if (KL.dolu(v, new Date(d.getFullYear(), d.getMonth(), d.getDate() + g))) { bos = false; break; }
      if (bos) return [d, new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7)];
    }
    return null;
  };
  KL.villa = function (id) { return KL.villalar.filter(function (v) { return v.id === id; })[0]; };

  KL.bolgeler = [
    { id: 'kalkan', ad: 'Kalkan', foto: 'medya/bolge-kalkan.webp', ozet: 'Beyaz evleri, begonvilli sokakları ve gün batımına bakan koyuyla Likya kıyısının en sakin kasabalarından biri.' },
    { id: 'kas', ad: 'Kaş', foto: 'medya/bolge-kas.webp', ozet: 'Dalış noktaları, Meis manzarası ve canlı çarşısıyla hem sakin hem hareketli.' },
    { id: 'fethiye', ad: 'Fethiye', foto: 'medya/bolge-fethiye.webp', ozet: 'Ölüdeniz, Kelebekler Vadisi ve tekne turlarıyla kalabalık aileler için.' },
    { id: 'marmaris', ad: 'Marmaris', foto: 'medya/bolge-marmaris.webp', ozet: 'Çam ormanlarıyla çevrili koylar, marina ve uzun sahil yürüyüşleri.' }
  ];
  KL.bolge = function (id) { return KL.bolgeler.filter(function (b) { return b.id === id; })[0]; };

  KL.rehber = [
    { id: 'kalkan-gezilecek-yerler', baslik: 'Kalkan’da gezilecek 8 yer', bolge: 'Kalkan', tur: 'Gezilecek yerler', sure: '9 dk', foto: 'medya/bolge-kalkan.webp', ozet: 'Kaputaş’tan Patara’ya, Kalkan’dan bir saatte ulaşabileceğiniz koylar, antik kentler ve köyler.' },
    { id: 'kas-koylar', baslik: 'Kaş’ta denize girilecek en güzel koylar', bolge: 'Kaş', tur: 'Koylar ve plajlar', sure: '7 dk', foto: 'medya/bolge-kas.webp', ozet: 'Kalabalıktan uzak, berrak sulu küçük koylar ve nasıl gidileceği.' },
    { id: 'dalaman-kalkan-ulasim', baslik: 'Dalaman Havalimanı’ndan Kalkan’a nasıl gidilir?', bolge: 'Kalkan', tur: 'Ulaşım', sure: '4 dk', foto: 'medya/rehber-sahil-yolu.webp', ozet: 'Transfer, otobüs ve araç kiralama seçenekleri, yol süresi.' },
    { id: 'fethiye-cocuklu-tatil', baslik: 'Fethiye’de çocuklu tatil rehberi', bolge: 'Fethiye', tur: 'Ailece', sure: '6 dk', foto: 'medya/bolge-fethiye.webp', ozet: 'Sığ plajlar, çocuklarla yapılabilecek tekne turları ve gezilecek yerler.' },
    { id: 'muhafazakar-villa', baslik: 'Muhafazakâr villa nedir, nelere dikkat edilmeli?', bolge: 'Tüm bölgeler', tur: 'Villa seçimi', sure: '5 dk', foto: 'medya/villa-sedir-1.webp', ozet: 'Korunaklı havuz, dışarıdan görünmeme ve villa seçerken sorulacak sorular.' },
    { id: 'marmaris-tekne-turu', baslik: 'Marmaris tekne turları: hangisi kime uygun?', bolge: 'Marmaris', tur: 'Turlar', sure: '6 dk', foto: 'medya/bolge-marmaris.webp', ozet: 'Günübirlik koy turları, özel tekne kiralama ve fiyat aralıkları.' }
  ];

  /* Üst menü ve alt bölüm */
  var dilYazi = { tr: 'Türkçe', en: 'English', ru: 'Русский' };
  KL.ust = function (aktif) {
    var m = [['villalar.html', 'Villalar', 'villalar'], ['rehber.html', 'Rehber', 'rehber'], ['iletisim.html', 'İletişim', 'iletisim']];
    return '<header class="ust"><div class="ust-ic">' +
      '<a href="./" class="logo"><img src="medya/amblem.webp" alt=""><span><b>KALKAN LİMON</b><span>Turizm &amp; Seyahat</span></span></a>' +
      '<button type="button" class="menu-dugme" aria-expanded="false" aria-controls="ana-menu">Menü</button>' +
      '<nav class="menu" id="ana-menu" aria-label="Ana menü">' +
      m.map(function (x) { return '<a href="' + x[0] + '"' + (x[2] === aktif ? ' aria-current="page"' : '') + '>' + x[1] + '</a>'; }).join('') +
      '<span class="dil" role="group" aria-label="Dil">' + ['tr', 'en', 'ru'].map(function (d) { return '<a href="#dil-' + d + '" lang="' + d + '" aria-label="' + dilYazi[d] + '"' + (d === 'tr' ? ' aria-current="true"' : '') + '>' + d.toUpperCase() + '</a>'; }).join('') + '</span>' +
      '</nav></div></header>';
  };
  /* Kartpostal hangi sayfadan gidiyorsa oradan selam söyler */
  function selam() {
    var v = /\/villa(\.html)?$/.test(location.pathname) && (KL.villa(KL.param('v')) || KL.villa('zeytin'));
    var ad = v ? v.ad : 'Kalkan', yer = v ? v.bolge : ad, unlu = ad.toLocaleLowerCase('tr').replace(/[^aeıioöuü]/g, '').slice(-1);
    return { yazi: ad + '’' + (/[fstkçşhp]$/.test(ad) ? 't' : 'd') + ('aıou'.indexOf(unlu) >= 0 ? 'an' : 'en') + ' selamlar', damga: yer.toLocaleUpperCase('tr') };
  }
  KL.alt = function (kiyisiz) {   /* ana sayfanın kendi kumsalı var, orada kıyı çizilmez */
    var s = selam();
    function sutun(ad, l) { return '<div class="alt-sutun"><b>' + ad + '</b>' + l.map(function (x) { return '<a href="' + x[0] + '">' + x[1] + '</a>'; }).join('') + '</div>'; }
    function oz(o, ad) { return ['villalar.html?ozellik=' + encodeURIComponent(o), ad]; }
    return (kiyisiz ? '' : '<div class="kiyi" aria-hidden="true"></div>') + '<footer class="alt"><div class="alt-ic">' +
      '<div class="kartpostal"><div class="kp-sol"><strong>' + s.yazi + '</strong><p>Havuz hazır, deniz yakın. Tarihinizi yazın, size uygun villalar önerilsin.</p><a href="iletisim.html#form">Talep oluştur</a></div>' +
      '<div class="kp-sag"><div class="kp-pul" aria-hidden="true"><img src="medya/amblem.webp" alt=""><span class="kp-damga' + (s.damga.length > 6 ? ' uzun' : '') + '">' + s.damga + '</span></div>' +
      '<dl><div><dt>Telefon</dt><dd>Eklenecek</dd></div><div><dt>E-posta</dt><dd>Eklenecek</dd></div><div><dt>Ofis</dt><dd>Kalkan, Kaş / Antalya</dd></div></dl></div></div>' +
      '<div class="alt-sutunlar">' +
      sutun('Bölgeler', KL.bolgeler.map(function (b) { return ['villalar.html?bolge=' + b.id, b.ad + ' villaları']; }).concat([['villalar.html', 'Tüm villalar']])) +
      sutun('Tatilinize göre', [oz('Balayı', 'Balayı villaları'), oz('Muhafazakar', 'Muhafazakar villalar'), oz('Isıtmalı havuzlu', 'Isıtmalı havuzlu'), oz('Kalabalık aileler', 'Kalabalık aileler'), oz('Denize yakın', 'Denize yakın')]) +
      sutun('Rehber', [['rehber-yazi.html', 'Kalkan’da gezilecek yerler'], ['rehber.html', 'Koylar ve plajlar'], ['rehber.html', 'Ulaşım'], ['rehber.html', 'Tüm yazılar']]) +
      sutun('Kurumsal', [['./#hakkimizda', 'Hakkımızda'], ['./#sss', 'Sık sorulan sorular'], ['iletisim.html', 'İletişim'], ['#yakinda', 'İptal ve iade'], ['#yakinda', 'Satış sözleşmesi']]) +
      '</div></div>' +
      '<div class="alt-son"><div><a class="alt-logo" href="./"><img src="medya/amblem.webp" alt=""><span><strong>KALKAN LİMON</strong>Turizm &amp; Seyahat</span></a>' +
      '<p>© ' + new Date().getFullYear() + ' Kalkan Limon Turizm &amp; Seyahat<br>TÜRSAB belge no ve turizm amaçlı kiralama izinleri eklenecek.</p>' +
      '<nav aria-label="Sosyal medya ve yasal"><a href="#sosyal">Instagram</a><a href="#sosyal">Facebook</a><a href="#yakinda">Gizlilik ve KVKK</a></nav></div></div></footer>';
  };

  /* Temmuz ve ağustosa denk gelen konaklama en az 7 gece */
  KL.enAz = function (a, b) { for (var d = new Date(a); d < b; d.setDate(d.getDate() + 1)) if (d.getMonth() === 6 || d.getMonth() === 7) return 7; return 3; };
  /* Ziyaretçinin seçtiği geçerli tarih aralığı (yoksa null) */
  KL.secim = function () {
    function t(x) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(x || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; }
    var g = t(KL.param('giris')), c = t(KL.param('cikis')), b = new Date(); b.setHours(0, 0, 0, 0);
    if (!g || !c || g < b || c <= g) return null;
    var n = Math.round((c - g) / 864e5);
    return n < KL.enAz(g, c) ? null : { giris: g, cikis: c, gece: n };
  };

  KL.kart = function (v, ay) {   /* tarih seçiliyse kart toplam fiyatı gösterir */
    var s = ay == null && KL.secim(), x = s && KL.musait(s.giris, s.cikis, 1).filter(function (y) { return y.v.id === v.id; })[0];
    var f = ay == null ? v.fiyat : KL.ayFiyat(v, ay);
    return '<a class="vkart" href="villa.html?v=' + v.id + '"><div class="foto"><img src="' + v.foto[0] + '" alt="' + v.ad + '" loading="lazy"></div>' +
      '<div><h3>' + v.ad + '</h3><div class="yer">' + v.bolge + ' · ' + v.oda + ' yatak odası · ' + v.kisi + ' kişi</div><div class="oz">' + v.oz.map(function (o) { return '<span>' + o + '</span>'; }).join('') + '</div>' +
      '<div class="fiyat">' + KL.tl(x ? x.t : f) + ' ₺ <small>' + (x ? s.gece + ' gece toplam' : s ? 'gecelik başlangıç, seçtiğiniz tarihte dolu' : ay == null ? 'gecelik başlangıç' : 'gecelik, ' + KL.aylar[ay].toLowerCase()) + '</small></div></div></a>';
  };

  /* Seçilen tarih ve kişi sayısı sekme açık kaldıkça sayfadan sayfaya taşınır; adresteki değer her zaman önce gelir */
  var SECIM = ['giris', 'cikis', 'kisi'];
  KL.hatirla = function (giris, cikis, kisi) { try { sessionStorage.setItem('kl-secim', JSON.stringify({ giris: giris || null, cikis: cikis || null, kisi: kisi || null })); } catch (e) {} };
  KL.param = function (ad) {
    var q = new URLSearchParams(location.search);
    if (SECIM.indexOf(ad) < 0 || SECIM.some(function (x) { return q.has(x); })) return q.get(ad);
    try { return (JSON.parse(sessionStorage.getItem('kl-secim')) || {})[ad] || null; } catch (e) { return null; }
  };

  /* Harita kütüphanesi ancak gerekince yüklenir */
  KL.leaflet = function (hazir, hata) {
    if (window.L) return hazir();
    var c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; c.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='; c.crossOrigin = ''; document.head.appendChild(c);
    var j = document.createElement('script'); j.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; j.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='; j.crossOrigin = ''; j.onload = hazir;
    j.onerror = function () { j.remove(); if (hata) hata(); }; document.head.appendChild(j);
  };

  /* Bölgeye göre günübirlik duraklar. Uzaklıklar bölge merkezinden, yaklaşık karayolu. y: rehber yazısındaki bölüm */
  KL.duraklar = {
    Kalkan: [
      { ad: 'Kaputaş Plajı', km: 7, konum: [36.2291, 29.4489], foto: 'medya/rehber-kanyon-plaj.webp', y: 'kaputas', yazi: 'Kanyonun denize açıldığı yerde, merdivenle inilen küçük turkuaz bir plaj.' },
      { ad: 'Patara', km: 15, konum: [36.2560, 29.3140], foto: 'medya/durak-patara.webp', y: 'patara', yazi: 'Yaklaşık 18 kilometrelik kumsal ve hemen arkasında bir Likya kenti.' },
      { ad: 'Xanthos', km: 20, konum: [36.3560, 29.3180], foto: 'medya/durak-xanthos.webp', y: 'xanthos', yazi: 'Likya’nın eski başkenti: kule mezarlar, tiyatro ve ova manzarası.' },
      { ad: 'Kaş', km: 27, konum: [36.1995, 29.6390], foto: 'medya/bolge-kas.webp', y: 'kas', yazi: 'Sahil yolundan gidilir. Çarşı, dalış tekneleri ve akşam yemeği için.' }],
    'Kaş': [
      { ad: 'Kaputaş Plajı', km: 20, konum: [36.2291, 29.4489], foto: 'medya/rehber-kanyon-plaj.webp', y: 'kaputas', yazi: 'Kalkan yolu üstünde, kanyonun denize açıldığı küçük turkuaz bir plaj.' },
      { ad: 'Kalkan', km: 27, konum: [36.2640, 29.4140], foto: 'medya/bolge-kalkan.webp', y: 'eski-kasaba', yazi: 'Begonvilli sokaklar, küçük marina ve gün batımına bakan teraslar.' },
      { ad: 'Kekova', km: 33, konum: [36.1970, 29.8470], foto: 'medya/durak-kekova.webp', yazi: 'Üçağız’dan tekneyle batık kente ve suyun içindeki lahitlere gidilir.' },
      { ad: 'Patara', km: 42, konum: [36.2560, 29.3140], foto: 'medya/durak-patara.webp', y: 'patara', yazi: 'Yaklaşık 18 kilometrelik kumsal ve hemen arkasında bir Likya kenti.' }],
    Fethiye: [
      { ad: 'Kayaköy', km: 8, konum: [36.5760, 29.0900], foto: 'medya/durak-kayakoy.webp', yazi: 'Yamaca dizilmiş, terk edilmiş taş evler. İkindi serinliğinde gezilir.' },
      { ad: 'Ölüdeniz', km: 14, konum: [36.5500, 29.1150], foto: 'medya/bolge-fethiye.webp', yazi: 'Sakin sulu lagün; çocuklarla yüzmek için sabah erken gidin.' },
      { ad: 'Kelebekler Vadisi', km: 25, konum: [36.4970, 29.1270], foto: 'medya/durak-kelebekler.webp', yazi: 'Yukarıdan yoldan seyredilir, aşağıdaki kumsala Ölüdeniz’den tekneyle inilir.' },
      { ad: 'Saklıkent', km: 45, konum: [36.4730, 29.4030], foto: 'medya/durak-saklikent.webp', y: 'saklikent', yazi: 'Dar kanyonda buz gibi suyun içinde yürünür; yazın en serin durak.' }],
    Marmaris: [
      { ad: 'İçmeler', km: 8, konum: [36.8050, 28.2330], foto: 'medya/bolge-marmaris.webp', yazi: 'Uzun sahil yürüyüş yolu ve sığ, temiz bir plaj.' },
      { ad: 'Kızkumu', km: 30, konum: [36.7560, 28.1290], foto: 'medya/durak-kizkumu.webp', yazi: 'Denizin ortasına uzanan kum şeridinde, dize kadar suda yürünür.' },
      { ad: 'Selimiye', km: 45, konum: [36.7120, 28.0890], foto: 'medya/durak-selimiye.webp', yazi: 'Sakin bir koy, ahşap iskeleler ve deniz kıyısında balık lokantaları.' }]
  };

  /* Harita + numaralı liste. liste: [{ ad, konum, km | kisa }]; ev: { ad, konum } verilirse ondan durağa noktalı çizgi çekilir */
  KL.geziKutu = function (id, liste, not, icerik) {
    return '<div class="gunubirlik" id="' + id + '"><div class="gezi-harita"><div class="gezi" role="region" aria-label="Harita"></div><p>' + not + '</p></div>' +
      '<ol class="duraklar">' + liste.map(function (d, k) {
        return '<li class="durak' + (k ? '' : ' acik') + '"><button type="button" data-durak="' + k + '" aria-expanded="' + !k + '"><i aria-hidden="true">' + (k + 1) + '</i>' + d.ad + '<small>' + (d.kisa || d.km + ' km') + '</small></button>' +
          '<div class="durak-ic"><div>' + icerik(d) + '</div></div></li>';
      }).join('') + '</ol></div>';
  };
  KL.gezi = function (kutu, liste, ev) {
    var harita = null, secili = 0, pinler = [], cizgi = null, yer = kutu.querySelector('.gezi'), sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
    var pay = { paddingTopLeft: [70, 90], paddingBottomRight: [70, innerWidth < 700 ? 110 : 70] };
    function goster(oyna) {
      if (!harita) return;
      var d = liste[secili], ayar = Object.assign({ maxZoom: ev ? 13 : 14, duration: 1.1, animate: oyna && !sakin }, pay);
      pinler.forEach(function (p, k) { p.getElement().querySelector('.pin').classList.toggle('on', k === secili); p.setZIndexOffset(k === secili ? 500 : 0); });
      if (!ev) return oyna ? harita.flyTo(d.konum, 14, ayar) : harita.fitBounds(liste.map(function (x) { return x.konum; }), ayar);
      if (cizgi) cizgi.remove();
      cizgi = L.polyline([ev.konum, d.konum], { color: '#00708F', weight: 4, dashArray: '1 10', lineCap: 'round' }).addTo(harita);
      harita.flyToBounds([ev.konum, d.konum], ayar);
    }
    function sec(k) {
      secili = k;
      kutu.querySelectorAll('.durak').forEach(function (x, n) { x.classList.toggle('acik', n === k); x.querySelector('button').setAttribute('aria-expanded', n === k); });
      goster(true);
    }
    kutu.querySelector('.duraklar').addEventListener('click', function (e) { var b = e.target.closest('[data-durak]'); if (b) sec(+b.getAttribute('data-durak')); });
    function kur() {
      harita = L.map(yer, { scrollWheelZoom: false, zoomSnap: .25, zoomControl: false }).setView(liste[0].konum, 10);
      L.control.zoom({ position: 'topright', zoomInTitle: 'Yakınlaştır', zoomOutTitle: 'Uzaklaştır' }).addTo(harita);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 17, attribution: '© OpenStreetMap' }).addTo(harita);
      if (ev) L.marker(ev.konum, { interactive: false, keyboard: false, zIndexOffset: 800, icon: L.divIcon({ className: '', iconSize: [0, 0], html: '<span class="ev-pin"><img src="medya/amblem.webp" alt="">' + ev.ad + '</span>' }) }).addTo(harita);
      pinler = liste.map(function (d, k) {
        return L.marker(d.konum, { title: d.ad, alt: d.ad, icon: L.divIcon({ className: '', iconSize: [0, 0], html: '<span class="pin no">' + (k + 1) + '</span>' }) }).addTo(harita).on('click', function () { sec(k); });
      });
      goster(false);
    }
    /* ekrana yaklaşınca yüklenir */
    var goz = new IntersectionObserver(function (g) { if (g[0].isIntersecting) { goz.disconnect(); KL.leaflet(kur); } }, { rootMargin: '600px' });
    goz.observe(yer);
  };

  /* Üst menü: aşağı inerken gizlenir, yukarı çıkmaya başlayınca gelir */
  (function () {
    var H = document.documentElement, son = Math.max(0, window.scrollY), yol = 0, bekliyor = false;
    function ust() { return document.querySelector('.ust, .ust-ana'); }
    function goster(v) {
      var u = ust(); H.classList.toggle('ust-gizli', !v);
      H.style.setProperty('--ust', v && u ? u.offsetHeight + 'px' : '0px');   /* diğer yapışkan parçalar menünün altında dursun */
    }
    function bak() {
      bekliyor = false;
      var y = Math.max(0, window.scrollY), d = y - son, u = ust(); son = y;
      H.classList.toggle('ust-tepe', y < 8);
      if (y < 120) { yol = 0; return goster(true); }
      if (!d) return;
      yol = (d > 0) === (yol > 0) ? yol + d : d;
      if (yol < -6) goster(true);
      else if (yol > 10 && !(u && (u.querySelector('.acik') || u.querySelector(':focus-visible')))) goster(false);
    }
    H.classList.toggle('ust-tepe', son < 8);
    window.addEventListener('scroll', function () { if (!bekliyor) { bekliyor = true; requestAnimationFrame(bak); } }, { passive: true });
    document.addEventListener('focusin', function (e) { if (e.target.closest && e.target.closest('.ust, .ust-ana') && e.target.matches(':focus-visible')) goster(true); });
  })();

  /* Sayfa açılınca: üst/alt bölümü koy, menüyü ve bilgi kutusunu bağla */
  document.addEventListener('DOMContentLoaded', function () {
    var u = document.getElementById('ust'), a = document.getElementById('alt');
    if (u) u.outerHTML = KL.ust(document.body.getAttribute('data-sayfa'));
    if (a) a.outerHTML = KL.alt();
    /* ana sayfa: yer React tarafından kuruluyor, yerleşince doldur */
    if (!a) (function bekle(n) {
      var y = document.querySelector('.alt-yeri');
      if (y && Object.keys(y).some(function (k) { return k.indexOf('__react') === 0; })) y.innerHTML = KL.alt(true);
      else if (n) setTimeout(bekle, 50, n - 1);
    })(200);
    var d = document.querySelector('.menu-dugme'), m = document.getElementById('ana-menu');
    if (d && m) d.addEventListener('click', function () { var acik = m.classList.toggle('acik'); d.setAttribute('aria-expanded', acik); });

    /* Sağ altta hep duran WhatsApp düğmesi (stili kabuk.css içinde) */
    var wa = document.createElement('a');
    wa.className = 'wa-sabit'; wa.href = '#whatsapp'; wa.setAttribute('aria-label', 'WhatsApp’tan yazın'); wa.title = 'WhatsApp’tan yazın';
    wa.innerHTML = '<svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
    document.body.appendChild(wa);

    var kutu = document.getElementById('bilgi');
    if (!kutu) { kutu = document.createElement('div'); kutu.id = 'bilgi'; kutu.setAttribute('role', 'status'); document.body.appendChild(kutu); }
    var sure, yazi = { '#yakinda': 'Bu sayfa tasarım aşamasında.', '#sosyal': 'Sosyal medya hesapları eklenecek.', '#whatsapp': 'WhatsApp numarası eklenince buradan yazılabilecek.', '#dil-en': 'İngilizce sürüm hazırlanıyor.', '#dil-ru': 'Rusça sürüm hazırlanıyor.', '#dil-tr': 'Şu an Türkçe sürümdesiniz.' };
    KL.bilgi = function (mesaj) { kutu.textContent = mesaj; kutu.classList.add('acik'); clearTimeout(sure); sure = setTimeout(function () { kutu.classList.remove('acik'); }, 2800); };
    document.addEventListener('click', function (e) {
      var l = e.target.closest && e.target.closest('a'), h = l && l.getAttribute('href');
      if (h && yazi[h]) { e.preventDefault(); KL.bilgi(yazi[h]); }
    });
  });
})();
