// Kor Burger: restoranın sitesi ve masadaki karekodla açılan menü. Adreste ?table=8 varsa sayfa masadaki misafire göre açılır
// (masa numarası, Wi-Fi şifresi, menü dili); yoksa genel sitedir ve masadan söz etmez. Misafir kategorilere, içindekilere, alerjenlere ve besin değerlerine bakar;
// işletme panelden fiyatı, tükeneni ve tarifi değiştirir. Kalori ve alerjenler elle yazılmaz, tarifteki gramlardan hesaplanır.

// Alerjenler: [kod, tr, en, simge]. Menüde olmayanlar listeye girmez.
const ALERJEN = [
  ['g', 'Gluten', 'Gluten', 'M12 21V9M12 9c-2-1.200-3-3.400-3-6 2 1 3 3.400 3 6zM12 9c2-1.200 3-3.400 3-6-2 1-3 3.400-3 6zM12 14c-3 0-4.500-2-4.500-4.500 3 0 4.500 2 4.500 4.500zM12 14c3 0 4.500-2 4.500-4.500-3 0-4.500 2-4.500 4.500zM12 19c-3 0-4.500-2-4.500-4.500 3 0 4.500 2 4.500 4.500zM12 19c3 0 4.500-2 4.500-4.500-3 0-4.500 2-4.500 4.500z'],
  ['s', 'Süt', 'Milk', 'M9.500 3h5v3.500L16.500 10v9.500a1.500 1.500 0 0 1-1.500 1.500H9a1.500 1.500 0 0 1-1.500-1.500V10l2-3.500zM7.500 13.500h9'],
  ['y', 'Yumurta', 'Egg', 'M12 3.500c3.400 0 6 5.300 6 9.500a6 6 0 0 1-12 0c0-4.200 2.600-9.500 6-9.500z'],
  ['u', 'Susam', 'Sesame', 'M7.500 5.500c2 1.700 2 4.300 0 6-2-1.700-2-4.300 0-6zM16.500 5.500c2 1.700 2 4.300 0 6-2-1.700-2-4.300 0-6zM12 12.500c2 1.700 2 4.300 0 6-2-1.700-2-4.300 0-6z'],
  ['h', 'Hardal', 'Mustard', 'M9 3.500h6v3H9zM8 6.500h8V19a1.500 1.500 0 0 1-1.500 1.500h-5A1.500 1.500 0 0 1 8 19zM8 11h8M8 16h8'],
  ['o', 'Soya', 'Soy', 'M5 19c-1-7 6-15 14-14 1 7-6 15-14 14zM9.200 16.200a1.400 1.400 0 1 0 0-2.800 1.400 1.400 0 0 0 0 2.800zM12.200 13a1.400 1.400 0 1 0 0-2.800 1.400 1.400 0 0 0 0 2.800zM15.400 9.900a1.400 1.400 0 1 0 0-2.800 1.400 1.400 0 0 0 0 2.800z'],
  ['f', 'Kuruyemiş', 'Nuts', 'M5.500 10.500c0-3.300 2.900-5 6.500-5s6.500 1.700 6.500 5zM6.800 10.500c0 4.800 2.700 8.500 5.200 10 2.500-1.500 5.200-5.200 5.200-10M12 5.500V3'],
  ['b', 'Balık', 'Fish', 'M3 12c3.500-5.500 9.500-6 13.500-1.500L21 7v10l-4.500-3.500C12.500 18 6.500 17.500 3 12zM7.800 11.300h.1']
];
const alerjenAdi = k => { const a = ALERJEN.find(x => x[0] === k); return L(a[1], a[2]); };
const cizim = d => `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const KARE = 'M4 4h6.500v6.500H4zM13.500 4H20v6.500h-6.500zM4 13.500h6.500V20H4zM13.500 13.500H20V20h-6.500z', SUZ = 'M4 7h9M17 7h3M4 17h3M11 17h9M15 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM9 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z';
const ACI = 'M15.500 4c-.3 1.300-1 2-2 2.500M13.500 6.500c2.500-.7 4.500.8 4.500 3.500 0 5.500-5 10-12.500 10.500 4-2 5.500-4.800 5.500-8.500 0-2.700.7-4.900 2.500-5.500z', YAPRAK = 'M5 19c-1-8 4.500-14 14.500-14C19.500 15 13.500 20 5 19zM5 19c2.500-4.500 5.500-7.500 9.500-9.500';

// Malzemeler: [tr, en, 100 gramındaki [protein, yağ, doymuş yağ, karbonhidrat, şeker, lif, tuz], alerjenler, pişince kalan ağırlık oranı]
// Yıldız içindeki kelimeler alerjendir, menüde koyu yazılır.
const MALZEME = {
  kofte: ['dana köfte (döş, kaburga, tuz)', 'beef patty (brisket, rib, salt)', [17, 14, 5.6, .3, 0, 0, .9], '', .74],
  harc: ['dana köfte (dana kıyma, soğan, *buğday* ekmeği, kimyon, tuz)', 'beef köfte (minced beef, onion, *wheat* bread, cumin, salt)', [16, 14, 5.6, 5, .8, .5, 1.2], 'g', .76],
  antrikot: ['dana antrikot', 'beef rib steak', [19.5, 16, 7, 0, 0, 0, .8], '', .76],
  kanat: ['tavuk kanat', 'chicken wings', [24, 17, 4.8, 0, 0, 0, 1], ''],
  gogus: ['ızgara tavuk göğsü', 'grilled chicken breast', [30, 3.6, 1, 0, 0, 0, .8], ''],
  citir: ['çıtır tavuk but (tavuk, *buğday* unu, ayran (*süt*), ayçiçek yağı)', 'crispy chicken thigh (chicken, *wheat* flour, ayran (*milk*), sunflower oil)', [18, 15, 3, 14, .5, .7, 1.3], 'gs'],
  brios: ['briyoş ekmeği (*buğday* unu, *süt*, *yumurta*, tereyağı, maya)', 'brioche bun (*wheat* flour, *milk*, *egg*, butter, yeast)', [9, 9.5, 4.8, 50, 9, 2.3, 1.1], 'gsy'],
  susamli: ['susamlı ekmek (*buğday* unu, *süt*, *susam*, maya)', 'sesame bun (*wheat* flour, *milk*, *sesame*, yeast)', [9, 6, 1.5, 49, 6, 2.8, 1.1], 'gsu'],
  cekirdekli: ['çekirdekli ekmek (*buğday* unu, *susam*, keten tohumu, maya)', 'seeded bun (*wheat* flour, *sesame*, linseed, yeast)', [10, 7, 1, 46, 5, 4.5, 1.1], 'gu'],
  lavas: ['lavaş (*buğday* unu, su, tuz)', 'flatbread (*wheat* flour, water, salt)', [8, 1.5, .3, 54, 1.5, 2.5, 1], 'g'],
  cheddar: ['cheddar (*süt*)', 'cheddar (*milk*)', [24.5, 33, 20, 1.3, .5, 0, 1.8], 's'],
  kasar: ['kaşar (*süt*)', 'kashar cheese (*milk*)', [25, 28, 18, 1.5, .5, 0, 1.7], 's'],
  parmesan: ['parmesan (*süt*)', 'parmesan (*milk*)', [33, 28, 18, 1, .5, 0, 1.6], 's'],
  cheddarsos: ['cheddar sosu (*süt*, cheddar, un (*buğday*))', 'cheddar sauce (*milk*, cheddar, flour (*wheat*))', [9, 19, 11, 7, 3, .2, 1.9], 'sg'],
  korsos: ['Kor sosu (domates, *yumurta*, *hardal*, turşu, kırmızı biber)', 'Kor sauce (tomato, *egg*, *mustard*, pickles, paprika)', [1, 30, 3.2, 11, 8, .6, 1.7], 'yh'],
  mayonez: ['mayonez (ayçiçek yağı, *yumurta*, *hardal*)', 'mayonnaise (sunflower oil, *egg*, *mustard*)', [1, 72, 6, 2, 1.5, 0, 1.2], 'yh'],
  sarimsakli: ['sarımsaklı mayonez (ayçiçek yağı, *yumurta*, *hardal*, sarımsak)', 'garlic mayonnaise (sunflower oil, *egg*, *mustard*, garlic)', [1.2, 60, 5, 3.5, 2, .2, 1.2], 'yh'],
  acisos: ['közlenmiş Maraş biberi sosu', 'roasted Maraş pepper sauce', [1.6, 9, 1.2, 10, 7, 2.6, 2.2], ''],
  barbeku: ['barbekü sosu (domates, pekmez, *soya*, *hardal*)', 'barbecue sauce (tomato, molasses, *soy*, *mustard*)', [.8, .4, .1, 34, 29, .9, 1.9], 'oh'],
  mantar: ['kremalı mantar (mantar, krema (*süt*), soğan)', 'creamed mushrooms (mushroom, cream (*milk*), onion)', [2.8, 15, 8.5, 5, 2.5, .8, .9], 's'],
  yogurt: ['sarımsaklı yoğurt (*süt*)', 'garlic yoghurt (*milk*)', [4, 5, 3, 5, 4.5, .2, .6], 's'],
  domatessos: ['domates sosu', 'tomato sauce', [1.3, .3, 0, 6, 4.2, 1.4, 1], ''],
  sezarsos: ['Sezar sosu (*yumurta*, ançüez (*balık*), *süt*, *hardal*)', 'Caesar dressing (*egg*, anchovy (*fish*), *milk*, *mustard*)', [2.5, 46, 6, 4, 2, .2, 1.6], 'ybsh'],
  ketcap: ['ketçap', 'ketchup', [1.2, .1, 0, 24, 22, .8, 1.8], ''],
  domates: ['domates', 'tomato', [.9, .2, 0, 2.7, 2.6, 1.2, .01], ''],
  marul: ['marul', 'lettuce', [1.2, .2, 0, 1.6, 1.2, 1.3, .02], ''],
  ispanak: ['taze ıspanak', 'baby spinach', [2.6, .4, .1, 1, .4, 2.2, .2], ''],
  kirmizisogan: ['kırmızı soğan', 'red onion', [1.1, .1, 0, 7.5, 4.5, 1.7, .01], ''],
  karamelize: ['karamelize soğan (soğan, tereyağı (*süt*))', 'caramelised onion (onion, butter (*milk*))', [1.5, 5, 2.8, 14, 10, 1.9, .3], 's'],
  tursu: ['salatalık turşusu', 'pickled cucumber', [.5, .2, 0, 1.6, 1.1, 1, 2], ''],
  salatalik: ['salatalık', 'cucumber', [.7, .1, 0, 2.2, 1.7, .7, .01], ''],
  yesilbiber: ['yeşil biber', 'green pepper', [1, .2, 0, 3, 2.5, 1.8, .01], ''],
  maydanoz: ['maydanoz', 'parsley', [3, .8, .1, 6, .9, 3.3, .1], ''],
  nar: ['nar', 'pomegranate', [1.7, 1.2, .1, 14, 13.7, 4, .01], ''],
  nareksi: ['nar ekşisi', 'pomegranate molasses', [.3, 0, 0, 60, 52, 0, .1], ''],
  zeytinyagi: ['zeytinyağı', 'olive oil', [0, 100, 14, 0, 0, 0, 0], ''],
  haslanmis: ['haşlanmış *yumurta*', 'boiled *egg*', [12.6, 10.6, 3.3, .7, .6, 0, .35], 'y'],
  kruton: ['kruton (*buğday*)', 'croutons (*wheat*)', [12, 12, 2, 62, 4, 3.5, 1.5], 'g'],
  zeytin: ['siyah zeytin', 'black olives', [.9, 11, 1.5, 1, .1, 3, 2], ''],
  jalapeno: ['jalapeno biberi', 'jalapeños', [.9, .4, 0, 3.5, 3, 2.6, 2.5], ''],
  misir: ['mısır cipsi (mısır, ayçiçek yağı, tuz)', 'corn chips (corn, sunflower oil, salt)', [7, 23, 2.5, 60, 1.3, 5, 1], ''],
  firinpatates: ['fırın patates', 'roast potatoes', [2.2, 3, .4, 20, 1, 2.2, .4], ''],
  sebze: ['buharda karnabahar, havuç ve taze fasulye', 'steamed cauliflower, carrot and green beans', [2, .3, 0, 5, 2.5, 2.8, .1], ''],
  kozleme: ['közlenmiş domates ve biber', 'charred tomato and pepper', [1.2, .4, .1, 5, 3.5, 1.8, .1], ''],
  sumakli: ['sumaklı soğan', 'onion with sumac', [1.1, .2, 0, 8, 4.5, 1.9, .3], ''],
  patates: ['patates (ayçiçek yağı, tuz)', 'potatoes (sunflower oil, salt)', [3.4, 13, 1.6, 35, .4, 3.6, .8], ''],
  tatlipatates: ['tatlı patates (ayçiçek yağı, tuz)', 'sweet potatoes (sunflower oil, salt)', [2, 12, 1.3, 33, 9, 4, .7], ''],
  halka: ['soğan halkası (soğan, *buğday* unu, ayçiçek yağı)', 'onion rings (onion, *wheat* flour, sunflower oil)', [4.5, 16, 2, 34, 5, 2.2, 1.1], 'g'],
  cubuk: ['peynir çubuğu (peynir (*süt*), *buğday* unu, *yumurta*, ayçiçek yağı)', 'cheese sticks (cheese (*milk*), *wheat* flour, *egg*, sunflower oil)', [16, 17, 8.5, 22, 1.5, 1.2, 1.5], 'gsy'],
  kadayif: ['tel kadayıf (*buğday* unu)', 'shredded pastry (*wheat* flour)', [9, 1.5, .2, 62, 1, 2.6, .6], 'g'],
  tuzsuz: ['tuzsuz peynir (*süt*)', 'unsalted cheese (*milk*)', [20, 22, 14, 2, 1, 0, .3], 's'],
  tereyagi: ['tereyağı (*süt*)', 'butter (*milk*)', [.6, 82, 52, .7, .6, 0, .02], 's'],
  serbet: ['şerbet (şeker, su, limon)', 'syrup (sugar, water, lemon)', [0, 0, 0, 62, 62, 0, 0], ''],
  fistik: ['*Antep fıstığı*', '*pistachios*', [20, 45, 5.5, 17, 8, 10, 0], 'f'],
  sut: ['*süt*', '*milk*', [3.2, 3.3, 2.1, 4.8, 4.8, 0, .1], 's'],
  krema: ['krema (*süt*)', 'cream (*milk*)', [2.2, 35, 22, 3, 3, 0, .07], 's'],
  pirinc: ['pirinç', 'rice', [7, .6, .1, 79, 0, 1.2, 0], ''],
  seker: ['şeker', 'sugar', [0, 0, 0, 100, 100, 0, 0], ''],
  bitter: ['bitter çikolata (*soya*)', 'dark chocolate (*soy*)', [5, 34, 20, 52, 46, 8, 0], 'o'],
  un: ['*buğday* unu', '*wheat* flour', [10, 1, .2, 74, .6, 2.7, 0], 'g'],
  yumurta: ['*yumurta*', '*egg*', [12.6, 9.5, 3.1, .7, .6, 0, .35], 'y'],
  vanilyali: ['vanilyalı dondurma (*süt*)', 'vanilla ice cream (*milk*)', [3.6, 11, 6.8, 23, 21, .3, .2], 's'],
  cikolatali: ['çikolatalı dondurma (*süt*)', 'chocolate ice cream (*milk*)', [3.8, 11, 6.8, 28, 25, 1.2, .2], 's'],
  krempeynir: ['krem peynir (*süt*)', 'cream cheese (*milk*)', [6, 24, 15, 4, 4, 0, .7], 's'],
  biskuvi: ['bisküvi (*buğday* unu, tereyağı (*süt*))', 'biscuit base (*wheat* flour, butter (*milk*))', [7, 18, 8.5, 66, 22, 2.4, .8], 'gs'],
  karamel: ['karamel (şeker, krema (*süt*))', 'caramel (sugar, cream (*milk*))', [1.5, 10, 6.5, 66, 58, 0, .5], 's'],
  findik: ['*fındık*', '*hazelnuts*', [15, 61, 4.5, 7, 4.3, 9.7, 0], 'f'],
  cilek: ['çilek', 'strawberries', [.7, .3, 0, 5.7, 4.9, 2, 0], ''],
  limon: ['limon suyu', 'lemon juice', [.4, .2, 0, 3, 2.5, .3, 0], ''],
  nane: ['nane', 'mint', [3.3, .7, .2, 8, 0, 6.8, .1], ''],
  su: ['su ve buz', 'water and ice', [0, 0, 0, 0, 0, 0, 0], ''],
  ayran: ['yoğurt (*süt*), su, tuz', 'yoghurt (*milk*), water, salt', [1.9, 1.6, 1, 2.6, 2.6, 0, .5], 's'],
  kola: ['kola (su, şeker, kafein)', 'cola (water, sugar, caffeine)', [0, 0, 0, 10.6, 10.6, 0, 0], ''],
  soda: ['doğal maden suyu', 'natural sparkling water', [0, 0, 0, 0, 0, 0, .1], ''],
  cay: ['demleme siyah çay', 'brewed black tea', [0, 0, 0, .2, 0, 0, 0], ''],
  kahve: ['Türk kahvesi, su', 'Turkish coffee, water', [.3, .3, .1, .8, 0, .1, 0], '']
};

// Kategorilerin sayfadaki bölüm adları: restaurant.html#desserts
const BOLUM = { burger: 'burgers', izgara: 'grill', baslangic: 'starters', salata: 'salads', yan: 'sides', tatli: 'desserts', icecek: 'drinks' };
const KATEGORI = [
  ['burger', 'Burgerler', 'Burgers', 'Köfteler 150 gram, kömürde pişiyor. Kıyma olduğu için içini pembe bırakmıyoruz.', 'Patties are 150 g, cooked over charcoal. It’s minced beef, so we don’t leave it pink inside.', 'duman'],
  ['izgara', 'Izgara', 'From the grill', 'Sipariş gelince ateşe koyuyoruz, 20 dakikayı bulabiliyor.', 'It goes on the fire when you order, so allow 20 minutes.', 'antrikot'],
  ['baslangic', 'Başlangıçlar', 'Starters', 'Masanın ortasına, paylaşmalık.', 'For the middle of the table.', 'nachos'],
  ['salata', 'Salatalar', 'Salads', 'Sosu ayrı isterseniz söyleyin.', 'Tell us if you’d like the dressing on the side.', 'coban'],
  ['yan', 'Yanına', 'Sides', '', '', 'patates'],
  ['tatli', 'Tatlılar', 'Desserts', 'Künefe ve sufle sipariş gelince fırına giriyor, 15 dakika.', 'Künefe and the soufflé go into the oven when you order. Allow 15 minutes.', 'kunefe'],
  ['icecek', 'İçecekler', 'Drinks', 'Sürahide su ücretsiz, isteyin getirelim. Alkollü içki satmıyoruz.', 'A jug of water is free, just ask. We don’t serve alcohol.', 'limonata']
];

// Ürünler. d: kartta yazan kısa içerik, s: ürün açılınca ustanın sözü, al: tarif [malzeme, gram], cik: istenirse konmayanlar
const URUNLER = [
  { id: 'kor', kat: 'burger', buyuk: 1, et: 1, ad: ['Kor Klasik', 'Kor Classic'], p: 420, d: ['150 g dana köfte, cheddar, kendi sosumuz, briyoş ekmeği', '150 g beef patty, cheddar, our own sauce, brioche bun'], s: ['İlk gelene bunu öneriyoruz. Sosu domatesli ve hardallı, acı değil.', 'The one we suggest if it’s your first time. The sauce is tomato and mustard, not hot.'], al: [['kofte', 150], ['brios', 75], ['cheddar', 25], ['korsos', 25]], cik: ['cheddar', 'korsos'] },
  { id: 'klasik', kat: 'burger', et: 1, ad: ['Tam Takım', 'The Works'], p: 440, d: ['Köfte, cheddar, marul, domates, turşu, mayonez, susamlı ekmek', 'Beef, cheddar, lettuce, tomato, pickles, mayo, sesame bun'], s: ['Evde yapılanın kömürde pişeni. Domatesi kışın az koyuyoruz, tadı olmuyor.', 'The one you make at home, but over charcoal. We go easy on the tomato in winter, it doesn’t taste of much.'], al: [['kofte', 150], ['susamli', 80], ['domates', 35], ['marul', 25], ['cheddar', 20], ['mayonez', 20], ['tursu', 15]], cik: ['cheddar', 'mayonez'] },
  { id: 'brios', kat: 'burger', et: 1, ad: ['Çift Cheddar', 'Double Cheddar'], p: 460, d: ['Köfte, iki dilim cheddar, karamelize soğan, susamlı ekmek', 'Beef, two slices of cheddar, caramelised onion, sesame bun'], s: ['Cheddar’ın biri köftenin altında, biri üstünde.', 'One slice under the patty, one on top.'], al: [['kofte', 150], ['susamli', 80], ['cheddar', 40], ['karamelize', 25], ['barbeku', 15]], cik: ['barbeku'] },
  { id: 'uclu', kat: 'burger', et: 1, ad: ['Üç Kat', 'Triple Stack'], p: 620, d: ['Üç köfte, üç dilim cheddar, marul, karamelize soğan, turşu', 'Three patties, three slices of cheddar, lettuce, caramelised onion, pickles'], s: ['İki elle tutun. Bitmezse kalanı paketliyoruz.', 'Use both hands. We’ll box whatever you can’t finish.'], al: [['kofte', 300], ['susamli', 80], ['cheddar', 60], ['karamelize', 30], ['korsos', 25], ['marul', 20], ['tursu', 15]], cik: ['korsos'] },
  { id: 'acili', kat: 'burger', et: 1, aci: 1, ad: ['Acılı Kor', 'Spicy Kor'], p: 480, d: ['Çift köfte, kaşar, közlenmiş Maraş biberi sosu, susamlı ekmek', 'Two patties, kashar cheese, roasted Maraş pepper sauce, sesame bun'], s: ['Gerçekten acı. Yanına ayran iyi gidiyor.', 'It really is hot. Ayran helps.'], al: [['kofte', 180], ['susamli', 80], ['acisos', 45], ['kasar', 30]], cik: ['kasar'] },
  { id: 'duman', kat: 'burger', et: 1, ad: ['Dumanlı Halka', 'Smoky Ring'], p: 520, d: ['Köfte, cheddar sosu, çıtır soğan halkası, barbekü sosu', 'Beef, cheddar sauce, crispy onion ring, barbecue sauce'], s: ['Sosu akıyor, peçeteyi hazır tutun.', 'The sauce runs, so keep a napkin handy.'], al: [['kofte', 150], ['susamli', 80], ['cheddarsos', 45], ['halka', 40], ['barbeku', 20]], cik: ['barbeku'] },
  { id: 'mantar', kat: 'burger', et: 1, ad: ['Mantarlı', 'Mushroom Burger'], p: 510, d: ['Çift köfte, kremalı mantar, cheddar, briyoş ekmeği', 'Two patties, creamed mushrooms, cheddar, brioche bun'], s: ['Mantar her gün gelmiyor. Bittiyse burada “bugün bitti” yazıyor.', 'We don’t get mushrooms every day. If they’ve run out, it says so here.'], al: [['kofte', 180], ['brios', 75], ['mantar', 60], ['cheddar', 20]], cik: [] },
  { id: 'citir', kat: 'burger', et: 1, ad: ['Çıtır Tavuk', 'Crispy Chicken'], p: 380, d: ['Tavuk but, marul, turşu, mayonez, briyoş ekmeği', 'Chicken thigh, lettuce, pickles, mayo, brioche bun'], s: ['But eti bir gece ayranda bekliyor, o yüzden kurumuyor.', 'The thigh sits in ayran overnight, so it doesn’t dry out.'], al: [['citir', 140], ['brios', 75], ['marul', 30], ['tursu', 20], ['mayonez', 20]], cik: ['mayonez'] },
  { id: 'bahce', kat: 'burger', ad: ['Bahçe', 'Garden Burger'], p: 320, d: ['Kalın dilim domates, ıspanak, kırmızı soğan, sarımsaklı mayonez, çekirdekli ekmek', 'Thick-cut tomato, spinach, red onion, garlic mayo, seeded bun'], s: ['İçinde et yok. Ekmeğini de ayrı tavada ısıtıyoruz.', 'No meat in it. We toast the bun in a separate pan, too.'], al: [['cekirdekli', 85], ['domates', 90], ['sarimsakli', 30], ['ispanak', 25], ['kirmizisogan', 20]], cik: ['sarimsakli'] },

  { id: 'antrikot', kat: 'izgara', buyuk: 1, et: 1, ad: ['Antrikot', 'Rib Steak'], p: 920, d: ['250 g dana antrikot, fırın patates, buharda sebze', '250 g beef rib steak, roast potatoes, steamed vegetables'], s: ['Az, orta ya da iyi pişmiş, nasıl severseniz söyleyin. Biz ortayı öneriyoruz.', 'Rare, medium or well done, just tell us. We’d go for medium.'], al: [['antrikot', 250], ['firinpatates', 120], ['sebze', 80]], cik: [] },
  { id: 'kofte', kat: 'izgara', et: 1, ad: ['Izgara Köfte', 'Grilled Köfte'], p: 480, d: ['200 g dana köfte, közlenmiş domates ve biber, lavaş', '200 g beef köfte, charred tomato and pepper, flatbread'], s: ['Cihan’ın babasının tarifi: bayat ekmek, soğan, kimyon.', 'Cihan’s father’s recipe: stale bread, onion, cumin.'], al: [['harc', 200], ['kozleme', 80], ['lavas', 40]], cik: [] },
  { id: 'komur', kat: 'izgara', et: 1, ad: ['Kömürde Kanat', 'Charcoal Wings'], p: 420, d: ['10 parça tavuk kanat, lavaş, sumaklı soğan', '10 chicken wings, flatbread, onion with sumac'], s: ['Elle yeniyor, ıslak mendili biz getiriyoruz.', 'Eat them with your hands. We’ll bring the wipes.'], al: [['kanat', 230], ['lavas', 60], ['sumakli', 40]], cik: ['lavas'] },

  { id: 'nachos', kat: 'baslangic', buyuk: 1, aci: 1, ad: ['Fırında Nachos', 'Baked Nachos'], p: 340, d: ['Mısır cipsi, cheddar sosu, kaşar, siyah zeytin, domates, jalapeno', 'Corn chips, cheddar sauce, kashar cheese, black olives, tomato, jalapeños'], s: ['İki üç kişi paylaşıyor. Jalapeno’yu ayrı isteyebilirsiniz.', 'Enough for two or three. We can bring the jalapeños on the side.'], al: [['misir', 90], ['cheddarsos', 60], ['domates', 50], ['domatessos', 40], ['yogurt', 30], ['kasar', 30], ['zeytin', 20], ['jalapeno', 15]], cik: ['jalapeno'] },
  { id: 'kanat', kat: 'baslangic', et: 1, aci: 1, ad: ['Acılı Kanat', 'Hot Wings'], p: 290, d: ['6 parça tavuk kanat, Maraş biberi sosu, sarımsaklı yoğurt', '6 chicken wings, Maraş pepper sauce, garlic yoghurt'], s: ['Acısı ağza birazdan geliyor. Yoğurt onun için.', 'The heat arrives a moment later. That’s what the yoghurt is for.'], al: [['kanat', 150], ['yogurt', 40], ['acisos', 30]], cik: ['yogurt'] },
  { id: 'peynir', kat: 'baslangic', ad: ['Peynir Çubukları', 'Cheese Sticks'], p: 260, d: ['6 parça, çıtır kaplama, domates sosu', '6 pieces, crispy coating, tomato sauce'], s: ['Sıcakken yiyin, içi çabuk donuyor.', 'Eat them hot, the cheese sets quickly.'], al: [['cubuk', 150], ['domatessos', 40]], cik: [] },

  { id: 'sezar', kat: 'salata', et: 1, ad: ['Tavuklu Sezar', 'Chicken Caesar'], p: 360, d: ['Izgara tavuk göğsü, göbek marul, yumurta, parmesan, kruton, Sezar sosu', 'Grilled chicken breast, lettuce, egg, parmesan, croutons, Caesar dressing'], s: ['Sosunda ançüez var. Balık yemiyorsanız söyleyin, zeytinyağı ve limonla yapalım.', 'There’s anchovy in the dressing. If you don’t eat fish, tell us and we’ll use olive oil and lemon.'], al: [['marul', 120], ['gogus', 100], ['haslanmis', 50], ['sezarsos', 35], ['kruton', 20], ['parmesan', 12]], cik: ['haslanmis', 'sezarsos', 'kruton', 'parmesan'] },
  { id: 'coban', kat: 'salata', ad: ['Nar Ekşili Çoban Salata', 'Shepherd’s Salad with Pomegranate'], p: 220, d: ['Domates, salatalık, kırmızı soğan, yeşil biber, nar, maydanoz', 'Tomato, cucumber, red onion, green pepper, pomegranate, parsley'], s: ['Her şeyini siz söyleyince doğruyoruz.', 'We chop everything once you order.'], al: [['domates', 110], ['salatalik', 80], ['kirmizisogan', 25], ['yesilbiber', 20], ['nar', 20], ['nareksi', 10], ['zeytinyagi', 10], ['maydanoz', 5]], cik: [] },

  { id: 'patates', kat: 'yan', buyuk: 1, ad: ['Ev Yapımı Patates', 'Homemade Fries'], p: 150, d: ['Patates, tuz. Yanında ketçap ve mayonez', 'Potatoes, salt. Ketchup and mayo on the side'], s: ['Kabuğuyla kesip iki kere kızartıyoruz.', 'Cut with the skin on and fried twice.'], al: [['patates', 180], ['ketcap', 20], ['mayonez', 15]], cik: ['mayonez'] },
  { id: 'tatli', kat: 'yan', ad: ['Tatlı Patates', 'Sweet Potato Fries'], p: 190, d: ['Tatlı patates, tuz', 'Sweet potatoes, salt'], s: ['Çıtırlığı kısa sürüyor, gelir gelmez başlayın.', 'They don’t stay crisp for long, so start right away.'], al: [['tatlipatates', 160]], cik: [] },
  { id: 'sogan', kat: 'yan', ad: ['Soğan Halkası', 'Onion Rings'], p: 170, d: ['8 parça, yanında sarımsaklı mayonez', '8 pieces with garlic mayo'], s: ['Soğanı kalın kesiyoruz, içi yumuşak kalıyor.', 'We cut the onion thick so it stays soft inside.'], al: [['halka', 130], ['sarimsakli', 25]], cik: ['sarimsakli'] },

  { id: 'kunefe', kat: 'tatli', ad: ['Künefe', 'Künefe'], p: 260, d: ['Tel kadayıf, tuzsuz peynir, tereyağı, şerbet, Antep fıstığı', 'Shredded pastry, unsalted cheese, butter, syrup, pistachios'], s: ['İki kişiye yetiyor.', 'Enough for two.'], al: [['tuzsuz', 60], ['kadayif', 55], ['serbet', 55], ['tereyagi', 20], ['fistik', 6]], cik: ['fistik'] },
  { id: 'sutlac', kat: 'tatli', ad: ['Fırın Sütlaç', 'Baked Rice Pudding'], p: 160, d: ['Süt, pirinç, şeker, krema', 'Milk, rice, sugar, cream'], s: ['Sabah yapıyoruz, soğuk geliyor. Akşama kalmadığı oluyor.', 'Made in the morning and served cold. Some evenings there’s none left.'], al: [['sut', 200], ['seker', 25], ['pirinc', 18], ['krema', 15]], cik: [] },
  { id: 'sufle', kat: 'tatli', ad: ['Çikolatalı Sufle', 'Chocolate Soufflé'], p: 240, d: ['Bitter çikolata, tereyağı, yumurta, un, vanilyalı dondurma', 'Dark chocolate, butter, egg, flour, vanilla ice cream'], s: ['İçi akışkan. Yemeğin ortasında söylerseniz beklemezsiniz.', 'Runny in the middle. Order it halfway through your meal and you won’t have to wait.'], al: [['vanilyali', 60], ['bitter', 40], ['yumurta', 40], ['tereyagi', 25], ['seker', 20], ['un', 10]], cik: ['vanilyali'] },
  { id: 'cheesecake', kat: 'tatli', ad: ['Karamelli Cheesecake', 'Caramel Cheesecake'], p: 230, d: ['Krem peynir, bisküvi, karamel, Antep fıstığı', 'Cream cheese, biscuit base, caramel, pistachios'], s: ['Ece haftada üç gün yapıyor. En iyisi ertesi günkü.', 'Ece bakes it three times a week. It’s best the day after.'], al: [['krempeynir', 80], ['karamel', 25], ['biskuvi', 25], ['seker', 15], ['yumurta', 15], ['fistik', 3]], cik: ['fistik'] },

  { id: 'limonata', kat: 'icecek', ad: ['Naneli Limonata', 'Mint Lemonade'], p: 120, d: ['Limon, şeker, nane, 400 ml', 'Lemon, sugar, mint, 400 ml'], s: ['Her sabah sıkıyoruz, şekeri az.', 'Squeezed every morning, not too sweet.'], al: [['su', 320], ['limon', 50], ['seker', 28], ['nane', 2]], cik: [] },
  { id: 'cikolata', kat: 'icecek', ad: ['Fındıklı Shake', 'Hazelnut Shake'], p: 220, d: ['Çikolatalı dondurma, süt, krema, Giresun fındığı', 'Chocolate ice cream, milk, cream, hazelnuts from Giresun'], s: ['Kaşıkla geliyor.', 'Comes with a spoon.'], al: [['cikolatali', 150], ['sut', 150], ['krema', 30], ['findik', 15]], cik: ['findik'] },
  { id: 'cilek', kat: 'icecek', ad: ['Buzlu Çilek', 'Iced Strawberry'], p: 180, d: ['Çilek, vanilyalı dondurma, buz, 350 ml', 'Strawberries, vanilla ice cream, ice, 350 ml'], s: ['Kışın donmuş çilek kullanıyoruz, haziranda tazesini.', 'Frozen strawberries in winter, fresh ones in June.'], al: [['cilek', 150], ['su', 130], ['vanilyali', 50], ['seker', 15]], cik: ['vanilyali'] },
  { id: 'ayran', kat: 'icecek', ad: ['Ayran', 'Ayran'], p: 60, d: ['Açık ayran, köpüklü, 300 ml', 'Salted yoghurt drink, frothy, 300 ml'], s: ['Acılı Kor’un en iyi arkadaşı.', 'The best thing to have next to a Spicy Kor.'], al: [['ayran', 300]], cik: [] },
  { id: 'kola', kat: 'icecek', ad: ['Kola', 'Cola'], p: 90, d: ['Buzlu bardakta, 330 ml', 'Over ice, 330 ml'], s: ['Şekersizi de var, aynı fiyat.', 'We have sugar-free too, same price.'], al: [['kola', 330]], cik: [] },
  { id: 'soda', kat: 'icecek', ad: ['Sade Soda', 'Sparkling Water'], p: 50, d: ['Limonla, 200 ml', 'With lemon, 200 ml'], s: ['Izgaradan sonra iyi geliyor.', 'Good after the grill.'], al: [['soda', 200]], cik: [] },
  { id: 'cay', kat: 'icecek', ad: ['Çay', 'Turkish Tea'], p: 30, d: ['Demleme, ince belli bardakta', 'Freshly brewed, in a tulip glass'], s: ['Yemekten sonra ilki bizden.', 'The first one after your meal is on us.'], al: [['cay', 120]], cik: [] },
  { id: 'kahve', kat: 'icecek', ad: ['Közde Türk Kahvesi', 'Turkish Coffee on Embers'], p: 90, d: ['Sade, orta ya da şekerli', 'No sugar, medium or sweet'], s: ['Közde yavaş pişiyor, 8 dakika. Değerler sade kahve için.', 'It cooks slowly on the embers, about 8 minutes. The figures are for no sugar.'], al: [['kahve', 70]], cik: [] }
].map((u, i) => ({ ...u, no: i + 1 }));

const DUKKAN = [
  ['Alsancak', 'Kıbrıs Şehitleri Cd. 128', '0232 000 00 00', 14, ''], ['Bornova', 'Süvari Cd. 41, Küçükpark', '0232 000 00 01', 18, 'bornova'],
  ['Karşıyaka', 'Kemalpaşa Cd. 60, Çarşı', '0232 000 00 02', 12, 'karsiyaka'], ['Bodrum', 'Neyzen Tevfik Cd. 174', '0252 000 00 00', 22, 'bodrum']
];

// Dükkânların çalışma saatleri, panelden değişir. 0 pazar; null o gün kapalı. ozel: haftalık saatin yerine geçen tarihler
const hafta = (a, b, fark = {}) => ({ ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(g => [g, [a, b]])), ...fark });
const saatleriKur = () => {
  const bugun = yer.bugun(), yil = +bugun.slice(0, 4), sonraki = g => (`${yil}-${g}` >= bugun ? `${yil}-${g}` : `${yil + 1}-${g}`);
  const gece = sonraki('12-31'), ilk = sonraki('01-01');
  return [hafta('11.00', '02.00'), hafta('11.00', '00.00', { 5: ['11.00', '02.00'], 6: ['11.00', '02.00'] }), hafta('11.00', '01.00'), hafta('12.00', '02.00', { 1: null })]
    .map((x, i) => ({ ...x, ozel: { [gece]: ['11.00', i === 3 ? '23.00' : '20.00'], [ilk]: i === 3 ? null : ['14.00', x[0][1]] }, ozelAd: { [gece]: ['Yılbaşı gecesi', 'New Year’s Eve'], [ilk]: ['Yılbaşı', 'New Year’s Day'] } }));
};
const UZUN_GUN = { weekday: 'long', day: 'numeric', month: 'long' };
const ozelGunler = (plan, kac = 400) => { const son = yer.gunSonra(yer.bugun(), kac); return Object.keys(plan.ozel).filter(t => t >= yer.bugun() && t <= son).sort(); };
// Yarım saatlik liste: <input type="time"> bazı tarayıcılarda AM/PM yazıyor
const saatSec = (secili, attrs) => `<select ${attrs}>${Array.from({ length: 48 }, (_, i) => `${String(i >> 1).padStart(2, '0')}.${i % 2 ? '30' : '00'}`).map(t => `<option value="${t}" ${t === secili ? 'selected' : ''}>${vakit(t)}</option>`).join('')}</select>`;
const saatYazi = a => (a ? vakit(a.join('–')) : L('Kapalı', 'Closed'));
const ozelYaz = (plan, kac, enCok) => ozelGunler(plan, kac).slice(0, enCok).map(t => `<p class="kb-ozel">${icon('takvim')}<span><b>${isim(plan.ozelAd[t])}</b> ${virgullu([yer.tarihYaz(t, UZUN_GUN), saatYazi(plan.ozel[t])])}</span></p>`).join('');
const yolAdresi = ([ad_, adres]) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${adres} ${ad_}`)}`;
// Aynı sayfanın masadaki ya da (yeri boşsa) genel hâli
const sayfa = yeri => { const u = new URL(location.href); ['table', 'shop'].forEach(k => u.searchParams.delete(k)); if (yeri) { u.searchParams.set('table', yeri.masa); if (yeri.dukkan) u.searchParams.set('shop', DUKKAN[yeri.dukkan][4]); } u.hash = ''; return esc(u.href); };
// Genel site beş sayfadır: giriş, menü, deneyim, tarih, hakkımızda. Hangisinin göründüğü <body data-kb> ile seçilir, bölüm adı adreste kalır (#menu, #desserts, #about).
// Masadaki koddan açılan menü tek sayfadır, data-kb yazılmaz
const GENEL = !(parseInt(new URLSearchParams(location.search).get('table'), 10) > 0);
const sayfasi = id => (id === 'menu' || Object.values(BOLUM).includes(id) ? 'menu' : ['experience', 'history', 'about'].includes(id) ? id : 'cover');
if (GENEL) {
  const ac = id => { document.body.dataset.kb = sayfasi(id); };
  ac(location.hash.slice(1));
  document.addEventListener('click', e => { // ortak.js bölüme kaydırmadan önce sayfası açılır
    const id = e.target.closest('#app [data-go], #katman [data-go]')?.dataset.go;
    if (!id || sayfasi(id) === document.body.dataset.kb) return;
    ac(id);
    scrollTo({ top: 0, behavior: 'instant' });
    try { history.pushState(null, '', `#${id}`); } catch { /* adres değişmese de sayfa açılır */ }
  }, true);
  addEventListener('popstate', () => { const id = location.hash.slice(1); if (!['site', 'panel', 'film'].includes(id)) ac(id); });
}

