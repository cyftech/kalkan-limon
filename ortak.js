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
    { id: 'dalaman-kalkan-ulasim', baslik: 'Dalaman Havalimanı’ndan Kalkan’a nasıl gidilir?', bolge: 'Kalkan', tur: 'Ulaşım', sure: '4 dk', foto: 'medya/villa-zeytin-2.webp', ozet: 'Transfer, otobüs ve araç kiralama seçenekleri, yol süresi.' },
    { id: 'fethiye-cocuklu-tatil', baslik: 'Fethiye’de çocuklu tatil rehberi', bolge: 'Fethiye', tur: 'Ailece', sure: '6 dk', foto: 'medya/bolge-fethiye.webp', ozet: 'Sığ plajlar, çocuklarla yapılabilecek tekne turları ve gezilecek yerler.' },
    { id: 'muhafazakar-villa', baslik: 'Muhafazakâr villa nedir, nelere dikkat edilmeli?', bolge: 'Tüm bölgeler', tur: 'Villa seçimi', sure: '5 dk', foto: 'medya/villa-sedir-1.webp', ozet: 'Korunaklı havuz, dışarıdan görünmeme ve villa seçerken sorulacak sorular.' },
    { id: 'marmaris-tekne-turu', baslik: 'Marmaris tekne turları: hangisi kime uygun?', bolge: 'Marmaris', tur: 'Turlar', sure: '6 dk', foto: 'medya/bolge-marmaris.webp', ozet: 'Günübirlik koy turları, özel tekne kiralama ve fiyat aralıkları.' }
  ];

  /* Üst menü ve alt bölüm */
  var dilYazi = { tr: 'Türkçe', en: 'English', ru: 'Русский' };
  KL.ust = function (aktif) {
    var m = [['villalar.html', 'Villalar', 'villalar'], ['bolge.html?b=kalkan', 'Bölgeler', 'bolge'], ['rehber.html', 'Rehber', 'rehber'], ['iletisim.html', 'İletişim', 'iletisim']];
    return '<header class="ust"><div class="ust-ic">' +
      '<a href="./" class="logo"><img src="medya/amblem.webp" alt=""><span><b>KALKAN LİMON</b><span>Turizm &amp; Seyahat</span></span></a>' +
      '<button type="button" class="menu-dugme" aria-expanded="false" aria-controls="ana-menu">Menü</button>' +
      '<nav class="menu" id="ana-menu" aria-label="Ana menü">' +
      m.map(function (x) { return '<a href="' + x[0] + '"' + (x[2] === aktif ? ' aria-current="page"' : '') + '>' + x[1] + '</a>'; }).join('') +
      '<span class="dil" role="group" aria-label="Dil">' + ['tr', 'en', 'ru'].map(function (d) { return '<a href="#dil-' + d + '" lang="' + d + '" aria-label="' + dilYazi[d] + '"' + (d === 'tr' ? ' aria-current="true"' : '') + '>' + d.toUpperCase() + '</a>'; }).join('') + '</span>' +
      '</nav></div></header>';
  };
  KL.alt = function (kiyisiz) {   /* ana sayfanın kendi kumsalı var, orada kıyı çizilmez */
    function sutun(ad, l) { return '<div class="alt-sutun"><b>' + ad + '</b>' + l.map(function (x) { return '<a href="' + x[0] + '">' + x[1] + '</a>'; }).join('') + '</div>'; }
    function oz(o, ad) { return ['villalar.html?ozellik=' + encodeURIComponent(o), ad]; }
    return (kiyisiz ? '' : '<div class="kiyi" aria-hidden="true"></div>') + '<footer class="alt"><div class="alt-ic">' +
      '<div class="kartpostal"><div class="kp-sol"><strong>Kalkan’dan selamlar</strong><p>Havuz hazır, deniz yakın. Tarihinizi yazın, size uygun villalar önerilsin.</p><a href="./#talep">Talep oluştur</a></div>' +
      '<div class="kp-sag"><div class="kp-pul" aria-hidden="true"><img src="medya/amblem.webp" alt=""><span class="kp-damga">KALKAN</span></div>' +
      '<dl><div><dt>Telefon</dt><dd>Eklenecek</dd></div><div><dt>E-posta</dt><dd>Eklenecek</dd></div><div><dt>Ofis</dt><dd>Kalkan, Kaş / Antalya</dd></div></dl></div></div>' +
      '<div class="alt-sutunlar">' +
      sutun('Bölgeler', KL.bolgeler.map(function (b) { return ['bolge.html?b=' + b.id, b.ad + ' villaları']; }).concat([['villalar.html', 'Tüm villalar']])) +
      sutun('Tatilinize göre', [oz('Balayı', 'Balayı villaları'), oz('Muhafazakar', 'Muhafazakar villalar'), oz('Isıtmalı havuzlu', 'Isıtmalı havuzlu'), oz('Kalabalık aileler', 'Kalabalık aileler'), oz('Denize yakın', 'Denize yakın')]) +
      sutun('Rehber', [['rehber-yazi.html', 'Kalkan’da gezilecek yerler'], ['rehber.html', 'Koylar ve plajlar'], ['rehber.html', 'Ulaşım'], ['rehber.html', 'Tüm yazılar']]) +
      sutun('Kurumsal', [['./#hakkimizda', 'Hakkımızda'], ['./#sss', 'Sık sorulan sorular'], ['iletisim.html', 'İletişim'], ['#yakinda', 'İptal ve iade'], ['#yakinda', 'Satış sözleşmesi']]) +
      '</div></div>' +
      '<div class="alt-son"><div><a class="alt-logo" href="./"><img src="medya/amblem.webp" alt=""><span><strong>KALKAN LİMON</strong>Turizm &amp; Seyahat</span></a>' +
      '<p>© ' + new Date().getFullYear() + ' Kalkan Limon Turizm &amp; Seyahat<br>TÜRSAB belge no ve turizm amaçlı kiralama izinleri eklenecek.</p>' +
      '<nav aria-label="Sosyal medya ve yasal"><a href="#sosyal">Instagram</a><a href="#sosyal">Facebook</a><a href="#yakinda">Gizlilik ve KVKK</a></nav></div></div></footer>';
  };

  KL.kart = function (v, ay) {
    var f = ay == null ? v.fiyat : KL.ayFiyat(v, ay);
    return '<a class="vkart" href="villa.html?v=' + v.id + '"><div class="foto"><img src="' + v.foto[0] + '" alt="' + v.ad + '" loading="lazy"></div>' +
      '<div><h3>' + v.ad + '</h3><div class="yer">' + v.bolge + ' · ' + v.oda + ' yatak odası · ' + v.kisi + ' kişi</div><div class="oz">' + v.oz.map(function (o) { return '<span>' + o + '</span>'; }).join('') + '</div>' +
      '<div class="fiyat">' + KL.tl(f) + ' ₺ <small>' + (ay == null ? 'gecelik başlangıç' : 'gecelik, ' + KL.aylar[ay].toLowerCase()) + '</small></div></div></a>';
  };

  KL.param = function (ad) { return new URLSearchParams(location.search).get(ad); };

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
