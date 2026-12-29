// Concrete pictures for the first words. Keep this set separate from the game pieces.
const wordPictures = {
    0: '<circle cx="50" cy="50" r="43" fill="#fec44f"/><path d="M32 50v-8m35 8v-8M30 61q20 23 40 0" fill="none" stroke="#613d30" stroke-width="7"/><circle cx="22" cy="56" r="5" fill="#f68b51"/><circle cx="78" cy="56" r="5" fill="#f68b51"/>',
    1: '<path fill="#f35868" d="M50 90 C-55 21 26 -18 50 24 C74 -18 155 21 50 90"/><path d="M18 33q1-12 14-12" fill="none" stroke="white" stroke-width="6"/>',
    2: '<circle cx="50" cy="50" r="45" fill="#098461"/><path d="M25 53l17 16 33-37" fill="none" stroke="white" stroke-width="11"/>',
    3: '<circle cx="50" cy="50" r="45" fill="#dc4e40"/><path d="M31 31l38 38m-38 0 38-38" fill="none" stroke="white" stroke-width="10"/>',
    4: '<path d="M50 3C46 15 14 44 14 61a36 36 0 0 0 72 0C86 44 54 15 50 3" fill="#3289e0"/><path d="M49 8Q65 61 26 86Q-6 64 49 8" fill="#64cff6"/><path d="M30 60q0-7 8-18" fill="none" stroke="white" stroke-width="7"/>',
    5: range(12).map(i => '<path d="M50 4v11" stroke="#f89d27" stroke-width="7" transform="rotate(' + 30 * i + ' 50 50)"/>').join('') + '<circle cx="50" cy="50" r="28" fill="#ffbe23"/><path d="M32 43q4-10 16-12" fill="none" stroke="#fff09d" stroke-width="5"/>',
    6: '<circle cx="50" cy="50" r="48" fill="#1d365f"/><path fill="#ffe37e" d="M49 14a36 36 0 1 0 34 52A39 39 0 0 1 49 14"/><path d="M70 16l4 11 11 4-11 4-4 12-4-12-11-4 11-4z" fill="#fff"/>',
    8: '<path d="M70 31V13h10v30" fill="#9e5344"/><path d="M15 44L50 14l35 30v46H15Z" fill="#ffcf7c"/><path d="M7 47L50 8l43 39" stroke="#e6593e" stroke-width="10" fill="none"/><path d="M28 90V59h21v31" fill="#86543c"/><path d="M57 57h18v18H57Z" fill="#8ed4ff" stroke="white" stroke-width="4"/>',
    9: '<ellipse cx="50" cy="91" rx="31" ry="6" fill="#91d17b"/><path d="M43 56h13l4 36H39Z" fill="#915439"/><circle cx="50" cy="31" r="29" fill="#87c758"/><circle cx="31" cy="46" r="25" fill="#50ac62"/><circle cx="68" cy="45" r="26" fill="#289565"/><path d="M50 65V32M49 55 31 42m20 11 16-15" fill="none" stroke="#2c6342" stroke-width="6"/>'
};
function termIcon(i) {
    if (i >= 70 && i < 80)
        return h('span', { class: 'wordPicture', 'aria-hidden': 'true' }, naturePictures[i - 70]);
    if (i >= 60 && i < 70)
        return pic(svg('<text x="50" y="50" text-anchor="middle" font-size="46" fill="currentColor" font-weight="bold">' + (i - 59) + '</text>' + range(i - 59).map(j => '<circle r="7" cx="' + (10 + j % 5 * 20) + '" cy="' + (67 + 19 * Math.floor(j / 5)) + '" fill="#128976"/>').join('')), 'badge');
    if (i === 53)
        return pic(svg('<path fill="#bc7444" d="M17 45h12v45H17zm54 0h12v45H71z"/><rect x="6" y="29" width="88" height="23" rx="5" fill="#de9757"/><path d="M6 29l14-14h60l14 14" fill="#ffc681"/>'), 'badge');
    if (i >= 44 && i < 52)
        return pic(svg('<circle cx="50" cy="50" r="39" stroke="#8195ad" stroke-width="2" fill="' + ['#dd383d', '#1777d1', '#30a25a', '#ffd323', '#171c22', 'white', '#f783ae', '#8547b3'][i - 44] + '"/>'), 'badge');
    if (i >= 24 && i < 60)
        return h('span', { class: 'wordPicture', 'aria-hidden': 'true' }, extraSymbols[i - 24]);
    if (i >= 10 && i <= 12)
        return pic(svg(range(i - 9).map(j => '<circle cx="' + (50 + (j - (i - 10) * .5) * 32) + '" cy="50" r="14" fill="#049986"/>').join('')), 'badge');
    if (wordPictures[i])
        return pic(svg('<g stroke-linecap="round" stroke-linejoin="round">' + wordPictures[i] + '</g>'), 'badge');
    return badge(['mountain', 'pack', 'book', 'world', 'pencil', 'compass', 'coin', 'lamp', 'clock', 'puzzle', 'clock'][i - 13] || 'book');
}
const pronunciations = {
    'zh-CN': "nǐ hǎo|xièxie|shì|bù|shuǐ|tàiyáng|yuèliang|shū|fángzi|shù|yī|èr|sān|zǎoshang hǎo|zàijiàn|qǐng|nǐ hǎo ma|nǐ jiào shénme míngzi|chēzhàn zài nǎlǐ|zhège duōshao qián|wǒ xūyào bāngzhù|qǐng shuō màn yīdiǎn|wǒ bù míngbai|míngtiān jiàn".split('|'),
    hi: "namaste|dhanyavād|hā̃|nahī̃|pānī|sūraj|chā̃d|kitāb|ghar|peṛ|ek|do|tīn|suprabhāt|alvidā|kṛpayā|āp kaise haĩ|āpkā nām kyā hai|sṭeshan kahā̃ hai|yah kitne kā hai|mujhe madad chāhiye|kṛpayā dhīre boliye|mujhe samajh nahī̃ āyā|kal milte haĩ".split('|'),
    ja: "konnichiwa|arigatō|hai|iie|mizu|taiyō|tsuki|hon|ie|ki|ichi|ni|san|ohayō gozaimasu|sayōnara|onegai shimasu|ogenki desu ka|onamae wa nan desu ka|eki wa doko desu ka|kore wa ikura desu ka|tasuke ga hitsuyō desu|yukkuri hanashite kudasai|wakarimasen|mata ashita".split('|'),
    ar: "marḥaban|shukran|naʿam|lā|māʾ|shams|qamar|kitāb|bayt|shajara|wāḥid|ithnān|thalātha|ṣabāḥ al-khayr|maʿa as-salāma|min faḍlik|kayfa ḥāluk|mā ismuk|ayna al-maḥaṭṭa|kam siʿr hādhā|aḥtāju ilā musāʿada|taḥaddath bibuṭʾ min faḍlik|lā afham|arāka ghadan".split('|'),
    ur: "assalāmu alaikum|shukriya|hā̃|nahī̃|pānī|sūraj|chānd|kitāb|ghar|darakht|ek|do|tīn|subah bakhair|khudā hāfiz|barāh-e karam|āp kaise haĩ|āp kā nām kyā hai|station kahā̃ hai|yeh kitne kā hai|mujhe madad chāhiye|barāh-e karam āhista bolẽ|mujhe samajh nahī̃ āī|kal milẽ ge".split('|')
};
// The directory is independent from the list of authored courses.
const languageTags = 'aa ab ae af ak am an ar as av ay az ba be bg bh bi bm bn bo br bs ca ce ch co cr cs cu cv cy da de dv dz ee el en eo es et eu fa ff fi fj fo fr fy ga gd gl gn gu gv ha he hi ho hr ht hu hy hz ia id ie ig ii ik io is it iu ja jv ka kg ki kj kk kl km kn ko kr ks ku kv kw ky la lb lg li ln lo lt lu lv mg mh mi mk ml mn mr ms mt my na nb nd ne ng nl nn no nr nv ny oc oj om or os pa pi pl ps pt qu rm rn ro ru rw sa sc sd se sg si sk sl sm sn so sq sr ss st su sv sw ta te tg th ti tk tl tn to tr ts tt tw ty ug uk ur uz ve vi vo wa wo xh yi yo za zh zu zh-TW yue fil bal ckb lah skr bho mai'.split(' ');
function languageDirectory(change) {
    let dn;
    try {
        dn = new Intl.DisplayNames([primary(), 'en'], { type: 'language' });
    }
    catch { }
    const label = (k) => {
        try {
            return dn?.of(k) || k;
        }
        catch {
            return k;
        }
    };
    const extra = languageTags.filter(k => !packs[k] && !['zh', 'tl'].includes(k)).map(k => [k, label(k)]).sort((a, b) => a[1].localeCompare(b[1], primary()));
    return h("select", { "aria-label": "More languages", onchange: (e) => {
            const v = e.target.value;
            if (v)
                change(v);
        } },
        h("option", { value: "" }, "More languages \u00B7 add your words"),
        extra.map(([k, n]) => h("option", { value: k },
            n,
            " \u00B7 ",
            k)));
}
const translatedNames = {};
const orderOfGames = 'basket trace paint abc count shapes pairs math words tech route nature history timeline fractions sequence algebra money life logic memory sudoku odd repeat amount rainbow size jigsaw trailmix lights pyramid clock tables missing units area percent roman geo space opposite language code flags order balance date capitals elements wildlife digital riddles years mirror echo blend spot sliding tower pour wordsgrid buildsum squares project calculate alphabet garden pizza settime sentences lab synonyms'.split(' ');
function registerNames(language, line) {
    const labels = line.split('|');
    if (labels.length !== orderOfGames.length)
        throw Error('Incomplete list ' + language);
    translatedNames[language] = Object.fromEntries(orderOfGames.map((id, i) => [id, labels[i]]));
}
registerNames('ar', 'سلّة السوق|كتابة الحروف الإنجليزية|التلوين|طابق الحروف|عدّ النجوم|ابحث عن الشكل|طابق الصور|حساب ذهني|كوّن كلمة|أساسيات الحاسوب|مسار الروبوت|الطبيعة|تاريخ العالم|الخط الزمني|الكسور|تسلسل الأعداد|أوجد المجهول|حسابات يومية|خيارات ذكية|ألغاز منطقية|تذكّر النجوم|سودوكو صغيرة|ابحث عن المختلف|أكمل النمط|أكثر أم أقل|طابق الألوان|كبير وصغير|ركّب الصورة|متاهة الكنز|الفوانيس|هرم الأعداد|كم الساعة؟|جدول الضرب|العلامة الناقصة|وحدات القياس|الهندسة|النسب المئوية|الأرقام الرومانية|أطلس العالم|علوم الفضاء|الكلمات المتضادة|اللغة الإنجليزية|تتبّع البرنامج|اتجاهات البوصلة|رتّب الأعداد|وازن الطرفين|ألغاز التقويم|عواصم العالم|مختبر العناصر|محقق الحيوانات|أدوات رقمية|ما أنا؟|عام بعد عام|فسيفساء المرآة|تذكّر الترتيب|مزج الألوان|اكتشف التغييرات|مربعات منزلقة|نقل البرج|تحدي الماء|البحث عن الكلمات|المجموع المطلوب|نقاط ومربعات|تخطيط المشاريع|مختبر الحساب|الحروف المصوّرة|أنابيب الحديقة|كسور البيتزا|اضبط الساعة|رتّب الجملة|العلوم اليومية|كلمات متشابهة');
registerNames('ur', 'بازار کی ٹوکری|انگریزی حروف لکھیں|رنگ بھریں|حروف ملائیں|ستارے گنیں|شکل پہچانیں|جوڑے بنائیں|ذہنی حساب|لفظ بنائیں|کمپیوٹر کی بنیادی باتیں|روبوٹ کا راستہ|قدرت کی دنیا|دنیا کی تاریخ|واقعات کی ترتیب|کسریں|اعداد کی ترتیب|نامعلوم عدد|روزمرہ حساب|سمجھ دار فیصلے|منطقی پہیلیاں|ستارے یاد رکھیں|چھوٹا سوڈوکو|مختلف تصویر|اگلی تصویر|زیادہ یا کم|رنگ ملائیں|بڑا اور چھوٹا|تصویر جوڑیں|خزانے کا راستہ|لالٹینیں|اعداد کا اہرام|وقت بتائیں|پہاڑے|گم شدہ نشان|پیمائش|جیومیٹری|فیصد|رومی ہندسے|دنیا کا نقشہ|خلائی سائنس|متضاد الفاظ|انگریزی زبان|کوڈ پڑھیں|سمتیں|اعداد ترتیب دیں|توازن|کیلنڈر کی پہیلیاں|دنیا کے دارالحکومت|عناصر کی تجربہ گاہ|جانوروں کی پہچان|ڈیجیٹل اوزار|میں کیا ہوں؟|سال بہ سال|آئینے کا عکس|ترتیب دہرائیں|رنگ ملائیں|تبدیلیاں ڈھونڈیں|مربع سرکائیں|برج منتقل کریں|پانی کی پیمائش|لفظ تلاش کریں|مطلوبہ مجموعہ|نقطے اور ڈبے|منصوبہ بندی|حساب کی مشق|تصویری حروف|باغ کی نالیاں|پیزا کے حصے|گھڑی ملائیں|جملے بنائیں|روزمرہ سائنس|ہم معنی الفاظ');
registerNames('es', 'La compra|Trazar letras|Pintar|Unir letras|Contar estrellas|Buscar formas|Parejas|Cálculo mental|Formar palabras|Informática básica|Ruta del robot|Naturaleza|Historia mundial|Cronología|Fracciones|Series|Álgebra|Cálculo diario|Decisiones|Deducción|Memoria visual|Mini sudoku|El intruso|Completa el patrón|Más o menos|Unir colores|Grande y pequeño|Mosaico|Laberinto|Faroles|Pirámide numérica|Leer la hora|Tablas de multiplicar|El signo perdido|Medidas|Geometría|Porcentajes|Números romanos|Atlas mundial|El espacio|Antónimos|Inglés|Leer código|La brújula|Ordenar números|Equilibrio|Calendario|Capitales del mundo|Laboratorio de elementos|Detectives de animales|Herramientas digitales|¿Qué soy?|Año a año|Mosaico en espejo|Repite la secuencia|Mezcla de colores|Encuentra los cambios|Casillas deslizantes|Traslada la torre|Reto del agua|Sopa de letras|Suma objetivo|Puntos y cajas|Planifica un proyecto|Cálculo|Abecedario ilustrado|Riego del jardín|Fracciones de pizza|Pon el reloj en hora|Ordena la frase|Ciencia cotidiana|Sinónimos');
registerNames('hi', 'बाज़ार की टोकरी|अंग्रेज़ी अक्षर लिखें|रंग भरें|अक्षर मिलाएँ|तारे गिनें|आकार पहचानें|जोड़ी बनाएँ|मन में गणना|शब्द बनाएँ|कंप्यूटर की बातें|रोबोट का रास्ता|प्रकृति|विश्व इतिहास|समय रेखा|भिन्न|अंक श्रृंखला|अज्ञात संख्या|रोज़ का हिसाब|सही चुनाव|तर्क पहेलियाँ|तारे याद रखें|छोटा सुडोकू|अलग चित्र खोजें|अगला चित्र|ज़्यादा या कम|रंग मिलाएँ|बड़ा और छोटा|चित्र जोड़ें|भूलभुलैया|लालटेन|संख्या पिरामिड|समय बताएँ|पहाड़े|लुप्त चिह्न|माप|ज्यामिति|प्रतिशत|रोमन अंक|विश्व मानचित्र|अंतरिक्ष विज्ञान|विलोम शब्द|अंग्रेज़ी भाषा|कोड पढ़ें|दिशाएँ|संख्या क्रम|संतुलन|कैलेंडर की पहेलियाँ|दुनिया की राजधानियाँ|तत्वों की प्रयोगशाला|जानवरों को पहचानें|डिजिटल उपकरण|मैं क्या हूँ?|साल दर साल|दर्पण की आकृति|क्रम दोहराएँ|रंग मिलाएँ|बदलाव खोजें|खिसकते खाने|मीनार हटाएँ|पानी की पहेली|शब्द खोजें|लक्ष्य तक जोड़ें|बिंदु और डिब्बे|परियोजना की योजना|गणना अभ्यास|चित्रों से अक्षर|बगीचे में पानी|पिज़्ज़ा के भिन्न|घड़ी मिलाएँ|वाक्य बनाएँ|रोज़मर्रा का विज्ञान|समानार्थी शब्द');
const gameTranslation = (lang, id) => translatedNames[lang]?.[id];
const translatedControls = { ar: {}, ur: {}, es: {}, hi: {} };
const controlRows = `Your age helps us choose your games, lessons and starting level.|نختار الألعاب والدروس والمستوى حسب عمرك.|آپ کی عمر کے مطابق کھیل، اسباق اور سطح چنی جاتی ہے۔|Usamos tu edad para elegir juegos, lecciones y nivel.|आपकी उम्र के अनुसार खेल, पाठ और स्तर चुने जाते हैं।
years old|سنة|سال|años|साल
For ages 3 to 120. A grown-up can help.|من ٣ إلى ١٢٠ سنة. يمكن للكبار المساعدة.|۳ سے ۱۲۰ سال تک۔ کسی بڑے کی مدد لیں۔|De 3 a 120 años. Un adulto puede ayudarte.|३ से १२० साल तक। किसी बड़े की मदद लें।
Your profile stays on this device|يبقى ملفك على هذا الجهاز|پروفائل اسی آلے میں رہتی ہے|Tu perfil se guarda en este dispositivo|प्रोफ़ाइल इसी डिवाइस पर रहती है
Pick your nickname and a profile picture.|اختر اسمًا مستعارًا وصورة.|ایک عرفی نام اور تصویر چنیں۔|Elige un apodo y una imagen.|उपनाम और तस्वीर चुनें।
Use a nickname, and keep your real name private.|استخدم اسمًا مستعارًا واحتفظ باسمك الحقيقي لنفسك.|عرفی نام استعمال کریں، اصل نام نجی رکھیں۔|Usa un apodo y guarda tu nombre real en privado.|उपनाम चुनें और अपना असली नाम गोपनीय रखें।
Enter a nickname|أدخل اسمًا مستعارًا|عرفی نام لکھیں|Escribe un apodo|उपनाम लिखें
My profile|ملفي|میری پروفائل|Mi perfil|मेरी प्रोफ़ाइल
Switch player|تغيير اللاعب|کھلاڑی بدلیں|Cambiar de jugador|खिलाड़ी बदलें
Edit profile|تعديل الملف|پروفائل بدلیں|Editar perfil|प्रोफ़ाइल बदलें
Add player|إضافة لاعب|کھلاڑی شامل کریں|Añadir jugador|खिलाड़ी जोड़ें
Save changes|حفظ التغييرات|محفوظ کریں|Guardar cambios|बदलाव सहेजें
Family & data|العائلة والبيانات|خاندان اور ڈیٹا|Familia y datos|परिवार और डेटा
Try this|جرّب هذا|یہ آزمائیں|Prueba esto|इसे आज़माएँ
Recommended|مقترح لك|آپ کے لیے|Recomendado|आपके लिए
Today’s suggestion|اقتراح اليوم|آج کی تجویز|Sugerencia de hoy|आज का सुझाव
Up next|التالي|اگلا|Siguiente|आगे
Next adventure|المغامرة التالية|اگلی مہم|Próxima aventura|अगला सफ़र
Your next discovery|اكتشافك التالي|اگلی دریافت|Tu próximo descubrimiento|अगली खोज
Explore more|اكتشف المزيد|مزید دیکھیں|Explora más|और देखें
Choose a challenge|اختر تحديًا|ایک چیلنج چنیں|Elige un reto|चुनौती चुनें
Training deck|ساحة التدريب|مشق|Entrenamiento|अभ्यास
Practice library|مكتبة التمارين|مشق کی لائبریری|Ejercicios|अभ्यास संग्रह
More activities|أنشطة أخرى|مزید سرگرمیاں|Más actividades|और गतिविधियाँ
Let’s play together!|هيا نلعب معًا!|آئیں کھیلیں!|¡Juguemos juntos!|चलो साथ खेलें!
Ready for a quest?|هل أنت مستعد للمغامرة؟|مہم کے لیے تیار ہیں؟|¿Listo para una aventura?|सफ़र के लिए तैयार हैं?
What will you discover?|ماذا ستكتشف؟|کیا دریافت کریں گے؟|¿Qué descubrirás?|आज क्या खोजेंगे?
Your next mission awaits.|مهمتك التالية بانتظارك.|اگلا مشن تیار ہے۔|Te espera tu próxima misión.|अगला मिशन तैयार है।
A little practice, every day.|قليل من التدريب كل يوم.|ہر روز تھوڑی مشق۔|Practica un poco cada día.|हर दिन थोड़ा अभ्यास।
Enjoy a puzzle at your pace.|استمتع بلغز على مهل.|اپنی رفتار سے پہیلی حل کریں۔|Resuelve un reto a tu ritmo.|अपनी गति से पहेली सुलझाएँ।
Play garden|حديقة اللعب|کھیل کا باغ|Jardín de juegos|खेल का बगीचा
Explorer camp|مخيّم المستكشفين|دریافت کیمپ|Campamento|खोज शिविर
Discovery lab|مختبر الاكتشاف|دریافت کی تجربہ گاہ|Laboratorio|खोज प्रयोगशाला
Mission control|مركز المهمات|مشن کنٹرول|Misiones|मिशन केंद्र
Daily practice|تدريب يومي|روزانہ مشق|Práctica diaria|रोज़ अभ्यास
My garden|حديقتي|میرا باغ|Mi jardín|मेरा बगीचा
Rounds|الجولات|دور|Rondas|दौर
Notes read|دروس مقروءة|پڑھے گئے اسباق|Notas leídas|पढ़े हुए पाठ
Skills tried|مهارات مجرّبة|آزمائی مہارتیں|Habilidades|कौशल
Language to learn|اللغة التي تريد تعلّمها|سیکھنے کی زبان|Idioma para aprender|सीखने की भाषा
Menus & reference language|لغة القوائم والمعاني|فہرست اور معانی کی زبان|Idioma de menús y significados|मेन्यू और अर्थ की भाषा
First words|كلماتي الأولى|پہلے الفاظ|Primeras palabras|पहले शब्द
Words & conversation|كلمات ومحادثة|الفاظ اور گفتگو|Palabras y conversación|शब्द और बातचीत
Match words & meanings|طابق الكلمات والمعاني|الفاظ اور معنی ملائیں|Une palabras y significados|शब्द और अर्थ मिलाएँ
Other languages & custom words|لغات أخرى وكلماتك الخاصة|دیگر زبانیں اور اپنے الفاظ|Otros idiomas y palabras propias|अन्य भाषाएँ और अपने शब्द
Choose the meaning|اختر المعنى|معنی چنیں|Elige el significado|अर्थ चुनें
Listen|استمع|سنیں|Escucha|सुनें
Slow|ببطء|آہستہ|Lento|धीरे
Record my voice|سجّل صوتي|میری آواز ریکارڈ کریں|Grabar mi voz|मेरी आवाज़ रिकॉर्ड करें
Practised · next|تدرّبت · التالي|مشق ہو گئی · اگلا|Hecho · siguiente|अभ्यास हुआ · आगे
Follow the blue guide with your finger.|تتبّع الشكل الأزرق بإصبعك.|نیلے نشان پر انگلی پھیریں۔|Sigue la guía azul con el dedo.|नीले अक्षर पर उँगली चलाएँ।
Hide guide|إخفاء الدليل|نمونہ چھپائیں|Ocultar guía|नमूना छिपाएँ
Show guide|إظهار الدليل|نمونہ دکھائیں|Mostrar guía|नमूना दिखाएँ
Clear|مسح|مٹائیں|Borrar|मिटाएँ
Save & next|حفظ ومتابعة|محفوظ کریں اور آگے بڑھیں|Guardar y seguir|सहेजें और आगे बढ़ें
Done|تم|مکمل|Listo|पूरा हुआ
Finish|إنهاء|ختم|Terminar|समाप्त
Outdoors|الطبيعة|قدرتی مناظر|Naturaleza|प्रकृति
Numbers|الأرقام|اعداد|Números|संख्याएँ
Play without a profile|العب دون ملف|پروفائل کے بغیر کھیلیں|Jugar sin perfil|प्रोफ़ाइल के बिना खेलें
Quick play|لعب سريع|فوری کھیل|Partida rápida|झटपट खेलें
End guest session|إنهاء جلسة الضيف|مہمان کا سیشن ختم کریں|Salir del modo invitado|अतिथि सत्र समाप्त करें
Choose your starting point|اختر نقطة البداية|آغاز منتخب کریں|Elige por dónde empezar|शुरुआत चुनें
My learning path|مسار التعلّم|میرا تعلیمی راستہ|Mi ruta de aprendizaje|मेरी सीखने की राह
Stages|المراحل|مراحل|Etapas|चरण
Calculate|احسب|حساب|Calcular|गणना
Writing path|مسار الكتابة|لکھنے کا راستہ|Ruta de escritura|लेखन की राह
Continue writing|تابع الكتابة|لکھنا جاری رکھیں|Seguir escribiendo|लिखना जारी रखें
Practise again|تدرّب مجددًا|دوبارہ مشق کریں|Practicar de nuevo|फिर अभ्यास करें
Free practice|تدريب حر|آزاد مشق|Práctica libre|खुला अभ्यास
Free writing|كتابة حرة|آزاد تحریر|Escritura libre|स्वतंत्र लेखन
Check answer|تحقق من الإجابة|جواب چیک کریں|Comprobar|उत्तर जाँचें
Retry stage|أعد المحاولة|دوبارہ کوشش کریں|Repetir etapa|दोबारा कोशिश करें
View stages|عرض المراحل|مراحل دیکھیں|Ver etapas|चरण देखें
Mixed practice|تدريب متنوع|مخلوط مشق|Práctica mixta|मिश्रित अभ्यास
Skill report|تقرير المهارات|مہارت کی رپورٹ|Informe de habilidades|कौशल रिपोर्ट
Easy|سهل|آسان|Fácil|सरल
Medium|متوسط|درمیانہ|Medio|मध्यम
Hard|صعب|مشکل|Difícil|कठिन
Next note|الدرس التالي|اگلا سبق|Siguiente nota|अगला पाठ
Start quiz|ابدأ الاختبار|سوال شروع کریں|Empezar|शुरू करें
Hint|تلميح|اشارہ|Pista|संकेत
Back|رجوع|واپس|Volver|पीछे
Play again|العب من جديد|دوبارہ کھیلیں|Jugar otra vez|फिर खेलें
Find the same letter|ابحث عن الحرف نفسه|وہی حرف تلاش کریں|Busca la misma letra|वही अक्षर खोजें
Find the same shape|ابحث عن الشكل نفسه|وہی شکل تلاش کریں|Busca la misma forma|वही आकार खोजें
How many stars?|كم نجمة؟|کتنے ستارے ہیں؟|¿Cuántas estrellas hay?|कितने तारे हैं?
Find the different picture|ابحث عن الصورة المختلفة|مختلف تصویر تلاش کریں|Busca la imagen distinta|अलग चित्र खोजें
What comes next?|ماذا يأتي بعد ذلك؟|آگے کیا آتا ہے؟|¿Qué sigue?|आगे क्या आता है?
Find the biggest|ابحث عن الأكبر|سب سے بڑا تلاش کریں|Busca el más grande|सबसे बड़ा खोजें
Find the smallest|ابحث عن الأصغر|سب سے چھوٹا تلاش کریں|Busca el más pequeño|सबसे छोटा खोजें
Which has the most?|أيها أكثر؟|سب سے زیادہ کس میں ہیں؟|¿Dónde hay más?|सबसे अधिक कहाँ हैं?
Which has the fewest?|أيها أقل؟|سب سے کم کس میں ہیں؟|¿Dónde hay menos?|सबसे कम कहाँ हैं?
Match the colour and shape|طابق اللون والشكل|رنگ اور شکل ملائیں|Une color y forma|रंग और आकार मिलाएँ
Tap a picture.|اضغط على صورة.|تصویر چھوئیں۔|Toca una imagen.|चित्र छुएँ।
Story adventures|مغامرات قصصية|کہانی کی مہمات|Cuentos de aventuras|कहानी के रोमांच
Field trips|رحلات ميدانية|مطالعاتی دورے|Excursiones|शैक्षिक यात्राएँ
Discovery tours|جولات استكشافية|دریافتی دورے|Rutas de descubrimiento|खोज यात्राएँ
Expeditions|بعثات استكشافية|مہمات|Expediciones|अभियान
All 12|الكل (١٢)|تمام ۱۲|Ver 12|सभी 12
Stories|قصص|کہانیاں|Cuentos|कहानियाँ
Postcards|بطاقات بريدية|پوسٹ کارڈ|Postales|पोस्टकार्ड
Play together|نلعب معًا|مل کر کھیلیں|Jugar juntos|साथ खेलें
Destinations|الوجهات|منزلیں|Destinos|मंज़िलें
Choose your path|اختر مسارك|اپنا راستہ چنیں|Elige tu camino|अपना रास्ता चुनें
Your ending|نهايتك|آپ کا انجام|Tu final|आपका अंत
Stops completed|المحطات المكتملة|مکمل مراحل|Etapas superadas|पूरे किए पड़ाव
Postcards earned|بطاقات مكتسبة|حاصل کردہ کارڈ|Postales ganadas|मिले पोस्टकार्ड
Explore the other path|استكشف المسار الآخر|دوسرا راستہ دیکھیں|Explora el otro camino|दूसरा रास्ता चुनें
For me|لي|میرے لیے|Para mí|मेरे लिए
Unread|لم أقرأها|ان پڑھے|Sin leer|अनपढ़े
All notes|كل الدروس|تمام اسباق|Todo|सभी पाठ
Saved|المحفوظة|محفوظ|Guardado|सहेजे गए
Save lesson|احفظ الدرس|سبق محفوظ کریں|Guardar lección|पाठ सहेजें
Saved · Remove|محفوظ · إزالة|محفوظ ہے · ہٹائیں|Guardado · Quitar|सहेजा गया · हटाएँ
Show a move|أرني خطوة|ایک چال دکھائیں|Ver una jugada|एक चाल दिखाएँ
Two players|لاعبان|دو کھلاڑی|Dos jugadores|दो खिलाड़ी
Play computer|العب ضد الحاسوب|کمپیوٹر سے کھیلیں|Jugar contra el ordenador|कंप्यूटर के साथ खेलें
Choose a project|اختر مشروعًا|منصوبہ چنیں|Elige un proyecto|परियोजना चुनें
Launch project|ابدأ المشروع|منصوبہ شروع کریں|Iniciar proyecto|परियोजना शुरू करें
Essentials|الأساسيات|بنیادی الفاظ|Lo básico|बुनियादी शब्द
Animals|حيوانات|جانور|Animales|जानवर
Food|طعام|کھانا|Comida|भोजन
Colours|ألوان|رنگ|Colores|रंग
At home|في المنزل|گھر میں|En casa|घर पर
Read together|نقرأ معًا|مل کر پڑھیں|Leemos juntos|साथ पढ़ें
Think it through|فكّر مليًا|غور سے سوچیں|Piensa un poco|सोचकर चुनें`;
for (const line of controlRows.split('\n')) {
    const [key, ...labels] = line.split('|');
    Object.keys(translatedControls).forEach((code, i) => translatedControls[code][key] = labels[i]);
}
function localize(page) {
    const language = page.lang || primary(), dict = translatedControls[language];
    document.documentElement.lang = language;
    page.dir = /^(ar|ur|fa|he|ps)$/.test(language) ? 'rtl' : 'ltr';
    if (!dict)
        return;
    const tree = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
    while (tree.nextNode()) {
        const t = tree.currentNode;
        if (t.data === nickOf() || t.parentElement?.closest('svg,select,bdi,nav,[dir=auto],.glyph,.letter,.speechCard,.study,.answer,.profile h2'))
            continue;
        if (Object.hasOwnProperty.call(dict, t.data))
            t.data = dict[t.data];
    }
    for (const input of page.querySelectorAll('input'))
        if (dict[input.placeholder])
            input.placeholder = dict[input.placeholder];
}
const welcomeCopy = {
    en: 'How old are you?|What should we call you?|Continue|Start exploring', ar: 'كم عمرك؟|ما اسمك المستعار؟|متابعة|ابدأ الاستكشاف', ur: 'آپ کی عمر کیا ہے؟|آپ کا عرفی نام کیا ہے؟|آگے بڑھیں|شروع کریں', hi: 'आपकी उम्र क्या है?|आपको किस नाम से बुलाएँ?|आगे बढ़ें|शुरू करें', bn: 'আপনার বয়স কত?|আপনার ডাকনাম কী?|এগিয়ে যান|শুরু করুন', pa: 'ਤੁਹਾਡੀ ਉਮਰ ਕਿੰਨੀ ਹੈ?|ਤੁਹਾਡਾ ਉਪਨਾਮ ਕੀ ਹੈ?|ਅੱਗੇ ਵਧੋ|ਸ਼ੁਰੂ ਕਰੋ', fa: 'چند سال داری؟|صدایت کنیم؟ نام مستعار تو چیست؟|ادامه|شروع', ps: 'ستاسو عمر څو کاله دی؟|ستاسو مستعار نوم څه دی؟|دوام|پیل', es: '¿Cuántos años tienes?|¿Cómo te llamamos?|Continuar|Empezar', fr: 'Quel âge as-tu ?|Quel est ton surnom ?|Continuer|Commencer', de: 'Wie alt bist du?|Wie sollen wir dich nennen?|Weiter|Los geht’s', it: 'Quanti anni hai?|Come ti chiamiamo?|Continua|Inizia', pt: 'Quantos anos você tem?|Qual é o seu apelido?|Continuar|Começar', ru: 'Сколько вам лет?|Как вас называть?|Далее|Начать', tr: 'Kaç yaşındasın?|Sana nasıl seslenelim?|Devam et|Başla', id: 'Berapa usiamu?|Siapa nama panggilanmu?|Lanjutkan|Mulai', fil: 'Ilang taon ka na?|Ano ang palayaw mo?|Magpatuloy|Magsimula', vi: 'Bạn bao nhiêu tuổi?|Biệt danh của bạn là gì?|Tiếp tục|Bắt đầu', th: 'อายุเท่าไร|ชื่อเล่นอะไร|ต่อไป|เริ่มต้น', ta: 'உங்கள் வயது என்ன?|உங்கள் செல்லப்பெயர் என்ன?|தொடரவும்|தொடங்கு', ml: 'നിങ്ങളുടെ വയസ്സ് എത്രയാണ്?|നിങ്ങളുടെ വിളിപ്പേര് എന്താണ്?|തുടരുക|തുടങ്ങുക', te: 'మీ వయసు ఎంత?|మీ ముద్దుపేరు ఏమిటి?|కొనసాగించండి|ప్రారంభించండి', sw: 'Una umri gani?|Tukuite nani?|Endelea|Anza', he: 'מה הגיל שלך?|מה הכינוי שלך?|המשך|התחלה', el: 'Πόσων ετών είσαι;|Πώς να σε λέμε;|Συνέχεια|Ξεκίνα', nl: 'Hoe oud ben je?|Hoe mogen we je noemen?|Verder|Beginnen', pl: 'Ile masz lat?|Jak cię nazywać?|Dalej|Zacznij', 'zh-CN': '你几岁了？|你的昵称是什么？|继续|开始探索', ko: '몇 살이에요?|어떤 별명으로 부를까요?|계속|시작', ja: '何歳ですか？|ニックネームは？|次へ|始める'
};
const setupWords = (code) => (welcomeCopy[code] || welcomeCopy.en).split('|');
const primary = () => player().primary || 'en';
const target = () => player().learning || (primary() === 'en' ? 'ar' : 'en');
const ui = (i) => packs[primary()].menu[i];
function validTag(tag) {
    try {
        return !!tag && tag.length <= 35 && !!Intl.getCanonicalLocales(tag)[0];
    }
    catch {
        return false;
    }
}