// Kapakta sırayla geçen burgerler; biten ve gizlenen ürün sıraya girmez
const KAPAK = ['kor', 'brios', 'uclu', 'duman', 'klasik', 'bahce', 'mantar'];
const kapakta = s => { const l = KAPAK.filter(id => !s.bitti.includes(id) && !s.gizli.includes(id)); return l.length ? l : ['kor']; };
let sirada = 0, sonGecis = Date.now();
setInterval(() => {
  const kutu = document.querySelector('.kb-yildiz'), { classList } = document.documentElement;
  if (!kutu?.offsetParent || document.hidden || Date.now() - sonGecis < 4000 || classList.contains('durgun') || classList.contains('kilit') || matchMedia('(prefers-reduced-motion: reduce)').matches || kutu.matches(':has(:focus-visible)') || (matchMedia('(hover: hover)').matches && kutu.matches(':hover'))) return;
  sirada++; sonGecis = Date.now(); ORI.refresh();
}, 500);

const urun = id => URUNLER.find(u => u.id === id);
const ad = u => L(...u.ad);
const yildizsiz = t => t.replaceAll('*', '');
const malzeme = id => L(MALZEME[id][0], MALZEME[id][1]);
const kisa = id => yildizsiz(malzeme(id)).split(' (')[0]; // parantezsiz ad
const fiyat = (s, u) => s.fiyat[u.id] ?? u.p;
const tl = n => (ORI_DIL.sagdan ? `\u2066₺${num(n)}\u2069` : `₺${num(n)}`); // menü Türkiye’de, fiyat her dilde Türk lirası
const olcu = (n, birim) => `${n} ${L(birim, birim)}`; // birimin Rusçası ve Arapçası sözlükte
const tarif = (s, u) => s.tarif[u.id] ?? u.al;
const ond = n => num(Math.round(n * 10) / 10);

