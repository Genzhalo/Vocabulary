// Уроки про відмінки, займенники та прийменники. Розмітка описана в grammar.js.

export const CASES = [
  ['faelle', 'A1', 'Die vier Fälle', 'Чотири відмінки: огляд', `
Відмінок відповідає на просте питання: *яку роль* іменник грає в реченні? Хто діє, на кого спрямована дія, кому вона на користь, чиє це.
Українською роль показує закінчення: «Собака бачить кота» і «Собаку бачить кіт» — слова ті самі, а сенс протилежний. Німецькою роль показує *артикль*: *Der* Hund sieht *den* Kater, але *Den* Hund sieht *der* Kater.
Саме тому артикль не можна «пропустити й так зрозуміють»: без нього часом неясно, хто кого бачить.
Українських відмінків більше, бо орудний і місцевий німецькою замінюють прийменники з Dativ: «ножем» — mit *dem* Messer, «у місті» — in *der* Stadt.
# Правило
В українській сім відмінків, а в німецькій лише *чотири*. Кожен відповідає на своє питання.
| Відмінок | Питання | Роль
| Nominativ | wer? was? | хто діє
| Akkusativ | wen? was? | на кого чи що спрямована дія
| Dativ | wem? | кому, з ким, де
| Genitiv | wessen? | чий
Українською змінюється закінчення слова: брат, брата, братові. Німецькою змінюється насамперед *артикль*, а саме слово майже завжди лишається таким самим.
| Відмінок | «брат»
| Nominativ | *der* Bruder
| Akkusativ | *den* Bruder
| Dativ | *dem* Bruder
| Genitiv | *des* Bruders
# Одне речення, чотири відмінки
> Der Vater gibt dem Kind den Ball des Nachbarn. | Батько дає дитині м’яч сусіда.
*Der Vater* — хто дає? *dem Kind* — кому? *den Ball* — що? *des Nachbarn* — чий?
# Як вибрати відмінок
Відмінок визначає дієслово або прийменник. Після *sein* і *werden* стоїть Nominativ: Das ist *der* Chef.
> Mein Bruder wird Arzt. | Мій брат стане лікарем.
# Розбір речення
= Den Hund sieht der Kater. | Собаку бачить кіт.
- Den Hund | Akkusativ: його бачать. Перше місце не робить його тим, хто діє
- sieht | дієслово на другому місці
- der Kater | Nominativ: саме він бачить, хоча стоїть останнім
# Типові помилки
! Ich sehe der Mann. | Ich sehe den Mann. | Чоловік тут не діє, його бачать. Отже, Akkusativ.
! Das ist den Chef. | Das ist der Chef. | Sein не є дією, спрямованою на когось. Воно ставить знак рівності, тому з обох боків Nominativ.
? ___ Hund schläft. | Der | Den | Dem :: Хто спить? Nominativ чоловічого роду: der.
? Ich sehe ___ Hund. | den | der | dem :: Кого бачу? Akkusativ чоловічого роду: den.
? Ich gebe ___ Hund Wasser. | dem | den | der :: Кому даю? Dativ: dem.
? Das ist das Haus ___ Vaters. | des | der | dem :: Чий дім? Genitiv: des Vaters.
? Das ist ___ neue Lehrer. | der | den | dem :: Після sein — Nominativ: der.
? ___ gibst du den Ball? – Dem Kind. | Wem | Wen | Wer :: Питання «кому?» — wem, відповідь у Dativ.
? ___ siehst du? – Den Vater. | Wen | Wem | Wessen :: Питання «кого?» — wen, відповідь в Akkusativ.
? Der Mann kauft ___ Tisch. | den | der | dem :: Що купує? Akkusativ: den Tisch.
`],
  ['deklination', 'A2', 'der, die, das: alle Fälle', 'Відмінювання іменника з артиклем', `
Таблиця з шістнадцяти клітинок лякає, але насправді в ній лише шість різних слів: *der, die, das, den, dem, des*. Одне й те саме слово працює в кількох місцях.
Не читай таблицю рядками, читай її *запитаннями*. Спершу: яка роль? (відмінок). Потім: який рід? Після цих двох кроків лишається одна форма.
Помічниця — остання літера. *-m* майже завжди означає Dativ чоловічого або середнього роду. *-s* у des означає Genitiv. *-n* — або Akkusativ чоловічого роду, або Dativ множини.
Ті самі літери повторюються в усіх словах, що стоять перед іменником: d*em*, ein*em*, mein*em*, dies*em*, jed*em*. Вивчивши один ряд, ти знаєш усі.
# Правило
Тут зібрано всі форми. Nom. — Nominativ, Akk. — Akkusativ, Dat. — Dativ, Gen. — Genitiv.
# Чоловічий рід
| | означений | неозначений
| Nom. | *der* Tisch | *ein* Tisch
| Akk. | *den* Tisch | ein*en* Tisch
| Dat. | *dem* Tisch | ein*em* Tisch
| Gen. | *des* Tisch*es* | ein*es* Tisch*es*
# Жіночий рід
| | означений | неозначений
| Nom. | *die* Lampe | ein*e* Lampe
| Akk. | *die* Lampe | ein*e* Lampe
| Dat. | *der* Lampe | ein*er* Lampe
| Gen. | *der* Lampe | ein*er* Lampe
# Середній рід
| | означений | неозначений
| Nom. | *das* Buch | *ein* Buch
| Akk. | *das* Buch | *ein* Buch
| Dat. | *dem* Buch | ein*em* Buch
| Gen. | *des* Buch*es* | ein*es* Buch*es*
# Множина
| | означений | kein
| Nom. | *die* Kinder | kein*e* Kinder
| Akk. | *die* Kinder | kein*e* Kinder
| Dat. | *den* Kinder*n* | kein*en* Kinder*n*
| Gen. | *der* Kinder | kein*er* Kinder
# Що варто запам’ятати
Nominativ і Akkusativ різняться лише в чоловічому роді.
Чоловічий і середній рід у Dativ та Genitiv однакові: *dem, des*.
Іменник змінюється лише двічі: *-s* або *-es* у Genitiv чоловічого й середнього роду та *-n* у Dativ множини.
> Ich spreche mit den Kindern. | Я розмовляю з дітьми.
> Die Tür des Hauses ist offen. | Двері будинку відчинені.
# Розбір речення
= Der Schlüssel des Hauses liegt auf dem Tisch. | Ключ від будинку лежить на столі.
- Der Schlüssel | що лежить? Nominativ чоловічого роду
- des Hauses | ключ від чого, чий? Genitiv: і des, і закінчення -es
- auf dem Tisch | де лежить? Після auf на питання «де» — Dativ
# Типові помилки
! mit den Freund | mit dem Freund | Den в однині — це Akkusativ. Mit потребує Dativ: dem.
! das Auto des Mann | das Auto des Mannes | У Genitiv чоловічого й середнього роду закінчення має і сам іменник.
! bei die Kinder | bei den Kindern | Dativ множини: den і -n наприкінці слова.
? Er sitzt an ___ Tisch. (Dativ) | einem | einen | ein :: Де? Dativ чоловічого роду: einem.
? Die Farbe ___ Lampe ist schön. | der | die | des :: Genitiv жіночого роду: der Lampe.
? Wir helfen den ___. | Kindern | Kinder | Kinds :: Dativ множини додає -n: Kindern.
? Der Titel des ___ ist lang. | Buches | Buch | Büchern :: Genitiv середнього роду: des Buches.
? Ich habe ___ Lampe gekauft. | eine | einer | einen :: Akkusativ жіночого роду не змінюється: eine.
? Sie hat ___ Kinder. | keine | keinen | keiner :: Akkusativ множини: keine.
? Er kommt mit ___ Auto. | dem | das | den :: mit + Dativ, середній рід: dem.
? Ich suche ___ Schlüssel. (один) | den | der | dem :: suchen + Akkusativ: den.
? Das Ende ___ Films war traurig. | des | der | dem :: Genitiv чоловічого роду: des Films.
`],
  ['dativ-verben', 'A2', 'helfen, danken, gehören …', 'Дієслова з Dativ', `
Чому helfen вимагає Dativ, а sehen — Akkusativ? Бо німецька по-різному бачить людину в цих діях. Коли я бачу, фотографую чи кличу когось, він — *предмет* моєї дії. Коли я допомагаю чи дякую, він — *отримувач*: я даю йому допомогу чи подяку.
Українська часто думає так само: допомагати *кому*, дякувати *кому*, відповідати *кому*. Тож питання «кому?» — добра підказка. Винятки варто запам’ятати: вітати кого — *gratulieren* + Dativ, слухати кого — *zuhören* + Dativ, а телефонувати кому — *anrufen* + Akkusativ.
Окрема група — gefallen, schmecken, passen, gehören, fehlen. Тут підметом є *річ*, а людина лише відчуває її вплив. Точнісінько як українське «мені подобається», «мені бракує».
# Правило
Більшість дієслів вимагає Akkusativ. Дієслів із Dativ небагато, їх треба вивчити.
| Дієслово | Переклад
| helfen | допомагати
| danken | дякувати
| gefallen | подобатися
| gehören | належати
| schmecken | смакувати
| antworten | відповідати
| gratulieren | вітати
| passen | підходити
| fehlen | бракувати
| glauben | вірити
| zuhören | слухати
> Das Kleid passt mir nicht. | Сукня мені не підходить.
> Wir gratulieren dir zum Geburtstag! | Вітаємо тебе з днем народження!
Увага: українською «дякувати *кому*» і «вітати *кого*», а німецькою обидва з Dativ.
# Подобатися і боліти
Те, що подобається, стоїть у Nominativ, а людина — в Dativ. Дієслово узгоджується з річчю.
> Die Schuhe gefallen mir. | Черевики мені подобаються.
> Mir tut der Kopf weh. | У мене болить голова.
# Як почуваєшся
> Mir ist kalt. | Мені холодно.
> Wie geht es Ihnen? | Як ваші справи?
# Розбір речення
= Mir gefallen deine neuen Schuhe. | Мені подобаються твої нові черевики.
- Mir | людина, якій подобається: Dativ, хоча стоїть на першому місці
- gefallen | множина, бо узгоджується з черевиками, а не з «мені»
- deine neuen Schuhe | підмет: саме вони «подобаються»
# Типові помилки
! Ich gefalle das Buch. | Das Buch gefällt mir. | Ich gefalle означало б «я подобаюся». Підмет — книжка.
! Ich danke dich. | Ich danke dir. | Дякую кому? Dativ.
! Ich rufe dir an. | Ich rufe dich an. | Anrufen, на відміну від «телефонувати кому», вимагає Akkusativ.
? Kannst du ___ helfen? | mir | mich | ich :: helfen + Dativ: mir.
? Wir danken ___ Ärztin. | der | die | den :: danken + Dativ, жіночий рід: der.
? Die Suppe schmeckt ___ Kindern. | den | die | der :: schmecken + Dativ множини: den Kindern.
? Die Schuhe ___ mir. | gefallen | gefällt | gefalle :: Підмет — die Schuhe, тому множина: gefallen.
? ___ ist kalt. | Mir | Ich | Mich :: Стан людини — Dativ: mir ist kalt.
? Ich gratuliere ___ zur Hochzeit. | euch | ihr | eure :: gratulieren + Dativ: euch.
? Das Fahrrad gehört ___ Bruder. | meinem | meinen | mein :: gehören + Dativ: meinem.
? Antworte bitte ___ Lehrer! | dem | den | der :: antworten + Dativ: dem.
? Wie geht es ___, Frau Klein? | Ihnen | Sie | Ihr :: Ввічлива форма в Dativ: Ihnen.
`],
  ['zwei-objekte', 'A2', 'Ich gebe dir das Buch', 'Кому і що: два додатки', `
У дії «дати» завжди троє учасників: хто дає, що дають і кому. Німецька розводить їх по відмінках: *Nominativ* — хто, *Akkusativ* — річ, *Dativ* — отримувач. Тож навіть якщо переставити слова, сенс не зміниться.
Чому ж порядок такий дивний: іменники «кому, що», а займенники «що, кому»? За цим стоїть одна ідея: *відоме й коротке — раніше, нове й важливе — ближче до кінця*.
Ich gebe dem Kind *einen Apfel*: новина — яблуко, воно в кінці. Займенник завжди вказує на щось уже відоме, тому він тягнеться вперед, до дієслова.
А два займенники разом мають сталий порядок, який найлегше запам’ятати на слух: *es dir, es ihm, sie mir, ihn uns*.
# Правило
Багато дієслів мають два додатки: *кому* (Dativ) і *що* (Akkusativ).
*geben* (давати), *schenken* (дарувати), *zeigen* (показувати), *schicken* (надсилати), *erklären* (пояснювати), *bringen* (приносити), *kaufen* (купувати)
| Хто | Кому | Що
| Ich gebe | *dem* Mann | *den* Schlüssel.
| Sie zeigt | *der* Frau | *das* Foto.
| Er kauft | *den* Kindern | *ein* Eis.
# Порядок слів
Якщо обидва додатки — іменники, Dativ стоїть *перед* Akkusativ.
> Ich schenke meiner Mutter Blumen. | Я дарую мамі квіти.
Займенник стоїть перед іменником.
> Ich schenke ihr Blumen. | Я дарую їй квіти.
> Ich gebe es dem Kind. | Я даю це дитині.
Якщо обидва — займенники, спершу *Akkusativ*, потім Dativ.
> Ich gebe es dir. | Я даю це тобі.
# Розбір речення
= Ich habe ihr gestern den Schlüssel gegeben. | Я вчора дав їй ключ.
- Ich | хто дав? Nominativ
- habe … gegeben | дія в Perfekt, рамка навколо речення
- ihr | кому? займенник у Dativ, тому одразу після дієслова
- den Schlüssel | що? нова інформація, тому ближче до кінця
# Типові помилки
! Ich gebe dir es. | Ich gebe es dir. | Два займенники: спершу річ (Akkusativ), потім людина (Dativ).
! Ich zeige meinen Freund das Foto. | Ich zeige meinem Freund das Foto. | Друг — отримувач, тому Dativ. З Akkusativ вийшло б, що показують самого друга.
? Er zeigt ___ Gast das Zimmer. | dem | den | der :: Кому? Dativ: dem Gast.
? Sie schenkt ihm ___ Pullover. | einen | einem | ein :: Що? Akkusativ: einen Pullover.
? Kannst du ___ das erklären? | mir | mich | ich :: Кому пояснити? Dativ: mir.
? Das Buch? Ich gebe ___ morgen. | es dir | dir es | es dich :: Два займенники: спершу Akkusativ, потім Dativ.
? Der Kellner bringt ___ Gästen die Karte. | den | die | der :: Кому? Dativ множини: den Gästen.
? Ich schicke meiner Oma ___ Brief. | einen | einem | ein :: Що? Akkusativ: einen Brief.
? Wir kaufen ___ Tochter ein Fahrrad. | unserer | unsere | unserem :: Кому? Dativ жіночого роду: unserer.
? Ich schenke ___. | ihr Blumen | Blumen ihr | sie Blumen :: Займенник у Dativ стоїть перед іменником.
`],
  ['n-deklination', 'B1', 'der Junge, den Jungen', 'n-Deklination: слабкі іменники', `
Зазвичай німецький іменник майже не змінюється, усе робить артикль. Але невелика група слів чоловічого роду зберегла давню звичку: *тільки в називному* однини вона стоїть у чистій формі, а в усіх інших отримує -n або -en.
Тож правило насправді просте: якщо такий чоловік (або звір) *не є підметом*, додай -n.
Майже всі ці слова — живі істоти чоловічого роду. Якщо слово на -e означає чоловіка чи самця, воно майже напевно звідси: der Kunde, der Junge, der Löwe.
Через це форма однини може виглядати як множина: *den Kollegen* — і «колегу», і «колегам». Допомагає контекст і дієслово.
# Правило
Деякі іменники чоловічого роду в усіх відмінках, крім Nominativ однини, мають закінчення *-n* або *-en*.
| | однина | множина
| Nom. | der Junge | die Jungen
| Akk. | den Junge*n* | die Jungen
| Dat. | dem Junge*n* | den Jungen
| Gen. | des Junge*n* | der Jungen
# Які це слова
Чоловічі назви людей і тварин на *-e*: der Kollege, der Kunde, der Neffe, der Zeuge, der Löwe, der Hase.
Слова на *-ent, -ant, -ist, -at, -oge*: der Student, der Praktikant, der Tourist, der Soldat, der Psychologe.
Кілька коротких слів: der *Mensch*, der *Herr*, der *Nachbar*, der *Bauer*, der *Held*.
> Kennst du den neuen Kollegen? | Ти знаєш нового колегу?
> Ich habe mit Herrn Bauer gesprochen. | Я говорив із паном Бауером.
*Herr* в однині має -n, а в множині -en: Herr*n* Klein, meine Dam*en* und Herr*en*.
# Особливі слова
*Der Name* і *der Gedanke* в Genitiv мають ще й -s: des Name*ns*, des Gedanke*ns*. Середній рід *das Herz*: dem Herz*en*, des Herz*ens*.
# Розбір речення
= Der Student fragt seinen Kollegen nach dem Namen. | Студент питає свого колегу про ім’я.
- Der Student | хто питає? Nominativ, чиста форма без -en
- seinen Kollegen | кого питає? der Kollege не є підметом, тому -n
- nach dem Namen | nach + Dativ, der Name теж отримує -n
# Типові помилки
! Ich kenne den Student. | Ich kenne den Studenten. | Студент тут не підмет, отже -en.
! mit Herr Müller | mit Herrn Müller | Herr теж слабке слово: усюди, крім Nominativ, Herrn.
! Der Kunden wartet. | Der Kunde wartet. | Клієнт тут підмет, тому закінчення -n зайве.
? Ich helfe dem ___. | Kunden | Kunde | Kundes :: der Kunde — слабкий іменник, Dativ: dem Kunden.
? Der ___ wartet draußen. | Student | Studenten | Studentes :: Nominativ однини без закінчення: der Student.
? Kennen Sie Herrn Klein und den ___? | Praktikanten | Praktikant | Praktikants :: Слова на -ant в Akkusativ мають -en.
? Guten Tag, ich möchte mit ___ Berger sprechen. | Herrn | Herr | Herren :: mit + Dativ однини: Herrn.
? Das ist das Auto meines ___. | Nachbarn | Nachbar | Nachbars :: Genitiv слабкого іменника: meines Nachbarn.
? Der Polizist fragt den ___. | Zeugen | Zeuge | Zeuges :: der Zeuge в Akkusativ: den Zeugen.
? Er liebt sie von ganzem ___. | Herzen | Herz | Herzens :: von + Dativ: von ganzem Herzen.
? Wie ist die Bedeutung Ihres ___? | Namens | Name | Namen :: der Name у Genitiv: des Namens.
? Ich sehe einen ___. | Mann | Mannen | Manne :: Mann — звичайний іменник, закінчення немає.
`],
  ['personalpronomen', 'A1', 'ich, mich, mir', 'Особові займенники в усіх відмінках', `
Займенник заміняє іменник, щоб не повторювати його. Тому він мусить зберегти від нього дві речі: *рід* і *відмінок*.
Рід береться від слова. Українською стіл — «він», лампа — «вона», і німецькою так само: der Tisch — er, die Lampe — sie. Але роди в двох мовах часто не збігаються: книжка — «вона», а das Buch — *es*. Завжди питай себе, який артикль у німецького слова.
Відмінок береться від *нової ролі*. Der Tisch ist neu (стіл — підмет). Ich kaufe *ihn* (стіл — те, що купують). Рід той самий, а роль уже інша.
Хитрість: остання літера займенника повторює артикль. de*r* — e*r*, de*n* — ih*n*, de*m* — ih*m*, da*s* — e*s*.
# Правило
Займенник змінюється за відмінком так само, як артикль.
| хто? | кого? | кому?
| ich ~ я | mich ~ мене | mir ~ мені
| du ~ ти | dich ~ тебе | dir ~ тобі
| er ~ він | ihn ~ його | ihm ~ йому
| sie ~ вона | sie ~ її | ihr ~ їй
| es ~ воно | es ~ його | ihm ~ йому
| wir ~ ми | uns ~ нас | uns ~ нам
| ihr ~ ви | euch ~ вас | euch ~ вам
| sie ~ вони | sie ~ їх | ihnen ~ їм
| Sie ~ Ви | Sie ~ Вас | Ihnen ~ Вам
Порівняй кінцівки з артиклями: de*n* — ih*n*, de*m* — ih*m*, de*r* — ih*r*.
> Ich liebe dich. | Я тебе кохаю.
> Ich helfe dir. | Я тобі допомагаю.
# Рід важливіший за сенс
Займенник залежить від роду слова, а не від того, жива це істота чи річ.
> Der Tisch ist neu. Ich finde ihn schön. | Стіл новий. Мені він подобається.
> Wo ist die Tasche? Ich sehe sie nicht. | Де сумка? Я її не бачу.
# Не сплутай
*ihr* — це і «ви» (до друзів), і «їй». *Ihnen* з великої — «Вам», *ihnen* з малої — «їм».
# Розбір речення
= Das Buch ist gut. Ich gebe es dir morgen. | Книжка добра. Я дам її тобі завтра.
- es | замість das Buch: середній рід, хоча українською «її»
- es | Akkusativ, бо це те, що я даю
- dir | кому даю? Dativ від du
# Типові помилки
! Wo ist mein Schlüssel? Ich finde es nicht. | Wo ist mein Schlüssel? Ich finde ihn nicht. | Der Schlüssel чоловічого роду, отже ihn. Es підходить лише для слів із das.
! Ich helfe dich. | Ich helfe dir. | Займенник підкоряється дієслову: helfen + Dativ.
! Kann ich Sie helfen? | Kann ich Ihnen helfen? | Sie в Dativ стає Ihnen, теж з великої літери.
? Ich rufe ___ morgen an. (тебе) | dich | dir | du :: anrufen + Akkusativ: dich.
? Wo ist der Schlüssel? Ich finde ___ nicht. | ihn | es | ihm :: der Schlüssel в Akkusativ: ihn.
? Anna hat Geburtstag. Wir schenken ___ ein Buch. | ihr | sie | ihm :: Кому? їй — ihr.
? Die Milch ist alt. Trink ___ nicht! | sie | es | ihr :: die Milch в Akkusativ: sie.
? Meine Eltern sind da. Ich helfe ___. | ihnen | sie | ihr :: helfen + Dativ, вони: ihnen.
? Paul ist krank. Ich besuche ___. | ihn | ihm | er :: besuchen + Akkusativ: ihn.
? Kommst du mit ___? (з нами) | uns | wir | euch :: mit + Dativ: uns.
? Herr Klein, kann ich ___ helfen? | Ihnen | Sie | ihr :: Ввічливе «Вам»: Ihnen.
? Das Kind weint. Gib ___ den Ball! | ihm | es | ihn :: das Kind у Dativ: ihm.
`],
  ['possessiv-faelle', 'A2', 'mein, meinen, meinem …', 'Присвійні займенники в усіх відмінках', `
Присвійний займенник стоїть на місці артикля, тому й працює за нього: показує рід і відмінок наступного слова.
Дивна деталь: у трьох клітинках закінчення *немає*: mein Sohn, mein Kind (Nominativ) і mein Kind (Akkusativ). Це ті самі три місця, де ein теж без закінчення. Тому таблицю вчити не треба: постав подумки ein або kein, і закінчення готове.
Візьмімо «з моїм братом». Крок перший: власник — я, отже mein. Крок другий: mit вимагає Dativ. Крок третій: der Bruder у Dativ — dem, тож переносимо кінцівку: mein*em* Bruder.
Слово *ihr* має аж три значення: «її», «їхній» і з великої літери «Ваш». Закінчення в усіх однакові.
# Правило
Усі присвійні займенники (*mein, dein, sein, ihr, unser, euer, Ihr*) відмінюються однаково, як *kein*.
| | чол. | сер.
| Nom. | mein Sohn ~ мій син | mein Kind ~ моя дитина
| Akk. | mein*en* Sohn ~ мого сина | mein Kind ~ мою дитину
| Dat. | mein*em* Sohn ~ моєму синові | mein*em* Kind ~ моїй дитині
| Gen. | mein*es* Sohn*es* ~ мого сина | mein*es* Kind*es* ~ моєї дитини
| | *жін.* | *множина*
| Nom. | mein*e* Tochter ~ моя донька | mein*e* Kinder ~ мої діти
| Akk. | mein*e* Tochter ~ мою доньку | mein*e* Kinder ~ моїх дітей
| Dat. | mein*er* Tochter ~ моїй доньці | mein*en* Kinder*n* ~ моїм дітям
| Gen. | mein*er* Tochter ~ моєї доньки | mein*er* Kinder ~ моїх дітей
# Два кроки
Спершу питаємо, *чиє* це: він — sein, вона — ihr. Потім дивимося на рід і відмінок *наступного* слова й додаємо закінчення.
> Paul fährt mit seiner Schwester. | Пауль їде зі своєю сестрою.
> Anna fährt mit ihrem Bruder. | Анна їде зі своїм братом.
В *euer* перед закінченням зникає друге e: eu*re* Tochter, eu*rem* Sohn.
> Wie geht es eurem Vater? | Як справи у вашого батька?
# Розбір речення
= Wir besuchen unsere Großeltern mit ihrem neuen Hund. | Ми відвідуємо наших дідуся й бабусю з їхнім новим собакою.
- unsere Großeltern | кого? Akkusativ множини, закінчення -e
- mit | після нього завжди Dativ
- ihrem … Hund | власники — вони, тому ihr; der Hund у Dativ, тому -em
# Типові помилки
! mit meine Freundin | mit meiner Freundin | Mit + Dativ, die стає der, отже meiner.
! euere Mutter | eure Mutter | Перед закінченням середнє e випадає, так легше вимовити.
! Ich sehe mein Bruder. | Ich sehe meinen Bruder. | Akkusativ чоловічого роду, як einen.
? Ich fahre mit ___ Bruder. | meinem | meinen | mein :: mit + Dativ, чоловічий рід: meinem.
? Er besucht ___ Großmutter. | seine | seiner | seinen :: Akkusativ жіночого роду: seine.
? Sie spricht mit ___ Kindern. | ihren | ihre | ihrem :: Dativ множини: ihren Kindern.
? Das ist das Zimmer ___ Tochter. | unserer | unsere | unseres :: Genitiv жіночого роду: unserer.
? Habt ihr ___ Schlüssel? (один) | euren | euer | eurem :: der Schlüssel в Akkusativ: euren.
? Hilfst du ___ Mutter? | deiner | deine | deinem :: helfen + Dativ, жіночий рід: deiner.
? Anna sucht ___ Hund. (свого) | ihren | seinen | ihrem :: Анна — вона: ihr; Akkusativ: ihren.
? Der Name ___ Vaters ist Karl. | meines | meinem | meiner :: Genitiv чоловічого роду: meines.
? Wo ist ___ Auto, Herr Lang? | Ihr | Ihre | Ihren :: Ввічливе «Ваше», середній рід: Ihr.
`],
  ['demonstrativ', 'A1', 'dieser, diese, dieses', 'Вказівні займенники «цей», «той»', `
Dieser — це «посилений» артикль. Коли der недостатньо, щоб зрозуміти, про котрий предмет мова, показуємо пальцем: dies*er* hier.
Тому dieser стоїть *замість* артикля, а не поруч із ним, і бере на себе його закінчення: de*r* — diese*r*, de*n* — diese*n*, de*m* — diese*m*. Відмінювати його окремо не треба.
Чому тоді «це мої діти» — das, а не diese? Бо *das* тут не стоїть біля іменника. Це самостійне слово «це», яким ми щось представляємо, і воно не змінюється, хоч би кого ми показували.
Українське «це» теж не змінюється: «це мій брат», «це мої діти».
# Правило
*Dieser* (цей) має ті самі закінчення, що й означений артикль.
| | чол. | сер.
| Nom. | dies*er* Mann ~ цей чоловік | dies*es* Bild ~ ця картина
| Akk. | dies*en* Mann ~ цього чоловіка | dies*es* Bild ~ цю картину
| Dat. | dies*em* Mann ~ цьому чоловікові | dies*em* Bild ~ цій картині
| Gen. | dies*es* Mannes ~ цього чоловіка | dies*es* Bildes ~ цієї картини
| | *жін.* | *множина*
| Nom. | dies*e* Frau ~ ця жінка | dies*e* Leute ~ ці люди
| Akk. | dies*e* Frau ~ цю жінку | dies*e* Leute ~ цих людей
| Dat. | dies*er* Frau ~ цій жінці | dies*en* Leuten ~ цим людям
| Gen. | dies*er* Frau ~ цієї жінки | dies*er* Leute ~ цих людей
> Ich nehme diesen Pullover. | Я беру цей светр.
> In diesem Haus wohnt mein Chef. | У цьому будинку живе мій начальник.
# Der замість «цей» і «він»
У розмові *der, die, das* часто стоять самі, з наголосом.
> Kennst du Paul? — Ja, den kenne ich. | Знаєш Пауля? — Так, його знаю.
# Das ist …
Коли щось представляємо, завжди кажемо *das*, незалежно від роду й числа.
> Das ist meine Frau und das sind meine Kinder. | Це моя дружина, а це мої діти.
«Той» у розмові — *der … da* або *der … dort*. Слово *jener* трапляється переважно в книжках.
# Розбір речення
= Diesen Film kenne ich, aber das ist mein Lieblingsfilm. | Цей фільм я знаю, але ось це мій улюблений.
- Diesen Film | що знаю? Akkusativ чоловічого роду, хоча стоїть першим
- kenne ich | дієслово друге, підмет після нього
- das ist | представляємо, тому незмінне das
# Типові помилки
! der dieser Mann | dieser Mann | Dieser уже виконує роботу артикля, двох одразу не треба.
! Dieser ist mein Bruder. | Das ist mein Bruder. | Коли представляємо людину, кажемо das.
! Ich nehme dieser Rock. | Ich nehme diesen Rock. | Der Rock у ролі додатка: Akkusativ, як den.
? ___ Tasche ist zu teuer. | Diese | Dieser | Dieses :: Nominativ жіночого роду: diese.
? Ich kaufe ___ Mantel. | diesen | dieser | diesem :: Akkusativ чоловічого роду: diesen.
? In ___ Stadt gibt es viele Parks. | dieser | diese | diesem :: Де? Dativ жіночого роду: dieser.
? ___ sind meine Eltern. | Das | Dieser | Dieses :: Представляємо завжди словом das.
? ___ Buch gefällt mir. | Dieses | Dieser | Diese :: Nominativ середнього роду: dieses.
? Mit ___ Leuten arbeite ich gern. | diesen | diese | dieser :: mit + Dativ множини: diesen.
? Der Film? ___ habe ich schon gesehen. | Den | Der | Dem :: Що? Akkusativ чоловічого роду: den.
? Ich komme an ___ Tag nicht. | diesem | diesen | dieser :: Коли? an + Dativ: diesem.
`],
  ['welcher', 'A1', 'welcher, was für ein', '«Котрий» і «який»', `
Німецька розрізняє два українські «який». Уяви полицю з трьома книжками. *Welches Buch?* — котру з цих трьох? Відповідь указує пальцем: *dieses*.
А тепер полиці немає, і хтось каже, що купив книжку. *Was für ein Buch?* — що це за книжка, якого типу? Відповідь описує: *ein Kochbuch*.
Звідси й артикль у відповіді. На welcher відповідаємо з *der* (вибір із відомого), на was für ein — з *ein* (опис чогось нового).
Welcher відмінюється, як dieser, бо стоїть на місці артикля. У was für ein змінюється лише ein, бо саме воно тут артикль.
# Правило
*Welcher* питає про вибір із відомого: котрий саме? Закінчення такі, як у dieser.
| | хто? що? | кого? що? | кому?
| чол. | welch*er* ~ який | welch*en* ~ який, якого | welch*em* ~ якому
| жін. | welch*e* ~ яка | welch*e* ~ яку | welch*er* ~ якій
| сер. | welch*es* ~ яке | welch*es* ~ яке | welch*em* ~ якому
| мн. | welch*e* ~ які | welch*e* ~ які, яких | welch*en* ~ яким
> Welchen Bus nimmst du? — Den um acht. | Котрим автобусом ти їдеш? — Тим, що о восьмій.
# Was für ein …?
Питає про *вид або якість*: що за? Відповідь зазвичай із неозначеним артиклем.
> Was für ein Auto hast du? — Ein kleines. | Яка в тебе машина? — Маленька.
> Was für einen Mantel suchen Sie? — Einen warmen. | Яке пальто ви шукаєте? — Тепле.
Змінюється лише *ein*. У множині ein зникає: Was für Filme magst du?
Слово *für* тут не вимагає Akkusativ. Відмінок залежить від ролі в реченні: Mit was für *einem* Zug fährst du?
# Розбір речення
= Welchen Pullover nimmst du, den roten oder den blauen? | Котрий светр ти береш, червоний чи синій?
- Welchen Pullover | вибір із двох; те, що беруть, — Akkusativ, тому -en
- nimmst du | питальна група займає перше місце, дієслово друге
- den roten | відповідь з означеним артиклем і в тому самому відмінку
# Типові помилки
! Welches Tag ist heute? | Welcher Tag ist heute? | Der Tag чоловічого роду, кінцівка повторює der.
! Was für einen Musik hörst du? | Was für Musik hörst du? | Musik не рахуємо поштучно, тому ein не потрібне.
? ___ Kleid gefällt dir besser, das rote oder das blaue? | Welches | Welche | Was für ein :: Вибір із двох відомих, середній рід: welches.
? ___ Tag ist heute? | Welcher | Welchen | Welches :: der Tag у Nominativ: welcher.
? ___ Film habt ihr gesehen? | Welchen | Welcher | Welchem :: Akkusativ чоловічого роду: welchen.
? Mit ___ Linie fährst du? | welcher | welche | welchem :: mit + Dativ, жіночий рід: welcher.
? Was für ___ Wohnung sucht ihr? | eine | einer | einen :: Akkusativ жіночого роду: eine.
? Was für ___ sind das? | Blumen | eine Blumen | einen Blumen :: У множині ein зникає: was für Blumen.
? Was für ___ Hund hat sie? | einen | ein | einem :: Akkusativ чоловічого роду: einen.
? In ___ Haus wohnst du, in Nummer drei oder vier? | welchem | welches | welchen :: Де? Dativ середнього роду: welchem.
`],
  ['wer-wen-wem', 'A1', 'wer, wen, wem, wessen', 'Відмінювання «хто» і «що»', `
Питальне слово ставить питання про *порожнє місце* в реченні. Тому воно стоїть у тому відмінку, який матиме відповідь.
Wer kommt? — *Der* Chef. Wen siehst du? — *Den* Chef. Wem hilfst du? — *Dem* Chef. Кінцівки питання й відповіді збігаються, і це найкраща самоперевірка.
Українською механізм такий самий: хто, кого, кому. Але пам’ятай, що дієслово може вимагати іншого відмінка, ніж українське: «кому ти телефонуєш?» — *Wen* rufst du an?
Про речі wer не питає. Для них є was, а з прийменником утворюється одне слово: womit, wofür, worüber.
# Правило
| Відмінок | про людей | про речі
| Nom. | *wer?* хто? | *was?* що?
| Akk. | *wen?* кого? | *was?* що?
| Dat. | *wem?* кому? | —
| Gen. | *wessen?* чий? | —
Кінцівки знайомі: we*r* — de*r*, we*n* — de*n*, we*m* — de*m*.
> Wen hast du eingeladen? | Кого ти запросив?
> Wem gehört die Jacke? | Чия це куртка?
> Wessen Buch ist das? | Чия це книжка?
# З прийменником
Прийменник стоїть *перед* питальним словом і визначає відмінок.
> Mit wem gehst du ins Kino? | З ким ти йдеш у кіно?
> Für wen ist der Kuchen? | Для кого пиріг?
Після *wer* дієслово завжди в однині: Wer *kommt* mit?
# Розбір речення
= Mit wem hast du gestern telefoniert? | З ким ти вчора говорив телефоном?
- Mit wem | прийменник не відривається від питального слова; mit вимагає Dativ
- hast | дієслово на другому місці
- telefoniert | друга частина дієслова в кінці
# Типові помилки
! Wer hast du gesehen? | Wen hast du gesehen? | Підмет уже є (du). Питаємо, кого бачили: Akkusativ.
! Wem hast du angerufen? | Wen hast du angerufen? | Anrufen + Akkusativ, хоча українською «кому».
! Mit was fährst du? | Womit fährst du? | Про речі: wo- і прийменник. Mit was трапляється лише в розмові.
? ___ hilfst du? | Wem | Wen | Wer :: helfen + Dativ: wem.
? ___ hat angerufen? | Wer | Wen | Wem :: Хто? Nominativ: wer.
? ___ hast du gestern getroffen? | Wen | Wem | Wer :: treffen + Akkusativ: wen.
? Bei ___ wohnst du? | wem | wen | wer :: bei + Dativ: wem.
? Für ___ kochst du? | wen | wem | wer :: für + Akkusativ: wen.
? ___ Tasche ist das? | Wessen | Wem | Wer :: Чия? Genitiv: wessen.
? Wer ___ heute einkaufen? | geht | gehen | gehe :: Після wer дієслово в однині: geht.
? Von ___ ist der Brief? | wem | wen | wessen :: von + Dativ: wem.
`],
  ['jeder-alle', 'A2', 'jeder, alle, viele, einige', '«Кожен», «усі», «багато», «деякі»', `
Jeder і alle описують ту саму групу, але дивляться на неї по-різному. *Jeder* бере людей по одному: кожен окремо, тому однина. *Alle* бачить усіх разом, тому множина.
Українською так само: «кожен учень знає» і «всі учні знають».
Обидва слова стоять на місці артикля, тому й відмінюються, як він: jede*r* Mann, jede*n* Mann, jede*m* Mann.
Різниця між viel і viele теж про підрахунок. Воду, час, гроші не рахуємо поштучно: *viel* Zeit. Друзів, книжки, помилки рахуємо: *viele* Freunde. Українською для обох «багато», тому тут легко помилитися.
# Правило
*Jeder* вживаємо лише в однині, *alle* — у множині. Закінчення такі, як в означеного артикля.
| | чол. | жін. | сер.
| Nom. | jed*er* ~ кожен | jed*e* ~ кожна | jed*es* ~ кожне
| Akk. | jed*en* ~ кожного | jed*e* ~ кожну | jed*es* ~ кожне
| Dat. | jed*em* ~ кожному | jed*er* ~ кожній | jed*em* ~ кожному
| | *alle* | *viele* | *einige*
| Nom. | all*e* ~ усі | viel*e* ~ багато | einig*e* ~ деякі
| Akk. | all*e* ~ усіх | viel*e* ~ багатьох | einig*e* ~ деяких
| Dat. | all*en* ~ усім | viel*en* ~ багатьом | einig*en* ~ деяким
> Jeder Schüler bekommt ein Buch. | Кожен учень отримує книжку.
> Ich habe mit allen Nachbarn gesprochen. | Я поговорив з усіма сусідами.
«Щодня», «щотижня» — Akkusativ без прийменника: *jeden* Tag, *jede* Woche, *jedes* Jahr.
# Viel чи viele
*Viel* і *wenig* — про незлічуване, без закінчення: viel Zeit, wenig Geld. *Viele* і *wenige* — про злічуване: viele Leute, wenige Fehler.
> Er hat viel Arbeit und wenige Freunde. | У нього багато роботи і мало друзів.
# Розбір речення
= Jeden Morgen trinken alle Kollegen viel Kaffee. | Щоранку всі колеги п’ють багато кави.
- Jeden Morgen | «щоранку»: час без прийменника стоїть в Akkusativ
- alle Kollegen | усі разом, тому множина і дієслово trinken
- viel Kaffee | каву як напій не рахуємо, тому viel без закінчення
# Типові помилки
! Jeder Tag gehe ich zu Fuß. | Jeden Tag gehe ich zu Fuß. | «Щодня» — не підмет, а час: Akkusativ.
! Alle Kind bekommt ein Eis. | Alle Kinder bekommen ein Eis. | Після alle іменник і дієслово в множині.
! Ich habe viele Zeit. | Ich habe viel Zeit. | Час не рахуємо поштучно: viel.
? ___ Kind bekommt ein Eis. | Jedes | Jeder | Alle :: Однина, середній рід: jedes.
? Ich gehe ___ Tag spazieren. | jeden | jeder | jedem :: Akkusativ часу: jeden Tag.
? ___ Gäste sind schon da. | Alle | Jede | Alles :: Множина: alle Gäste.
? Wir haben nicht ___ Zeit. | viel | viele | vielen :: Zeit — незлічуване: viel.
? Hier wohnen ___ Studenten. | viele | viel | vieler :: Злічуване, множина: viele.
? Sie hilft ___ Kollegen. (усім) | allen | alle | aller :: helfen + Dativ множини: allen.
? In ___ Zimmer steht ein Bett. | jedem | jedes | jeden :: Де? Dativ середнього роду: jedem.
? Nach ___ Minuten kam der Bus. | einigen | einige | einiger :: nach + Dativ множини: einigen.
`],
  ['reflexiv', 'A2', 'mich, dich, sich', 'Зворотний займенник', `
Зворотний займенник показує, що дія *повертається* до того, хто її робить. Ich wasche das Auto — мию машину. Ich wasche *mich* — мию себе.
Українською для цього є «-ся», приклеєне до дієслова й однакове для всіх осіб. Німецькою це окреме слово, і воно змінюється: ich … *mich*, du … *dich*, wir … *uns*. Тільки для er, sie, es та Sie є спеціальне *sich*.
Чому часом mir, а не mich? Згадай дію з двома додатками: кому і що. Якщо «що» вже зайняте (die Hände), для людини лишається роль *кому*: Ich wasche *mir* die Hände — мию *собі* руки.
Багато зворотних дієслів уже не мають буквального значення: sich freuen — радіти, sich beeilen — поспішати. Їх просто вчать разом із sich.
# Правило
Українське «-ся» німецькою — окреме слово, яке змінюється за особою.
| | Akkusativ | Dativ
| ich ~ я | mich ~ себе | *mir* ~ собі
| du ~ ти | dich ~ себе | *dir* ~ собі
| er, sie, es ~ він, вона, воно | sich ~ себе | sich ~ собі
| wir ~ ми | uns ~ себе | uns ~ собі
| ihr ~ ви | euch ~ себе | euch ~ собі
| sie, Sie ~ вони, Ви | sich ~ себе | sich ~ собі
> Ich freue mich. | Я радію.
> Wir treffen uns um acht. | Ми зустрічаємося о восьмій.
# Akkusativ чи Dativ
Зазвичай стоїть Akkusativ. Якщо в реченні вже є інший додаток в Akkusativ, займенник переходить у *Dativ*.
> Ich wasche mich. | Я миюся.
> Ich wasche mir die Hände. | Я мию руки.
Німецькою не кажуть «мою мої руки»: чиї руки, показує *mir*.
Завжди з Dativ: *sich etwas vorstellen* (уявляти), *sich etwas merken* (запам’ятовувати), *sich Sorgen machen* (турбуватися).
# Місце в реченні
Займенник стоїть одразу після дієслова, а якщо підмет-займенник іде за дієсловом — одразу після підмета.
> Heute fühle ich mich besser. | Сьогодні я почуваюся краще.
Не кожне «-ся» зворотне: lachen — сміятися, lernen — вчитися. І навпаки: sich ausruhen — відпочивати.
# Розбір речення
= Ich ziehe mir schnell eine Jacke an. | Я швидко вдягаю куртку.
- ziehe … an | дієслово sich anziehen, префікс у кінці
- mir | «собі»: Dativ, бо місце додатка вже зайняла куртка
- eine Jacke | що вдягаю? Akkusativ
# Типові помилки
! Ich freue sich. | Ich freue mich. | Sich лише для третьої особи та Sie. Для ich — mich.
! Ich putze meine Zähne. | Ich putze mir die Zähne. | Граматично перше можливе, але природно показати власника словом mir.
! Er beeilt. | Er beeilt sich. | Без sich це дієслово неповне.
? Ich interessiere ___ für Musik. | mich | mir | sich :: Для ich в Akkusativ: mich.
? Er freut ___ über das Geschenk. | sich | ihn | ihm :: Для er завжди sich.
? Ich putze ___ die Zähne. | mir | mich | sich :: Додаток уже є (die Zähne), тому Dativ: mir.
? Beeilt ___, Kinder! | euch | sich | uns :: Звертання до кількох дітей (ihr): euch.
? Kannst du ___ das vorstellen? | dir | dich | sich :: sich vorstellen у значенні «уявляти» — Dativ: dir.
? Wo treffen wir ___? | uns | sich | wir :: Для wir: uns.
? Setzen Sie ___ bitte! | sich | Sie | Ihnen :: Для Sie завжди sich.
? Gestern ___ gut gefühlt. | habe ich mich | habe mich ich | ich habe mich :: Після gestern іде дієслово, потім підмет і займенник.
`],
  ['man-es', 'A2', 'man, es', 'Безособові займенники', `
Німецьке речення вимагає підмета *завжди*. Українська спокійно обходиться без нього: «тут не курять», «темніє», «холодно». Німецькою на порожнє місце треба когось поставити.
Якщо діють люди взагалі, ставимо *man*. Воно не означає нікого конкретного, але граматично це одна особа, як er. Тому дієслово в однині: man *kann*.
Якщо ніхто не діє (погода, час, стан), ставимо *es*. Це слово-заповнювач, його не перекладають: Es regnet — дощить. Хто саме «дощить»? Ніхто, але місце підмета зайняте.
Окремий випадок — *es gibt*: буквально «воно дає». Підмет — es, тому дієслово завжди в однині, а те, що є, стоїть в Akkusativ.
# Man
*Man* означає людей узагалі. Українською це часто речення без підмета: «тут не курять», «можна», «треба». Дієслово стоїть в *однині*, як для er.
> Hier darf man nicht rauchen. | Тут не можна курити.
> Wie sagt man das auf Deutsch? | Як це сказати німецькою?
| Відмінок | Форма
| Nom. | man ~ людина, люди
| Akk. | einen ~ людину
| Dat. | einem ~ людині
> Das kann einem schon Angst machen. | Таке може й налякати.
Займенник *man* пишемо з малої літери й однією n. *Der Mann* — це чоловік.
# Es
Німецьке речення не буває без підмета, тому часто його місце займає *es*.
| Коли | Приклад
| погода | Es regnet. ~ Іде дощ.
| час | Es ist spät. ~ Уже пізно.
| наявність | Es gibt hier einen Park. ~ Тут є парк.
| самопочуття | Es geht mir gut. ~ У мене все добре.
> Es gibt keinen Kaffee mehr. | Кави більше немає.
> Es ist wichtig, viel zu schlafen. | Важливо багато спати.
# Розбір речення
= Man sagt, dass es dort im Winter viel Schnee gibt. | Кажуть, що там узимку багато снігу.
- Man sagt | «кажуть»: люди загалом, дієслово в однині
- es … gibt | «є, буває»: підмет es, дієслово в кінці після dass
- viel Schnee | те, що є: Akkusativ
# Типові помилки
! Ist kalt heute. | Es ist kalt heute. | Без підмета речення неповне, ставимо es.
! Man können hier parken. | Man kann hier parken. | Man — третя особа однини.
! Es sind viele Museen in Wien. | Es gibt viele Museen in Wien. | Коли йдеться про наявність узагалі, кажемо es gibt.
? Hier ___ man gut essen. | kann | können | kannst :: man + третя особа однини: kann.
? ___ regnet schon den ganzen Tag. | Es | Er | Man :: Погода — безособове es.
? In Österreich spricht ___ Deutsch. | man | Mann | es :: Люди взагалі: man, з однією n.
? Es ___ hier zwei Apotheken. | gibt | geben | gebt :: es gibt завжди в однині.
? Es gibt heute ___ Fisch. | keinen | kein | keinem :: Після es gibt — Akkusativ: keinen.
? Wie geht ___ dir? | es | das | man :: Сталий вираз: wie geht es dir?
? Man ___ das nicht vergessen. | darf | dürfen | darfst :: man + третя особа однини: darf.
? Wenn man krank ist, kann ___ niemand die Schmerzen nehmen. | einem | man | einen :: Кому? Dativ від man: einem.
`],
  ['einer-keiner', 'A2', 'einer, keiner, meiner', 'Займенники замість іменника', `
Пригадай, що артикль ein інколи *не показує роду*: ein Tisch, ein Buch. Це не біда, бо поруч стоїть іменник.
Але якщо іменник забрати, рід показати вже нікому. Тому ein сам отримує відсутню кінцівку: ein*er* (як der), ein*s* (як das). Те саме з kein, mein, dein.
Українською схоже: «Це твій стіл?» — «Так, мій». Українське слово не змінюється, а німецьке додає закінчення: mein Tisch, але *meiner*.
Змін насправді мало. У всіх інших клітинках закінчення й так було: einen Tisch — einen, meiner Lampe — meiner.
# Правило
Коли іменник уже зрозумілий, його пропускаємо. Тоді *ein, kein, mein* беруть закінчення артикля, бо рід більше нічим показати.
| | чол. | жін. | сер.
| Nom. | ein*er* ~ один | ein*e* ~ одна | ein*s* ~ одне
| Akk. | ein*en* ~ один, одного | ein*e* ~ одну | ein*s* ~ одне
| Dat. | ein*em* ~ одному | ein*er* ~ одній | ein*em* ~ одному
> Hast du einen Stift? — Ja, hier ist einer. | Маєш ручку? — Так, ось одна.
> Ist das dein Auto? — Nein, meins ist rot. | Це твоя машина? — Ні, моя червона.
| з іменником | без іменника
| mein Tisch ~ мій стіл | mein*er* ~ мій
| mein Buch ~ моя книжка | mein*s* ~ моя
| keine Lampe ~ жодної лампи | kein*e* ~ жодної
| meine Bücher ~ мої книжки | mein*e* ~ мої
# Множина
Для *ein* у множині кажемо *welche*, а заперечення — *keine*.
> Brauchst du Eier? — Nein, ich habe noch welche. | Потрібні яйця? — Ні, у мене ще є.
# Один із …
Після *einer* стоїть Genitiv або von + Dativ.
> Einer meiner Freunde lebt in Rom. | Один із моїх друзів живе в Римі.
# Розбір речення
= Mein Stift schreibt nicht. Gibst du mir deinen? | Моя ручка не пише. Даси мені свою?
- Mein Stift | іменник поруч, тому mein без закінчення
- mir | кому? Dativ
- deinen | der Stift пропущено; те, що дають, — Akkusativ, тому -en
# Типові помилки
! Das ist mein. | Das ist meiner. | Без іменника потрібна кінцівка роду: der Stift — meiner.
! Ich habe kein. | Ich habe keinen. | Закінчення показує, про який рід мова: keinen Stift — keinen.
! Eins meiner Freunde wohnt hier. | Einer meiner Freunde wohnt hier. | Der Freund чоловічого роду, отже einer.
? Ist das dein Schlüssel? – Ja, das ist ___. | meiner | mein | meins :: der Schlüssel, Nominativ: meiner.
? Mein Handy ist leer. Hast du ___ dabei? | deins | dein | deiner :: das Handy: deins.
? Ich brauche einen Löffel. – Hier ist ___. | einer | ein | einen :: der Löffel, Nominativ: einer.
? Hast du einen Bruder? – Nein, ich habe ___. | keinen | keiner | kein :: der Bruder, Akkusativ: keinen.
? Sind noch Äpfel da? – Ja, hier sind ___. | welche | eine | einer :: Множина від ein: welche.
? ___ meiner Schwestern ist Ärztin. | Eine | Einer | Eins :: Сестра — жіночий рід: eine.
? Haben Sie Kinder? – Nein, wir haben ___. | keine | kein | keiner :: Множина: keine.
? Euer Haus ist groß, ___ ist klein. | unseres | unser | unserer :: das Haus: unseres.
`],
  ['jemand-niemand', 'B1', 'jemand, niemand, etwas, nichts', 'Неозначені займенники', `
Головна відмінність від української — *кількість заперечень*. Ми кажемо «ніхто нічого не знає», і таких «не» може бути скільки завгодно. Німецьке речення заперечують *один раз*, а друге заперечення змінює сенс на протилежний.
Тому обирай одне слово. «Я нікого не бачу»: заперечення вже є в niemanden, і nicht зайве. «Ніхто нічого не знає»: Niemand weiß *etwas*.
Чому після etwas і nichts прикметник пишемо з великої? Бо він став іменником: etwas Neues — «щось нове». Українською теж питаємо «що?», а не «яке?».
Закінчення -es у Neues — та сама кінцівка, що в das: середній рід, бо йдеться про «щось».
# Правило
| хтось / щось | ніхто / ніщо
| jemand ~ хтось | niemand ~ ніхто
| etwas ~ щось | nichts ~ нічого
| irgendwo ~ десь | nirgendwo ~ ніде
| immer, einmal ~ завжди, колись | nie ~ ніколи
Німецькою в реченні лише *одне* заперечення: «Ніхто *не* прийшов» — *Niemand* ist gekommen.
> Ich habe nichts gesagt. | Я нічого не сказав.
# Відмінювання
Закінчення для jemand і niemand необов’язкові, але на письмі бажані.
| Відмінок | jemand | niemand
| Nom. | jemand ~ хтось | niemand ~ ніхто
| Akk. | jemand*en* ~ когось | niemand*en* ~ нікого
| Dat. | jemand*em* ~ комусь | niemand*em* ~ нікому
> Ich kenne hier niemanden. | Я тут нікого не знаю.
# Etwas Gutes
Після *etwas, nichts, viel, wenig* прикметник стає іменником: велика літера і закінчення *-es*. Після *alles* — закінчення -e: alles Gute.
> Heute gibt es etwas Süßes. | Сьогодні є щось солодке.
> Alles Gute zum Geburtstag! | Усього найкращого з днем народження!
*Irgend-* підкреслює, що байдуже хто чи що: irgendjemand, irgendetwas, irgendein Buch.
# Розбір речення
= Niemand hat mir etwas Genaues gesagt. | Ніхто не сказав мені нічого точного.
- Niemand | єдине заперечення на все речення
- hat … gesagt | без nicht, хоча українською «не сказав»
- etwas Genaues | буквально «щось точне»; велика літера і -es
# Типові помилки
! Ich habe nichts nicht gesagt. | Ich habe nichts gesagt. | Одного заперечення досить.
! Niemand kommt nicht. | Niemand kommt. | З nicht вийшло б «немає нікого, хто не прийде».
! etwas neues | etwas Neues | Після etwas прикметник стає іменником, тому велика літера.
? Ich habe ___ gesehen. (нікого) | niemanden | niemand nicht | niemandem :: Кого? Akkusativ: niemanden, без другого заперечення.
? Ist da ___? | jemand | jemanden | jemandem :: Хто? Nominativ: jemand.
? Er spricht mit ___ darüber. | niemandem | niemanden | niemand nicht :: mit + Dativ: niemandem.
? Ich möchte etwas ___ trinken. | Kaltes | kalt | Kalte :: Після etwas: велика літера і -es.
? Wir haben ___ gekauft. | nichts | nicht nichts | kein etwas :: «Нічого» — одне заперечення: nichts.
? Alles ___! | Gute | Gutes | gut :: Після alles закінчення -e: alles Gute.
? Es gibt nichts ___. | Neues | Neue | neu :: Після nichts: Neues.
? Ich war noch ___ in Paris. | nie | nicht nie | niemand :: «Ніколи не» — одне слово: nie.
`],
  ['derselbe', 'B1', 'derselbe, selbst', '«Той самий» і «сам»', `
Derselbe склеєне з двох слів: *der* + *selbe*. Перша частина — звичайний артикль, друга — звичайний прикметник після артикля. Кожна живе за своїми правилами, просто пишуться разом.
Тому нових закінчень вчити не треба: *dem* neu*en* — *dem*selb*en*, *der* neu*en* — *der*selb*en*.
Чому є ще der gleiche? Німецька розрізняє «один предмет» і «два однакові». Якщо ми з тобою їздимо *тим самим* автобусом, це derselbe Bus. Якщо в нас *однакові* телефони, це das gleiche Handy, бо телефонів два.
У розмові це часто плутають і самі німці, але на іспиті різниця важлива.
# Правило
*Derselbe* пишемо разом, але відмінюються обидві частини: перша як артикль, друга як прикметник після нього.
| | чол. | жін. | сер.
| Nom. | *der*selbe ~ той самий | *die*selbe ~ та сама | *das*selbe ~ те саме
| Akk. | *den*selb*en* ~ того самого | *die*selbe ~ ту саму | *das*selbe ~ те саме
| Dat. | *dem*selb*en* ~ тому самому | *der*selb*en* ~ тій самій | *dem*selb*en* ~ тому самому
У множині: *die*selb*en*, а в Dativ *den*selb*en*.
> Wir wohnen in derselben Straße. | Ми живемо на тій самій вулиці.
> Er trägt jeden Tag denselben Pullover. | Він щодня носить той самий светр.
# Derselbe чи der gleiche
*Derselbe* — це той самий, один предмет. *Der gleiche* — такий самий, але інший предмет.
> Anna und ich haben das gleiche Kleid. | У нас з Анною однакові сукні.
Якщо прийменник злився з артиклем, пишемо окремо: *im selben* Haus, *am selben* Tag.
# Selbst
*Selbst* (у розмові *selber*) означає «сам» і не змінюється. На початку речення перед словом воно означає «навіть».
> Das habe ich selbst gemacht. | Я зробив це сам.
> Selbst der Chef war überrascht. | Навіть начальник був здивований.
«Сам» у значенні «без інших» — це *allein*: Ich wohne allein.
# Розбір речення
= Seit Jahren sitzt sie an demselben Platz. | Роками вона сидить на тому самому місці.
- Seit Jahren | дія триває досі, тому дієслово в теперішньому часі
- sitzt | стан, питаємо «де?»
- an demselben Platz | an на питання «де» — Dativ: dem + selben
# Типові помилки
! der selbe Mann | derselbe Mann | Якщо артикль не злився з прийменником, пишемо разом.
! Ich wohne selbst. | Ich wohne allein. | Selbst — «власноруч, особисто». «Без інших» — allein.
? Wir arbeiten in ___ Firma. | derselben | dieselbe | demselben :: Де? Dativ жіночого роду: derselben.
? Sie hat ___ Lehrer wie ich. (один) | denselben | derselbe | demselben :: Akkusativ чоловічого роду: denselben.
? Das ist ___ Mann wie gestern. | derselbe | denselben | dasselbe :: Після sein — Nominativ: derselbe.
? Er hat das Haus ___ gebaut. | selbst | selbe | sich :: «Сам, власноруч»: selbst.
? Wir haben am ___ Tag Geburtstag. | selben | selbe | denselben :: am + selben: пишемо окремо.
? Ich wohne ___ in einer kleinen Wohnung. (без інших) | allein | selbst | selber :: «Без інших»: allein.
? Sie sagt immer ___. | dasselbe | derselbe | dieselben :: «Те саме»: середній рід, dasselbe.
`],
  ['relativ-genitiv', 'B1', 'dessen, deren', 'Означальні речення з Genitiv', `
Уявімо два речення: Das ist der Mann. *Seine* Tochter lernt hier. Щоб з’єднати їх, слово seine («його») перетворюється на *dessen* («чия»): Das ist der Mann, *dessen* Tochter hier lernt.
Так само *ihr* («її» або «їхній») стає *deren*. Тому вибір простий: якщо власник — er або es, бери dessen. Якщо sie — deren.
Чому після dessen немає артикля? З тієї самої причини, що й після sein чи mein: місце артикля вже зайняте. Не кажемо «die seine Tochter», тож і «dessen die Tochter» теж.
Українське «чий» дивиться *вперед*, на річ: чи*й* син, чи*я* донька. Німецьке слово дивиться *назад*, на власника: dessen Sohn, dessen Tochter.
# Правило
*Dessen* і *deren* означають «чий, чия, чиє» в підрядному реченні.
| Про кого йдеться | Займенник
| чоловічий рід | dessen ~ якого, чий
| середній рід | dessen ~ якого, чий
| жіночий рід | deren ~ якої, чия
| множина | deren ~ яких, чиї
Форма залежить від слова *перед комою*, а не від того, що стоїть після неї.
> Der Mann, dessen Tochter hier lernt, ist Arzt. | Чоловік, чия донька тут навчається, — лікар.
> Die Frau, deren Auto kaputt ist, wartet draußen. | Жінка, чия машина зламалася, чекає надворі.
Після dessen і deren іменник стоїть *без артикля*, а прикметник бере закінчення артикля.
> Das Hotel, dessen großer Garten berühmt ist, ist teuer. | Готель, чий великий сад відомий, дорогий.
# З прийменником
Прийменник стоїть перед dessen або deren і їх не змінює.
> Der Freund, mit dessen Auto wir fahren, heißt Emre. | Друга, чиєю машиною ми їдемо, звати Емре.
# Розбір речення
= Meine Nachbarin, deren Hund oft bellt, ist sehr freundlich. | Моя сусідка, чий собака часто гавкає, дуже привітна.
- Meine Nachbarin | власниця: жіночий рід
- deren | = ihr Hund; дивиться назад, на сусідку
- Hund | без артикля, рід собаки на deren не впливає
- bellt | дієслово підрядного в кінці
# Типові помилки
! Die Frau, dessen Sohn … | Die Frau, deren Sohn … | Рід беремо від власниці, а не від сина.
! Der Mann, dessen das Auto … | Der Mann, dessen Auto … | Dessen уже стоїть на місці артикля.
? Der Junge, ___ Mutter krank ist, kommt nicht. | dessen | deren | dem :: Junge — чоловічий рід: dessen.
? Die Frau, ___ Sohn ich kenne, ist nett. | deren | dessen | die :: Frau — жіночий рід: deren.
? Die Leute, ___ Haus brennt, brauchen Hilfe. | deren | dessen | denen :: Leute — множина: deren.
? Das Kind, ___ Fahrrad weg ist, weint. | dessen | deren | das :: Kind — середній рід: dessen.
? Ein Land, ___ Sprache ich spreche, ist Österreich. | dessen | deren | dem :: Land — середній рід: dessen.
? Die Firma, für ___ Chef er arbeitet, ist groß. | deren | dessen | den :: Firma — жіночий рід: deren.
? Der Autor, dessen ___ ich lese, lebt in Wien. | Bücher | die Bücher | den Büchern :: Після dessen артикля немає.
`],
  ['praep-akkusativ', 'A2', 'für, ohne, durch …', 'Прийменники з Akkusativ', `
Прийменник командує відмінком. У цій групі думати про «де» чи «куди» не треба: слово für або ohne саме *вимагає* Akkusativ, і питання закрите.
Для пам’яті перші літери складаються у вигадане слово *FUDGO*: für, um, durch, gegen, ohne.
Чому це незручно українцям? Бо українські відповідники вимагають інших відмінків: «без *тебе*», «для *брата*», «проти *вітру*» — усе родовий. Перекладати відмінок з української не можна, його диктує німецький прийменник.
І пам’ятай: в Akkusativ видно зміну лише в чоловічому роді та в займенниках. Для *die* Frau, für *das* Kind виглядають так, ніби нічого не сталося.
# Правило
Після цих прийменників *завжди* Akkusativ, хоч де, хоч куди.
| Прийменник | Значення | Приклад
| für | для, за | für *den* Chef
| ohne | без | ohne *dich*
| durch | через, крізь | durch *den* Park
| gegen | проти; об; близько | gegen *die* Wand
| um | навколо; о | um *den* See
| bis | до | bis nächst*en* Montag
> Ich gehe nie ohne meinen Schirm aus dem Haus. | Я ніколи не виходжу з дому без парасольки.
> Wir laufen durch den Wald. | Ми біжимо через ліс.
Злиття в розмові: für + das = *fürs*, durch + das = *durchs*, um + das = *ums*.
# Ohne без артикля
Після *ohne* артикль часто зникає, якщо йдеться про річ узагалі: Kaffee ohne Zucker.
# Bis з іншим прийменником
Перед артиклем *bis* зазвичай бере собі ще один прийменник, і відмінок визначає вже він: bis *zum* Bahnhof, bis *zur* Schule.
# Entlang
*Entlang* (уздовж) стоїть після іменника в Akkusativ: *den* Fluss entlang.
> Gehen Sie die Straße entlang. | Ідіть уздовж вулиці.
# Розбір речення
= Ohne ihren Mann fährt sie nicht durch den Tunnel. | Без свого чоловіка вона не їде через тунель.
- Ohne ihren Mann | ohne вимагає Akkusativ: ihr стає ihren
- fährt sie | дієслово друге, підмет за ним
- durch den Tunnel | durch теж з Akkusativ: der стає den
# Типові помилки
! für mein Bruder | für meinen Bruder | Für + Akkusativ, чоловічий рід.
! ohne dir | ohne dich | Akkusativ від du — dich.
! um dem Haus | um das Haus | Um завжди з Akkusativ, навіть коли нічого не рухається.
? Das Paket ist für ___ Nachbarn. (одного) | den | der | dem :: für + Akkusativ: den Nachbarn.
? Ohne ___ Brille sehe ich nichts. | meine | meiner | meinen :: ohne + Akkusativ, жіночий рід: meine.
? Der Ball fliegt durch ___ Fenster. | das | dem | den :: durch + Akkusativ, середній рід: das.
? Das Auto fuhr gegen ___ Baum. | einen | einem | ein :: gegen + Akkusativ: einen.
? Wir sitzen um ___ Tisch. | den | dem | der :: um + Akkusativ, навіть якщо питаємо «де?».
? Ich mache das nur für ___. | dich | dir | du :: für + Akkusativ: dich.
? Fahren Sie bis ___ Rathaus. | zum | das | den :: Перед артиклем: bis zu, zu + dem = zum.
? Wir gehen den Fluss ___. | entlang | durch | um :: Уздовж: entlang стоїть після іменника.
`],
  ['praep-dativ', 'A1', 'aus, bei, mit, nach …', 'Прийменники з Dativ', `
Ця група так само командує відмінком без жодних запитань: після aus, bei, mit, nach, seit, von, zu — *лише Dativ*. Навіть якщо є рух: Ich gehe *zu dem* Arzt.
Це дивує, бо здається, що «куди» мало б означати Akkusativ. Але правило «куди — Akkusativ» діє тільки для дев’яти прийменників місця (in, an, auf …). Zu до них не належить.
Чому zum і zur? У розмові коротке ненаголошене dem злилося з прийменником. Zu dem кажуть тоді, коли хочуть наголосити: «саме до того».
*Seit* варте окремої уваги. Українською кажемо «живу вже рік», і німецькою теж теперішній час: дія ще *не закінчилася*.
# Правило
Після цих прийменників *завжди* Dativ.
| Прийменник | Значення | Приклад
| aus | з (зсередини, походження) | aus *dem* Haus
| bei | у, біля, при | bei *der* Post
| mit | з, за допомогою | mit *dem* Rad
| nach | після; до (міст) | nach *der* Arbeit
| seit | відколи, вже | seit *einem* Jahr
| von | від, з | von *der* Chefin
| zu | до | zu *den* Eltern
| gegenüber | навпроти | *dem* Park gegenüber
| außer | крім | außer *mir*
Злиття: zu + dem = *zum*, zu + der = *zur*, bei + dem = *beim*, von + dem = *vom*.
> Nach dem Essen trinken wir Kaffee. | Після їжі ми п’ємо каву.
> Außer mir war niemand da. | Крім мене, нікого не було.
# Aus чи von
*Aus* — з приміщення, міста, країни. *Von* — від людини або з точки, де ти був.
> Sie kommt aus Polen. | Вона з Польщі.
> Ich komme gerade vom Arzt. | Я саме від лікаря.
# Bei чи mit
*Bei* — у когось удома чи на фірмі. *Mit* — разом із кимось або чимось.
> Er wohnt bei seiner Tante. | Він живе в тітки.
> Ich fahre mit meiner Tante. | Я їду з тіткою.
# Seit
*Seit* — про дію, що триває дотепер, тому дієслово в Präsens: Ich *lerne* seit einem Jahr Deutsch.
# Розбір речення
= Seit einem Monat wohne ich bei meiner Schwester. | Уже місяць я живу в сестри.
- Seit einem Monat | відлік почався місяць тому: Dativ чоловічого роду
- wohne | Präsens, бо я й досі там живу
- bei meiner Schwester | у когось удома: bei + Dativ жіночого роду
# Типові помилки
! mit das Auto | mit dem Auto | Mit завжди з Dativ.
! Ich gehe zu Arzt. | Ich gehe zum Arzt. | Артикль потрібен, він сховався в zum.
! Ich komme von Polen. | Ich komme aus Polen. | З країни, де ти живеш чи народився, — aus.
? Wir fahren mit ___ Auto. | dem | das | den :: mit + Dativ, середній рід: dem.
? Er kommt ___ der Türkei. | aus | von | bei :: Походження з країни: aus.
? Ich war gestern ___ Zahnarzt. | beim | zum | mit dem :: Де був? у лікаря: bei + dem = beim.
? Nach ___ Kurs gehen wir essen. | dem | den | der :: nach + Dativ: dem Kurs.
? Sie wohnt noch bei ___ Eltern. | ihren | ihre | ihrem :: bei + Dativ множини: ihren.
? Ich ___ seit drei Jahren hier und bleibe auch. | wohne | habe gewohnt | wohnte :: Дія триває досі, тому Präsens.
? Der Brief ist ___ meiner Schwester. | von | aus | bei :: Від людини: von.
? Ich muss heute noch ___ Post. | zur | zum | zu die :: die Post: zu + der = zur.
? Seit ___ Monat arbeitet er nicht. | einem | einen | ein :: seit + Dativ: einem Monat.
`],
  ['wohin', 'A2', 'nach, zu, in, an, auf', 'Куди: який прийменник обрати', `
Українське «до» і «в» німецька ділить за тим, *яке це місце*. Прийменник ніби малює картинку.
*In* — місце має стіни або межі, і ти входиш усередину. *An* — є край, і ти зупиняєшся біля нього: море, стіна, вікно. *Auf* — поверхня або відкритий простір. *Zu* — просто ціль, без деталей, що ти там робитимеш. *Nach* — точка на карті: місто, країна.
Чому людина — завжди zu? Бо в людину не можна зайти і на неї не можна стати, вона лише ціль.
Для кожного «куди» є своє «де» і «звідки», і вони ходять трійками. Вчити їх разом легше, ніж окремо.
# Правило
Українською майже завжди «до» або «в», а німецькою вибір залежить від місця.
| Куди | Прийменник | Приклад
| місто, країна без артикля | nach | nach Wien
| країна з артиклем | in + Akk. | in *die* Schweiz
| людина, установа | zu + Dat. | *zum* Arzt
| усередину | in + Akk. | *ins* Kino
| до води, до краю | an + Akk. | *ans* Meer
| на відкрите місце | auf + Akk. | auf *den* Markt
> Im Sommer fliegen wir in die Türkei. | Улітку ми летимо до Туреччини.
> Am Sonntag fahren wir ans Meer. | У неділю ми їдемо на море.
# Ті самі місця: куди, де, звідки
| Куди? | Де? | Звідки?
| nach Wien | in Wien | aus Wien
| zum Arzt | beim Arzt | vom Arzt
| ins Kino | im Kino | aus dem Kino
| ans Meer | am Meer | vom Meer
| nach Hause | zu Hause | von zu Hause
> Ich gehe jetzt nach Hause. | Я йду додому.
> Ich bin schon zu Hause. | Я вже вдома.
*Zu* каже лише про ціль, а *in* — що ти зайдеш усередину: Ich gehe zur Bank (іду до банку), ich gehe in die Bank (заходжу в банк).
# Розбір речення
= Zuerst gehe ich zur Bank, dann ins Café und danach nach Hause. | Спершу я йду до банку, потім у кафе, а тоді додому.
- zur Bank | ціль, справа в установі: zu + der
- ins Café | заходжу всередину: in + das
- nach Hause | сталий вираз «додому»
# Типові помилки
! Ich gehe nach Arzt. | Ich gehe zum Arzt. | Nach — для точок на карті, до людей — zu.
! Ich fahre nach die Schweiz. | Ich fahre in die Schweiz. | Якщо країна має артикль, беремо in + Akkusativ.
! Ich bin nach Hause. | Ich bin zu Hause. | Nach Hause — рух, zu Hause — місце.
? Wir fahren morgen ___ Salzburg. | nach | zu | in :: До міста: nach.
? Sie reist ___ Schweiz. | in die | nach | zu :: Країна з артиклем: in die Schweiz.
? Ich muss ___ Zahnarzt. | zum | nach | in den :: До людини: zu + dem = zum.
? Im Urlaub fahren wir ___ Meer. | ans | nach | im :: До води: an + das = ans.
? Er ist müde und geht ___ Hause. | nach | zu | in :: Куди? додому: nach Hause.
? Bist du heute Abend ___ Hause? | zu | nach | in :: Де? удома: zu Hause.
? Kommst du mit ___ Theater? | ins | nach | im :: Всередину: in + das = ins.
? Woher kommst du? – ___ Kino. | Aus dem | Ins | Im :: Звідки, зсередини: aus dem Kino.
? Sie arbeitet ___ Siemens. | bei | in | zu :: Працювати на фірмі: bei.
`],
  ['legen-liegen', 'A2', 'legen, liegen, stellen …', 'Класти чи лежати', `
Німецька дуже уважна до *положення* речей. Там, де українською досить «покласти» чи «бути», німецька питає: річ у вертикальному положенні чи в горизонтальному?
Пляшка *steht*, бо стоїть на дні. Та сама пляшка, що впала, вже *liegt*.
Друге питання: хтось це робить чи воно вже так є? Для дії та стану є різні дієслова: *legen* (я кладу) і *liegen* (воно лежить). Українською ця пара теж є: класти — лежати, ставити — стояти.
Як не сплутати? Дієслова дії мають додаток: legen *що?* І саме вони правильні: legte, gelegt. Дієслова стану старші, тому неправильні: lag, gelegen.
# Правило
Є дві групи дієслів. Перша — про дію: *куди?* і Akkusativ. Друга — про стан: *де?* і Dativ.
| Куди? + Akk. | Де? + Dat.
| legen — класти | liegen — лежати
| stellen — ставити | stehen — стояти
| setzen — садити | sitzen — сидіти
| hängen — вішати | hängen — висіти
| stecken — встромляти | stecken — стирчати
> Ich lege das Buch auf den Tisch. | Я кладу книжку на стіл.
> Das Buch liegt auf dem Tisch. | Книжка лежить на столі.
# Минулий час
Дієслова дії *правильні*, а дієслова стану змінюють голосну.
| Дія | Стан
| hat gelegt | hat gelegen
| hat gestellt | hat gestanden
| hat gesetzt | hat gesessen
| hat gehängt | hat gehangen
> Wer hat die Vase auf den Schrank gestellt? | Хто поставив вазу на шафу?
> Die Vase hat immer hier gestanden. | Ваза завжди стояла тут.
Те, що стоїть на ніжках чи на дні (тарілка, склянка, машина), німецькою *steht*, а пласке (зошит, килим) *liegt*.
# Розбір речення
= Sie hat die Flasche auf den Tisch gestellt, und dort steht sie noch. | Вона поставила пляшку на стіл, і там та досі стоїть.
- hat … gestellt | дія, що має додаток: ставити що? die Flasche
- auf den Tisch | куди? Akkusativ
- steht | стан, додатка немає
# Типові помилки
! Ich liege das Buch auf den Tisch. | Ich lege das Buch auf den Tisch. | Є додаток (das Buch), отже це дія: legen.
! Das Buch legt auf dem Tisch. | Das Buch liegt auf dem Tisch. | Книжка нічого не робить, вона лежить: liegen.
? Ich ___ die Zeitung auf den Tisch. | lege | liege | stehe :: Дія, куди? legen.
? Die Zeitung liegt auf ___ Tisch. | dem | den | der :: Стан, де? Dativ: dem.
? Das Bild ___ an der Wand. | hängt | legt | stellt :: Стан, де? hängen.
? Stell die Flasche in ___ Kühlschrank! | den | dem | der :: Дія, куди? Akkusativ: den.
? Die Katze ___ auf dem Sofa. | sitzt | setzt | legt :: Стан, де? sitzen.
? Wo ___ meine Brille? | liegt | legt | setzt :: Стан, де? liegen.
? Er hat das Kind auf ___ Stuhl gesetzt. | den | dem | der :: Дія, куди? Akkusativ: den.
? Das Glas hat auf dem Tisch ___. | gestanden | gestellt | gesetzt :: Стан: stehen, hat gestanden.
`],
  ['praep-zeit', 'A1', 'um, am, im', 'Прийменники часу', `
Українською час позначають різні відмінки: «о восьмій», «у понеділок», «взимку». Німецькою вибір простіший: він залежить від того, *наскільки великий* проміжок часу.
*Um* — точка на годиннику. *Am* — один день або його частина. *Im* — щось довше за день: місяць, пора року.
Звідки беруться am та im? Це злиті слова: an + dem і in + dem. У них уже сховано артикль у Dativ, тому «am dem Montag» казати не можна.
А перед nächste Woche чи jeden Tag прийменника немає зовсім. Тут час показує сам відмінок, Akkusativ. Українською так само: «наступного тижня», «щодня».
# Правило
| Коли | Прийменник | Приклад
| година | um | um acht Uhr
| день, дата | am | am Montag, am 5. Mai
| частина дня | am | am Abend
| місяць | im | im Januar
| пора року | im | im Winter
| тривалість «від … до» | von … bis | von neun bis elf
Виняток: *in der* Nacht.
Рік називаємо *без* прийменника або з im Jahr: 2020 або im Jahr 2020.
> Der Kurs beginnt am Montag um neun Uhr. | Курс починається в понеділок о дев’ятій.
> Im Sommer bin ich oft am See. | Улітку я часто буваю на озері.
# Без прийменника
*heute, morgen, gestern, jeden Tag, nächste Woche, letztes Jahr*
> Nächste Woche habe ich frei. | Наступного тижня я вільний.
Порядок у реченні: спершу день, потім година.
# Розбір речення
= Am Freitag um sechs Uhr treffen wir uns. | У п’ятницю о шостій ми зустрічаємося.
- Am Freitag | день: an + dem
- um sechs Uhr | точка на годиннику
- treffen | дієслово друге: день і година разом займають перше місце
# Типові помилки
! in Montag | am Montag | День — це am, хоч українською «в понеділок».
! im Abend | am Abend | Частини дня йдуть з am, виняток лише in der Nacht.
! in 2020 | im Jahr 2020 | «In 2020» — калька з англійської.
? Der Film beginnt ___ acht Uhr. | um | am | im :: Година: um.
? ___ Samstag schlafe ich lange. | Am | Im | Um :: День: am.
? Mein Geburtstag ist ___ März. | im | am | um :: Місяць: im.
? ___ Winter ist es kalt. | Im | Am | Um :: Пора року: im.
? ___ Abend lese ich gern. | Am | Im | In der :: Частина дня: am.
? ___ Nacht schlafen alle. | In der | Am | Im :: Виняток: in der Nacht.
? Ich arbeite von acht ___ vier. | bis | um | zu :: Від … до: von … bis.
? Ich bin ___ geboren. | 1995 | in 1995 | am 1995 :: Рік без прийменника.
? ___ Woche fahre ich nach Bonn. | Nächste | In nächste | Am nächste :: nächste Woche вживаємо без прийменника.
`],
  ['praep-zeit-2', 'B1', 'vor, seit, ab, während', 'Прийменники часу: далі', `
Уяви лінію часу, а на ній точку «зараз».
*Vor* zwei Jahren — крапка позаду. *In* zwei Jahren — крапка попереду. *Seit* zwei Jahren — не крапка, а відрізок: почався позаду й тягнеться до «зараз». *Ab* Montag — відрізок, що починається в указаній точці.
Чому «через годину» — in, а не nach? Бо *in* відраховує від «зараз», а *nach* — від іншої події: nach *dem Essen*, «після їжі». Якщо події не названо, бери in.
Слова vor, in та an у значенні часу завжди мають Dativ. Питання тут «коли?», руху немає, тож «відео» з правила про місце не вмикається.
# Правило
| Прийменник | Значення | Приклад
| vor + Dat. | тому; перед | vor *einem* Jahr
| nach + Dat. | після | nach *dem* Essen
| in + Dat. | через (у майбутньому) | in *einer* Stunde
| seit + Dat. | відтоді й досі | seit *dem* Sommer
| ab + Dat. | починаючи з | ab *dem* 1. Mai
| bis + Akk. | до | bis Freitag
| während + Gen. | під час | während *des* Films
| innerhalb + Gen. | протягом | innerhalb *einer* Woche
# «Через» і «тому»
«Через годину» — *in* einer Stunde. «Годину тому» — *vor* einer Stunde. Обидва з Dativ.
> Der Zug fährt in zehn Minuten. | Поїзд відходить через десять хвилин.
> Vor zwei Jahren war ich in Rom. | Два роки тому я був у Римі.
# Seit чи vor
*Seit* — дія триває досі: Ich wohne *seit* zwei Jahren hier. *Vor* — подія вже відбулася: Ich bin *vor* zwei Jahren gekommen.
# Bis чи erst
*Bis* — межа, після якої дія закінчиться. *Erst* — «лише, не раніше».
> Ich arbeite bis sechs und komme erst um sieben. | Я працюю до шостої, а прийду лише о сьомій.
# Тривалість
Скільки триває — Akkusativ без прийменника або з *lang*: *einen* Monat, zwei Stunden lang.
# Розбір речення
= Vor einem Jahr hat er den Kurs begonnen, und seit dem Sommer spricht er fließend. | Рік тому він почав курс, а з літа говорить вільно.
- Vor einem Jahr | точка в минулому, тому дієслово в Perfekt
- seit dem Sommer | відрізок до сьогодні
- spricht | Präsens: він і зараз говорить вільно
# Типові помилки
! Ich komme nach einer Stunde. | Ich komme in einer Stunde. | Якщо рахуємо від цієї миті — in.
! Ich habe seit zwei Jahren hier gewohnt. | Ich wohne seit zwei Jahren hier. | Дія триває, тому теперішній час.
! seit zwei Jahren bin ich gekommen | vor zwei Jahren bin ich gekommen | Приїзд — точка, а не відрізок.
? Warte bitte, ___ einer Stunde bin ich fertig. | in | nach | vor :: «Через годину» від тепер: in.
? Ich habe ihn ___ drei Tagen gesehen. | vor | seit | in :: «Три дні тому»: vor.
? Sie lernt ___ einem Jahr Deutsch. | seit | vor | ab :: Дія триває досі: seit.
? ___ des Essens klingelte das Telefon. | Während | Seit | Nach :: Під час, із Genitiv: während.
? ___ nächster Woche habe ich Urlaub. | Ab | Seit | Vor :: Починаючи з: ab.
? Wir bleiben ___ Monat in Wien. | einen | einem | ein :: Тривалість — Akkusativ: einen Monat.
? Vor ___ Prüfung war sie nervös. | der | die | dem :: vor у часі завжди з Dativ: der.
? Bitte antworten Sie innerhalb ___ Woche. | einer | eine | einem :: innerhalb + Genitiv: einer.
`],
  ['praep-genitiv', 'B1', 'wegen, trotz, statt …', 'Прийменники з Genitiv', `
Ці прийменники молодші за mit чи für. Багато з них утворилися з іменників: *trotz* — від der Trotz (упертість), *statt* — від die Statt (місце), порівняй українське «замість». Тому вони й поводяться, як іменник: «на місці *кого? чого?*», тобто з Genitiv.
Вони передають *зв’язок між подіями*: причину, перешкоду, заміну. По суті, це коротка форма підрядного речення.
Wegen *des Regens* — це те саме, що weil *es regnet*. Trotz *des Regens* — те саме, що obwohl *es regnet*. Тож обери: або прийменник з іменником, або сполучник із дієсловом.
На письмі такі вирази звучать стисло й офіційно, тому їх багато в листах і новинах.
# Правило
| Прийменник | Значення
| wegen | через (причина)
| trotz | попри
| während | під час
| statt, anstatt | замість
| innerhalb | у межах, протягом
| außerhalb | поза межами
| aufgrund | на підставі
Чоловічий і середній рід: *des* і закінчення -s. Жіночий рід і множина: *der*.
| Рід | Приклад
| чол. | wegen *des* Regen*s*
| сер. | trotz *des* Wetter*s*
| жін. | während *der* Pause
| мн. | außerhalb *der* Städte
> Wegen des Staus kam ich zu spät. | Через затор я запізнився.
> Statt eines Kuchens gab es Obst. | Замість пирога були фрукти.
# Причина: wegen, aus, vor
*Wegen* — зовнішня причина. *Vor* — мимовільна реакція: vor Angst zittern. *Aus* — свідомий мотив: aus Liebe.
> Sie weinte vor Freude. | Вона плакала від радості.
# У розмові
Замість Genitiv часто кажуть Dativ: wegen *dem* Regen. На письмі краще Genitiv. Особливі форми: *meinetwegen, deinetwegen* (через мене, через тебе).
# Розбір речення
= Trotz der Verspätung haben wir wegen des guten Wetters gelacht. | Попри запізнення, ми сміялися завдяки гарній погоді.
- Trotz der Verspätung | перешкода, що не завадила; жіночий рід, Genitiv: der
- wegen des … Wetters | причина; середній рід, Genitiv: des і -s
- guten | прикметник після des завжди має -en
# Типові помилки
! wegen es regnet | weil es regnet | Далі ціле речення з дієсловом, тому сполучник weil.
! trotz der Regen | trotz des Regens | Der Regen чоловічого роду, у Genitiv des … -s.
? Wegen ___ Sturms fällt das Konzert aus. | des | dem | den :: wegen + Genitiv: des Sturms.
? Trotz ___ Kälte gehen wir spazieren. | der | die | des :: die Kälte у Genitiv: der.
? Während des ___ darf man nicht sprechen. | Films | Film | Filmen :: Чоловічий рід у Genitiv: des Films.
? Statt ___ Autos kaufte er ein Fahrrad. | eines | einem | ein :: statt + Genitiv: eines Autos.
? Das Hotel liegt außerhalb ___ Stadt. | der | die | des :: außerhalb + Genitiv: der Stadt.
? ___ des Regens spielten sie weiter. | Trotz | Wegen | Statt :: «Попри дощ грали далі»: trotz.
? ___ des Nebels konnte das Flugzeug nicht starten. | Wegen | Trotz | Statt :: Причина: wegen.
? Er zitterte ___ Kälte. | vor | aus | wegen des :: Мимовільна реакція: vor.
`],
  ['verben-praep-2', 'B1', 'sich kümmern um, bitten um …', 'Дієслова з прийменниками: ще', `
Коли пар стає багато, допомагають *групи за сенсом*. Прийменник часто повторюється в дієсловах, близьких за значенням.
*Über* + Akkusativ — тема, про яку говорять або яка викликає почуття: sprechen, nachdenken, sich ärgern, sich freuen. *Um* + Akkusativ — те, чого домагаються або чим опікуються: bitten, sich bewerben, sich kümmern. *Auf* + Akkusativ — погляд уперед: warten, sich vorbereiten, sich freuen. *Nach* + Dativ — пошук: fragen, suchen.
Чому часом після прийменника йде *darauf, dass …*? Дієслово вимагає прийменника, але після нього має стояти іменник. Якщо замість іменника ціле речення, *da-* тримає для нього місце.
Українською ми робимо те саме: «покладаюся на *те*, що ти прийдеш».
# З Akkusativ
| Дієслово | Переклад
| sich kümmern um | дбати про
| bitten um | просити про
| sich bewerben um | подаватися на
| sich ärgern über | сердитися через
| nachdenken über | роздумувати про
| sich vorbereiten auf | готуватися до
| achten auf | зважати на
| sich verlassen auf | покладатися на
| sich gewöhnen an | звикати до
| sich erinnern an | пам’ятати про
# З Dativ
| Дієслово | Переклад
| abhängen von | залежати від
| sich verabschieden von | прощатися з
| erzählen von | розповідати про
| fragen nach | питати про
| suchen nach | шукати
| anfangen mit | починати з
| aufhören mit | припиняти
| sich treffen mit | зустрічатися з
| einladen zu | запрошувати на
| zweifeln an | сумніватися в
Прийменники *auf, an, über* зі сталими дієсловами: *über* завжди з Akkusativ, *auf* і *an* — здебільшого з Akkusativ, але zweifeln an та teilnehmen an — з Dativ.
> Sie kümmert sich um ihren Vater. | Вона дбає про свого батька.
> Ich lade dich zu meiner Party ein. | Запрошую тебе на свою вечірку.
# Якщо далі ціле речення
Тоді вживаємо *da-* з прийменником: Ich verlasse mich *darauf*, dass du kommst.
> Es hängt davon ab, wie das Wetter wird. | Це залежить від того, якою буде погода.
# Розбір речення
= Wir ärgern uns darüber, dass der Zug nicht pünktlich ist. | Ми сердимося через те, що поїзд запізнюється.
- ärgern uns | sich ärgern, зворотне дієслово
- darüber | прийменник über зі словом-замінником: «через те»
- dass … ist | те, на що вказувало darüber; дієслово в кінці
# Типові помилки
! Ich verlasse mich, dass du kommst. | Ich verlasse mich darauf, dass du kommst. | Прийменник auf не можна просто викинути.
! Er kümmert über die Kinder. | Er kümmert sich um die Kinder. | Потрібні і sich, і правильний прийменник um.
? Er kümmert sich ___ den Garten. | um | für | über :: sich kümmern um + Akkusativ.
? Ich erinnere mich gern ___ die Schulzeit. | an | auf | von :: sich erinnern an + Akkusativ.
? Das hängt ___ Preis ab. | vom | am | auf den :: abhängen von + Dativ: vom Preis.
? Ich habe mich an ___ Lärm gewöhnt. | den | dem | der :: sich gewöhnen an + Akkusativ: den Lärm.
? Darf ich dich ___ Hilfe bitten? | um | nach | für :: bitten um + Akkusativ.
? Sie bereitet sich ___ die Prüfung vor. | auf | für | an :: sich vorbereiten auf + Akkusativ.
? Ein Tourist fragt ___ dem Weg. | nach | um | über :: fragen nach + Dativ.
? Ich zweifle an ___ Ergebnis. | dem | das | den :: zweifeln an + Dativ: dem.
? Verlass dich ___, dass ich komme! | darauf | daran | davon :: sich verlassen auf: darauf, dass …
`],
  ['adjektive-praep', 'B1', 'stolz auf, zufrieden mit', 'Прикметники з прийменниками', `
Деякі прикметники неповні самі по собі. Скажеш «я гордий», і співрозмовник чекає: *ким? чим?* Прийменник відкриває місце для відповіді.
Як і в дієсловах, пара стала й не перекладається дослівно: «гордий *за* сина» — stolz *auf* den Sohn, «задоволений *чимось*» — zufrieden *mit*.
Добра новина: споріднені слова зазвичай мають той самий прийменник: abhängen *von* — abhängig *von*, sich verlieben *in* — verliebt *in*, sich freuen *über* — froh *über*. Виняток: sich interessieren *für*, але interessiert *an*.
Група з прийменником стоїть перед прикметником або після нього: Ich bin *auf dich* stolz і Ich bin stolz *auf dich*. Другий варіант у розмові частіший.
# Правило
Прикметники теж мають свій сталий прийменник і відмінок.
| Прикметник | Переклад
| zufrieden mit + Dat. | задоволений чимось
| einverstanden mit + Dat. | згоден із
| verheiratet mit + Dat. | одружений з
| fertig mit + Dat. | готовий із
| freundlich zu + Dat. | привітний до
| interessiert an + Dat. | зацікавлений у
| abhängig von + Dat. | залежний від
| begeistert von + Dat. | у захваті від
| stolz auf + Akk. | гордий за
| neugierig auf + Akk. | цікавий до
| böse auf + Akk. | сердитий на
| verliebt in + Akk. | закоханий у
| verantwortlich für + Akk. | відповідальний за
| froh über + Akk. | радий чомусь
> Ich bin stolz auf meinen Sohn. | Я пишаюся своїм сином.
> Bist du mit der Wohnung zufrieden? | Ти задоволений квартирою?
Про речі питаємо з *wo-*, про людей — з прийменником і займенником.
> Worauf bist du stolz? — Auf mein Zeugnis. | Чим ти пишаєшся? — Своїм табелем.
> In wen ist er verliebt? — In Anna. | У кого він закоханий? — В Анну.
# Розбір речення
= Bist du mit deinem neuen Job zufrieden? | Ти задоволений своєю новою роботою?
- Bist | sein + прикметник, питання починається з дієслова
- mit deinem neuen Job | zufrieden вимагає mit, а mit вимагає Dativ
- zufrieden | прикметник після sein закінчення не має
# Типові помилки
! Ich bin stolz über dich. | Ich bin stolz auf dich. | Пара стала: stolz auf + Akkusativ.
! verheiratet mit einen Arzt | verheiratet mit einem Arzt | Після mit завжди Dativ.
? Sie ist stolz ___ ihre Tochter. | auf | über | für :: stolz auf + Akkusativ.
? Wir sind mit ___ Hotel zufrieden. | dem | das | den :: zufrieden mit + Dativ: dem.
? Er ist in ___ Kollegin verliebt. | seine | seiner | seinen :: verliebt in + Akkusativ: seine.
? Wer ist ___ das Projekt verantwortlich? | für | auf | mit :: verantwortlich für + Akkusativ.
? Bist du böse ___ mich? | auf | für | an :: böse auf + Akkusativ.
? Sei bitte freundlich ___ den Gästen! | zu | auf | für :: freundlich zu + Dativ.
? Ich bin ___ deiner Idee einverstanden. | mit | auf | für :: einverstanden mit + Dativ.
? ___ bist du so froh? – Über die gute Note. | Worüber | Darüber | Über wen :: Питаємо про річ: worüber.
`],
  ['adjektive-alle', 'B1', 'der neue, des neuen …', 'Прикметник в усіх відмінках', `
Дивитися на цю таблицю варто як на *розподіл роботи* між артиклем і прикметником.
У першій таблиці сигнал дає артикль. Тому прикметник має лише -e або -en. Де саме -e? Лише в п’яти клітинках: der, die, das у Nominativ та die, das в Akkusativ. У всіх решті — *-en*.
У другій таблиці артикля немає, і прикметник повторює його кінцівки: de*r* — gut*er*, de*m* — gut*em*, da*s* — gut*es*. Єдиний виняток — Genitiv чоловічого й середнього роду: там -en, бо сигнал уже дає сам іменник (Wein*s*).
Чому після viele та zwei — як без артикля? Бо вони не артиклі, а такі самі означення, як і прикметник: viel*e* gut*e* Freunde мають однакові закінчення. А *alle* і *diese* — заступники артикля, після них -en.
# Після der, dieser, jeder, alle
| | чол. | сер.
| Nom. | der gut*e* Wein | das gut*e* Bier
| Akk. | den gut*en* Wein | das gut*e* Bier
| Dat. | dem gut*en* Wein | dem gut*en* Bier
| Gen. | des gut*en* Weins | des gut*en* Biers
| | жін. | множина
| Nom. | die gut*e* Idee | die gut*en* Ideen
| Akk. | die gut*e* Idee | die gut*en* Ideen
| Dat. | der gut*en* Idee | den gut*en* Ideen
| Gen. | der gut*en* Idee | der gut*en* Ideen
# Без артикля
| | чол. | сер.
| Nom. | gut*er* Wein | gut*es* Bier
| Akk. | gut*en* Wein | gut*es* Bier
| Dat. | gut*em* Wein | gut*em* Bier
| Gen. | gut*en* Weins | gut*en* Biers
| | жін. | множина
| Nom. | gut*e* Idee | gut*e* Ideen
| Akk. | gut*e* Idee | gut*e* Ideen
| Dat. | gut*er* Idee | gut*en* Ideen
| Gen. | gut*er* Idee | gut*er* Ideen
Правило одне: рід і відмінок показуємо *один раз*. Якщо їх показав артикль, прикметник має -e або -en. Якщо артикля немає, їх показує прикметник.
Після *viele, einige, wenige, mehrere* та чисел — як без артикля: viele gut*e* Ideen, zwei gut*e* Freunde.
> Mit frischem Brot schmeckt alles besser. | Зі свіжим хлібом усе смачніше.
> Am Ende des langen Tages war er müde. | Наприкінці довгого дня він був утомлений.
# Ступені порівняння теж змінюються
> Ich suche eine größere Wohnung. | Я шукаю більшу квартиру.
> Das ist der schönste Tag des Jahres. | Це найкращий день року.
# Розбір речення
= Wegen des starken Regens tragen viele kleine Kinder warme Jacken. | Через сильний дощ багато маленьких дітей носять теплі куртки.
- des starken Regens | сигнал дає des, тому -en
- viele kleine Kinder | viele — не артикль, обидва слова мають -e
- warme Jacken | артикля немає, прикметник повторює кінцівку die
# Типові помилки
! alle gute Freunde | alle guten Freunde | Alle поводиться як артикль, тому -en.
! mit kaltes Wasser | mit kaltem Wasser | Mit + Dativ, артикля немає, сигнал -em дає прикметник.
? Bei ___ Wetter bleiben wir hier. | schlechtem | schlechten | schlechtes :: Без артикля, Dativ середнього роду: schlechtem.
? Er trinkt nur ___ Kaffee. | schwarzen | schwarzer | schwarzem :: Без артикля, Akkusativ чоловічого роду: schwarzen.
? Der Preis des ___ Autos ist hoch. | neuen | neues | neuer :: Після des завжди -en.
? Ich habe viele ___ Freunde. | gute | guten | guter :: Після viele — як без артикля: gute.
? Diese ___ Häuser sind schön. | alten | alte | alter :: Після diese в множині: -en.
? Mit ___ Grüßen, Anna | freundlichen | freundliche | freundlichem :: Dativ множини: -en.
? Wir brauchen einen ___ Tisch. | größeren | größerer | größere :: Akkusativ чоловічого роду: größeren.
? Das ist die ___ Stadt des Landes. | größte | größten | größter :: Після die в Nominativ: -e.
? Sie wohnt in dem ___ Haus. | kleinen | kleine | kleinem :: Після dem: -en.
`],
  ['adjektiv-substantiv', 'B1', 'der Bekannte, ein Bekannter', 'Прикметник як іменник', `
Уяви вираз der bekannte *Mann* і просто прибери слово Mann. Лишиться *der Bekannte*. Ось і весь секрет: іменник зник, а прикметник зберіг своє закінчення.
Українською теж так буває: «хворий», «черговий», «знайомий» — це прикметники, що стали іменниками й далі відмінюються як прикметники: знайом*ого*, знайом*ому*.
Тому окремої таблиці не потрібно. Коли сумніваєшся, подумки повертай Mann, Frau або Leute: ein Bekannt*er* (Mann), eine Bekannt*e* (Frau), die Bekannt*en* (Leute).
Велика літера показує, що слово тепер виконує роль іменника.
# Правило
Деякі іменники утворені від прикметників. Пишемо їх із великої літери, але *відмінюємо як прикметники*.
*bekannt — der Bekannte* (знайомий), *deutsch — der Deutsche* (німець), *erwachsen — der Erwachsene* (дорослий), *krank — der Kranke* (хворий), *angestellt — der Angestellte* (працівник), *verwandt — der Verwandte* (родич)
# Чоловік
| | з der | з ein
| Nom. | der Bekannt*e* | ein Bekannt*er*
| Akk. | den Bekannt*en* | einen Bekannt*en*
| Dat. | dem Bekannt*en* | einem Bekannt*en*
# Жінка
| | з die | з eine
| Nom. | die Bekannt*e* | eine Bekannt*e*
| Akk. | die Bekannt*e* | eine Bekannt*e*
| Dat. | der Bekannt*en* | einer Bekannt*en*
# Множина
Після die, keine, meine — *-en*: die Bekannt*en*. Без артикля й після чисел — *-e*: zwei Bekannt*e*.
> Ein Bekannter hat mir geholfen. | Мені допоміг один знайомий.
> Meine Verwandten leben in Lwiw. | Мої родичі живуть у Львові.
# Середній рід
Абстрактні поняття: *das Gute* (добро), *das Neue* (нове), *das Wichtigste* (найважливіше).
> Das Wichtigste ist die Gesundheit. | Найважливіше — здоров’я.
Німець — *ein Deutscher*, німкеня — *eine Deutsche*. Інші народи зазвичай звичайні іменники: ein Ukrainer, eine Ukrainerin.
# Розбір речення
= Eine Verwandte von mir arbeitet mit Kranken. | Одна моя родичка працює з хворими.
- Eine Verwandte | eine verwandte (Frau): жіночий рід, Nominativ, -e
- von mir | «моя» в сенсі «одна з моїх»
- mit Kranken | mit kranken (Leuten): Dativ множини, -en
# Типові помилки
! ein Deutsche | ein Deutscher | Подумки: ein deutscher Mann.
! Ich kenne einen Deutscher. | Ich kenne einen Deutschen. | Подумки: einen deutschen Mann.
? Er ist ___. (німець) | Deutscher | Deutsche | Deutschen :: Чоловік без артикля: -er.
? Ich treffe heute einen ___. | Bekannten | Bekannter | Bekannte :: Akkusativ чоловічого роду: -en.
? Meine Tante ist die einzige ___ hier. | Verwandte | Verwandten | Verwandter :: Жінка, Nominativ після die: -e.
? Der Film ist nur für ___. | Erwachsene | Erwachsenen | Erwachsener :: Множина без артикля: -e.
? Die ___ warten im Flur. | Kranken | Kranke | Kranker :: Множина після die, дієслово в множині: -en.
? Das ist das ___, was ich habe. | Beste | Besten | Bester :: Середній рід після das: -e.
? Sie spricht mit einer ___. | Deutschen | Deutsche | Deutscher :: Dativ жіночого роду: -en.
? Ein ___ der Bank rief an. | Angestellter | Angestellte | Angestellten :: Чоловік після ein, Nominativ: -er.
`],
  ['imperativ', 'A1', 'Komm! Kommt! Kommen Sie!', 'Наказовий спосіб', `
Наказ завжди звернений до когось, тому форма залежить від того, *кому* ти це кажеш. Українською дві форми: «іди» та «ідіть». Німецькою три, бо «ідіть» друзям (*ihr*) і «ідіть» незнайомій людині (*Sie*) — різні речі.
Для du та ihr займенник зникає: і так зрозуміло, до кого говоримо. Для Sie він *лишається*, бо форма kommen сама нічого не показує: Kommen *Sie*!
Дієслово виходить на *перше місце*, бо в наказі дія найважливіша.
Чому nimm, але fahr? Зміна *e → i* в наказі зберігається (nehmen — nimm, lesen — lies), а *умлаут* зникає (fahren — fahr).
Голий наказ звучить різко, як і українською. Bitte або mal його пом’якшують.
# Правило
Є три форми, залежно від того, до кого звертаємося.
| До кого | kommen | nehmen
| du | Komm! | N*i*mm!
| ihr | Kommt! | Nehmt!
| Sie | Kommen Sie! | Nehmen Sie!
Форма для *du*: беремо форму теперішнього часу й відкидаємо *-st* і сам займенник: du kommst — Komm!, du nimmst — Nimm!
Умлаут при цьому зникає: du fährst — *Fahr!*, du schläfst — *Schlaf!*
Після -t і -d додаємо *-e*: Warte! Arbeite! Finde!
# Особливі форми
| | sein | haben
| du | Sei! | Hab!
| ihr | Seid! | Habt!
| Sie | Seien Sie! | Haben Sie!
> Sei bitte leise! | Будь ласка, тихіше!
> Haben Sie keine Angst! | Не бійтеся!
Відокремлюваний префікс іде в кінець: Mach die Tür *zu*!
> Ruf mich morgen an! | Зателефонуй мені завтра!
«Давайте» — це *wir* після дієслова: Gehen wir!
Слова *bitte* і *mal* роблять прохання м’якшим: Komm mal bitte her!
# Розбір речення
= Lies bitte den Text und schreib die Wörter auf! | Прочитай, будь ласка, текст і випиши слова!
- Lies | від lesen: du liest без закінчення й без du
- schreib … auf | aufschreiben: префікс і в наказі йде в кінець
- bitte | робить наказ проханням
# Типові помилки
! Du komm hier! | Komm her! | Займенник du не потрібен, а «сюди» — her.
! Kommen hier, Frau Klein! | Kommen Sie her, Frau Klein! | У ввічливій формі Sie обов’язкове.
! Les das! | Lies das! | Зміна e на ie лишається.
? ___ bitte langsamer, Paul! | Sprich | Sprecht | Sprechst :: du sprichst без -st: Sprich!
? Kinder, ___ leise! | seid | sei | sind :: Звертання до кількох (ihr): seid.
? ___ bitte hier, Frau Lang! | Warten Sie | Wartet | Warte :: Ввічлива форма: Warten Sie.
? ___ nicht so schnell, Anna! | Fahr | Fährst | Fähr :: Умлаут у наказовій формі зникає: Fahr!
? ___ keine Angst, Leo! | Hab | Habt | Hast :: Форма для du: Hab!
? Mach bitte das Fenster ___! | auf | aufmachen | gemacht :: Префікс іде в кінець: Mach … auf!
? ___ das Brot, Tim! | Nimm | Nehm | Nimmst :: du nimmst без -st: Nimm!
? Lena und Max, ___ die Hausaufgaben! | macht | mach | machen :: Звертання до двох (ihr): macht.
`],
  ['futur', 'B1', 'Futur I', 'Майбутній час', `
Німецька рідко поспішає в майбутній час. Якщо зі слів *morgen, nächste Woche, bald* і так зрозуміло коли, досить теперішнього: Morgen *komme* ich. Українською теж кажемо: «Завтра я їду до Львова».
Тому Futur I потрібен там, де він додає *щось більше за час*: обіцянку, впевненість, прогноз або здогад.
Er *wird* krank sein часто означає не «він буде хворий», а «він, *мабуть*, хворий» — просто зараз. Допомагає слово wohl.
Будова — та сама рамка: werden на другому місці, інфінітив у кінці, без zu. Не сплутай із wollen: Ich *will* kommen — «хочу прийти», а не «прийду».
# Правило
Утворюємо з *werden* та інфінітива в кінці речення.
| | werden
| ich | werde
| du | w*i*rst
| er, sie, es | w*i*rd
| wir | werden
| ihr | werdet
| sie, Sie | werden
> Ich werde dich nie vergessen. | Я ніколи тебе не забуду.
# Коли він потрібен
Якщо в реченні є слово про майбутнє, досить *Präsens*: Morgen fahre ich nach Bonn.
Futur вживаємо для *обіцянки, прогнозу* або *припущення*.
> Es wird morgen schneien. | Завтра йтиме сніг.
> Er wird wohl krank sein. | Він, мабуть, хворий.
# З модальним дієсловом
Модальний інфінітив стоїть останнім: Ich werde nicht kommen *können*.
# Три ролі werden
| Роль | Приклад
| ставати | Sie wird Ärztin.
| майбутнє | Sie wird kommen.
| пасив | Sie wird gerufen.
# Розбір речення
= Ich verspreche dir, ich werde dich morgen anrufen. | Обіцяю тобі, я завтра зателефоную.
- werde | допоміжне слово на другому місці
- dich | anrufen + Akkusativ
- anrufen | інфінітив у кінці, префікс не відділяється
# Типові помилки
! Ich will morgen kommen. (= прийду) | Ich werde morgen kommen. | Will — це «хочу», а не майбутній час.
! Ich werde kommen morgen. | Ich werde morgen kommen. | Інфінітив закриває рамку.
! Ich werde zu kommen. | Ich werde kommen. | Після werden zu немає.
? Ich ___ dir helfen. | werde | wird | will werden :: ich werde + інфінітив.
? Du ___ das schaffen! | wirst | werdest | wird :: Для du: wirst.
? Morgen ___ die Sonne scheinen. | wird | werden | wurde :: die Sonne = sie: wird.
? Wir werden euch bald ___. | besuchen | besucht | zu besuchen :: Інфінітив у кінці, без zu.
? Er ist nicht da. Er ___ wohl im Stau stehen. | wird | ist | hat :: Припущення з wohl: wird.
? ___ ihr zur Party kommen? | Werdet | Werden | Wirst :: Для ihr: werdet.
? Ich werde nicht ___. | kommen können | können kommen | gekommen können :: Модальне дієслово останнє.
`],
  ['indirekte-fragen', 'A2', 'Ich weiß nicht, ob …', 'Непрямі запитання', `
Пряме запитання стоїть само: *Wo ist der Bahnhof?* Непряме заховане в інше речення: Ich weiß nicht, *wo der Bahnhof ist*. Воно стало підрядним, а отже, працює звичайне правило: дієслово *в кінець*.
Питальне слово тепер виконує подвійну роботу: питає і з’єднує дві частини, як сполучник.
А якщо питального слова немає? «Kommt er?» не має чим приєднатися, тому потрібен місток — *ob*. Це українське «чи».
Чому це ввічливіше? Пряме «Де пошта?» вимагає відповіді. «Чи могли б ви сказати, де пошта?» питає лише про готовність допомогти.
# Правило
Непряме запитання — це підрядне речення: дієслово стоїть *в кінці*.
| Пряме | Непряме
| Wo *ist* der Bahnhof? | …, wo der Bahnhof *ist*.
| *Kommt* er? | …, *ob* er *kommt*.
Якщо є питальне слово, воно лишається. Якщо відповідь «так» або «ні», ставимо *ob* (чи).
> Weißt du, wann der Bus fährt? | Ти знаєш, коли їде автобус?
> Ich frage mich, ob das stimmt. | Цікаво, чи це правда.
# Ввічливі запитання
Непрямі запитання звучать ввічливіше.
> Könnten Sie mir sagen, wo die Post ist? | Чи не могли б ви сказати, де пошта?
> Darf ich fragen, wie alt Sie sind? | Можна запитати, скільки вам років?
Знак питання ставимо, лише якщо головне речення — запитання.
# Ob чи wenn
*Ob* — «чи», *wenn* — «якщо, коли». Ich weiß nicht, *ob* er kommt. Ich freue mich, *wenn* er kommt.
Питальний займенник зберігає відмінок: Ich weiß nicht, *wem* das gehört.
# Розбір речення
= Können Sie mir sagen, wann der nächste Zug abfährt? | Можете мені сказати, коли відходить наступний поїзд?
- Können Sie mir sagen | головне речення, саме воно запитання
- wann | питальне слово водночас з’єднує частини
- abfährt | дієслово в кінці, тому префікс не відділяється
# Типові помилки
! Ich weiß nicht, wo ist er. | Ich weiß nicht, wo er ist. | Це вже підрядне речення, дієслово в кінці.
! Ich weiß nicht, wenn er kommt. | Ich weiß nicht, wann er kommt. | Питання про час — wann. Wenn означало б «якщо».
! Ich frage, kommt er. | Ich frage, ob er kommt. | Без питального слова потрібне ob.
? Ich weiß nicht, ___ sie Zeit hat. | ob | wenn | dass :: «Чи»: ob.
? Weißt du, wo ___? | mein Handy ist | ist mein Handy | mein ist Handy :: Дієслово в кінці.
? Können Sie mir sagen, ___ das kostet? | wie viel | ob viel | dass :: Питальне слово лишається: wie viel.
? Er fragt, ob ich ___. | mitkommen möchte | möchte mitkommen | mitkommen möchtet :: Відмінюване дієслово останнє: möchte.
? Ich freue mich, ___ du kommst. | wenn | ob | wer :: «Якщо, коли»: wenn.
? Ich möchte wissen, ___ dieser Schirm gehört. | wem | wen | wer :: gehören + Dativ: wem.
? Sag mir bitte, wann du ___. | ankommst | kommst an | an kommst :: У підрядному реченні префікс пишемо разом.
`],
];
