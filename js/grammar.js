// Уроки граматики. Розмітка тіла уроку, по одному блоку в рядку:
//   текст               абзац пояснення
//   # текст             підзаголовок
//   | a | b | c         рядок таблиці (перший рядок таблиці — заголовки)
//   > німецькою | українською                       приклад
//   ? речення з ___ | правильно | хибно… :: чому    вправа
// *зірочки* виділяють важливе.

import { CASES } from './grammar-cases.js';

const RAW = [
  ['sein-haben', 'A1', 'sein і haben', 'Дієслова «бути» і «мати»', `
У німецькому реченні дієслово є завжди. Українською кажемо «я втомлений», а німецькою обов’язково «я *є* втомлений»: Ich *bin* müde.
| | sein | haben
| ich | bin | habe
| du | bist | hast
| er, sie, es | ist | hat
| wir | sind | haben
| ihr | seid | habt
| sie, Sie | sind | haben
*Sie* з великої літери — це ввічливе «Ви». Форма дієслова така сама, як для «вони».
Вік, професію і стан передає sein, а володіння — haben.
> Ich bin zwanzig Jahre alt. | Мені двадцять років.
> Wir haben zwei Katzen. | У нас є дві кішки.
> Sind Sie Herr Bauer? | Ви пан Бауер?
? Ich ___ müde. | bin | habe | ist :: Стан передаємо дієсловом sein: ich bin.
? Du ___ einen Bruder. | hast | bist | hat :: Володіння — haben: du hast.
? Wir ___ aus der Ukraine. | sind | haben | seid :: Походження — sein: wir sind.
? Anna ___ zwei Kinder. | hat | ist | habt :: Anna = sie: sie hat.
? Ihr ___ sehr nett. | seid | sind | habt :: Для ihr форма sein — seid.
? Wie alt ___ du? | bist | hast | ist :: Вік німецькою — sein: du bist.
? Das Auto ___ neu. | ist | hat | sind :: Das Auto = es: es ist.
? ___ Sie Zeit? | Haben | Sind | Hat :: «Мати час» — Zeit haben; для Sie форма haben.
`],
  ['praesens', 'A1', 'Präsens', 'Теперішній час', `
Від дієслова відкидаємо *-en* і додаємо закінчення особи.
| | lernen | arbeiten
| ich | lern*e* | arbeit*e*
| du | lern*st* | arbeit*est*
| er, sie, es | lern*t* | arbeit*et*
| wir | lern*en* | arbeit*en*
| ihr | lern*t* | arbeit*et*
| sie, Sie | lern*en* | arbeit*en*
Якщо основа закінчується на -t або -d, перед -st і -t вставляємо *e*: du arbeitest.
# Зміна голосної
У частини дієслів голосна змінюється, але лише для du та er, sie, es.
| | fahren | sprechen | lesen
| ich | fahre | spreche | lese
| du | f*ä*hrst | spr*i*chst | l*ie*st
| er, sie, es | f*ä*hrt | spr*i*cht | l*ie*st
Цей самий час часто означає і майбутнє: Morgen fahre ich nach Wien.
> Er lernt jeden Tag Deutsch. | Він щодня вчить німецьку.
> Sprichst du Englisch? | Ти розмовляєш англійською?
? Ich ___ in Graz. | wohne | wohnst | wohnt :: ich + -e: wohne.
? Du ___ sehr gut Deutsch. | sprichst | sprechst | spricht :: У sprechen для du голосна змінюється: sprichst.
? Er ___ im Büro. | arbeitet | arbeitt | arbeitest :: Основа на -t, тому додаємо e: arbeitet.
? Wir ___ Kaffee. | trinken | trinkt | trinke :: wir + -en: trinken.
? Maria ___ mit dem Bus. | fährt | fahrt | fahren :: Maria = sie, а в fahren змінюється голосна: fährt.
? Ihr ___ Tennis. | spielt | spielen | spielst :: ihr + -t: spielt.
? Das Kind ___ ein Buch. | liest | lest | lese :: lesen: er, sie, es liest.
? Was ___ Sie heute? | machen | macht | machst :: Sie + -en: machen.
`],
  ['wortstellung', 'A1', 'Wortstellung', 'Порядок слів', `
У розповідному реченні дієслово стоїть на *другому місці*. На першому може бути підмет, час або місце, але дієслово не рухається.
| 1 | 2 | 3 | далі
| Ich | *gehe* | heute | ins Kino.
| Heute | *gehe* | ich | ins Kino.
Друге місце — це не друге слово. «Am Montag» — один член речення.
> Am Montag beginnt der Kurs. | У понеділок починається курс.
> Nach der Arbeit kocht er. | Після роботи він готує.
Сполучники *und, aber, oder, denn* місця не займають: після них звичайний порядок.
> Es regnet, aber wir gehen spazieren. | Іде дощ, але ми йдемо гуляти.
Якщо є і час, і місце, спершу зазвичай називаємо час: Ich fahre *morgen nach Köln*.
? Heute ___ zu Hause. | bleibe ich | ich bleibe | bleiben ich :: Heute на першому місці, тож дієслово одразу за ним.
? Am Abend ___ ein Buch. | liest er | er liest | er lesen :: Am Abend — перше місце, liest — друге.
? Ich ___. | lerne jeden Tag Deutsch | jeden Tag Deutsch lerne | jeden Tag lerne Deutsch :: Дієслово на другому місці, одразу після ich.
? Es ist kalt, aber ___ schwimmen. | wir gehen | gehen wir | wir geht :: aber не займає місця, порядок звичайний.
? Im Sommer ___ nach Italien. | fahren wir | wir fahren | fahrt wir :: Im Sommer на першому місці, далі дієслово.
? Ich fahre ___. | morgen nach Köln | nach Köln fahre morgen | nach morgen Köln :: Спершу час, потім місце.
? Dann ___ einen Tee. | trinken wir | wir trinken | trinkt wir :: Dann займає перше місце.
`],
  ['fragen', 'A1', 'Fragen', 'Запитання', `
# Запитання з відповіддю «так» або «ні»
Дієслово переходить на *перше* місце.
> Kommst du heute? | Ти прийдеш сьогодні?
> Haben Sie Kinder? | У вас є діти?
# Запитання з питальним словом
Питальне слово перше, дієслово *друге*.
| Слово | Значення
| wer | хто
| was | що
| wo | де
| woher | звідки
| wohin | куди
| wann | коли
| warum | чому
| wie | як
| wie viel, wie viele | скільки
*Wo* питає про місце, а *wohin* — про напрямок.
> Wo wohnst du? | Де ти живеш?
> Wohin fährst du? | Куди ти їдеш?
На заперечне запитання незгоду висловлює *doch*: Kommst du nicht? — Doch!
? ___ kommen Sie? – Aus Lwiw. | Woher | Wohin | Wo :: Звідки — woher.
? ___ ist das? – Das ist mein Bruder. | Wer | Was | Wie :: Про людину питаємо wer.
? ___ du Kaffee? | Trinkst | Du trinkst | Trinken :: У запитанні без питального слова дієслово перше.
? ___ fährst du am Wochenende? – Ans Meer. | Wohin | Wo | Woher :: Напрямок — wohin.
? ___ beginnt der Film? – Um acht Uhr. | Wann | Wo | Wer :: Про час питаємо wann.
? Wo ___? | wohnst du | du wohnst | wohnen du :: Після питального слова одразу дієслово.
? Hast du keinen Hunger? – ___, ich habe Hunger! | Doch | Ja | Nein :: Заперечне запитання спростовуємо словом doch.
? ___ kostet das Brot? | Wie viel | Wie viele | Was viel :: Про ціну: wie viel kostet.
`],
  ['artikel', 'A1', 'Artikel', 'Артиклі', `
Означений артикль (*der, die, das*) вказує на щось відоме. Неозначений (*ein, eine*) — на щось нове або одне з багатьох.
| | der | ein | kein
| чол. | der Tisch | ein Tisch | kein Tisch
| жін. | die Lampe | ein*e* Lampe | kein*e* Lampe
| сер. | das Buch | ein Buch | kein Buch
| множина | die Bücher | Bücher | kein*e* Bücher
У множині неозначеного артикля немає: Ich lese Bücher.
> Das ist ein Hund. Der Hund heißt Rex. | Це собака. Собаку звати Рекс.
# Коли артикля немає
Перед професіями, іменами, містами і більшістю країн, а також перед речовинами загалом.
> Sie ist Lehrerin. | Вона вчителька.
> Ich trinke gern Tee. | Я люблю чай.
Деякі країни мають артикль: *die* Schweiz, *die* Ukraine, *die* Türkei.
? Das ist ___ Lampe. | eine | ein | einen :: Lampe — жіночий рід: eine.
? Hier ist ein Buch. ___ Buch ist neu. | Das | Der | Die :: Книжка вже відома, рід середній: das.
? Sie ist ___ von Beruf. | Lehrerin | eine Lehrerin | die Lehrerin :: Перед професією артикль не потрібен.
? Das sind ___. | Bücher | eine Bücher | ein Bücher :: У множині неозначеного артикля немає.
? Das ist ___ Problem. | kein | keine | keinen :: Problem — середній рід: kein.
? Wir kommen aus ___. | der Ukraine | Ukraine | die Ukraine :: Ukraine має артикль; після aus потрібен Dativ: der.
? Sie wohnt in ___. | Berlin | der Berlin | das Berlin :: Перед назвами міст артикля немає.
? Das ist ein Stuhl. ___ Stuhl ist bequem. | Der | Die | Das :: Стілець уже відомий, рід чоловічий: der.
`],
  ['plural', 'A1', 'Plural', 'Множина', `
Артикль у множині завжди *die*. Форму множини треба вчити разом зі словом, але є помітні закономірності.
| Закінчення | Де часто | Приклад
| -e, іноді з умлаутом | чоловічий рід | der Tag, die Tag*e*
| -en, -n | жіночий рід | die Frau, die Frau*en*
| -er, часто з умлаутом | середній рід | das Kind, die Kind*er*
| -s | запозичення | das Auto, die Auto*s*
| без закінчення | слова на -er, -en, -el, -chen | der Lehrer, die Lehrer
Слова на *-in* подвоюють n: die Freundin, die Freundin*nen*.
Умлаут змінює a, o, u: der Zahn — die Z*ä*hne.
> Die Häuser sind alt. | Будинки старі.
> Ich habe drei Schwestern. | У мене три сестри.
? ein Tag, zwei ___ | Tage | Tagen | Täge :: der Tag — die Tage, без умлаута.
? eine Frau, zwei ___ | Frauen | Fraue | Frauens :: Жіночий рід часто має -en.
? ein Kind, drei ___ | Kinder | Kinde | Kinds :: das Kind — die Kinder.
? ein Auto, zwei ___ | Autos | Autoen | Autoer :: Слова на -o зазвичай мають -s.
? ein Lehrer, zwei ___ | Lehrer | Lehrers | Lehreren :: Слова на -er часто не змінюються.
? eine Freundin, zwei ___ | Freundinnen | Freundine | Freundins :: -in у множині дає -innen.
? ein Haus, viele ___ | Häuser | Hauser | Hause :: das Haus — die Häuser, з умлаутом.
? ___ Kinder spielen. | Die | Das | Der :: Артикль множини завжди die.
`],
  ['akkusativ', 'A1', 'Akkusativ', 'Знахідний відмінок', `
Akkusativ відповідає на питання *wen?* (кого?) або *was?* (що?). Змінюється лише чоловічий рід: der стає *den*, ein стає *einen*.
| | хто? що? | кого? що?
| чол. | der, ein | d*en*, ein*en*
| жін. | die, eine | die, eine
| сер. | das, ein | das, ein
| множина | die | die
Він потрібен після багатьох дієслів: haben, kaufen, sehen, brauchen, essen, trinken, а також після es gibt.
> Ich habe einen Hund. | У мене є собака.
> Siehst du den Mann dort? | Бачиш того чоловіка?
# Займенники
| хто? | кого?
| ich | mich
| du | dich
| er | ihn
| sie | sie
| es | es
| wir | uns
| ihr | euch
| sie, Sie | sie, Sie
# Прийменники, після яких завжди Akkusativ
*durch* (крізь), *für* (для), *gegen* (проти), *ohne* (без), *um* (навколо, о).
> Das Geschenk ist für dich. | Подарунок для тебе.
? Ich kaufe ___ Tisch. | einen | ein | eine :: Tisch — чоловічий рід, у Akkusativ einen.
? Sie liest ___ Buch. | das | den | der :: Середній рід не змінюється: das.
? Siehst du ___ Bus? | den | der | das :: der Bus в Akkusativ — den.
? Wir haben ___ Tochter. | eine | einen | ein :: Жіночий рід не змінюється: eine.
? Ich verstehe ___ nicht. | dich | du | dir :: Кого? — dich.
? Das Geschenk ist für ___. | ihn | er | ihm :: Після für — Akkusativ: ihn.
? Es gibt hier ___ Supermarkt. | einen | ein | einem :: Після es gibt — Akkusativ, рід чоловічий.
? Der Hund läuft um ___ Haus. | das | dem | den :: Після um — Akkusativ, середній рід: das.
`],
  ['dativ', 'A2', 'Dativ', 'Давальний відмінок', `
Dativ відповідає на питання *wem?* (кому?). Тут змінюються всі роди.
| | хто? що? | кому?
| чол. | der, ein | d*em*, ein*em*
| жін. | die, eine | d*er*, ein*er*
| сер. | das, ein | d*em*, ein*em*
| множина | die | d*en* + -n
У множині іменник теж отримує *-n*: mit den Kinder*n*. Виняток — слова на -s: mit den Autos.
# Прийменники, після яких завжди Dativ
*aus, bei, mit, nach, seit, von, zu, gegenüber*
Злиття: zu + dem = *zum*, zu + der = *zur*, bei + dem = *beim*, von + dem = *vom*.
> Ich fahre mit dem Bus. | Я їду автобусом.
> Sie geht zur Schule. | Вона йде до школи.
# Дієслова з Dativ
*helfen, danken, gefallen, gehören, schmecken, antworten*
> Ich helfe meiner Mutter. | Я допомагаю мамі.
# Займенники
| хто? | кому?
| ich | mir
| du | dir
| er | ihm
| sie | ihr
| es | ihm
| wir | uns
| ihr | euch
| sie, Sie | ihnen, Ihnen
? Ich fahre mit ___ Zug. | dem | den | der :: Після mit — Dativ: der Zug, dem Zug.
? Er hilft ___ Frau. | der | die | dem :: helfen + Dativ: die Frau, der Frau.
? Das Buch gehört ___. | mir | mich | ich :: gehören + Dativ: mir.
? Wir gehen ___ Arzt. | zum | zur | zu den :: zu + dem = zum.
? Sie spielt mit den ___. | Kindern | Kinder | Kind :: Dativ множини має -n: Kindern.
? Gefällt ___ die Wohnung? | dir | dich | du :: gefallen + Dativ: dir.
? Ich wohne seit ___ Jahr hier. | einem | ein | einen :: seit + Dativ: das Jahr, einem Jahr.
? Er kommt aus ___ Schweiz. | der | die | dem :: aus + Dativ: die Schweiz, der Schweiz.
`],
  ['possessiv', 'A1', 'mein, dein, sein …', 'Присвійні займенники', `
| хто? | чий?
| ich | mein
| du | dein
| er, es | sein
| sie (вона) | ihr
| wir | unser
| ihr | euer
| sie (вони) | ihr
| Sie | Ihr
Закінчення такі самі, як у *ein* і *kein*.
| | хто? що? | кого? що? | кому?
| чол. | mein | mein*en* | mein*em*
| жін. | mein*e* | mein*e* | mein*er*
| сер. | mein | mein | mein*em*
| множина | mein*e* | mein*e* | mein*en*
Українське «свій» німецькою залежить від особи: Ich nehme *meine* Tasche, er nimmt *seine* Tasche.
Euer втрачає e перед закінченням: eu*re* Mutter.
> Anna liebt ihren Mann. | Анна кохає свого чоловіка.
> Wie ist Ihre Adresse? | Яка у вас адреса?
? Ich suche ___ Schlüssel. (один) | meinen | mein | meine :: der Schlüssel в Akkusativ: meinen.
? Das ist Paul und das ist ___ Schwester. | seine | ihre | sein :: Paul = er, Schwester — жіночий рід: seine.
? Maria besucht ___ Bruder. (свого) | ihren | seinen | ihr :: Maria = sie: ihr; Bruder в Akkusativ: ihren.
? Wo wohnen ___ Eltern, Lena? | deine | dein | deinen :: До Lena звертаємося на du; множина: deine.
? Wir verkaufen ___ Auto. | unser | unsere | unseren :: das Auto в Akkusativ не змінюється: unser.
? Frau Klein, ist das ___ Koffer? | Ihr | Ihre | dein :: Ввічливе «Ваш», чоловічий рід: Ihr.
? Ich fahre mit ___ Freundin. | meiner | meine | meinem :: mit + Dativ, жіночий рід: meiner.
`],
  ['modalverben', 'A1', 'Modalverben', 'Модальні дієслова', `
| | können | müssen | wollen
| ich | kann | muss | will
| du | kannst | musst | willst
| er, sie, es | kann | muss | will
| wir | können | müssen | wollen
| ihr | könnt | müsst | wollt
| sie, Sie | können | müssen | wollen
І ще три:
| | dürfen | sollen | möchten
| ich | darf | soll | möchte
| du | darfst | sollst | möchtest
| er, sie, es | darf | soll | möchte
| wir | dürfen | sollen | möchten
| ihr | dürft | sollt | möchtet
| sie, Sie | dürfen | sollen | möchten
Для ich та er форма однакова, без -t.
Модальне дієслово стоїть на другому місці, а основне — в *інфінітиві в кінці*, без zu.
> Ich muss heute lange arbeiten. | Я мушу сьогодні довго працювати.
> Kannst du mir bitte helfen? | Можеш мені допомогти?
# Значення
*können* — могти, вміти; *müssen* — мусити; *wollen* — хотіти; *dürfen* — мати дозвіл; *sollen* — мати щось зробити (так сказали); *möchten* — ввічливе «хотів би».
*nicht dürfen* — «не можна», а *nicht müssen* — «не обов’язково».
> Hier darf man nicht rauchen. | Тут не можна курити.
? Er ___ gut schwimmen. | kann | kannt | können :: Для er форма без -t: kann.
? Ich muss heute ___. | arbeiten | arbeite | zu arbeiten :: Основне дієслово в інфінітиві без zu.
? Du ___ zum Arzt gehen. | musst | muss | müsst :: du musst.
? Hier ist Parken verboten. Sie ___ hier nicht parken. | dürfen | müssen | darf :: Заборона — nicht dürfen.
? Wir ___ einen Kaffee, bitte. | möchten | möchte | müssen :: Ввічливе прохання: wir möchten.
? Kannst du das Fenster ___? | öffnen | öffnest | geöffnet :: Після kannst — інфінітив у кінці.
? Morgen ist Sonntag. Ich ___ nicht arbeiten, ich habe frei. | muss | darf | müssen :: «Не обов’язково» — nicht müssen.
? ___ ihr ins Kino gehen? | Wollt | Wollen | Willst :: ihr wollt.
`],
  ['trennbar', 'A1', 'Trennbare Verben', 'Відокремлювані префікси', `
Деякі дієслова мають наголошений префікс, який у реченні відходить *у кінець*.
> Ich stehe um sieben Uhr auf. | Я встаю о сьомій. (aufstehen)
> Er ruft seine Mutter an. | Він телефонує мамі. (anrufen)
Відокремлюються: *ab, an, auf, aus, ein, mit, vor, zu, zurück*.
Ніколи не відокремлюються: *be, ent, er, ge, ver, zer*.
> Ich verstehe dich. | Я тебе розумію. (verstehen)
Після модального дієслова префікс лишається на місці.
> Ich muss früh aufstehen. | Мені треба рано вставати.
? Ich ___ dich morgen an. | rufe | anrufe | rufen :: anrufen: rufe … an.
? Der Zug kommt um acht Uhr ___. | an | ankommt | zu :: ankommen: префікс an іде в кінець.
? Wann ___ du auf? | stehst | aufstehst | stehe :: aufstehen: du stehst … auf.
? Ich möchte am Sonntag nicht früh ___. | aufstehen | stehen auf | aufstehe :: Після möchte дієслово в кінці й разом.
? Er ___ im Supermarkt ein. | kauft | einkauft | kaufen :: einkaufen: er kauft … ein.
? Kommst du heute Abend ___? | mit | mitkommen | bei :: mitkommen: kommst … mit.
? Wir ___ das nicht. | verstehen | stehen ver | stehen :: Префікс ver- не відокремлюється.
`],
  ['negation', 'A1', 'nicht і kein', 'Заперечення', `
*Kein* заперечує іменник, який стояв би з ein або без артикля. Усе інше заперечує *nicht*.
| Ствердження | Заперечення
| Ich habe ein Auto. | Ich habe *kein* Auto.
| Ich habe Zeit. | Ich habe *keine* Zeit.
| Das ist mein Auto. | Das ist *nicht* mein Auto.
| Ich komme heute. | Ich komme heute *nicht*.
# Де стоїть nicht
Перед прикметником, місцем і тим, що заперечуємо окремо; якщо заперечуємо все речення — ближче до кінця.
> Das Hotel ist nicht teuer. | Готель недорогий.
> Ich wohne nicht in Wien. | Я не живу у Відні.
> Ich kenne den Mann nicht. | Я не знаю цього чоловіка.
? Ich habe ___ Hunger. | keinen | nicht | keine :: Hunger без артикля, чоловічий рід в Akkusativ: keinen.
? Das Essen ist ___ gut. | nicht | kein | keine :: Прикметник заперечує nicht.
? Wir haben ___ Kinder. | keine | nicht | kein :: Множина без артикля: keine.
? Das ist ___ mein Koffer. | nicht | kein | keinen :: Перед mein — nicht.
? Er wohnt ___ in Berlin. | nicht | kein | keinen :: Місце заперечує nicht.
? Ich trinke ___ Bier. | kein | nicht | keine :: Bier без артикля, середній рід: kein.
? Ich verstehe dich ___. | nicht | kein | nichts :: Заперечуємо дієслово: nicht у кінці.
? Sie hat ___ Zeit. | keine | nicht | kein :: die Zeit без артикля: keine.
`],
  ['perfekt', 'A2', 'Perfekt', 'Минулий час', `
У розмові про минуле найчастіше кажуть у Perfekt: *haben* або *sein* на другому місці та *Partizip II* у кінці.
> Ich habe gestern Tennis gespielt. | Я вчора грав у теніс.
> Wir sind nach Hause gegangen. | Ми пішли додому.
# Як утворити Partizip II
| Тип | Приклад
| правильні: ge- + -t | machen — *ge*mach*t*
| неправильні: ge- + -en | lesen — *ge*les*en*
| відокремлювані: ge всередині | einkaufen — ein*ge*kauft
| be-, ver-, er- та інші: без ge | besuchen — besucht
| на -ieren: без ge | studieren — studiert
Неправильні форми треба запам’ятати. У словнику вони вказані на кожному дієслові.
# Коли sein
Для руху з місця на місце (gehen, fahren, kommen, fliegen), зміни стану (aufstehen, einschlafen, werden) і для *sein* та *bleiben*. В інших випадках — haben.
Для sein і haben частіше вживають просте минуле: ich *war*, ich *hatte*.
> Gestern war ich krank. | Учора я хворів.
? Ich ___ gestern gearbeitet. | habe | bin | hat :: arbeiten — без руху: haben.
? Wir ___ nach Wien gefahren. | sind | haben | seid :: fahren — рух: sein.
? Er hat ein Buch ___. | gelesen | gelest | lesen :: lesen — неправильне: gelesen.
? Hast du die Tür ___? | zugemacht | gezumacht | zumacht :: Відокремлюване: ge всередині.
? Sie hat ihre Oma ___. | besucht | gebesucht | besuchen :: be- не має ge: besucht.
? Wann ___ du aufgestanden? | bist | hast | ist :: aufstehen — зміна стану: sein.
? Gestern ___ ich müde. | war | habe | hatte :: Для sein вживаємо war.
? Ich habe in Kyjiw ___. | studiert | gestudiert | studieren :: Дієслова на -ieren не мають ge.
`],
  ['wechsel', 'A2', 'in, an, auf …', 'Прийменники місця', `
Дев’ять прийменників уживаються з двома відмінками: *in, an, auf, über, unter, vor, hinter, neben, zwischen*.
| Питання | Відмінок | Приклад
| Wo? Де? | Dativ | Das Buch liegt auf *dem* Tisch.
| Wohin? Куди? | Akkusativ | Ich lege das Buch auf *den* Tisch.
Злиття: in + dem = *im*, in + das = *ins*, an + dem = *am*, an + das = *ans*.
> Wir sind im Kino. | Ми в кіно.
> Wir gehen ins Kino. | Ми йдемо в кіно.
# Пари дієслів
| Куди? (дія) | Де? (стан)
| legen — класти | liegen — лежати
| stellen — ставити | stehen — стояти
| hängen — вішати | hängen — висіти
До міст і більшості країн — *nach*: nach Berlin. До людей — *zu*: zum Arzt.
? Das Bild hängt an ___ Wand. | der | die | den :: Де? — Dativ: die Wand, der Wand.
? Ich gehe in ___ Küche. | die | der | dem :: Куди? — Akkusativ: die Küche.
? Die Katze liegt unter ___ Bett. | dem | das | den :: Де? — Dativ: dem Bett.
? Am Abend gehen wir ___ Kino. | ins | im | in der :: Куди? in + das = ins.
? Stell die Tasse bitte auf ___ Tisch! | den | dem | der :: Куди? — Akkusativ: den Tisch.
? Wir sind heute ___ Park. | im | ins | in den :: Де? in + dem = im.
? Morgen fliege ich ___ Berlin. | nach | in | zu :: До міст — nach.
? Das Auto steht vor ___ Haus. | dem | das | den :: Де? — Dativ: dem Haus.
`],
  ['nebensatz', 'A2', 'weil, dass, wenn', 'Підрядні речення', `
Після *weil* (тому що), *dass* (що), *wenn* (якщо, коли), *ob* (чи), *obwohl* (хоча) дієслово переходить у *кінець*.
> Ich bleibe zu Hause, weil ich krank bin. | Я лишаюся вдома, бо хворію.
> Ich weiß, dass er in Graz wohnt. | Я знаю, що він живе в Граці.
Перед підрядним реченням завжди кома.
Якщо підрядне стоїть першим, головне починається *з дієслова*.
> Wenn es regnet, nehme ich den Bus. | Якщо йде дощ, я їду автобусом.
Модальне дієслово теж іде в самий кінець: …, weil ich arbeiten *muss*. Префікс не відокремлюється: …, weil er früh *aufsteht*.
# weil чи denn
Обидва означають «бо», але після *denn* порядок звичайний.
> Ich bleibe zu Hause, denn ich bin krank. | Я лишаюся вдома, бо хворію.
? Ich lerne Deutsch, weil ich in Wien ___. | wohne | wohnen | wohnt :: Дієслово в кінці, форма для ich: wohne.
? Er sagt, dass ___. | er keine Zeit hat | er hat keine Zeit | hat er keine Zeit :: Після dass дієслово в кінці.
? Wenn ich Zeit habe, ___ dich. | besuche ich | ich besuche | ich besuchen :: Підрядне перше, тож головне починається з дієслова.
? Sie kommt nicht, weil sie ___. | arbeiten muss | muss arbeiten | arbeiten müssen :: Модальне дієслово в самому кінці.
? Ich gehe schlafen, ___ ich bin müde. | denn | weil | dass :: Порядок звичайний (ich bin), тому denn.
? Weißt du, ___ der Supermarkt offen ist? | ob | dass er | wenn er :: «Чи» — ob.
? Wir gehen spazieren, ___ es regnet. | obwohl | aber | denn :: «Хоча» — obwohl, дієслово в кінці.
`],
  ['komparation', 'A2', 'größer, am größten', 'Ступені порівняння', `
| | вищий: -er | найвищий: am -sten
| klein | klein*er* | am klein*sten*
| schnell | schnell*er* | am schnell*sten*
| alt | *ä*lt*er* | am *ä*lt*esten*
| groß | gr*ö*ß*er* | am gr*ö*ß*ten*
Короткі прикметники з a, o, u часто отримують умлаут.
# Винятки
| gut | besser | am besten
| viel | mehr | am meisten
| gern | lieber | am liebsten
| hoch | höher | am höchsten
# Порівняння
Різне — вищий ступінь + *als*. Однакове — *so … wie*.
> Berlin ist größer als Wien. | Берлін більший за Відень.
> Er ist so alt wie ich. | Він такого самого віку, як я.
Українське «більш» перед прикметником не перекладаємо: лише *interessanter*, а не mehr interessant.
? Der Zug ist ___ als der Bus. | schneller | mehr schnell | am schnellsten :: Вищий ступінь — закінчення -er.
? Mein Bruder ist älter ___ ich. | als | wie | so :: Після вищого ступеня — als.
? Dieser Kuchen schmeckt ___. | am besten | am gutesten | am bessersten :: gut — besser — am besten.
? Sie ist so groß ___ ihre Mutter. | wie | als | dass :: Однакове: so … wie.
? Ich trinke ___ Tee als Kaffee. | lieber | gerner | am liebsten :: gern — lieber.
? Heute ist es ___ als gestern. | wärmer | warmer | mehr warm :: warm отримує умлаут: wärmer.
? Welcher Berg ist ___? | am höchsten | am hochsten | höher als :: hoch — höher — am höchsten.
`],
  ['praeteritum', 'B1', 'Präteritum', 'Простий минулий час', `
Präteritum — це минулий час оповідань, новин і книжок. У розмові його вживають переважно для sein, haben і модальних дієслів.
| | machen | kommen | haben | sein
| ich | mach*te* | kam | hatte | war
| du | mach*test* | kam*st* | hattest | warst
| er, sie, es | mach*te* | kam | hatte | war
| wir | mach*ten* | kam*en* | hatten | waren
| ihr | mach*tet* | kam*t* | hattet | wart
| sie, Sie | mach*ten* | kam*en* | hatten | waren
Форми для ich та er завжди однакові. Правильні дієслова мають *-te*, а неправильні змінюють голосну.
# Модальні дієслова
Умлаут зникає: können — k*o*nnte, müssen — m*u*sste, dürfen — d*u*rfte.
> Er ging nach Hause und machte das Licht an. | Він пішов додому й увімкнув світло.
> Ich konnte gestern nicht kommen. | Я не міг учора прийти.
? Früher ___ wir in Lwiw. | wohnten | wohnen | gewohnt :: wohnen — правильне: wohnte, wir wohnten.
? Der Zug ___ zu spät. | kam | kamte | kommte :: kommen — неправильне: kam, без закінчення.
? Als Kind ___ ich Angst vor Hunden. | hatte | habte | hattet :: haben — ich hatte.
? Wir ___ lange warten. | mussten | müssten | musste :: Умлаут зникає: müssen — mussten.
? Sie ___ die Tür und ging hinaus. | öffnete | öffnet | öffneten :: Основа на -n після приголосного: öffnete.
? Er ___ einen Brief. | schrieb | schreibte | schriebte :: schreiben — schrieb.
? Ich ___ das nicht. | wusste | wisste | weißte :: wissen — wusste.
? ___ ihr gestern im Kino? | Wart | Waren | Warst :: ihr wart.
`],
  ['plusquamperfekt', 'B1', 'Plusquamperfekt', 'Передминулий час', `
Коли одна минула дія сталася *раніше* за іншу, для першої беремо Plusquamperfekt: *hatte* або *war* + Partizip II.
| | haben | sein
| ich | hatte gegessen | war gegangen
| er, sie, es | hatte gegessen | war gegangen
| wir | hatten gegessen | waren gegangen
Правило вибору haben чи sein таке саме, як у Perfekt.
Часто трапляється зі сполучником *nachdem* (після того як).
> Nachdem wir gegessen hatten, gingen wir spazieren. | Після того як ми поїли, ми пішли гуляти.
> Der Zug war schon abgefahren, als ich ankam. | Коли я прибув, поїзд уже поїхав.
? Nachdem er gegessen ___, ging er schlafen. | hatte | hat | war :: Перша дія раніша: hatte gegessen.
? Der Film ___ schon begonnen, als wir kamen. | hatte | war | wurde :: beginnen утворює минулий час із haben.
? Sie ___ schon gegangen, als ich anrief. | war | hatte | ist :: gehen — рух, тому war gegangen.
? Nachdem ich die Prüfung ___, feierten wir. | bestanden hatte | hatte bestanden | bestanden habe :: У підрядному реченні hatte стоїть у кінці.
? Ich war müde, weil ich schlecht ___. | geschlafen hatte | hatte geschlafen | geschlafen war :: Причина раніша: geschlafen hatte, дієслово в кінці.
? Als wir ankamen, ___ alle schon gegessen. | hatten | waren | haben :: essen — haben: hatten gegessen.
? Er fand den Schlüssel, den er ___. | verloren hatte | verloren war | verlieren hatte :: Partizip II від verlieren — verloren.
`],
  ['adjektive', 'B1', 'Adjektivendungen', 'Закінчення прикметників', `
Прикметник після sein закінчення не має: Das Auto ist *neu*. Перед іменником — має завжди.
# Після der, die, das
| | хто? що? | кого? що? | кому?
| чол. | der neu*e* | den neu*en* | dem neu*en*
| жін. | die neu*e* | die neu*e* | der neu*en*
| сер. | das neu*e* | das neu*e* | dem neu*en*
| мн. | die neu*en* | die neu*en* | den neu*en*
Є лише два закінчення: *-e* та *-en*. У Dativ і в множині — завжди -en.
# Після ein, kein, mein
| | хто? що? | кого? що? | кому?
| чол. | ein neu*er* | einen neu*en* | einem neu*en*
| жін. | eine neu*e* | eine neu*e* | einer neu*en*
| сер. | ein neu*es* | ein neu*es* | einem neu*en*
| мн. | keine neu*en* | keine neu*en* | keinen neu*en*
Ein не показує роду, тому рід показує прикметник: ein neu*er* Tisch, ein neu*es* Buch.
# Без артикля
Прикметник бере закінчення артикля: kalt*es* Wasser, frisch*e* Milch, mit groß*er* Freude.
> Ich habe einen neuen Kollegen. | У мене новий колега.
> Das kleine Mädchen lacht. | Маленька дівчинка сміється.
? Das ist ein ___ Film. | guter | gute | guten :: ein + чоловічий рід: guter.
? Ich kaufe den ___ Mantel. | roten | rote | roter :: Akkusativ чоловічого роду: -en.
? Sie wohnt in einer ___ Wohnung. | kleinen | kleine | kleiner :: Dativ — завжди -en.
? Wir haben ein ___ Auto. | neues | neue | neuen :: ein + середній рід: neues.
? Die ___ Kinder spielen draußen. | kleinen | kleine | kleiner :: Множина після die: -en.
? Ich trinke gern ___ Wasser. | kaltes | kalte | kalt :: Без артикля: das Wasser — kaltes.
? Die ___ Frau ist meine Nachbarin. | alte | alten | alter :: die + жіночий рід: -e.
? Er hat keine ___ Schuhe. | warmen | warme | warmer :: Множина після keine: -en.
`],
  ['relativsaetze', 'B1', 'Relativsätze', 'Означальні речення', `
Українське «який» — це *der, die, das*. Рід беремо від іменника, до якого слово належить, а відмінок — від ролі в самому підрядному реченні. Дієслово стоїть у кінці.
| | хто? що? | кого? що? | кому?
| чол. | der | den | dem
| жін. | die | die | der
| сер. | das | das | dem
| мн. | die | die | denen
> Das ist der Mann, der hier arbeitet. | Це чоловік, який тут працює.
> Das ist der Mann, den ich kenne. | Це чоловік, якого я знаю.
Прийменник стоїть *перед* займенником.
> Die Frau, mit der ich spreche, ist Ärztin. | Жінка, з якою я розмовляю, — лікарка.
Для місця можна вжити *wo*: die Stadt, wo ich wohne. Після alles, etwas, nichts — *was*.
? Das ist die Frau, ___ nebenan wohnt. | die | der | den :: Жіночий рід, хто? — die.
? Der Film, ___ wir gesehen haben, war lang. | den | der | dem :: Чоловічий рід, кого? що? — den.
? Das Buch, ___ auf dem Tisch liegt, gehört mir. | das | der | was :: Середній рід, що? — das.
? Der Freund, ___ ich geholfen habe, heißt Jan. | dem | den | der :: helfen + Dativ: dem.
? Die Leute, mit ___ ich arbeite, sind nett. | denen | den | die :: mit + Dativ множини: denen.
? Kennst du jemanden, der ___? | Ukrainisch spricht | spricht Ukrainisch | sprechen Ukrainisch :: Дієслово в кінці.
? Das ist alles, ___ ich weiß. | was | das | die :: Після alles — was.
? Die Firma, für ___ sie arbeitet, ist groß. | die | der | den :: für + Akkusativ, жіночий рід: die.
`],
  ['konjunktiv', 'B1', 'Konjunktiv II', 'Умовний спосіб', `
Для бажань, порад, ввічливих прохань і нереальних умов. Найчастіше це *würde* + інфінітив, а sein, haben і модальні дієслова мають власні форми.
| | würde | sein | haben | können
| ich | würde | wäre | hätte | könnte
| du | würdest | wärst | hättest | könntest
| er, sie, es | würde | wäre | hätte | könnte
| wir | würden | wären | hätten | könnten
| ihr | würdet | wärt | hättet | könntet
| sie, Sie | würden | wären | hätten | könnten
> Könnten Sie mir bitte helfen? | Чи не могли б ви мені допомогти?
> Du solltest mehr schlafen. | Тобі варто більше спати.
# Нереальна умова
> Wenn ich Zeit hätte, würde ich mehr lesen. | Якби я мав час, я б більше читав.
Нездійснене минуле: *hätte* або *wäre* + Partizip II.
> Ich hätte dich angerufen. | Я б тобі зателефонував.
? Wenn ich reich ___, würde ich reisen. | wäre | würde | war :: Нереальна умова: sein — wäre.
? Ich ___ gern ein Glas Wasser. | hätte | hatte | habe würde :: Ввічливе замовлення: ich hätte gern.
? ___ Sie mir bitte sagen, wo der Bahnhof ist? | Könnten | Konnten | Können würden :: Ввічливе прохання: könnten, з умлаутом.
? An deiner Stelle ___ ich zum Arzt gehen. | würde | wäre | hätte :: würde + інфінітив.
? Wenn wir mehr Geld ___, würden wir umziehen. | hätten | hatten | wären :: «Якби мали» — hätten.
? Du ___ weniger arbeiten. | solltest | sollst würdest | wärst :: Порада — solltest.
? Ohne dich ___ ich den Zug verpasst. | hätte | wäre | würde :: Минуле: hätte + Partizip II (verpassen — haben).
`],
  ['passiv', 'B1', 'Passiv', 'Пасивний стан', `
Коли важлива дія, а не той, хто її робить: *werden* + Partizip II.
| Час | Приклад
| Präsens | Das Haus *wird gebaut*.
| Präteritum | Das Haus *wurde gebaut*.
| Perfekt | Das Haus *ist gebaut worden*.
| з модальним | Das Haus *muss gebaut werden*.
Виконавця додаємо з *von* + Dativ.
> Der Brief wurde von meiner Mutter geschrieben. | Лист написала моя мама.
> Hier wird Deutsch gesprochen. | Тут розмовляють німецькою.
Українською найприродніше перекладати безособово: «будують», «написали».
Для результату вживаємо sein: Die Tür *ist* geschlossen — двері зачинені.
? Das Auto ___ gerade repariert. | wird | ist | hat :: Дія триває: wird repariert.
? Die Brücke ___ 1990 gebaut. | wurde | wird | hatte :: Минуле: wurde gebaut.
? Der Kuchen wurde ___ meiner Oma gebacken. | von | mit | bei :: Виконавець — von + Dativ.
? Die Rechnung muss heute bezahlt ___. | werden | worden | sein werden :: Після модального: Partizip II + werden.
? In Österreich ___ Deutsch gesprochen. | wird | werden | spricht :: Однина: wird gesprochen.
? Das Fenster ist gestern geöffnet ___. | worden | geworden | werden :: Perfekt пасиву: ist … worden.
? Die Fenster ___ jeden Tag geputzt. | werden | wird | worden :: Множина: werden.
`],
  ['infinitiv-zu', 'B1', 'Infinitiv mit zu', 'Інфінітив із zu', `
Після багатьох дієслів і висловів друге дієслово стоїть у кінці з *zu*: versuchen, anfangen, vergessen, hoffen, Lust haben, es ist wichtig.
> Ich versuche, jeden Tag zu lernen. | Я намагаюся вчитися щодня.
> Es ist wichtig, genug zu schlafen. | Важливо достатньо спати.
У відокремлюваних дієслів zu стає *всередину*: auf*zu*stehen, an*zu*rufen.
Без zu — після модальних дієслів, а також після gehen, bleiben, sehen, hören, lassen.
# Три корисні конструкції
| Конструкція | Значення
| um … zu | щоб
| ohne … zu | не роблячи чогось
| statt … zu | замість того щоб
> Ich lerne Deutsch, um hier zu arbeiten. | Я вчу німецьку, щоб тут працювати.
Um … zu — лише коли підмет однаковий. Якщо підмети різні, беремо *damit*.
> Ich spreche langsam, damit du mich verstehst. | Я говорю повільно, щоб ти мене зрозумів.
? Ich habe keine Lust, heute ___. | zu kochen | kochen | koche zu :: Після Lust haben — zu + інфінітив.
? Er muss morgen ___. | arbeiten | zu arbeiten | arbeitet :: Після модального дієслова zu немає.
? Vergiss nicht, mich ___! | anzurufen | zu anrufen | anrufen zu :: Відокремлюване: zu всередині.
? Sie spart Geld, ___ ein Auto zu kaufen. | um | damit | für :: Мета з тим самим підметом: um … zu.
? Ich erkläre es noch einmal, ___ alle es verstehen. | damit | um | ohne :: Різні підмети: damit.
? Er ging, ohne etwas ___. | zu sagen | sagen | sagte :: ohne … zu + інфінітив.
? Wir gehen heute ___. | schwimmen | zu schwimmen | um schwimmen :: Після gehen zu не потрібне.
`],
  ['genitiv', 'B1', 'Genitiv', 'Родовий відмінок', `
Відповідає на питання *wessen?* (чий?).
| | означений | неозначений
| чол. | *des* Mann*es* | ein*es* Mann*es*
| жін. | *der* Frau | ein*er* Frau
| сер. | *des* Kind*es* | ein*es* Kind*es*
| мн. | *der* Kinder | —
Чоловічий і середній рід отримують *-s* або *-es*. Короткі слова частіше мають -es.
> Das ist das Auto meines Bruders. | Це машина мого брата.
> Die Farbe der Tür gefällt mir. | Мені подобається колір дверей.
Імена просто отримують *-s* без апострофа: Annas Buch, Pauls Schwester.
# Прийменники з Genitiv
*wegen* (через), *während* (під час), *trotz* (попри), *statt* (замість), *innerhalb* (у межах).
> Trotz des Regens gingen wir spazieren. | Попри дощ, ми пішли гуляти.
У розмові замість Genitiv часто чути *von* + Dativ: das Auto von meinem Bruder.
? Das ist die Tasche ___ Lehrerin. | der | die | des :: Жіночий рід у Genitiv: der.
? Der Name ___ Kindes ist Leo. | des | der | dem :: Середній рід у Genitiv: des Kindes.
? Wegen ___ Wetters blieben wir zu Hause. | des | dem | der :: wegen + Genitiv: des Wetters.
? Am Ende des ___ bin ich müde. | Tages | Tag | Tagen :: der Tag у Genitiv: des Tages.
? Das ist ___ Fahrrad. | Annas | Anna's | der Anna :: Ім’я + s без апострофа.
? Während ___ Pause trinke ich Kaffee. | der | die | des :: die Pause у Genitiv: der Pause.
? Die Eltern meiner ___ wohnen in Linz. | Freundin | Freundins | Freundinnens :: Жіночий рід закінчення не отримує.
`],
  ['verben-praepositionen', 'B1', 'warten auf, denken an …', 'Дієслова з прийменниками', `
Багато дієслів мають сталий прийменник. Його треба вчити разом із дієсловом, бо з українським він часто не збігається.
| Дієслово | Переклад
| warten auf + Akk. | чекати на
| denken an + Akk. | думати про
| sich freuen auf + Akk. | чекати з радістю
| sich freuen über + Akk. | радіти чомусь
| sich interessieren für + Akk. | цікавитися
| sprechen über + Akk. | говорити про
| träumen von + Dat. | мріяти про
| Angst haben vor + Dat. | боятися
| teilnehmen an + Dat. | брати участь у
# Про речі: da- і wo-
Про людей: Ich warte *auf ihn*. Про речі: Ich warte *darauf*. Перед голосною вставляємо r: da*r*auf, wo*r*an.
> Worauf wartest du? — Auf den Bus. | На що ти чекаєш? — На автобус.
> Auf wen wartest du? — Auf Anna. | На кого ти чекаєш? — На Анну.
? Ich warte ___ den Bus. | auf | für | an :: warten auf + Akkusativ.
? Sie interessiert sich ___ Musik. | für | mit | an :: sich interessieren für.
? Denkst du oft ___ deine Heimat? | an | über | von :: denken an + Akkusativ.
? ___ freust du dich? – Auf den Urlaub. | Worauf | Auf wen | Darauf :: Питаємо про річ: worauf.
? Er träumt ___ einem eigenen Haus. | von | über | an :: träumen von + Dativ.
? Magst du Fußball? – Nein, ich interessiere mich nicht ___. | dafür | für ihn | wofür :: Про річ: dafür.
? ___ hast du gesprochen? – Mit meinem Chef. | Mit wem | Womit | Damit :: Про людину: mit wem.
? Viele Kinder haben Angst ___ Hunden. | vor | von | an :: Angst haben vor + Dativ.
`],
  ['temporal', 'B1', 'als, wenn, bevor …', 'Час у підрядних реченнях', `
| Сполучник | Значення
| als | коли (один раз у минулому)
| wenn | коли (щоразу або в майбутньому)
| während | поки, тоді як
| bevor | перш ніж
| nachdem | після того як
| seitdem, seit | відколи
| bis | доки, поки не
Дієслово в підрядному реченні завжди в кінці.
> Als ich klein war, wohnten wir auf dem Land. | Коли я був малим, ми жили в селі.
> Immer wenn es regnete, blieben wir zu Hause. | Щоразу, коли йшов дощ, ми лишалися вдома.
> Ich warte hier, bis du kommst. | Я чекатиму тут, поки ти не прийдеш.
*Wann* уживаємо лише в запитаннях: Ich weiß nicht, wann er kommt.
? ___ ich zehn war, bekam ich einen Hund. | Als | Wenn | Wann :: Один раз у минулому: als.
? ___ ich nach Hause komme, koche ich immer Tee. | Wenn | Als | Wann :: Щоразу: wenn.
? Weißt du, ___ der Zug fährt? | wann | wenn | als :: Непряме запитання про час: wann.
? Wasch dir die Hände, ___ du isst. | bevor | nachdem | seitdem :: Перш ніж — bevor.
? ___ er das Buch gelesen hatte, gab er es zurück. | Nachdem | Bevor | Bis :: Спершу прочитав: nachdem + Plusquamperfekt.
? ___ sie in Wien lebt, geht sie oft ins Theater. | Seitdem | Bis | Bevor :: Відколи — seitdem.
? Warte bitte, ___ ich fertig bin. | bis | seit | als :: Поки не — bis.
`],
];