// Bir porsiyonun değerleri tarifteki gramlardan çıkar. t: MALZEME’deki sırayla [protein, yağ, doymuş yağ, karbonhidrat, şeker, lif, tuz]
function besin(al) {
  const t = [0, 0, 0, 0, 0, 0, 0], var_ = new Set();
  let gr = 0;
  al.forEach(([id, g]) => {
    const [, , deger, alerjen, oran = 1] = MALZEME[id];
    if (!g) return;
    deger.forEach((x, i) => { t[i] += x * g / 100; });
    gr += g * oran;
    [...alerjen].forEach(a => var_.add(a));
  });
  const [p, y, , k, , l] = t;
  return { gr: Math.round(gr), t, kcal: Math.round(4 * p + 9 * y + 4 * k + 2 * l), kj: Math.round(17 * p + 37 * y + 17 * k + 8 * l), al: ALERJEN.map(a => a[0]).filter(a => var_.has(a)) };
}
const deger = (s, u) => besin(tarif(s, u));

// Misafirin yemediği bir şey üründe varsa: yok = değiştiremediğimiz, cikar = koymadan yapabildiğimiz malzemeler
function uygun(s, u) {
  const yok = [], cikar = new Set(), al = tarif(s, u).filter(x => x[1]);
  s.yemem.forEach(k => {
    if (k === 'et') { if (u.et) yok.push(L('et', 'meat')); return; }
    if (k === 'aci') { if (u.aci) { if (u.cik.includes('jalapeno')) cikar.add('jalapeno'); else yok.push(L('acı', 'chilli')); } return; }
    const kaynak = al.filter(([id]) => MALZEME[id][3].includes(k)).map(x => x[0]);
    if (!kaynak.length) return;
    if (kaynak.every(id => u.cik.includes(id))) kaynak.forEach(id => cikar.add(id)); else yok.push(kucuk(alerjenAdi(k)));
  });
  return { yok, cikar: yok.length ? [] : [...cikar] };
}
const satista = s => URUNLER.filter(u => !s.gizli.includes(u.id));
const yemezAdi = k => ({ et: L('Et', 'Meat'), aci: L('Acı', 'Hot food') })[k] || alerjenAdi(k);
const uyanlar = s => satista(s).filter(u => !s.bitti.includes(u.id) && !uygun(s, u).yok.length);

