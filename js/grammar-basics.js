// Уроки про числа, час, сполучники й будову слів, яких вимагають іспити A1 і A2. Розмітка описана в grammar.js.

export const BASICS = [
  ['zahlen', 'A1', 'Zahlen', 'Числа, ціни, номери', `
Числа до двадцяти треба просто вивчити, а далі працює система. Вона має одну несподіванку: одиниці називають *перед* десятками.
Українською кажемо «двадцять один», а німецькою ніби «один-і-двадцять»: *einundzwanzig*. Тому, коли чуєш число, не поспішай записувати першу цифру: спершу прозвучить друга.
Усе число до мільйона пишемо одним словом, навіть якщо воно дуже довге.
# Числа від 1 до 20
| № | Словами | № | Словами
| 1 | eins | 11 | elf
| 2 | zwei | 12 | zwölf
| 3 | drei | 13 | drei*zehn*
| 4 | vier | 14 | vier*zehn*
| 5 | fünf | 15 | fünf*zehn*
| 6 | sechs | 16 | *sech*zehn
| 7 | sieben | 17 | *sieb*zehn
| 8 | acht | 18 | acht*zehn*
| 9 | neun | 19 | neun*zehn*
| 10 | zehn | 20 | zwanzig
Від 13 до 19 до одиниць додаємо *-zehn*, це наше «-надцять». Увага на два винятки: sech*s* втрачає -s (*sechzehn*), а sieb*en* втрачає -en (*siebzehn*).
Elf і zwölf особливі, їх просто запам’ятай. Нуль — *null*.
# Десятки
| № | Словами | № | Словами
| 20 | zwan*zig* | 60 | *sech*zig
| 30 | drei*ßig* | 70 | *sieb*zig
| 40 | vier*zig* | 80 | acht*zig*
| 50 | fünf*zig* | 90 | neun*zig*
# Правило
| Число | Словами
| 21 | *ein*und*zwanzig*
| 45 | fünfund*vierzig*
| 99 | neunund*neunzig*
| 100 | (ein)hundert
| 350 | dreihundertfünfzig
| 2000 | zweitausend
*-zehn* — це «-надцять», а *-zig* — «-дцять» або «-десят». Різниця між vierzehn (14) і vierzig (40) — в останньому складі.
# Ціни
Спершу євро, потім центи: 3,50 € — *drei Euro fünfzig*. Слово Euro після числа не змінюється.
> Das kostet zwölf Euro neunzig. | Це коштує дванадцять євро дев’яносто.
# Номери телефону
Найчастіше називають цифру за цифрою. Замість zwei по телефону інколи кажуть *zwo*, щоб не сплутати з drei.
# Роки
До 1999 рахуємо сотнями: 1995 — *neunzehnhundert*fünfundneunzig. Від 2000 — тисячами: *zweitausend*sechsundzwanzig.
# Розбір речення
= Ich bin vierunddreißig Jahre alt. | Мені тридцять чотири роки.
- vier | одиниці звучать першими
- und | «і» всередині числа, пишемо разом
- dreißig | десятки в кінці; єдиний десяток із -ßig
- Jahre | множина, бо років більше ніж один
# Типові помилки
! zwanzigeins | einundzwanzig | Спершу одиниці, потім und і десятки.
! sechszehn | sechzehn | У 16 і 60 літера s зникає: sechzehn, sechzig.
! zehn Euros | zehn Euro | Після числа Euro не має закінчення.
? 21 — ___ | einundzwanzig | zwanzigeins | einszwanzig :: Одиниці перед десятками, eins втрачає s.
? 17 — ___ | siebzehn | siebenzehn | siebzig :: Sieben скорочується: siebzehn. Siebzig — це 70.
? 30 — ___ | dreißig | dreizig | dreizehn :: Тільки в цьому десятку -ßig.
? 60 — ___ | sechzig | sechszig | sechzehn :: Літера s зникає, а -zig означає десятки.
? 54 — ___ | vierundfünfzig | fünfundvierzig | fünfzigvier :: Спершу чотири, потім п’ятдесят. Fünfundvierzig — це 45.
? Das Brot kostet zwei ___. | Euro | Euros | Euren :: Після числа Euro не змінюється.
? 1998: ___hundertachtundneunzig | neunzehn | eintausendneun | neunzig :: Роки до 1999 рахуємо сотнями: дев’ятнадцять сотень.
? 200 — ___ | zweihundert | zweihunderte | zwanzighundert :: Hundert у числі не змінюється.
`],
  ['uhrzeit', 'A1', 'Wie spät ist es?', 'Котра година', `
Час німецькою називають двома способами. *Офіційний* — як на вокзалі чи по радіо: спершу година, потім хвилини. *Розмовний* — як між друзями: спершу хвилини, потім година.
Найпідступніше слово — *halb*. Воно дивиться *вперед*: halb acht — це половина на восьму, тобто 7:30. Українською так само: «пів на восьму». Тож не перекладай з англійської, перекладай з української.
*Nach* означає «після» години, *vor* — «перед» нею: zehn *nach* acht — десять хвилин по восьмій, zehn *vor* acht — за десять восьма.
# Правило
| Час | Розмовно | Офіційно
| 8:00 | acht | acht Uhr
| 8:10 | zehn nach acht | acht Uhr zehn
| 8:15 | Viertel nach acht | acht Uhr fünfzehn
| 8:30 | halb neun | acht Uhr dreißig
| 8:45 | Viertel vor neun | acht Uhr fünfundvierzig
| 8:55 | fünf vor neun | acht Uhr fünfundfünfzig
Навколо половини рахують від неї: 8:25 — *fünf vor halb neun*, 8:35 — *fünf nach halb neun*.
# Котра година і о котрій
> Wie spät ist es? — Es ist halb drei. | Котра година? — Пів на третю.
> Um wie viel Uhr beginnt der Kurs? — Um neun. | О котрій починається курс? — О дев’ятій.
Година сама: *ein* Uhr, але *eins*, якщо слова Uhr немає: Es ist eins.
*Uhr* — година на годиннику, *Stunde* — тривалість: Der Film dauert zwei *Stunden*.
# Розбір речення
= Der Zug fährt um Viertel vor sieben ab. | Поїзд відходить за чверть сьома.
- um | точний час: завжди um
- Viertel vor sieben | чверть перед сьомою, тобто 6:45
- fährt … ab | abfahren: префікс у кінці
# Типові помилки
! 7:30 — halb sieben | 7:30 — halb acht | Halb називає наступну годину: пів на восьму.
! Es ist drei Stunden. | Es ist drei Uhr. | Час на годиннику — Uhr. Stunden — це тривалість.
! am acht Uhr | um acht Uhr | Перед годиною стоїть um.
? 9:30 — halb ___ | zehn | neun | elf :: Halb дивиться на наступну годину: пів на десяту.
? 10:15 — Viertel ___ zehn | nach | vor | halb :: Чверть після десятої.
? 6:45 — Viertel vor ___ | sieben | sechs | acht :: Чверть перед сьомою.
? Der Kurs beginnt ___ acht Uhr. | um | am | im :: Точний час — um.
? Wie ___ ist es? | spät | viel | lange :: Сталий вираз: Wie spät ist es?
? Der Film dauert zwei ___. | Stunden | Uhr | Uhren :: Тривалість вимірюємо словом Stunde.
? Es ist ___ Uhr. (13:00) | ein | eins | eine :: Перед Uhr кажемо ein.
? 4:55 — fünf ___ fünf | vor | nach | halb :: П’ять хвилин до п’ятої.
`],
  ['datum', 'A1', 'der erste, am ersten', 'Дата і порядкові числа', `
Дата — це «котрий день», тому потрібне порядкове число: не «п’ять», а «п’ятий». Українською так само: «п’яте травня».
На письмі порядкове число позначає *крапка*: der *5.* Mai читаємо der *fünfte* Mai. Без крапки це просто «5».
Порядкове число поводиться як прикметник, тому має закінчення. Чому то -te, то -ten? Усе залежить від відмінка: *der* fünft*e* — Nominativ, *am* fünft*en* — Dativ, бо am — це an + dem.
# Правило
| Числа | Закінчення | Приклад
| 1–19 | -te | der zehn*te*
| від 20 | -ste | der zwanzig*ste*
Винятки: der *erste* (1), der *dritte* (3), der *siebte* (7), der *achte* (8).
# Три запитання про дату
| Питання | Відповідь
| Der Wievielte ist heute? | Heute ist *der* erst*e* Juni.
| Wann hast du Geburtstag? | *Am* erst*en* Juni.
| Von wann bis wann? | *Vom* erst*en bis zum* dritt*en* Juni.
> Heute ist der dritte Oktober. | Сьогодні третє жовтня.
> Der Kurs beginnt am zwölften März. | Курс починається дванадцятого березня.
У листі дату часто пишуть в Akkusativ: Wien, *den* 5. Mai.
# Розбір речення
= Ich bin am einundzwanzigsten April geboren. | Я народився двадцять першого квітня.
- am | an + dem: дата, коли щось сталося
- einundzwanzigsten | від 20 додаємо -st-, а -en показує Dativ
- April | місяць після дати, без прийменника
# Типові помилки
! am fünfte Mai | am fünften Mai | Після am — Dativ, закінчення -en.
! der dreite März | der dritte März | Форма dritte неправильна, її треба запам’ятати.
! im 5. Mai | am 5. Mai | Im — лише для місяця без числа: im Mai.
? Heute ist der ___ Mai. (1.) | erste | einste | ersten :: Heute ist der … — Nominativ: der erste.
? Mein Geburtstag ist am ___ Juli. (3.) | dritten | dritte | dreiten :: Після am — Dativ: dritten.
? Der Kurs beginnt am ___ Mai. (20.) | zwanzigsten | zwanzigten | zwanzigste :: Від 20 -st-, у Dativ -en.
? Heute ist der ___ Juni. (7.) | siebte | siebenste | siebten :: Форма siebte, Nominativ: -e.
? Wir haben Urlaub vom ersten ___ zehnten August. | bis zum | bis am | zu :: Від … до: vom … bis zum.
? ___ Mai fahren wir ans Meer. | Im | Am | Um :: Місяць без числа: im.
? ___ 24. Dezember sind wir zu Hause. | Am | Im | Der :: Конкретна дата: am.
? Der ___ ist heute? | Wievielte | Wie viel | Wann :: Про дату питаємо: Der Wievielte ist heute?
`],
  ['laender', 'A1', 'Woher kommst du?', 'Країни, мови, національності', `
Про походження питають на кожному іспиті A1, і тут потрібні три різні слова: *країна*, *мова* і *людина*. Українською так само: Польща, польська, поляк.
Чому «з України» — aus *der* Ukraine, а «з Польщі» — aus Polen? Більшість країн у німецькій *не має артикля*. Але кілька мають, і тоді він відмінюється, як у будь-якого іменника: *die* Ukraine, aus *der* Ukraine, in *die* Ukraine.
Мову пишемо з великої літери, коли вона іменник: Ich lerne *Deutsch*. Прикметник — з малої: das *deutsche* Brot.
# Правило
| Країна | Мова | Людина
| Deutschland | Deutsch | der Deutsche
| Österreich | Deutsch | der Österreicher
| die Ukraine | Ukrainisch | der Ukrainer
| Polen | Polnisch | der Pole
| Italien | Italienisch | der Italiener
| Frankreich | Französisch | der Franzose
| England | Englisch | der Engländer
Жінку називаємо з *-in*: die Ukrainer*in*, die Pol*in*, die Französ*in*. Виняток: *die Deutsche*.
# Звідки, де, куди
| Питання | без артикля | з артиклем
| Woher? | aus Polen | aus *der* Schweiz
| Wo? | in Polen | in *der* Schweiz
| Wohin? | *nach* Polen | in *die* Schweiz
Артикль мають: die Schweiz, die Ukraine, die Türkei, die Slowakei, *die USA* (множина: aus *den* USA).
> Ich komme aus der Ukraine und spreche Ukrainisch. | Я з України й розмовляю українською.
> Sie ist Polin und wohnt in Wien. | Вона полька і живе у Відні.
# Розбір речення
= Ich bin Ukrainerin und lebe seit zwei Jahren in Österreich. | Я українка й живу в Австрії вже два роки.
- Ukrainerin | національність без артикля, жінка: -in
- seit zwei Jahren | триває досі: seit + Dativ
- in Österreich | країна без артикля
# Типові помилки
! aus Ukraine | aus der Ukraine | Die Ukraine має артикль, після aus — Dativ.
! Ich spreche deutsch Sprache. | Ich spreche Deutsch. | Назви мови досить самої.
! nach die Türkei | in die Türkei | Країна з артиклем: in + Akkusativ.
? Ich komme ___ Ukraine. | aus der | aus | von der :: Die Ukraine після aus: aus der.
? Er kommt ___ Polen. | aus | aus dem | von :: Polen без артикля: aus Polen.
? Wir fahren ___ Italien. | nach | in | zu :: До країни без артикля: nach.
? Sie wohnt ___ Schweiz. | in der | in | in die :: Де? die Schweiz у Dativ: in der.
? Ich lerne ___. | Deutsch | deutsche | Deutschland :: Мова: Deutsch.
? Maria kommt aus Italien. Sie ist ___. | Italienerin | Italiener | Italienisch :: Жінка: закінчення -in.
? In Frankreich spricht man ___. | Französisch | Franzose | Frankreichisch :: Мова: Französisch.
? Meine Schwester lebt in ___ USA. | den | die | der :: USA — множина, де? Dativ: den.
`],
  ['war-hatte', 'A1', 'war, hatte', '«Був» і «мав»: минуле sein і haben', `
Про минуле в розмові зазвичай кажуть у Perfekt: ich habe gekauft. Але для двох найчастіших дієслів, *sein* і *haben*, німці обирають коротку форму: *ich war*, *ich hatte*.
Причина проста: ich bin krank gewesen — довго, а ich *war* krank — коротко.
Українською «був» змінюється за родом: він був, вона була. Німецькою рід не важить: er *war*, sie *war*. Важить лише особа.
Зверни увагу: для ich та er форма однакова й не має закінчення. Так буде в усіх дієсловах цього часу.
# Правило
| | sein | haben
| ich | war | hatte
| du | war*st* | hatte*st*
| er, sie, es | war | hatte
| wir | war*en* | hatte*n*
| ihr | war*t* | hatte*t*
| sie, Sie | war*en* | hatte*n*
> Wo warst du gestern? — Ich war zu Hause. | Де ти був учора? — Я був удома.
> Wir hatten leider keine Zeit. | Ми, на жаль, не мали часу.
# War чи hatte
Те саме правило, що й у теперішньому: стан — sein, володіння — haben. «У мене була собака» — ich *hatte* einen Hund, бо німецькою собаку «мають».
Слова про минуле: *gestern, letzte Woche, letztes Jahr, früher, vor zwei Tagen*.
# Розбір речення
= Letztes Jahr waren wir in Italien und hatten viel Glück mit dem Wetter. | Торік ми були в Італії й мали чудову погоду.
- Letztes Jahr | час на першому місці, без прийменника
- waren | sein для wir; дієслово друге
- hatten | haben для wir: Glück haben — «мати щастя»
# Типові помилки
! Ich habe gestern krank. | Ich war gestern krank. | Хворий — це стан, тому sein.
! Er wart zu Hause. | Er war zu Hause. | Для er закінчення немає. Wart — це ihr.
! Bei mir war ein Hund. | Ich hatte einen Hund. | «У мене був» — haben, а собака в Akkusativ.
? Gestern ___ ich im Kino. | war | bin | hatte :: Минуле, місце: war.
? Wir ___ keine Zeit. | hatten | waren | habt :: Час «мають»: hatten.
? Wo ___ du am Samstag? | warst | war | wart :: Для du: warst.
? Meine Oma ___ sieben Geschwister. | hatte | war | hatten :: Володіння, одна особа: hatte.
? ___ ihr schon in Wien? | Wart | Warst | Waren :: Для ihr: wart.
? Die Kinder ___ gestern müde. | waren | war | hatten :: Стан, множина: waren.
? Früher ___ ich lange Haare. | hatte | war | hatten :: «У мене було довге волосся»: hatte.
? Frau Klein, ___ Sie letzte Woche krank? | waren | war | wart :: Для Sie: waren.
`],
  ['konnte-musste', 'A2', 'konnte, musste, wollte', 'Модальні дієслова в минулому', `
Модальні дієслова, як sein і haben, у минулому люблять *коротку форму*. Замість складного ich habe arbeiten müssen кажуть просто: ich *musste* arbeiten.
Будова речення не змінюється. Рамка та сама, що й у теперішньому часі: модальне на другому місці, інфінітив у кінці. Змінюється лише модальне слово.
Два сигнали минулого: *-te* і зникнення *умлаута*. Умлаут важливий, бо з ним сенс інший: ich k*o*nnte — «я міг», а ich k*ö*nnte — «я міг би».
# Правило
| | können | müssen | wollen
| ich | konnte | musste | wollte
| du | konntest | musstest | wolltest
| er, sie, es | konnte | musste | wollte
| wir | konnten | mussten | wollten
| ihr | konntet | musstet | wolltet
| sie, Sie | konnten | mussten | wollten
Так само: dürfen — *durfte*, sollen — *sollte*, mögen — *mochte*.
У möchte минулого немає. «Я хотів» — ich *wollte*.
> Als Kind durfte ich nicht lange fernsehen. | У дитинстві мені не можна було довго дивитися телевізор.
> Er musste gestern arbeiten. | Йому довелося вчора працювати.
# У підрядному реченні
Модальне йде в самий кінець: …, weil ich arbeiten *musste*.
# Розбір речення
= Ich wollte dich anrufen, aber ich konnte mein Handy nicht finden. | Я хотів тобі зателефонувати, але не міг знайти телефон.
- wollte | намір у минулому, -te і без закінчення особи
- anrufen | інфінітив у кінці, пишеться разом
- konnte | від können, умлаут зник
- finden | друга рамка теж закінчується інфінітивом
# Типові помилки
! Ich könnte gestern nicht schlafen. | Ich konnte gestern nicht schlafen. | З умлаутом це «міг би», а не «міг».
! Ich möchtete Kaffee. | Ich wollte Kaffee. | Минуле від möchte — wollte.
! Er musstet gehen. | Er musste gehen. | Для er закінчення немає.
? Gestern ___ ich nicht kommen. | konnte | könnte | kann :: Минуле без умлаута: konnte.
? Als Kind ___ er Pilot werden. | wollte | möchte | will :: Бажання в минулому: wollte.
? Wir ___ am Sonntag arbeiten. (мусили) | mussten | müssten | musste :: Wir, минуле: mussten.
? ___ du als Kind Süßigkeiten essen? | Durftest | Dürftest | Darfst :: Дозвіл у минулому: durftest.
? Der Arzt sagte, ich ___ viel schlafen. | sollte | soll ich | sollten :: Чужа порада: sollte.
? Ihr ___ gestern nicht fahren, oder? | konntet | konnten | könnt :: Для ihr: konntet.
? Ich blieb zu Hause, weil ich lernen ___. | musste | muss ich | mussten :: Модальне в кінці, форма для ich: musste.
? Sie ___ gestern lange warten. (вона) | musste | muss | müsste :: Минуле для sie: musste.
`],
  ['und-aber', 'A1', 'und, aber, oder, denn, sondern', 'Прості сполучники', `
Ці п’ять слів з’єднують *рівні* частини: два слова або два повні речення, з яких жодне не залежить від іншого.
Уяви їх як клей між двома реченнями. Клей *не займає місця*, тому після нього відлік починається заново: перше місце, потім дієслово. Порядок слів не міняється, і це найлегша група сполучників.
Дві пари легко сплутати. *Aber* і *sondern* обидва перекладаємо «але, а», проте sondern *виправляє*: «не те, а це». Тому перед ним завжди є заперечення. *Denn* — це «бо», причина.
# Правило
| Сполучник | Значення | Навіщо
| und | і, та | додає
| oder | або | дає вибір
| aber | але | протиставляє
| denn | бо | пояснює причину
| sondern | а (навпаки) | виправляє
> Ich trinke Tee, aber mein Mann trinkt Kaffee. | Я п’ю чай, але мій чоловік п’є каву.
> Das ist nicht mein Auto, sondern das Auto von Paul. | Це не моя машина, а машина Пауля.
Перед aber, denn, sondern стоїть кома. Перед und та oder зазвичай ні.
# А як же weil?
*Weil* теж означає «бо», але воно *робить речення залежним*, і дієслово йде в кінець.
| Сполучник | Приклад
| denn | …, denn ich *bin* krank.
| weil | …, weil ich krank *bin*.
> Ich komme nicht, weil ich arbeiten muss. | Я не прийду, бо мушу працювати.
# Розбір речення
= Er kommt heute nicht, denn er muss lange arbeiten. | Він сьогодні не прийде, бо мусить довго працювати.
- denn | з’єднує два повні речення, місця не займає
- er | перше місце другого речення
- muss | друге місце, порядок звичайний
- arbeiten | інфінітив закриває рамку
# Типові помилки
! …, denn ich krank bin. | …, denn ich bin krank. | Після denn порядок звичайний. Дієслово в кінці — з weil.
! nicht rot, aber blau | nicht rot, sondern blau | Після «не» виправляємо словом sondern.
! Ich bin müde, aber gehe ich. | Ich bin müde, aber ich gehe. | Aber не займає першого місця.
? Ich möchte Kaffee ___ Kuchen. (і) | und | oder | aber :: Додаємо: und.
? Möchtest du Tee ___ Kaffee? (або) | oder | sondern | denn :: Вибір: oder.
? Die Wohnung ist schön, ___ sehr teuer. | aber | sondern | denn :: Протиставлення без «не»: aber.
? Das ist kein Hund, ___ eine Katze. | sondern | aber | oder :: Виправлення після заперечення: sondern.
? Ich gehe schlafen, ___ ich bin müde. | denn | weil | sondern :: Причина зі звичайним порядком: denn.
? Ich gehe schlafen, ___ ich müde bin. | weil | denn | aber :: Дієслово в кінці: weil.
? Ich lerne viel, denn ich ___ eine Prüfung. | habe | haben | hat ich :: Після denn порядок звичайний: ich habe.
? Er liest ein Buch und sie ___ fern. | sieht | sehen | fern sieht :: Після und звичайний порядок: sie sieht fern.
`],
  ['deshalb-trotzdem', 'A2', 'deshalb, trotzdem, dann', 'Слова-зв’язки на першому місці', `
Є слова, що зв’язують речення за змістом, але граматично вони *не сполучники, а прислівники*. Тому, на відміну від und чи aber, вони *займають перше місце*, а отже, одразу після них іде дієслово.
Порівняй: Ich bin krank, *aber ich* bleibe nicht zu Hause. Ich bin krank, *deshalb bleibe* ich zu Hause.
*Deshalb* показує наслідок: «тому». *Trotzdem* — несподіваний наслідок: «попри це». Вони протилежні за логікою.
І дзеркальна пара: *weil* називає причину, *deshalb* — результат. Та сама думка, але з різних боків.
# Правило
| Слово | Значення
| deshalb, deswegen, darum | тому
| trotzdem | попри це, все одно
| dann | потім, тоді
| danach | після цього
| außerdem | крім того
| sonst | інакше
> Es regnet, deshalb nehme ich den Schirm. | Іде дощ, тому я беру парасольку.
> Es regnet. Trotzdem gehen wir spazieren. | Іде дощ. Попри це, ми йдемо гуляти.
> Beeil dich, sonst kommen wir zu spät! | Поквапся, інакше ми запізнимося!
# Три способи сказати те саме
| Спосіб | Приклад
| weil | Ich schlafe, *weil* ich müde *bin*.
| denn | Ich schlafe, *denn* ich *bin* müde.
| deshalb | Ich bin müde, *deshalb schlafe* ich.
Ці слова можуть стояти й після дієслова: Ich bleibe *deshalb* zu Hause.
# Розповідь по порядку
*Zuerst … dann … danach … zum Schluss* допомагають розповісти про день, і кожне з них теж тягне за собою дієслово.
# Розбір речення
= Der Bus kommt nicht, deshalb müssen wir zu Fuß gehen. | Автобус не їде, тому нам доводиться йти пішки.
- deshalb | займає перше місце в другому реченні
- müssen | друге місце, одразу після deshalb
- wir | підмет після дієслова
- gehen | інфінітив у кінці
# Типові помилки
! deshalb ich bleibe hier | deshalb bleibe ich hier | Deshalb займає перше місце, далі дієслово.
! Trotzdem es regnet, gehe ich. | Obwohl es regnet, gehe ich. | «Хоча» — obwohl. Trotzdem починає головне речення.
! Ich bin krank, weil bleibe ich zu Hause. | Ich bin krank, deshalb bleibe ich zu Hause. | Weil вводить причину, а тут наслідок.
? Ich bin müde, deshalb ___ schlafen. | gehe ich | ich gehe | gehen ich :: Після deshalb одразу дієслово.
? Es ist kalt. ___ geht er ohne Jacke. | Trotzdem | Deshalb | Weil :: Несподіваний наслідок: trotzdem.
? Er hat Fieber, ___ geht er zum Arzt. | deshalb | trotzdem | denn :: Логічний наслідок: deshalb.
? Lauf schnell, ___ ist der Zug weg! | sonst | deshalb | trotzdem :: «Інакше»: sonst.
? Zuerst esse ich, dann ___ ich. | arbeite | arbeiten | ich arbeite :: Dann займає перше місце, далі дієслово: arbeite ich.
? Das Auto ist teuer. Trotzdem ___ es. | kaufen wir | wir kaufen | kauft wir :: Після trotzdem дієслово, потім підмет.
? Die Wohnung ist klein, ___ ist sie laut. | außerdem | sonst | denn :: Додаємо ще один недолік: außerdem.
? Ich bleibe zu Hause, ___ ich krank bin. | weil | deshalb | trotzdem :: Причина, дієслово в кінці: weil.
`],
  ['komposita', 'A1', 'die Haustür', 'Складні слова', `
Німецька любить склеювати слова. Там, де українською кажемо «двері будинку» або «зубна щітка», німецькою виходить одне слово: *Haustür*, *Zahnbürste*.
Читай таке слово *з кінця*. Останнє слово — головне: воно каже, що це. Перше лише уточнює, яке саме. Eine Haustür — це *двері* (Tür), а не будинок.
Тому й рід, і множину дає *останнє слово*: das Haus + *die* Tür = *die* Haustür, множина die Haustür*en*.
Завдяки цьому довгі слова не страшні: розбий на частини, і значення зазвичай зрозуміле.
# Правило
| Частини | Разом
| das Haus + *die* Tür | *die* Haustür
| die Hand + *der* Schuh | *der* Handschuh
| der Kaffee + *die* Tasse | *die* Kaffeetasse
| schlafen + *das* Zimmer | *das* Schlafzimmer
| rot + *der* Wein | *der* Rotwein
Першою частиною може бути іменник, дієслово без -en або прикметник.
# Літери між частинами
Інколи між словами з’являється *-s-*, *-n-* або *-en-*: Geburt*s*tag, Woche*n*ende, Straße*n*bahn. Значення вони не мають, лише полегшують вимову.
> Meine Geburtstagsparty ist am Wochenende. | Моя вечірка на день народження на вихідних.
> Wo ist die Bushaltestelle? | Де автобусна зупинка?
# Порядок важить
*Der Apfelsaft* — яблучний сік, а *der Saftapfel* — яблуко для соку. Головне завжди в кінці.
# Розбір речення
= Der Kinderarzt hat eine neue Telefonnummer. | У дитячого лікаря новий номер телефону.
- Kinderarzt | Kinder + Arzt: лікар для дітей, рід від der Arzt
- eine … Telefonnummer | Telefon + Nummer: рід від die Nummer, тому eine
# Типові помилки
! das Haustür | die Haustür | Рід дає останнє слово: die Tür.
! Tür Haus | Haustür | Головне слово стоїть останнім, пишемо разом.
! der Orange Saft | der Orangensaft | Складне слово пишемо разом, тут ще й з -n-.
? das Haus + die Aufgabe = ___ Hausaufgabe | die | das | der :: Рід від останнього слова: die Aufgabe.
? der Tisch + die Lampe = ___ Tischlampe | die | der | das :: Рід від die Lampe.
? die Kinder + der Garten = ___ Kindergarten | der | die | das :: Рід від der Garten.
? «Яблучний сік» — der ___ | Apfelsaft | Saftapfel | Apfel Saft :: Головне слово (сік) у кінці, пишемо разом.
? die Woche + das Ende = das ___ | Wochenende | Wocheende | Endewoche :: Між частинами з’являється -n-.
? Ein Schlafzimmer ist ein ___. | Zimmer | Bett | Schlaf :: Останнє слово каже, що це.
? die Hand + die Tasche = ___ Handtasche | die | der | das :: Рід від die Tasche.
? die Geburt + der Tag = der ___ | Geburtstag | Geburttag | Taggeburt :: Між частинами стоїть -s-.
`],
  ['hin-her', 'A2', 'hier, dorthin, rein, raus', 'Слова місця й напрямку', `
Українською «тут» і «сюди», «там» і «туди» — різні слова. Німецькою теж: *hier* відповідає на питання «де?», а для напрямку потрібні *hin* і *her*.
Уся різниця між ними — у *точці, де стоїть той, хто говорить*. *Her* — рух до мене: Komm *her*! *Hin* — рух від мене: Geh *hin*!
Ти вже знаєш їх із запитань: Wo*hin* gehst du? (куди, від мене) і Wo*her* kommst du? (звідки, сюди).
У розмові hinein і herein обидва скоротилися до *rein*, а hinaus і heraus — до *raus*. Тож у щоденній мові різницю чути рідше.
# Правило
| Де? | Куди?
| hier — тут | hierher — сюди
| dort, da — там | dorthin, dahin — туди
| oben — угорі | nach oben — угору
| unten — унизу | nach unten — униз
| links — ліворуч | nach links — ліворуч
| draußen — надворі | raus, nach draußen — надвір
| drinnen — усередині | rein, nach drinnen — усередину
> Das Bad ist oben. Geh bitte nach oben! | Ванна вгорі. Іди, будь ласка, вгору!
> Die Kinder spielen draußen. | Діти граються надворі.
# Як пояснити дорогу
*geradeaus* — прямо, *nach links* — ліворуч, *an der Ecke* — на розі, *bis zur Ampel* — до світлофора.
> Gehen Sie geradeaus und dann nach rechts. | Ідіть прямо, а потім праворуч.
# Розбір речення
= Komm rein, draußen ist es kalt! | Заходь, надворі холодно!
- Komm rein | hereinkommen: рух усередину, до того, хто говорить
- draußen | де? надворі; займає перше місце
- ist es | дієслово друге, підмет es після нього
# Типові помилки
! Ich gehe oben. | Ich gehe nach oben. | Рух угору: nach oben. Oben — це місце.
! Komm hier! | Komm hierher! | Напрямок «сюди» — hierher або просто her.
! Ich gehe dort. (= туди) | Ich gehe dorthin. | Dort — «там», dorthin — «туди».
? Das Schlafzimmer ist ___. | oben | nach oben | hin :: Де? oben.
? Gehen Sie bitte ___ links. | nach | zu | in :: Напрямок: nach links.
? Komm bitte ___! (сюди) | her | hin | hier :: Рух до мовця: her.
? Die Party war toll. Warst du auch ___? | dort | dorthin | her :: Де? dort.
? Es regnet, wir bleiben ___. | drinnen | rein | nach drinnen :: Місце без руху: drinnen.
? Das Museum ist schön. Wir gehen morgen ___. | dorthin | dort | hier :: Куди? dorthin.
? Wo___ kommst du? – Aus Kyjiw. | her | hin | rein :: Звідки: woher.
? Gehen Sie immer ___ bis zur Ampel. | geradeaus | oben | drinnen :: «Прямо»: geradeaus.
`],
];