function parse(source) {
  const blocks = [];
  const quiz = [];
  for (const line of source.trim().split('\n')) {
    const text = line.slice(2);
    const last = blocks.at(-1);
    if (line.startsWith('? ')) {
      const [question, why] = text.split(' :: ');
      const [sentence, ...options] = question.split(' | ');
      quiz.push({ sentence, answer: options[0], options, why });
    } else if (line.startsWith('|')) {
      const cells = line.slice(1).split('|').map((cell) => cell.trim());
      if (last?.type === 'table') last.rows.push(cells);
      else blocks.push({ type: 'table', rows: [cells] });
    } else if (line.startsWith('> ')) {
      const [de, uk] = text.split(' | ');
      blocks.push({ type: 'example', de, uk });
    } else if (line.startsWith('# ')) blocks.push({ type: 'heading', text });
    else blocks.push({ type: 'text', text: line });
  }
  return { blocks, quiz };
}

// Розділи й порядок уроків у них, від простішого до складнішого. Новий урок треба додати сюди.
const SECTIONS = [
  ['Відмінки', ['artikel', 'plural', 'faelle', 'akkusativ', 'dativ', 'deklination', 'dativ-verben', 'zwei-objekte', 'genitiv', 'n-deklination']],
  ['Займенники', ['personalpronomen', 'possessiv', 'possessiv-faelle', 'demonstrativ', 'wer-wen-wem', 'welcher', 'jeder-alle', 'reflexiv', 'man-es', 'einer-keiner', 'jemand-niemand', 'derselbe']],
  ['Прийменники', ['praep-zeit', 'praep-akkusativ', 'praep-dativ', 'wechsel', 'legen-liegen', 'wohin', 'praep-zeit-2', 'praep-genitiv', 'verben-praepositionen', 'verben-praep-2', 'adjektive-praep']],
  ['Прикметники', ['komparation', 'adjektive', 'adjektive-alle', 'adjektiv-substantiv']],
  ['Дієслова', ['sein-haben', 'praesens', 'modalverben', 'trennbar', 'imperativ', 'perfekt', 'praeteritum', 'plusquamperfekt', 'futur', 'konjunktiv', 'passiv']],
  ['Речення', ['wortstellung', 'fragen', 'negation', 'nebensatz', 'temporal', 'relativsaetze', 'relativ-genitiv', 'indirekte-fragen', 'infinitiv-zu']],
];

const byId = new Map([...RAW, ...CASES].map((lesson) => [lesson[0], lesson]));

export const LESSONS = SECTIONS.flatMap(([section, ids]) => ids.map((id) => {
  const [, level, title, titleUk, source] = byId.get(id);
  return { id, section, level, title, titleUk, ...parse(source) };
}));
export const LESSON_SECTIONS = SECTIONS.map(([title]) => title);