const uyanSayi = s => L(`${satista(s).length} ürünün <b>${uyanlar(s).length}</b> tanesi size uyuyor.`, `<b>${uyanlar(s).length}</b> of ${satista(s).length} dishes suit you.`);

// ---------- Karekod ----------
// Adresi karekoda çevirir: bayt kipi, M düzeyi hata düzeltme, 1-10 arası sürüm. Dönen değer satır satır true/false karelerdir.
const karekod = (() => {
  // Sürüm başına: [blok başına hata düzeltme, ilk gruptaki blok, bloktaki veri, ikinci gruptaki blok]
  const BLOK = [[10, 1, 16, 0], [16, 1, 28, 0], [26, 1, 44, 0], [18, 2, 32, 0], [24, 2, 43, 0], [16, 4, 27, 0], [18, 4, 31, 0], [22, 2, 38, 2], [22, 3, 36, 2], [26, 4, 43, 1]];
  const HIZA = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
  const us = [], log = [];
  for (let i = 0, x = 1; i < 255; i++) { us[i] = x; log[x] = i; x <<= 1; if (x > 255) x ^= 0x11d; }
  const carp = (a, b) => (a && b ? us[(log[a] + log[b]) % 255] : 0);
  function duzeltme(veri, n) {
    let g = [1];
    for (let i = 0; i < n; i++) { const y = Array(g.length + 1).fill(0); g.forEach((k, j) => { y[j] ^= k; y[j + 1] ^= carp(k, us[i]); }); g = y; }
    const kalan = [...veri, ...Array(n).fill(0)];
    veri.forEach((_, i) => { const k = kalan[i]; if (k) g.forEach((x, j) => { kalan[i + j] ^= carp(x, k); }); });
    return kalan.slice(veri.length);
  }
  const maske = [(r, c) => (r + c) % 2, r => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => ((r >> 1) + Math.floor(c / 3)) % 2, (r, c) => (r * c) % 2 + (r * c) % 3, (r, c) => ((r * c) % 2 + (r * c) % 3) % 2, (r, c) => ((r + c) % 2 + (r * c) % 3) % 2];
  const kalanBit = (deger, uzunluk, bolen, ek) => { let d = deger << ek; for (let i = uzunluk - 1; i >= 0; i--) if (d >> (i + ek) & 1) d ^= bolen << i; return deger << ek | d; };

  return metin => {
    const bayt = [...new TextEncoder().encode(metin)];
    const surum = BLOK.findIndex(([, a, v, b], i) => a * v + b * (v + 1) >= bayt.length + (i > 8 ? 3 : 2)) + 1;
    if (!surum) throw new Error('Adres karekod için çok uzun');
    const [ec, a, v, b] = BLOK[surum - 1], toplam = a * v + b * (v + 1);
    const bit = [], yaz = (x, n) => { for (let i = n - 1; i >= 0; i--) bit.push(x >> i & 1); };
    yaz(4, 4); yaz(bayt.length, surum > 9 ? 16 : 8); bayt.forEach(x => yaz(x, 8));
    yaz(0, Math.min(4, toplam * 8 - bit.length)); while (bit.length % 8) bit.push(0);
    for (let i = 0; bit.length < toplam * 8; i++) yaz(i % 2 ? 17 : 236, 8);
    const veri = []; for (let i = 0; i < bit.length; i += 8) veri.push(parseInt(bit.slice(i, i + 8).join(''), 2));
    let k = 0;
    const blok = Array.from({ length: a + b }, (_, i) => { const n = i < a ? v : v + 1; k += n; return veri.slice(k - n, k); });
    const hata = blok.map(x => duzeltme(x, ec));
    const sira = [];
    for (let i = 0; i <= v; i++) blok.forEach(x => { if (i < x.length) sira.push(x[i]); });
    for (let i = 0; i < ec; i++) hata.forEach(x => sira.push(x[i]));

    const n = surum * 4 + 17, m = Array.from({ length: n }, () => Array(n).fill(null));
    const koy = (r, c, x) => { if (r >= 0 && c >= 0 && r < n && c < n) m[r][c] = x; };
    [[0, 0], [0, n - 7], [n - 7, 0]].forEach(([r, c]) => { for (let i = -1; i < 8; i++) for (let j = -1; j < 8; j++) koy(r + i, c + j, i >= 0 && j >= 0 && i < 7 && j < 7 && (i % 6 === 0 || j % 6 === 0 || (i > 1 && i < 5 && j > 1 && j < 5))); });
    const hiza = HIZA[surum - 1];
    hiza.forEach(r => hiza.forEach(c => { if (m[r][c] === null) for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) koy(r + i, c + j, Math.max(Math.abs(i), Math.abs(j)) !== 1); }));
    for (let i = 8; i < n - 8; i++) { if (m[6][i] === null) m[6][i] = i % 2 === 0; if (m[i][6] === null) m[i][6] = i % 2 === 0; }
    if (surum > 6) { const s = kalanBit(surum, 6, 0x1f25, 12); for (let i = 0; i < 18; i++) { const x = !!(s >> i & 1), r = Math.floor(i / 3), c = i % 3 + n - 11; m[r][c] = x; m[c][r] = x; } }
    const bicim = (d, no) => { // M düzeyi 00
      const s = kalanBit(no, 5, 0x537, 10) ^ 0x5412;
      for (let i = 0; i < 15; i++) {
        const x = !!(s >> i & 1);
        d[i < 6 ? i : i < 8 ? i + 1 : n - 15 + i][8] = x;
        d[8][i < 8 ? n - 1 - i : i === 8 ? 7 : 14 - i] = x;
      }
      d[n - 8][8] = true;
    };
    bicim(m, 0);
    const bos = m.map(r => r.map(x => x === null));
    let i = 0;
    for (let c = n - 1; c > 0; c -= 2) {
      if (c === 6) c--;
      const yukari = (n - 1 - c - (c < 6 ? 1 : 0)) / 2 % 2 === 0;
      for (let t = 0; t < n; t++) for (let j = 0; j < 2; j++) { const r = yukari ? n - 1 - t : t; if (bos[r][c - j]) { m[r][c - j] = !!(sira[i >> 3] >> (7 - (i & 7)) & 1); i++; } }
    }
    // Okuyucuyu en az yoran maske seçilir
    const puan = d => {
      let p = 0;
      const satir = get => { for (let r = 0; r < n; r++) { let es = 1; for (let c = 0; c < n; c++) { if (c && get(r, c) === get(r, c - 1)) { es++; if (es === 5) p += 3; else if (es > 5) p++; } else es = 1; if (c < n - 10) { const dizi = Array.from({ length: 11 }, (_, q) => +get(r, c + q)).join(''); if (dizi === '10111010000' || dizi === '00001011101') p += 40; } } } };
      satir((r, c) => d[r][c]); satir((r, c) => d[c][r]);
      for (let r = 1; r < n; r++) for (let c = 1; c < n; c++) if (d[r][c] === d[r - 1][c] && d[r][c] === d[r][c - 1] && d[r][c] === d[r - 1][c - 1]) p += 3;
      return p + Math.floor(Math.abs(d.flat().filter(Boolean).length / (n * n) * 20 - 10)) * 10;
    };
    return maske.map((f, no) => { const d = m.map((r, y) => r.map((x, z) => (bos[y][z] ? x !== (f(y, z) === 0) : x))); bicim(d, no); return { d, p: puan(d) }; }).reduce((x, y) => (y.p < x.p ? y : x)).d;
  };
})();
// Karekod, sitenin yayındaki adresini taşır; telefonla okutulunca menü o masayla açılır
const YAYIN = 'https://ori.software/demo/restaurant.html';
const menuAdresi = ({ dukkan, masa }) => `${/^https:\/\/[^/]*(github\.io|ori\.software)\//.test(location.href) ? location.origin + location.pathname : YAYIN}?table=${masa}${dukkan ? `&shop=${DUKKAN[dukkan][4]}` : ''}`;
const karekodSvg = yeri => { const k = karekod(menuAdresi(yeri)), n = k.length, { masa } = yeri; return `<svg class="kb-karekod" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="${L(`Masa ${masa} karekodu`, `QR code for table ${masa}`)}"><path d="${k.map((r, y) => r.map((x, z) => (x ? `M${z} ${y}h1v1h-1z` : '')).join('')).join('')}"/></svg>`; };

