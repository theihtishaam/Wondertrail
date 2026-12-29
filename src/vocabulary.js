// Aligned topics for sight words, listening and writing. Columns must remain in concept order.
const wordsets = {};
function vocabSet(code, row) {
    const list = row.split('|');
    if (list.length !== 36 || list.some(x => !x) || !packs[code])
        throw new Error('Check vocabulary ' + code + ' ' + list.length);
    wordsets[code] = list;
}
vocabSet('en', 'Cat|Dog|Bird|Fish|Horse|Rabbit|Elephant|Lion|Cow|Butterfly|Apple|Banana|Orange|Bread|Rice|Milk|Egg|Cheese|Carrot|Grapes|Red|Blue|Green|Yellow|Black|White|Pink|Purple|Chair|Table|Door|Window|Bed|Shoe|Bag|Pencil');
vocabSet('ar', 'قطة|كلب|طائر|سمكة|حصان|أرنب|فيل|أسد|بقرة|فراشة|تفاحة|موزة|برتقالة|خبز|أرز|حليب|بيضة|جبن|جزرة|عنب|أحمر|أزرق|أخضر|أصفر|أسود|أبيض|وردي|بنفسجي|كرسي|طاولة|باب|نافذة|سرير|حذاء|حقيبة|قلم رصاص');
vocabSet('ur', 'بلی|کتا|پرندہ|مچھلی|گھوڑا|خرگوش|ہاتھی|شیر|گائے|تتلی|سیب|کیلا|سنگترہ|روٹی|چاول|دودھ|انڈا|پنیر|گاجر|انگور|سرخ|نیلا|سبز|پیلا|کالا|سفید|گلابی|جامنی|کرسی|میز|دروازہ|کھڑکی|بستر|جوتا|بیگ|پنسل');
vocabSet('hi', 'बिल्ली|कुत्ता|पक्षी|मछली|घोड़ा|खरगोश|हाथी|शेर|गाय|तितली|सेब|केला|संतरा|रोटी|चावल|दूध|अंडा|पनीर|गाजर|अंगूर|लाल|नीला|हरा|पीला|काला|सफ़ेद|गुलाबी|बैंगनी|कुर्सी|मेज़|दरवाज़ा|खिड़की|बिस्तर|जूता|बैग|पेंसिल');
vocabSet('bn', 'বিড়াল|কুকুর|পাখি|মাছ|ঘোড়া|খরগোশ|হাতি|সিংহ|গরু|প্রজাপতি|আপেল|কলা|কমলা|রুটি|ভাত|দুধ|ডিম|পনির|গাজর|আঙুর|লাল|নীল|সবুজ|হলুদ|কালো|সাদা|গোলাপি|বেগুনি|চেয়ার|টেবিল|দরজা|জানালা|বিছানা|জুতা|ব্যাগ|পেন্সিল');
vocabSet('pa', 'ਬਿੱਲੀ|ਕੁੱਤਾ|ਪੰਛੀ|ਮੱਛੀ|ਘੋੜਾ|ਖਰਗੋਸ਼|ਹਾਥੀ|ਸ਼ੇਰ|ਗਾਂ|ਤਿਤਲੀ|ਸੇਬ|ਕੇਲਾ|ਸੰਤਰਾ|ਰੋਟੀ|ਚੌਲ|ਦੁੱਧ|ਅੰਡਾ|ਪਨੀਰ|ਗਾਜਰ|ਅੰਗੂਰ|ਲਾਲ|ਨੀਲਾ|ਹਰਾ|ਪੀਲਾ|ਕਾਲਾ|ਚਿੱਟਾ|ਗੁਲਾਬੀ|ਜਾਮਨੀ|ਕੁਰਸੀ|ਮੇਜ਼|ਦਰਵਾਜ਼ਾ|ਖਿੜਕੀ|ਬਿਸਤਰਾ|ਜੁੱਤਾ|ਬੈਗ|ਪੈਨਸਿਲ');
vocabSet('fa', 'گربه|سگ|پرنده|ماهی|اسب|خرگوش|فیل|شیر جنگل|گاو|پروانه|سیب|موز|پرتقال|نان|برنج|شیر خوراکی|تخم مرغ|پنیر|هویج|انگور|قرمز|آبی|سبز|زرد|سیاه|سفید|صورتی|بنفش|صندلی|میز|در|پنجره|تخت|کفش|کیف|مداد');
vocabSet('ps', 'پیشو|سپی|مرغه|کب|آس|سوی|فیل|زمری|غوا|تیتلی|مڼه|کېله|مالټه|ډوډۍ|وریجې|شیدې|هګۍ|پنیر|ګازره|انګور|سور|آبي|شین|ژېړ|تور|سپین|ګلابي|بنفش|څوکۍ|مېز|دروازه|کړکۍ|کټ|بوټ|کڅوړه|پنسل');
vocabSet('zh-CN', '猫|狗|鸟|鱼|马|兔子|大象|狮子|奶牛|蝴蝶|苹果|香蕉|橙子|面包|米饭|牛奶|鸡蛋|奶酪|胡萝卜|葡萄|红色|蓝色|绿色|黄色|黑色|白色|粉色|紫色|椅子|桌子|门|窗户|床|鞋子|包|铅笔');
vocabSet('ja', '猫|犬|鳥|魚|馬|うさぎ|ゾウ|ライオン|牛|ちょうちょ|りんご|バナナ|オレンジ|パン|ご飯|牛乳|卵|チーズ|にんじん|ぶどう|赤|青|緑|黄色|黒|白|ピンク|紫|椅子|テーブル|ドア|窓|ベッド|靴|かばん|鉛筆');
vocabSet('ko', '고양이|개|새|물고기|말|토끼|코끼리|사자|소|나비|사과|바나나|오렌지|빵|밥|우유|달걀|치즈|당근|포도|빨간색|파란색|초록색|노란색|검은색|흰색|분홍색|보라색|의자|탁자|문|창문|침대|신발|가방|연필');
vocabSet('es', 'Gato|Perro|Pájaro|Pez|Caballo|Conejo|Elefante|León|Vaca|Mariposa|Manzana|Plátano|Naranja|Pan|Arroz|Leche|Huevo|Queso|Zanahoria|Uvas|Rojo|Azul|Verde|Amarillo|Negro|Blanco|Rosa|Morado|Silla|Mesa|Puerta|Ventana|Cama|Zapato|Bolsa|Lápiz');
vocabSet('fr', 'Chat|Chien|Oiseau|Poisson|Cheval|Lapin|Éléphant|Lion|Vache|Papillon|Pomme|Banane|Orange|Pain|Riz|Lait|Œuf|Fromage|Carotte|Raisins|Rouge|Bleu|Vert|Jaune|Noir|Blanc|Rose|Violet|Chaise|Table|Porte|Fenêtre|Lit|Chaussure|Sac|Crayon');
vocabSet('de', 'Katze|Hund|Vogel|Fisch|Pferd|Kaninchen|Elefant|Löwe|Kuh|Schmetterling|Apfel|Banane|Orange|Brot|Reis|Milch|Ei|Käse|Karotte|Weintrauben|Rot|Blau|Grün|Gelb|Schwarz|Weiß|Rosa|Lila|Stuhl|Tisch|Tür|Fenster|Bett|Schuh|Tasche|Bleistift');
vocabSet('pt', 'Gato|Cão|Pássaro|Peixe|Cavalo|Coelho|Elefante|Leão|Vaca|Borboleta|Maçã|Banana|Laranja|Pão|Arroz|Leite|Ovo|Queijo|Cenoura|Uvas|Vermelho|Azul|Verde|Amarelo|Preto|Branco|Rosa|Roxo|Cadeira|Mesa|Porta|Janela|Cama|Sapato|Bolsa|Lápis');
vocabSet('it', 'Gatto|Cane|Uccello|Pesce|Cavallo|Coniglio|Elefante|Leone|Mucca|Farfalla|Mela|Banana|Arancia|Pane|Riso|Latte|Uovo|Formaggio|Carota|Uva|Rosso|Blu|Verde|Giallo|Nero|Bianco|Rosa|Viola|Sedia|Tavolo|Porta|Finestra|Letto|Scarpa|Borsa|Matita');
vocabSet('ru', 'Кошка|Собака|Птица|Рыба|Лошадь|Кролик|Слон|Лев|Корова|Бабочка|Яблоко|Банан|Апельсин|Хлеб|Рис|Молоко|Яйцо|Сыр|Морковь|Виноград|Красный|Синий|Зелёный|Жёлтый|Чёрный|Белый|Розовый|Фиолетовый|Стул|Стол|Дверь|Окно|Кровать|Ботинок|Сумка|Карандаш');
vocabSet('tr', 'Kedi|Köpek|Kuş|Balık|At|Tavşan|Fil|Aslan|İnek|Kelebek|Elma|Muz|Portakal|Ekmek|Pirinç|Süt|Yumurta|Peynir|Havuç|Üzüm|Kırmızı|Mavi|Yeşil|Sarı|Siyah|Beyaz|Pembe|Mor|Sandalye|Masa|Kapı|Pencere|Yatak|Ayakkabı|Çanta|Kurşun kalem');
vocabSet('id', 'Kucing|Anjing|Burung|Ikan|Kuda|Kelinci|Gajah|Singa|Sapi|Kupu-kupu|Apel|Pisang|Jeruk|Roti|Nasi|Susu|Telur|Keju|Wortel|Anggur|Merah|Biru|Hijau|Kuning|Hitam|Putih|Merah muda|Ungu|Kursi|Meja|Pintu|Jendela|Tempat tidur|Sepatu|Tas|Pensil');
vocabSet('fil', 'Pusa|Aso|Ibon|Isda|Kabayo|Kuneho|Elepante|Leon|Baka|Paruparo|Mansanas|Saging|Kahel|Tinapay|Kanin|Gatas|Itlog|Keso|Karot|Ubas|Pula|Asul|Berde|Dilaw|Itim|Puti|Rosas|Lila|Upuan|Mesa|Pinto|Bintana|Kama|Sapatos|Bag|Lapis');
vocabSet('vi', 'Mèo|Chó|Chim|Cá|Ngựa|Thỏ|Voi|Sư tử|Bò|Bướm|Táo|Chuối|Cam|Bánh mì|Cơm|Sữa|Trứng|Phô mai|Cà rốt|Nho|Đỏ|Xanh dương|Xanh lá cây|Vàng|Đen|Trắng|Hồng|Tím|Ghế|Bàn|Cửa ra vào|Cửa sổ|Giường|Giày|Túi|Bút chì');
vocabSet('th', 'แมว|สุนัข|นก|ปลา|ม้า|กระต่าย|ช้าง|สิงโต|วัว|ผีเสื้อ|แอปเปิล|กล้วย|ส้ม|ขนมปัง|ข้าว|นม|ไข่|ชีส|แครอต|องุ่น|สีแดง|สีน้ำเงิน|สีเขียว|สีเหลือง|สีดำ|สีขาว|สีชมพู|สีม่วง|เก้าอี้|โต๊ะ|ประตู|หน้าต่าง|เตียง|รองเท้า|กระเป๋า|ดินสอ');
vocabSet('ta', 'பூனை|நாய்|பறவை|மீன்|குதிரை|முயல்|யானை|சிங்கம்|பசு|பட்டாம்பூச்சி|ஆப்பிள்|வாழைப்பழம்|ஆரஞ்சு|ரொட்டி|சாதம்|பால்|முட்டை|பாலாடைக்கட்டி|கேரட்|திராட்சை|சிவப்பு|நீலம்|பச்சை|மஞ்சள்|கருப்பு|வெள்ளை|இளஞ்சிவப்பு|ஊதா|நாற்காலி|மேசை|கதவு|ஜன்னல்|படுக்கை|காலணி|பை|பென்சில்');
vocabSet('ml', 'പൂച്ച|നായ|പക്ഷി|മീൻ|കുതിര|മുയൽ|ആന|സിംഹം|പശു|ചിത്രശലഭം|ആപ്പിൾ|വാഴപ്പഴം|ഓറഞ്ച്|റൊട്ടി|ചോറ്|പാൽ|മുട്ട|ചീസ്|കാരറ്റ്|മുന്തിരി|ചുവപ്പ്|നീല|പച്ച|മഞ്ഞ|കറുപ്പ്|വെള്ള|പിങ്ക്|പർപ്പിൾ|കസേര|മേശ|വാതിൽ|ജനൽ|കിടക്ക|ഷൂ|ബാഗ്|പെൻസിൽ');
vocabSet('te', 'పిల్లి|కుక్క|పక్షి|చేప|గుర్రం|కుందేలు|ఏనుగు|సింహం|ఆవు|సీతాకోకచిలుక|ఆపిల్|అరటిపండు|నారింజ|రొట్టె|అన్నం|పాలు|గుడ్డు|చీజ్|క్యారెట్|ద్రాక్ష|ఎరుపు|నీలం|ఆకుపచ్చ|పసుపు|నలుపు|తెలుపు|గులాబీ|ఊదా|కుర్చీ|బల్ల|తలుపు|కిటికీ|మంచం|బూటు|సంచి|పెన్సిల్');
vocabSet('sw', 'Paka|Mbwa|Ndege|Samaki|Farasi|Sungura|Tembo|Simba|Ng’ombe|Kipepeo|Tofaa|Ndizi|Chungwa|Mkate|Wali|Maziwa|Yai|Jibini|Karoti|Zabibu|Nyekundu|Bluu|Kijani|Njano|Nyeusi|Nyeupe|Waridi|Zambarau|Kiti|Meza|Mlango|Dirisha|Kitanda|Kiatu|Mfuko|Penseli');
vocabSet('he', 'חתול|כלב|ציפור|דג|סוס|ארנב|פיל|אריה|פרה|פרפר|תפוח|בננה|תפוז|לחם|אורז|חלב|ביצה|גבינה|גזר|ענבים|אדום|כחול|ירוק|צהוב|שחור|לבן|ורוד|סגול|כיסא|שולחן|דלת|חלון|מיטה|נעל|תיק|עיפרון');
vocabSet('el', 'Γάτα|Σκύλος|Πουλί|Ψάρι|Άλογο|Κουνέλι|Ελέφαντας|Λιοντάρι|Αγελάδα|Πεταλούδα|Μήλο|Μπανάνα|Πορτοκάλι|Ψωμί|Ρύζι|Γάλα|Αυγό|Τυρί|Καρότο|Σταφύλια|Κόκκινο|Μπλε|Πράσινο|Κίτρινο|Μαύρο|Λευκό|Ροζ|Μωβ|Καρέκλα|Τραπέζι|Πόρτα|Παράθυρο|Κρεβάτι|Παπούτσι|Τσάντα|Μολύβι');
vocabSet('nl', 'Kat|Hond|Vogel|Vis|Paard|Konijn|Olifant|Leeuw|Koe|Vlinder|Appel|Banaan|Sinaasappel|Brood|Rijst|Melk|Ei|Kaas|Wortel|Druiven|Rood|Blauw|Groen|Geel|Zwart|Wit|Roze|Paars|Stoel|Tafel|Deur|Raam|Bed|Schoen|Tas|Potlood');
vocabSet('pl', 'Kot|Pies|Ptak|Ryba|Koń|Królik|Słoń|Lew|Krowa|Motyl|Jabłko|Banan|Pomarańcza|Chleb|Ryż|Mleko|Jajko|Ser|Marchewka|Winogrona|Czerwony|Niebieski|Zielony|Żółty|Czarny|Biały|Różowy|Fioletowy|Krzesło|Stół|Drzwi|Okno|Łóżko|But|Torba|Ołówek');
const extraSymbols = Array.from('🐱🐶🐦🐟🐴🐰🐘🦁🐮🦋🍎🍌🍊🍞🍚🥛🥚🧀🥕🍇🔴🔵🟢🟡⚫⚪🩷🟣🪑🪵🚪🪟🛏👟🎒✏');
// Stand-alone counting forms, in numeric order. Japanese uses yon, nana and kyū.
const countingWords = {};
for (const [code, line] of Object.entries({
    en: 'one two three four five six seven eight nine ten',
    ar: 'واحد اثنان ثلاثة أربعة خمسة ستة سبعة ثمانية تسعة عشرة',
    ur: 'ایک دو تین چار پانچ چھ سات آٹھ نو دس',
    hi: 'एक दो तीन चार पाँच छह सात आठ नौ दस',
    bn: 'এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ',
    pa: 'ਇੱਕ ਦੋ ਤਿੰਨ ਚਾਰ ਪੰਜ ਛੇ ਸੱਤ ਅੱਠ ਨੌਂ ਦਸ',
    fa: 'یک دو سه چهار پنج شش هفت هشت نه ده',
    ps: 'یو دوه درې څلور پنځه شپږ اووه اته نهه لس',
    'zh-CN': '一 二 三 四 五 六 七 八 九 十',
    ja: 'いち に さん よん ご ろく なな はち きゅう じゅう',
    ko: '하나 둘 셋 넷 다섯 여섯 일곱 여덟 아홉 열',
    es: 'uno dos tres cuatro cinco seis siete ocho nueve diez',
    fr: 'un deux trois quatre cinq six sept huit neuf dix',
    de: 'eins zwei drei vier fünf sechs sieben acht neun zehn',
    pt: 'um dois três quatro cinco seis sete oito nove dez',
    it: 'uno due tre quattro cinque sei sette otto nove dieci',
    ru: 'один два три четыре пять шесть семь восемь девять десять',
    tr: 'bir iki üç dört beş altı yedi sekiz dokuz on',
    id: 'satu dua tiga empat lima enam tujuh delapan sembilan sepuluh',
    fil: 'isa dalawa tatlo apat lima anim pito walo siyam sampu',
    vi: 'một hai ba bốn năm sáu bảy tám chín mười',
    th: 'หนึ่ง สอง สาม สี่ ห้า หก เจ็ด แปด เก้า สิบ',
    ta: 'ஒன்று இரண்டு மூன்று நான்கு ஐந்து ஆறு ஏழு எட்டு ஒன்பது பத்து',
    ml: 'ഒന്ന് രണ്ട് മൂന്ന് നാല് അഞ്ച് ആറ് ഏഴ് എട്ട് ഒമ്പത് പത്ത്',
    te: 'ఒకటి రెండు మూడు నాలుగు ఐదు ఆరు ఏడు ఎనిమిది తొమ్మిది పది',
    sw: 'moja mbili tatu nne tano sita saba nane tisa kumi',
    he: 'אחת שתיים שלוש ארבע חמש שש שבע שמונה תשע עשר',
    el: 'ένα δύο τρία τέσσερα πέντε έξι επτά οκτώ εννέα δέκα',
    nl: 'één twee drie vier vijf zes zeven acht negen tien',
    pl: 'jeden dwa trzy cztery pięć sześć siedem osiem dziewięć dziesięć'
})) {
    countingWords[code] = line.split(' ');
    if (!packs[code] || countingWords[code].length !== 10 || new Set(countingWords[code]).size !== 10)
        throw Error('Counting words ' + code);
}
const outdoors = {};
const naturePictures = ['☀️', '🌙', '⭐', '☁️', '🌧️', '🌳', '🌷', '🍃', '🏔️', '🌊'];
for (const [code, words] of Object.entries({
    en: 'Sun|Moon|Star|Cloud|Rain|Tree|Flower|Leaf|Mountain|Sea',
    ar: 'شمس|قمر|نجمة|سحابة|مطر|شجرة|زهرة|ورقة شجر|جبل|بحر',
    ur: 'سورج|چاند|ستارہ|بادل|بارش|درخت|پھول|پتّا|پہاڑ|سمندر',
    hi: 'सूरज|चाँद|तारा|बादल|बारिश|पेड़|फूल|पत्ता|पहाड़|समुद्र',
    bn: 'সূর্য|চাঁদ|তারা|মেঘ|বৃষ্টি|গাছ|ফুল|পাতা|পাহাড়|সমুদ্র',
    pa: 'ਸੂਰਜ|ਚੰਦ|ਤਾਰਾ|ਬੱਦਲ|ਮੀਂਹ|ਰੁੱਖ|ਫੁੱਲ|ਪੱਤਾ|ਪਹਾੜ|ਸਮੁੰਦਰ',
    fa: 'خورشید|ماه|ستاره|ابر|باران|درخت|گل|برگ|کوه|دریا',
    ps: 'لمر|سپوږمۍ|ستوری|ورېځ|باران|ونه|ګل|پاڼه|غر|سمندر',
    'zh-CN': '太阳|月亮|星星|云|雨|树|花|叶子|山|海',
    ja: '太陽|月|星|雲|雨|木|花|葉|山|海',
    ko: '해|달|별|구름|비|나무|꽃|잎|산|바다',
    es: 'Sol|Luna|Estrella|Nube|Lluvia|Árbol|Flor|Hoja|Montaña|Mar',
    fr: 'Soleil|Lune|Étoile|Nuage|Pluie|Arbre|Fleur|Feuille|Montagne|Mer',
    de: 'Sonne|Mond|Stern|Wolke|Regen|Baum|Blume|Blatt|Berg|Meer',
    pt: 'Sol|Lua|Estrela|Nuvem|Chuva|Árvore|Flor|Folha|Montanha|Mar',
    it: 'Sole|Luna|Stella|Nuvola|Pioggia|Albero|Fiore|Foglia|Montagna|Mare',
    ru: 'Солнце|Луна|Звезда|Облако|Дождь|Дерево|Цветок|Лист|Гора|Море',
    tr: 'Güneş|Ay|Yıldız|Bulut|Yağmur|Ağaç|Çiçek|Yaprak|Dağ|Deniz',
    id: 'Matahari|Bulan|Bintang|Awan|Hujan|Pohon|Bunga|Daun|Gunung|Laut',
    fil: 'Araw|Buwan|Bituin|Ulap|Ulan|Puno|Bulaklak|Dahon|Bundok|Dagat',
    vi: 'Mặt trời|Mặt trăng|Ngôi sao|Đám mây|Mưa|Cây|Hoa|Lá|Núi|Biển',
    th: 'ดวงอาทิตย์|ดวงจันทร์|ดาว|เมฆ|ฝน|ต้นไม้|ดอกไม้|ใบไม้|ภูเขา|ทะเล',
    ta: 'சூரியன்|நிலா|நட்சத்திரம்|மேகம்|மழை|மரம்|பூ|இலை|மலை|கடல்',
    ml: 'സൂര്യൻ|ചന്ദ്രൻ|നക്ഷത്രം|മേഘം|മഴ|മരം|പൂവ്|ഇല|മല|കടൽ',
    te: 'సూర్యుడు|చంద్రుడు|నక్షత్రం|మేఘం|వర్షం|చెట్టు|పువ్వు|ఆకు|పర్వతం|సముద్రం',
    sw: 'Jua|Mwezi|Nyota|Wingu|Mvua|Mti|Ua|Jani|Mlima|Bahari',
    he: 'שמש|ירח|כוכב|ענן|גשם|עץ|פרח|עלה|הר|ים',
    el: 'Ήλιος|Φεγγάρι|Αστέρι|Σύννεφο|Βροχή|Δέντρο|Λουλούδι|Φύλλο|Βουνό|Θάλασσα',
    nl: 'Zon|Maan|Ster|Wolk|Regen|Boom|Bloem|Blad|Berg|Zee',
    pl: 'Słońce|Księżyc|Gwiazda|Chmura|Deszcz|Drzewo|Kwiat|Liść|Góra|Morze'
})) {
    outdoors[code] = words.split('|');
    if (!packs[code] || outdoors[code].length !== 10 || new Set(outdoors[code]).size !== 10)
        throw Error('Outdoors ' + code);
}