// Kanuna göre karekod kullanan yerin masada bunu yazması gerekiyor
const KART_NOTU = () => L('Ürünlerin içindekiler, alerjen ve enerji değeri bilgisine bu karekodla ulaşabilirsiniz. Basılı menü isterseniz garsona söyleyin.', 'Use this QR code for ingredients, allergens and energy values. Ask your waiter if you’d like a printed menu.');
// Panelde seçilen masanın kartını A6 boyunda, 300 dpi bir resim olarak çizer ve indirir
async function kartiCiz({ dukkan, masa }) {
  const BASLIK = 'Piazzolla, "El Messiri"', GOVDE = 'Commissioner, "IBM Plex Sans Arabic"';
  await Promise.all([document.fonts.load('italic 900 100px Sansita', 'Kor'), ...['Kğşı', L('Menü burada', 'The menu is here')].flatMap(x => [`600 60px ${BASLIK}`, `500 40px ${GOVDE}`, `400 31px ${GOVDE}`].map(f => document.fonts.load(f, x)))]);
  const w = 1240, h = 1748, t = Object.assign(document.createElement('canvas'), { width: w, height: h }), c = t.getContext('2d');
  c.fillStyle = '#f4ead9'; c.fillRect(0, 0, w, h); c.fillStyle = '#16110d'; c.textAlign = 'center'; c.direction = document.documentElement.dir;
  c.font = 'italic 900 150px Sansita'; c.fillText('Kor Burger', w / 2, 240);
  c.font = `600 74px ${BASLIK}`; c.fillText(L('Menü burada', 'The menu is here'), w / 2, 350);
  const k = karekod(menuAdresi({ dukkan, masa })), kare = Math.floor(820 / k.length), bas = (w - kare * k.length) / 2;
  k.forEach((r, y) => r.forEach((x, z) => { if (x) c.fillRect(bas + z * kare, 430 + y * kare, kare, kare); }));
  c.font = `600 60px ${BASLIK}`; c.fillText(virgullu([ORI_DIL.ad(DUKKAN[dukkan][0]), L(`Masa ${masa}`, `table ${masa}`)]), w / 2, 1370);
  const satirla = (metin, y, font, ara) => { c.font = font; let s = ''; metin.split(' ').forEach(x => { if (c.measureText(`${s} ${x}`).width > 980) { c.fillText(s, w / 2, y); y += ara; s = x; } else s = s ? `${s} ${x}` : x; }); c.fillText(s, w / 2, y); return y + ara; };
  satirla(KART_NOTU(), satirla(L('Telefonunuzun kamerasını tutun, uygulama gerekmez.', 'Point your phone’s camera at it. No app needed.'), 1452, `500 40px ${GOVDE}`, 52) + 24, `400 31px ${GOVDE}`, 42);
  t.toBlob(b => { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(b), download: `kor-burger-${DUKKAN[dukkan][4] || 'alsancak'}-masa-${masa}.png` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); });
}
// Panelde seçilen zam: [ürün, eski fiyat, yeni fiyat]
const zamlilar = s => URUNLER.filter(u => s.zam.kat === 'hepsi' || u.kat === s.zam.kat).map(u => { const f = fiyat(s, u), y = f * (1 + s.zam.oran / 100), adim = y < 100 ? 5 : 10; return [u, f, s.zam.oran ? Math.max(adim, Math.round(y / adim) * adim) : f]; });

// ---------- Menü parçaları ----------
const buyukBas = t => t.replace(/^(\*?)(.)/, (_, y, h) => y + h.toLocaleUpperCase(ORI_DIL.yerel));
const kucuk = t => t.toLocaleLowerCase(ORI_DIL.yerel);
const alerjenYazi = d => (d.al.length ? kucuk(virgullu(d.al.map(alerjenAdi))) : L('alerjen yok', 'no allergens'));
const isaretler = u => `${u.aci ? `<i class="kb-aci">${cizim(ACI)}${L('Acı', 'Hot')}</i>` : ''}${u.et || ['tatli', 'icecek'].includes(u.kat) ? '' : `<i class="kb-etsiz">${cizim(YAPRAK)}${L('Etsiz', 'Meat-free')}</i>`}`;
function kart(s, u) {
  const d = deger(s, u), bitti = s.bitti.includes(u.id), { yok, cikar } = uygun(s, u);
  return `<li class="kb-urun ${u.buyuk ? 'one' : ''} ${bitti || yok.length ? 'soluk' : ''}">${btn('urunAc', u.id, `<span class="kb-foto">${img(`restoran/${u.id}`, '', '')}${bitti ? `<b>${L('Bugün bitti', 'Sold out today')}</b>` : ''}</span>
    <span class="kb-yazi"><span class="kb-baslik"><i>${u.no}</i><b>${ad(u)}</b><strong>${tl(fiyat(s, u))}</strong></span>
      <span class="kb-ic">${L(...u.d)}</span>
      <span class="kb-deger"><em>${olcu(num(d.kcal), 'kcal')}</em>${isaretler(u)}</span>
      ${yok.length ? `<span class="kb-uyari">${L('İçinde var:', 'Contains')} ${virgullu(yok)}</span>` : cikar.length ? `<span class="kb-uyari olur">${L('Koymadan yapabiliriz:', 'We can leave out:')} ${virgullu(cikar.map(kisa))}</span>` : `<span class="kb-alerjen">${buyukBas(alerjenYazi(d))}</span>`}</span>`)}</li>`;
}
const icindekiler = al => `${buyukBas(virgullu(al.filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(([id]) => malzeme(id))))}.`.replace(/\*([^*]+)\*/g, '<b>$1</b>');
const ETIKET = [[1, 'Yağ', 'Fat'], [2, 'Doymuş yağ', 'of which saturates', 1], [3, 'Karbonhidrat', 'Carbohydrate'], [4, 'Şekerler', 'of which sugars', 1], [5, 'Lif', 'Fibre'], [0, 'Protein', 'Protein'], [6, 'Tuz', 'Salt']];
const etiket = d => { const y = 100 / (d.gr || 1), pay = Math.round(d.kcal / 20); return `<div class="kb-etiket"><table><caption>${L('Besin değerleri', 'Nutrition')}</caption>
  <thead><tr><td></td><th scope="col">${L('100 gramda', 'Per 100 g')}</th><th scope="col">${L('Porsiyonda', 'Per portion')}<small>${olcu(num(d.gr), 'g')}</small></th></tr></thead>
  <tbody><tr class="ana"><th scope="row">${L('Enerji', 'Energy')}</th><td>${olcu(num(Math.round(d.kj * y)), 'kJ')}<br>${olcu(num(Math.round(d.kcal * y)), 'kcal')}</td><td>${olcu(num(d.kj), 'kJ')}<br>${olcu(num(d.kcal), 'kcal')}</td></tr>
  ${ETIKET.map(([i, a, b, alt]) => `<tr class="${alt ? 'alt' : ''}"><th scope="row">${L(a, b)}</th><td>${olcu(ond(d.t[i] * y), 'g')}</td><td>${olcu(ond(d.t[i]), 'g')}</td></tr>`).join('')}</tbody></table>
  <p><i style="--pay:${Math.min(100, pay)}%"></i>${L(`Yetişkin bir kişinin günlük 2.000 kalorisinin %${pay} kadarı`, `${pay}% of an adult’s 2,000 calories a day`)}</p></div>`; };
const kapakTarihi = s => day(-s.guncel, { day: 'numeric', month: 'long', year: 'numeric' });

ORI.basla({
  id: 'restoran', brand: 'Kor Burger', sector: ['Restoran', 'Restaurant'],
  filmAdi: ['Tanıtım videosu', 'Promo video'],
  init: () => {
    const q = new URLSearchParams(location.search), dukkan = Math.max(0, DUKKAN.findIndex(d => d[4] && d[4] === q.get('shop')));
    const no = parseInt(q.get('table'), 10), masa = no > 0 ? Math.min(DUKKAN[dukkan][3], no) : null; // masa numarası yalnız masadaki kodun adresinden gelir
    return {
      dukkan, masa, yemem: [], fiyat: {}, tarif: {}, bitti: ['mantar'], gizli: [], guncel: 10, pkat: 'burger', duzen: 'kor',
      zam: { kat: 'hepsi', oran: 8 }, kod: { dukkan, masa: masa || 1 }, calisma: saatleriKur(), saatD: dukkan, okutma: 184,
      saat: [6, 19, 41, 28, 17, 14, 22, 37], bakilan: { kor: 71, uclu: 58, duman: 44, kunefe: 39, antrikot: 27, bahce: 24 },
      elenen: { s: 21, et: 17, g: 12, aci: 9, f: 6, y: 4 }, son: [[3, 'uclu', '18.42'], [11, 'kunefe', '18.41'], [5, 'bahce', '18.39'], [3, 'patates', '18.37']]
    };
  },
  yer: { tel: '0232 000 00 00', adres: ['Kıbrıs Şehitleri Cd. 128, Alsancak', '128 Kıbrıs Şehitleri Cd., Alsancak'], harita: 'Kıbrıs Şehitleri Caddesi 128, Alsancak, Konak, İzmir', saat: s => s.calisma[s.dukkan] },

  // Genel sitede giriş, menü, deneyim, tarih ve hakkımızda ayrı sayfalardır; masadaki misafirde hepsi alt alta, önce menü
  site: s => {
    const dukkanlar = `<section class="kb-dukkanlar" id="locations"><div class="kap"><h2>${L('Dört dükkânımız var', 'We have four shops')}</h2>${part('dukkanlar', 'ul')}</div></section>`;
    const biz = `<section class="kb-biz" id="about"><div class="kap">
      <figure class="kb-cihan">${img('restoran/cihan', L('Cihan Usta mutfak tezgâhından gülümsüyor, önünde burger tabakları', 'Cihan smiling through the kitchen hatch, burgers in front'))}</figure>
      <div class="kb-oyku"><h2>${L('Kor 2016’da Alsancak’ta kuruldu', 'Kor started in Alsancak in 2016')}</h2>
        <p>${L('Kor’u Cihan Aydın kurdu. İlk dükkânda altı masa ve bir kömür ızgarası vardı, burgerleri Cihan kendisi pişiriyordu.', 'Cihan Aydın founded Kor. The first shop had six tables and one charcoal grill, and Cihan cooked the burgers himself.')}</p>
        <p>${L('Köftenin tarifi o günden beri aynı: döş ve kaburga, 150 gram. Et Karabağlar’daki kasabımızdan geliyor, kıymayı her sabah kendimiz çekiyoruz.', 'The patty recipe hasn’t changed since: brisket and rib, 150 grams. The beef comes from our butcher in Karabağlar and we mince it ourselves every morning.')}</p>
      </div>
      <figure class="kb-ece">${img('restoran/ece', L('Ece Yalın akşam servisinde masaların arasında', 'Ece Yalın among the tables during evening service'))}</figure>
      <div class="kb-oyku"><h3>${L('Bugün 46 kişiyiz', 'There are 46 of us now')}</h3>
        <p>${L('Dört dükkânda 46 kişi çalışıyor. Cihan Alsancak’taki mutfağın başında. Ece Yalın 2018’den beri ekipte, salonlardan o sorumlu.', 'Forty-six people work in our four shops. Cihan runs the kitchen in Alsancak. Ece Yalın has been on the team since 2018 and is in charge of the dining rooms.')}</p>
      </div>
    </div></section>`;
    const deneyim = `<section class="kb-sicak" id="experience">${img('restoran/alev', L('Kömür ızgarasında yükselen alev', 'Flames rising from the charcoal grill'))}<div class="kap"><h2>${L('Deneyim', 'Experience')}</h2>
        <p>${L('Izgara salonun içinde, burgerinizin pişmesini oturduğunuz yerden izleyebilirsiniz. Kömürü açılıştan bir saat önce yakıyoruz, köfteyi siparişiniz gelince ızgaraya koyuyoruz.', 'The grill is in the dining room, so you can watch your burger cook from your seat. We light the charcoal an hour before opening and put the patty on when you order.')}</p></div></section>
      <section class="kb-aksam"><div class="kap">
        <figure>${img('restoran/sofra', L('Masada burger, patates ve sos', 'A burger, potatoes and dip on the table'))}</figure>
        <div class="kb-oyku"><h3>${L('Masada', 'At the table')}</h3><p>${L('Burger tahta üstünde geliyor, yanına patates söyleyebilirsiniz. Ortaya söylerseniz burgerleri ikiye kesip getiriyoruz.', 'Burgers come on a wooden board, and you can add potatoes on the side. If you’re sharing, we cut them in half.')}</p></div>
        <figure>${img('restoran/salon', L('Akşam ışığında ahşap masalar ve mumlar', 'Wooden tables and candles in the evening light'))}</figure>
        <div class="kb-oyku"><h3>${L('Akşamları', 'In the evening')}</h3><p>${L('En kalabalık saatimiz 19.00 ile 21.00 arası. Altı kişiden kalabalıksanız gelmeden önce arayın, masaları birleştirelim.', 'We’re busiest between 19:00 and 21:00. If there are more than six of you, call ahead and we’ll put tables together.')}</p>
          ${go('locations', `${L('Dükkânlar ve telefonlar', 'Shops and phone numbers')}`, 'kb-cerceve')}</div>
      </div></section>`;
    const gecmis = `<section class="kb-gecmis" id="history"><div class="kap">
      <figure>${img('restoran/duman-izgara', L('Dumanı tüten ızgarada köfteler ve etler', 'Patties and steaks on a smoking grill'))}</figure>
      <div><h2>${L('Tarih', 'History')}</h2>
        <p>${L('Kor bir pazar tezgâhıyla başladı, bugün İzmir ve Bodrum’da dört dükkânımız var.', 'Kor began as a market stall. Today we have four shops in İzmir and Bodrum.')}</p>
        <ol>${[
        [2014, L('Pazar tezgâhı', 'The market stall'), L('Cihan Aydın hafta sonları Alsancak’ta kurulan pazarda burger satmaya başladı.', 'Cihan Aydın started selling burgers at the weekend market in Alsancak.')],
        [2016, isim('Alsancak'), L('Kıbrıs Şehitleri Caddesi’ndeki ilk dükkânı altı masayla açtık.', 'We opened the first shop on Kıbrıs Şehitleri Street, with six tables.')],
        [2018, isim('Bornova'), L('İkinci dükkân Küçükpark’ta açıldı.', 'The second shop opened in Küçükpark.')],
        [2019, isim('Karşıyaka'), L('Kemalpaşa Caddesi’nde, çarşının içinde açtık.', 'We opened on Kemalpaşa Street, in the middle of the bazaar.')],
        [2021, isim('Bodrum'), L('İzmir dışındaki ilk dükkânımızı açtık.', 'We opened our first shop outside İzmir.')],
        [2023, L('Izgara', 'The grill menu'), L('Menüye ızgara köfte, tavuk kanat ve antrikot eklendi.', 'We added grilled köfte, chicken wings and ribeye to the menu.')]
      ].map(([yil, b, x]) => `<li><b>${yil}</b><div><h3>${b}</h3><p>${x}</p></div></li>`).join('')}</ol></div>
    </div></section>`;
    // Yalnız masadaki kodla açılan menüde
    const masada = `<section class="kap kb-masada"><div class="kb-evde"><h3>${L('Masadayken', 'While you’re here')}</h3><dl>
        <div><dt>Wi-Fi</dt><dd>${L('kor-misafir, şifre', 'kor-misafir, password')} <bdi>150gram</bdi></dd></div>
        <div><dt>${L('Ödeme', 'Paying')}</dt><dd>${L('Kart, nakit ve yemek kartı. Hesabı masaya getiriyoruz.', 'Card, cash and meal cards. We bring the bill to your table.')}</dd></div>
        <div><dt>${L('Çocukla', 'With kids')}</dt><dd>${L('Dört mama sandalyemiz var. Köfteyi sade ve küçük yapabiliriz.', 'We have four high chairs, and we can make a small plain patty.')}</dd></div>
        <div><dt>${L('Köpekle', 'With a dog')}</dt><dd>${L('Dışarıdaki masalarda. Su kabını biz getiriyoruz.', 'At the outside tables. We’ll bring the water bowl.')}</dd></div></dl></div></section>`;
    const bilgi = `<aside class="kb-bilgi"><h2>${L('Bilmeniz gerekenler', 'Good to know')}</h2>
          <ul><li>${L('Fiyatlar Türk lirasıdır, KDV dahildir. Servis, kuver ya da masa ücreti almıyoruz.', 'Prices are in Turkish lira and include VAT. We don’t add service, cover or table charges.')}</li>
          <li>${L('Domuz eti ve alkol kullanmıyoruz.', 'We don’t use pork or alcohol.')}</li>
          <li>${L('Enerji ve besin değerleri tarifteki gramlardan hesaplanan ortalamalardır, malzemeye ve pişirmeye göre değişebilir.', 'Energy and nutrition figures are averages worked out from the recipe. They can vary with ingredients and cooking.')}</li>
          <li>${L('Bütün yemekler aynı mutfakta hazırlanıyor. Ağır bir alerjiniz varsa sipariş vermeden önce söyleyin.', 'Everything is made in the same kitchen. If you have a serious allergy, please tell us before you order.')}</li>
          <li>${L('Telefonunuz yanınızda değilse basılı menüyü ve fiyat listesini getiriyoruz.', 'No phone with you? We’ll bring a printed menu and price list.')}</li></ul></aside>`;
    return `${s.masa ? '' : `
    <header class="kb-ust"><div class="kap">${go('cover', 'Kor Burger', 'kb-logo')}<nav aria-label="Kor Burger">${[['menu', L('Menü', 'Menu')], ['experience', L('Deneyim', 'Experience')], ['history', L('Tarih', 'History')], ['about', L('Hakkımızda', 'About us')], ['locations', L('Dükkânlar', 'Shops')]].map(([id, x]) => go(id, x)).join('')}</nav></div></header>`}
    <div data-sayfa="cover"><section class="kb-kapak" id="cover">
      <picture><source media="(max-width:700px)" srcset="../gorseller/restoran/giris-tel.webp"><img src="../gorseller/restoran/giris.webp" alt="${L('Izgarada alevlerin üstünde pişen etler ve maşayı tutan usta', 'Meat cooking over open flames, the cook’s hands holding tongs')}" fetchpriority="high"></picture>
      <div class="kap"><div class="kb-karsi">
        ${s.masa ? `<p class="kb-masa">${icon('konum')}${virgullu([isim(DUKKAN[s.dukkan][0]), L(`Masa ${s.masa}`, `table ${s.masa}`)])}</p>` : ''}
        <h1 class="kb-logo">Kor Burger</h1>
        <p class="kb-tanit">${L('Kömürde burger, köfte ve et. 2016’dan beri Kıbrıs Şehitleri’ndeyiz.', 'Burgers, köfte and steak over charcoal. On Kıbrıs Şehitleri Street since 2016.')}</p>
        <div class="kb-saat">${yer.acik()}${part('calisma')}${part('ozel')}</div>
        <div class="kb-basla">${go(s.masa ? 'burgers' : 'menu', `${L('Menüye bakın', 'See the menu')}${icon('ok')}`, `kb-dugme ${s.masa ? '' : 'kb-ileri'}`)}
          ${s.masa ? `<div class="kb-diller" role="group" aria-label="${L('Menü dili', 'Menu language')}">${Object.entries(ORI_DIL.diller).map(([k, [x]]) => `<button type="button" data-lang="${k}" lang="${k}" aria-pressed="${k === ORI_DIL.kod}">${x}</button>`).join('')}</div>` : `<a class="kb-cerceve" href="${yolAdresi(DUKKAN[s.dukkan])}" target="_blank" rel="noopener">${icon('yol')}${L('Yol tarifi', 'Directions')}</a>`}</div>
        ${s.masa ? part('tarih', 'p', 'kb-kucuk') : ''}
      </div></div>
      ${part('yildiz', 'div', 'kb-yildiz')}
    </section>

    ${s.masa ? '' : dukkanlar}</div>

    <div data-sayfa="menu" id="menu"><div class="kap kb-govde">
      <div class="kb-yan">
        <a class="kb-logo" href="#cover" data-go="cover">Kor Burger</a>
        ${btn('katAc', '', cizim(KARE), 'kb-tumu', `aria-label="${L('Bütün kategoriler', 'All categories')}"`)}
        <nav class="m-nav kb-katlar" aria-label="${L('Kategoriler', 'Categories')}">${KATEGORI.map(([id, tr, en]) => go(BOLUM[id], `${L(tr, en)}<small>${URUNLER.filter(u => u.kat === id).length}</small>`)).join('')}</nav>
        ${part('eleme', 'div', 'kb-eleme')}
      </div>
      <div class="kb-menu">
        <p class="kb-not">${s.masa ? L('Seçtiğiniz ürünün numarasını garsona söylemeniz yeter. Ürüne dokununca içindekiler, alerjenler ve besin değerleri açılıyor.', 'Just tell your waiter the number. Tap a dish for its ingredients, allergens and nutrition.') : L('Ürüne dokununca içindekiler, alerjenler ve besin değerleri açılıyor.', 'Tap a dish for its ingredients, allergens and nutrition.')}</p>
        ${part('secim', 'div', 'kb-secim')}
        ${KATEGORI.map(([id, tr, en, notTr, notEn], i) => `<section class="kb-kat" id="${BOLUM[id]}">
          <header class="${i ? '' : 'atesli'}">${i ? '' : `<figure>${img('restoran/ates', L('Izgarada üstünde cheddar eriyen köfteler', 'Patties on the grill with cheddar melting on top'), '', true)}</figure>`}<h2>${L(tr, en)}</h2>${notTr ? `<p>${L(notTr, notEn)}</p>` : ''}</header>
          ${part(`k_${id}`, 'ul', 'kb-liste')}</section>`).join('')}
        ${bilgi}
      </div>
    </div>



    </div>
    ${s.masa ? `${masada}${biz}${dukkanlar}` : `<div data-sayfa="experience">${deneyim}</div><div data-sayfa="history">${gecmis}</div><div data-sayfa="about">${biz}</div>`}
    <footer class="kb-son"><div class="kap"><b class="kb-logo">Kor Burger</b><p>${L('Alsancak, Bornova, Karşıyaka, Bodrum', 'Alsancak, Bornova, Karşıyaka, Bodrum')}</p>${s.masa ? `<a href="${sayfa()}">${L('Kor Burger web sitesi', 'Kor Burger website')}</a>` : ''}${go('cover', s.masa ? L('Başa dön', 'Back to top') : L('Giriş sayfası', 'Home page'))}</div></footer>`;
  },

  parts: {
    calisma: s => `<h2>${L(`${DUKKAN[s.dukkan][0]} çalışma saatleri`, `${isim(DUKKAN[s.dukkan][0])} opening hours`)}</h2>${yer.saatler(s.calisma[s.dukkan], true)}`,
    ozel: s => ozelYaz(s.calisma[s.dukkan], 3, 1),
    // Kapaktaki burger: adı ve fiyatı menüden gelir, dokununca ürün açılır
    yildiz: s => {
      const l = kapakta(s), n = sirada % l.length;
      return `<img class="kb-tahta" src="../gorseller/restoran/kapak-tahta.webp" width="1400" height="71" alt=""><div class="kb-burgerler">${l.map((id, i) => { const u = urun(id); return btn('urunAc', id, `<img src="../gorseller/restoran/kapak-${id}.webp" width="900" height="660" alt="" ${i ? '' : 'fetchpriority="high"'}><span class="kb-kunye"><b>${ad(u)}</b><strong>${s.bitti.includes(id) ? L('Bugün bitti', 'Sold out today') : tl(fiyat(s, u))}</strong></span>`, i === n ? 'var' : ''); }).join('')}</div>
        <div class="kb-noktalar">${l.length > 1 ? l.map((id, i) => btn('kapakSec', i, '<i></i>', '', `aria-label="${ad(urun(id))}" aria-pressed="${i === n}"`)).join('') : ''}</div>`;
    },
    dukkanlar: s => DUKKAN.map((d, i) => `<li><h3>${isim(d[0])}</h3><p><bdi>${d[1]}</bdi></p>${yer.durumYaz(s.calisma[i])}${yer.saatler(s.calisma[i])}${ozelYaz(s.calisma[i], 14)}<div><a href="tel:+9${d[2].replace(/\D/g, '')}"><bdi>${d[2]}</bdi></a><a href="${yolAdresi(d)}" target="_blank" rel="noopener">${L('Yol tarifi', 'Directions')}</a></div></li>`).join(''),
    tarih: s => L(`Fiyat güncelleme tarihi: ${kapakTarihi(s)}`, `Prices updated on ${kapakTarihi(s)}`),
    eleme: s => btn('elemeAc', '', `${cizim(SUZ)}<span>${s.yemem.length ? L(`Yemediklerim (${s.yemem.length})`, `I don’t eat (${s.yemem.length})`) : L('Yemediğim bir şey var', 'There’s something I don’t eat')}</span>`, s.yemem.length ? 'var' : ''),
    secim: s => (s.yemem.length ? `<p>${L(`<b>${uyanlar(s).length} ürün</b> size uyuyor.`, `Dishes that suit you: <b>${uyanlar(s).length}</b>.`)} ${L(`${buyukBas(virgullu(s.yemem.map(yemezAdi)).toLocaleLowerCase('tr'))} içerenler soluk.`, `Those with ${virgullu(s.yemem.map(yemezAdi)).toLocaleLowerCase(ORI_DIL.yerel)} are dimmed.`)}</p>${btn('elemeSil', '', L('Hepsini göster', 'Show all'))}` : ''),
    ...Object.fromEntries(KATEGORI.map(([id]) => [`k_${id}`, s => satista(s).filter(u => u.kat === id).map(u => kart(s, u)).join('')]))
  },

  layers: {
    kategori: s => ({
      type: 'kb-tam', label: L('Kategoriler', 'Categories'),
      html: `<h2>${L('Kategoriler', 'Categories')}</h2><ul class="kb-karolar">${KATEGORI.map(([id, tr, en, , , foto]) => `<li>${go(BOLUM[id], `${img(`restoran/${foto}`)}<b>${L(tr, en)}</b><small>${L(`${satista(s).filter(u => u.kat === id).length} ürün`, `${satista(s).filter(u => u.kat === id).length} dishes`)}</small>`)}</li>`).join('')}</ul>`
    }),
    eleme: s => ({
      type: 'pencere kb-sayfa kb-dar', label: L('Yemediğiniz şeyler', 'Things you don’t eat'),
      html: `<h2>${L('Yemediğiniz bir şey var mı?', 'Is there anything you don’t eat?')}</h2><p>${L('İşaretlediğiniz şey bir üründe varsa o ürünü soluk gösteriyoruz. Koymadan yapabildiklerimizi de yazıyoruz.', 'Dishes that contain it are dimmed. If we can leave it out, it says so.')}</p>
        <ul class="kb-yemez">${[['et', L('Et', 'Meat'), cizim(YAPRAK)], ['aci', L('Acı', 'Hot food'), cizim(ACI)], ...ALERJEN.map(([k, , , d]) => [k, alerjenAdi(k), cizim(d)])].map(([k, x, i]) => `<li>${btn('yemem', k, `${i}<span>${x}</span>`, '', `aria-pressed="${s.yemem.includes(k)}"`)}</li>`).join('')}</ul>
        <p class="kb-sonuc" role="status">${uyanSayi(s)}</p>
        <div class="kb-ikili">${btn('close', '', L('Menüye dön', 'Back to the menu'), 'kb-dugme')}${s.yemem.length ? btn('elemeSil', '', L('Temizle', 'Clear'), 'kb-duz') : ''}</div>`
    }),
    urun: (s, { id }) => {
      const u = urun(id), d = deger(s, u), { yok, cikar } = uygun(s, u), bitti = s.bitti.includes(id), kat = KATEGORI.find(k => k[0] === u.kat);
      const sira = satista(s), yeri = sira.findIndex(x => x.id === id), komsu = n => sira[(yeri + n + sira.length) % sira.length];
      return {
        type: 'pencere kb-sayfa kb-detay', label: ad(u),
        html: `<div class="kb-sol"><figure>${img(`restoran/${id}`, ad(u), '', true)}</figure><div class="kb-dip"><p>${s.masa ? L(`Garsona “${u.no} numara” demeniz yeter.`, `Just ask your waiter for number ${u.no}.`) : L(`Dükkânda garsona “${u.no} numara” demeniz yeter.`, `In the shop, just ask for number ${u.no}.`)}</p>
          <nav class="kb-komsu">${[-1, 1].map(n => { const k = komsu(n); return btn('urunAc', k.id, `<small>${n < 0 ? L('Önceki', 'Previous') : L('Sonraki', 'Next')}</small><b>${ad(k)}</b>`); }).join('')}</nav></div></div>
          <div class="kb-anlat">
          <p class="kb-hangi">${L(kat[1], kat[2])}</p>
          <h2><i>${u.no}</i>${ad(u)}</h2>
          <p class="kb-fiyat"><strong>${tl(fiyat(s, u))}</strong><span>${olcu(num(d.kcal), 'kcal')}</span>${isaretler(u)}</p>
          ${bitti ? `<p class="kb-uyari">${L('Bugün bitti. Yarın öğlene yine var.', 'Sold out today. Back at lunchtime tomorrow.')}</p>` : yok.length ? `<p class="kb-uyari">${L('İçinde var:', 'Contains')} ${virgullu(yok)}</p>` : cikar.length ? `<p class="kb-uyari olur">${L('Size uyması için koymayacağımız:', 'To suit you we’d leave out:')} ${virgullu(cikar.map(kisa))}</p>` : ''}
          <p class="kb-soz">${L(...u.s)}</p>
          <h3>${L('İçindekiler', 'Ingredients')}</h3><p class="kb-icindekiler">${icindekiler(tarif(s, u))}</p>
          <h3>${L('Alerjenler', 'Allergens')}</h3>${d.al.length ? `<ul class="kb-alerjenler">${d.al.map(k => `<li>${cizim(ALERJEN.find(a => a[0] === k)[3])}${alerjenAdi(k)}</li>`).join('')}</ul>` : `<p>${L('Bildirimi zorunlu alerjenlerden hiçbiri yok.', 'None of the allergens we have to declare.')}</p>`}
          ${etiket(d)}</div>`
      };
    }
  },

  act: {
    kapakSec(s, i) { sirada = +i; sonGecis = Date.now() + 4000; },
    urunAc(s, id) {
      s.layer = { name: 'urun', id };
      s.bakilan = { ...s.bakilan, [id]: (s.bakilan[id] || 0) + 1 };
      s.son = [[s.masa, id, yer.simdi()], ...s.son].slice(0, 6);
    },
    katAc(s) { s.layer = { name: 'kategori' }; },
    elemeAc(s) { s.layer = { name: 'eleme' }; },
    elemeSil(s) { s.yemem = []; },
    yemem(s, k) {
      const var_ = s.yemem.includes(k);
      s.yemem = var_ ? s.yemem.filter(x => x !== k) : [...s.yemem, k];
      if (!var_) s.elenen = { ...s.elenen, [k]: (s.elenen[k] || 0) + 1 };
    },

    // Panel
    pkat(s, k) { s.pkat = k; s.duzen = URUNLER.find(u => u.kat === k).id; },
    duzenle(s, id) { s.duzen = id; if (innerWidth < 1100) setTimeout(() => document.querySelector('.kb-duzen')?.scrollIntoView({ block: 'start' }), 60); },
    bittiMi(s, id) {
      const var_ = s.bitti.includes(id);
      s.bitti = var_ ? s.bitti.filter(x => x !== id) : [...s.bitti, id];
      return { toast: var_ ? L(`${ad(urun(id))} yeniden satışta`, `${ad(urun(id))} is back on`) : L(`${ad(urun(id))} menüde “bugün bitti” görünüyor`, `${ad(urun(id))} now shows as sold out`) };
    },
    fiyatYaz(s, v, n) { const f = Math.round(+v); if (f > 0) { s.fiyat = { ...s.fiyat, [n.dataset.arg]: f }; s.guncel = 0; } },
    gram(s, v, n) { const u = urun(s.duzen); s.tarif = { ...s.tarif, [u.id]: tarif(s, u).map(([id, g]) => [id, id === n.dataset.arg ? Math.max(0, Math.min(2000, Math.round(+v) || 0)) : g]) }; },
    malzemeEkle(s, v) { const u = urun(s.duzen); if (v && !tarif(s, u).some(x => x[0] === v)) s.tarif = { ...s.tarif, [u.id]: [...tarif(s, u), [v, 20]] }; },
    malzemeSil(s, id) { const u = urun(s.duzen); s.tarif = { ...s.tarif, [u.id]: tarif(s, u).filter(x => x[0] !== id) }; },
    tarifGeri(s) { const { [s.duzen]: _, ...kalan } = s.tarif; s.tarif = kalan; },
    zamKat(s, v) { s.zam.kat = v; },
    zamOran(s, v) { s.zam.oran = Math.max(-50, Math.min(100, Math.round(+v) || 0)); },
    zamAdim(s, n) { s.zam.oran = Math.max(-50, Math.min(100, s.zam.oran + +n)); },
    zamYap(s) {
      const liste = zamlilar(s);
      s.fiyat = { ...s.fiyat, ...Object.fromEntries(liste.map(([u, , yeni]) => [u.id, yeni])) }; s.guncel = 0; s.zam.oran = 0;
      return { toast: L(`${liste.length} ürünün fiyatı değişti, kapaktaki tarih bugün oldu`, `${liste.length} prices changed and the date on the cover is now today`) };
    },
    saatDukkan(s, i) { s.saatD = +i; },
    gunAc(s, g) { const p = s.calisma[s.saatD]; p[g] = p[g] ? null : ['11.00', '02.00']; },
    // yer: "3-0" çarşambanın açılışı, "3-1" kapanışı.
    saatYaz(s, v, n) { const [g, i] = n.dataset.arg.split('-'), p = s.calisma[s.saatD]; if (p[g]) p[g] = p[g].map((x, j) => (j === +i ? v : x)); },
    ozelEkle(s, v, form) {
      const p = s.calisma[s.saatD], t = v.gun || yer.gunSonra(yer.bugun(), 7);
      if (t < yer.bugun()) return { toast: L('Bu tarih geçmiş, ileri bir gün seçin', 'That date has passed, pick a later one') };
      p.ozel = { ...p.ozel, [t]: v.kapali ? null : [v.a, v.b] };
      p.ozelAd = { ...p.ozelAd, [t]: v.ad.trim() || ['Özel gün', 'Special day'] };
      form.reset();
      return { toast: L('Kaydedildi. O gün gelince sitedeki yazı kendiliğinden değişecek', 'Saved. The site will change by itself when the day comes') };
    },
    ozelSil(s, t) { const p = s.calisma[s.saatD]; delete p.ozel[t]; delete p.ozelAd[t]; },
    kodDukkan(s, i) { s.kod = { dukkan: +i, masa: 1 }; },
    kodMasa(s, n) { s.kod.masa = +n; },
    async kartIndir(s) { await kartiCiz(s.kod); }
  },

  panel: {
    name: ['Menü yönetimi', 'Menu manager'], hint: ['Burada değiştirdiğiniz her şey sitede ve masadaki telefonlarda hemen görünür.', 'Anything you change here shows up on the site and on the phones at the tables right away.'],
    tabs: [['menu', ['Menü', 'Menu'], s => s.bitti.length], ['fiyat', ['Fiyatlar', 'Prices']], ['saat', ['Çalışma saatleri', 'Opening hours']], ['kod', ['Karekodlar', 'QR codes']], ['rakam', ['Rakamlar', 'Numbers']]],
    view: {
      menu: s => {
        const u = urun(s.duzen), d = deger(s, u), t = tarif(s, u), dolu = satista(s).filter(x => deger(s, x).kcal || x.id === 'soda').length;
        return `<div class="p-bas"><div><h1>${L('Menü', 'Menu')}</h1><p>${L('Biten ürünü kapatın, fiyatı yazın, tarifi değiştirin.', 'Switch off what’s sold out, type a price, change a recipe.')}</p></div></div>
          ${kpi([[L('Satışta', 'On sale'), `${satista(s).length - s.bitti.length}`, L(`${s.bitti.length} ürün bugün bitti`, `${s.bitti.length} sold out today`)], [L('İçindekiler ve alerjen', 'Ingredients and allergens'), `${dolu} / ${satista(s).length}`, L('Hepsi tamam', 'All complete')], [L('Enerji değeri', 'Energy values'), `${dolu} / ${satista(s).length}`, L('Tariften hesaplanıyor', 'Worked out from the recipe')], [L('Kapaktaki tarih', 'Date on the cover'), day(-s.guncel), L('Fiyat değişince yenileniyor', 'Renewed when a price changes')]])}
          <div class="kb-sekme" role="group">${KATEGORI.map(([id, tr, en]) => btn('pkat', id, L(tr, en), '', `aria-pressed="${s.pkat === id}"`)).join('')}</div>
          <div class="kb-ikipano"><ul class="kutu kb-satirlar">${URUNLER.filter(x => x.kat === s.pkat).map(x => { const b = s.bitti.includes(x.id); return `<li class="${b ? 'kapali' : ''}" ${x === u ? 'aria-current="true"' : ''}>${img(`restoran/${x.id}`)}<p><b>${x.no}. ${ad(x)}</b><small>${virgullu([olcu(num(deger(s, x).kcal), 'kcal'), alerjenYazi(deger(s, x))])}</small></p>
            <label class="kb-fiyatyaz"><span>₺</span><input type="number" min="1" step="5" inputmode="numeric" data-bind="fiyatYaz" data-arg="${x.id}" value="${fiyat(s, x)}" aria-label="${L(`${ad(x)} fiyatı`, `Price of ${ad(x)}`)}"></label>
            ${btn('bittiMi', x.id, `<i></i>${b ? L('Bitti', 'Off') : L('Var', 'On')}`, 'kb-anahtar', `role="switch" aria-checked="${!b}"`)}${btn('duzenle', x.id, L('Tarif', 'Recipe'), 'p-dugme', x === u ? 'aria-pressed="true"' : '')}</li>`; }).join('')}</ul>
          <section class="kutu kb-duzen"><header>${img(`restoran/${u.id}`)}<div><h2>${ad(u)}</h2><p>${L(`Bir porsiyon ${num(d.gr)} g`, `One portion is ${num(d.gr)} g`)}</p></div><strong>${num(d.kcal)}<small>${L('kcal', 'kcal')}</small></strong></header>
            <ul>${t.map(([id, g]) => `<li><span>${buyukBas(kisa(id))}${MALZEME[id][3] ? `<small>${buyukBas(kucuk(virgullu([...MALZEME[id][3]].map(alerjenAdi))))}</small>` : ''}</span><label><input type="number" min="0" step="5" inputmode="numeric" data-bind="gram" data-arg="${id}" value="${g}" aria-label="${virgullu([kisa(id), L('gram', 'grams')])}">${L('g', 'g')}</label>${btn('malzemeSil', id, icon('kapat'), '', `aria-label="${L(`${kisa(id)} malzemesini çıkar`, `Remove ${kisa(id)}`)}"`)}</li>`).join('')}</ul>
            <select data-bind="malzemeEkle" aria-label="${L('Malzeme ekle', 'Add an ingredient')}"><option value="">${L('Malzeme ekle', 'Add an ingredient')}</option>${Object.keys(MALZEME).filter(id => !t.some(x => x[0] === id)).map(id => [id, buyukBas(kisa(id))]).sort((a, b) => a[1].localeCompare(b[1], ORI_DIL.yerel)).map(([id, x]) => `<option value="${id}">${x}</option>`).join('')}</select>
            <dl class="kb-ozet">${[[L('Protein', 'Protein'), 0], [L('Yağ', 'Fat'), 1], [L('Karbonhidrat', 'Carbs'), 3], [L('Tuz', 'Salt'), 6]].map(([k, i]) => `<div><dt>${k}</dt><dd>${olcu(ond(d.t[i]), 'g')}</dd></div>`).join('')}</dl>
            <p class="kb-pal">${L('Menüde yazan alerjenler', 'Allergens shown on the menu')}: <b>${alerjenYazi(d)}</b></p>
            ${s.tarif[u.id] ? btn('tarifGeri', '', L('İlk tarife dön', 'Back to the first recipe'), 'p-dugme') : `<p class="kb-pnot">${L('Gramı değiştirin, kalori ve alerjenler menüde kendiliğinden değişsin.', 'Change the grams and the calories and allergens on the menu follow.')}</p>`}</section></div>`;
      },
      fiyat: s => {
        const liste = zamlilar(s), { kat, oran } = s.zam;
        return `<div class="p-bas"><div><h1>${L('Fiyatlar', 'Prices')}</h1><p>${L(`Son değişiklik ${kapakTarihi(s)}. Karekodları yeniden bastırmanız gerekmiyor.`, `Last changed on ${kapakTarihi(s)}. No need to reprint the QR codes.`)}</p></div></div>
          <section class="kutu kb-zam"><label>${L('Hangi ürünler', 'Which dishes')}<select data-bind="zamKat"><option value="hepsi" ${kat === 'hepsi' ? 'selected' : ''}>${L('Bütün menü', 'The whole menu')}</option>${KATEGORI.map(([id, tr, en]) => `<option value="${id}" ${kat === id ? 'selected' : ''}>${L(tr, en)}</option>`).join('')}</select></label>
            <label>${L('Yüzde kaç', 'By how much')}<span class="kb-yuzde">${btn('zamAdim', -1, '−', '', `aria-label="${L('Bir azalt', 'One less')}"`)}<input type="number" data-bind="zamOran" value="${oran}" min="-50" max="100" aria-label="${L('Yüzde', 'Percent')}"><i>%</i>${btn('zamAdim', 1, '+', '', `aria-label="${L('Bir artır', 'One more')}"`)}</span></label>
            ${btn('zamYap', '', oran ? L(`${liste.length} fiyatı değiştir`, `Change ${liste.length} prices`) : L('Fiyatlar aynı kalıyor', 'Prices stay the same'), 'p-dugme ana', oran ? '' : 'disabled')}<p>${L('Yeni fiyatlar 10 liraya yuvarlanıyor, 100 liranın altı 5 liraya.', 'New prices are rounded to ₺10, or to ₺5 below ₺100.')}</p></section>
          <ul class="kutu kb-fiyatlar">${liste.map(([u, eski, yeni]) => `<li><span>${u.no}. ${ad(u)}</span>${eski === yeni ? '' : `<s>${tl(eski)}</s>`}<b>${tl(yeni)}</b></li>`).join('')}</ul>`;
      },
      saat: s => {
        const p = s.calisma[s.saatD], gunAdi = g => { const x = L(...yer.GUNLER[g]); return x[0].toLocaleUpperCase(ORI_DIL.yerel) + x.slice(1); };
        return `<div class="p-bas"><div><h1>${L('Çalışma saatleri', 'Opening hours')}</h1><p>${L('Saati bir kez yazıyorsunuz, sitedeki “açığız” ve “kapalıyız” yazısı kendiliğinden değişiyor.', 'Type your hours once and the “open” or “closed” line on the site changes by itself.')}</p></div></div>
          <div class="kb-sekme" role="group" aria-label="${L('Dükkân', 'Shop')}">${DUKKAN.map(([x], i) => btn('saatDukkan', i, isim(x), '', `aria-pressed="${i === s.saatD}"`)).join('')}</div>
          <p class="kutu kb-simdi" role="status"><small>${L('Sitede şimdi yazan', 'On the site right now')}</small>${yer.durumYaz(p)}</p>
          <div class="kb-ikipano saatler"><section class="kutu"><h2>${L('Haftalık saatler', 'Weekly hours')}</h2><ul class="kb-gunler">${[1, 2, 3, 4, 5, 6, 0].map(g => `<li><b>${gunAdi(g)}</b>${btn('gunAc', g, `<i></i>${p[g] ? L('Açık', 'Open') : L('Kapalı', 'Closed')}`, 'kb-anahtar', `role="switch" aria-checked="${!!p[g]}" aria-label="${gunAdi(g)}"`)}<span>${p[g] ? [0, 1].map(i => saatSec(p[g][i], `data-bind="saatYaz" data-arg="${g}-${i}" aria-label="${virgullu([gunAdi(g), i ? L('kapanış', 'closes') : L('açılış', 'opens')])}"`)).join('<i>–</i>') : ''}</span></li>`).join('')}</ul>
            <p class="kb-pnot">${L('Gece yarısından sonra kapatıyorsanız 02.00’yi seçmeniz yeter, ertesi günün saatiyle karışmaz.', 'If you close after midnight, just pick 02:00. It won’t clash with the next day.')}</p></section>
          <section class="kutu"><h2>${L('Tatiller ve özel günler', 'Holidays and special days')}</h2><ul class="kb-ozeller">${ozelGunler(p).map(t => `<li><span><b>${isim(p.ozelAd[t])}</b><small>${yer.tarihYaz(t, UZUN_GUN)}</small></span><em>${saatYazi(p.ozel[t])}</em>${btn('ozelSil', t, icon('kapat'), '', `aria-label="${L('Bu günü sil', 'Remove this day')}"`)}</li>`).join('') || `<li>${L('Yazılı özel gün yok.', 'No special days yet.')}</li>`}</ul>
            <form class="kb-ozelform" data-submit="ozelEkle"><label>${L('Tarih', 'Date')}<input type="date" name="gun" min="${yer.bugun()}" value="${yer.gunSonra(yer.bugun(), 7)}"></label><label>${L('Adı', 'Name')}<input type="text" name="ad" maxlength="40" placeholder="${L('Bayramın birinci günü', 'First day of the holiday')}"></label>
              <label class="kb-tik"><input type="checkbox" name="kapali">${L('O gün kapalıyız', 'We’re closed that day')}</label><div><label>${L('Açılış', 'Opens')}${saatSec('13.00', 'name="a"')}</label><label>${L('Kapanış', 'Closes')}${saatSec('22.00', 'name="b"')}</label></div>
              <button class="p-dugme ana">${L('Günü ekle', 'Add this day')}</button></form>
            <p class="kb-pnot">${L('O günden üç gün önce sitenin ilk ekranında da yazıyor.', 'It also shows on the first screen of the site from three days before.')}</p></section></div>`;
      },
      kod: s => {
        const { dukkan, masa } = s.kod, [ad_, , , kac] = DUKKAN[dukkan];
        return `<div class="p-bas"><div><h1>${L('Karekodlar', 'QR codes')}</h1><p>${L('Her masanın kendi kodu var. Menü değişince kod aynı kalıyor.', 'Every table has its own code. The code stays the same when the menu changes.')}</p></div></div>
          <div class="kb-ikipano kodlar"><section class="kutu"><h2>${L('Dükkân', 'Shop')}</h2><div class="kb-sekme" role="group">${DUKKAN.map(([x], i) => btn('kodDukkan', i, isim(x), '', `aria-pressed="${i === dukkan}"`)).join('')}</div>
            <h2>${L('Masa', 'Table')}</h2><ul class="kb-masalar">${Array.from({ length: kac }, (_, i) => `<li>${btn('kodMasa', i + 1, i + 1, '', `aria-pressed="${i + 1 === masa}"`)}</li>`).join('')}</ul>
            <p class="kb-pnot">${L('Bu kod gerçekten çalışıyor. Telefonunuzun kamerasını tutun, menü açılsın.', 'This code really works. Point your phone at it and the menu opens.')}</p>
            <h2>${L('Bu masanın adresi', 'This table’s address')}</h2><p class="kb-adres"><bdi dir="ltr">${esc(menuAdresi(s.kod).replace('https://', ''))}</bdi></p><p class="kb-pnot">${L('Masa numarası yalnız bu adresten açılan menüde yazıyor. Sitenize internetten girenler masa numarası görmüyor.', 'The table number only shows on the menu opened from this address. People who find your site online don’t see one.')}</p>
            <a class="p-dugme kb-bak" href="${sayfa(s.kod)}" target="_blank" rel="noopener">${L('Bu masanın menüsünü açın', 'Open this table’s menu')}</a></section>
          <section class="kb-onizle"><div class="kb-kart"><b class="kb-logo">Kor Burger</b><p>${L('Menü burada', 'The menu is here')}</p>${karekodSvg(s.kod)}<small>${L('Telefonunuzun kamerasını tutun, uygulama gerekmez.', 'Point your phone’s camera at it. No app needed.')}</small><span>${virgullu([isim(ad_), L(`Masa ${masa}`, `table ${masa}`)])}</span><em>${KART_NOTU()}</em></div>
            ${btn('kartIndir', '', L('Baskıya hazır indir', 'Download for printing'), 'p-dugme ana')}</section></div>`;
      },
      rakam: s => {
        const toplam = s.okutma, sirala = o => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 6);
        return `<div class="p-bas"><div><h1>${L('Rakamlar', 'Numbers')}</h1><p>${L('Bugün Alsancak’ta menüye bakanlar', 'Who looked at the menu in Alsancak today')}</p></div></div>
          ${kpi([[L('Karekod okutan', 'Scans'), num(toplam), L('Dün bu saatte 161', '161 by this time yesterday')], [L('Bakma süresi', 'Time on the menu'), L('3 dk 10 sn', '3 min 10 s'), L('Ortalama', 'On average')], [L('Başka dilde açan', 'In another language'), L('%27', '27%'), L('Telefonun diline göre açılıyor', 'It opens in the phone’s language')], [L('Yemediğini seçen', 'Used the filter'), num(Object.values(s.elenen).reduce((a, b) => a + b, 0)), L('En çok süt', 'Mostly milk')]])}
          <div class="p-izgara"><div class="yari">${bars(L('Saatlere göre okutma', 'Scans through the day'), s.saat.map((n, i) => [`${11 + i}`, n]))}</div>
          <div class="yari">${ranks(L('En çok bakılan ürünler', 'Most viewed dishes'), sirala(s.bakilan).map(([id, n]) => [ad(urun(id)), n]))}</div>
          <div class="yari">${ranks(L('Misafirlerin telefon dili', 'Guests’ phone languages'), [[L('Türkçe', 'Turkish'), 134], [L('İngilizce', 'English'), 24], [L('Rusça', 'Russian'), 15], [L('Arapça', 'Arabic'), 11]])}</div>
          <div class="yari">${ranks(L('Yemediklerini söyleyenler', 'What guests don’t eat'), sirala(s.elenen).map(([k, n]) => [yemezAdi(k), n]))}</div>
          <section class="kutu kb-canli"><h2>${L('Az önce bakılanlar', 'Just viewed')}</h2><ul>${s.son.map(([m, id, t]) => `<li>${img(`restoran/${id}`)}<span><b>${ad(urun(id))}</b><small>${m ? L(`Masa ${m}`, `Table ${m}`) : L('Web sitesinden', 'From the website')}</small></span><time>${vakit(t)}</time></li>`).join('')}</ul></section></div>`;
      }
    }
  },

  film: {
    title: ['Kor Burger tanıtım videosu', 'Kor Burger promo video'],
    text: ['Instagram’da ve TikTok’ta akşam yemeği saatinde çıkıyor. Dükkândaki ekranda da sessiz dönüyor.', 'Runs on Instagram and TikTok around dinner time, and plays without sound on the screen in the shop.'],
    muzik: 'Loopster', diller: ['en', 'ru', 'ar'], sesler: ['tr', 'en', 'ru', 'ar'],
    ses: ['Kıymayı her sabah kendimiz çekiyoruz, köfteyi kömür ateşinde pişiriyoruz. Cheddar’ı bol, sosunu da biz yapıyoruz. Masadaki karekodu okutun, içinde ne var, kaç kalori, hepsi yazıyor. Alsancak’tayız, gece ikiye kadar.', 'We mince the beef ourselves every morning and grill it over charcoal. Plenty of cheddar, and we make the sauce too. Scan the code on your table and see what’s in it, calories and all. We’re in Alsancak, open until two.'],
    post: ['Izgara yandı 🔥 Kıbrıs Şehitleri’ndeyiz, gece 02.00’ye kadar. İçinde ne var, kaç kalori, masadaki karekodda yazıyor. #korburger #alsancak', 'The grill is on 🔥 Find us on Kıbrıs Şehitleri Street until 2 am. Ingredients and calories are on the QR code at your table. #korburger #alsancak'],
    scenes: [
      { text: ['Kömür ateşinde dana köfte', 'Beef grilled over charcoal'], shot: ['Izgarada köfte', 'Patty on the grill'] },
      { text: ['Bol cheddar', 'Plenty of cheddar'], shot: ['Eriyen cheddar', 'Melting cheddar'] },
      { text: ['Üç köfte, üç dilim cheddar', 'Three patties, three slices'], at: 'alt', shot: ['Üç katlı burger', 'Triple burger'] },
      { text: ['Sosunu da biz yapıyoruz', 'We make the sauce too'], shot: ['Kor sosu', 'Kor sauce'] },
      { text: ['İçinde ne var, kaç kalori?', 'What’s in it? It’s all here'], at: 'ust', shot: ['Telefonda menü', 'The menu on a phone'] },
      { text: ['Gece 02.00’ye kadar', 'Open until 2 am'], small: ['Kıbrıs Şehitleri Cd. 128, Alsancak', '128 Kıbrıs Şehitleri Cd., Alsancak'], cta: ['Yol tarifi al', 'Get directions'], shot: ['Dükkân', 'The shop'] }
    ]
  }
});
