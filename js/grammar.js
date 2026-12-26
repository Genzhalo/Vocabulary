// Уроки граматики. Розмітка тіла уроку, по одному блоку в рядку:
//   текст               абзац пояснення
//   # текст             підзаголовок
//   | a | b | c         рядок таблиці (перший рядок таблиці — заголовки)
//   | a ~ переклад       переклад під словом у клітинці
//   > німецькою | українською                       приклад
//   = німецькою | українською                       розбір речення, під ним його частини:
//   - частина | пояснення
//   ! хибно | правильно | чому                      типова помилка
//   ? речення з ___ | правильно | хибно… :: чому    вправа
// *зірочки* виділяють важливе.

import { CASES } from './grammar-cases.js';
import { BASICS } from './grammar-basics.js';

const RAW = [
  ['sein-haben', 'A1', 'sein і haben', 'Дієслова «бути» і «мати»', `
Українською дієслово «бути» в теперішньому часі ховається: «я вдома», «він лікар». Німецькою місце дієслова *порожнім не буває*. Якщо немає іншої дії, його займає sein.
Sein — це знак рівності: Ich *bin* Studentin, тобто я = студентка. Haben — це «мати»: щось є в моєму розпорядженні.
Найбільша відмінність — фрази «у мене є». Українською підмет — річ («*є брат*»), а німецькою підмет — *я*: Ich *habe* einen Bruder.
Чому форми такі несхожі: bin, ist, sind? Sein зібране з кількох давніх дієслів. Так буває з найуживанішими словами, і їх доводиться просто запам’ятати.
Іноді німецька вибирає не те дієслово, якого чекаєш: Hunger *haben* (бути голодним), Angst *haben* (боятися), Zeit *haben* (мати час).
# Правило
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
# Розбір речення
= Ich bin müde, aber ich habe keine Zeit. | Я втомлений, але не маю часу.
- bin | стан: я = втомлений. Українською слово «є» пропущено
- habe | володіння: я маю або не маю часу
- keine Zeit | заперечення іменника, die Zeit
# Типові помилки
! Ich müde. | Ich bin müde. | Без дієслова німецьке речення неможливе.
! Ich habe 20 Jahre. | Ich bin 20 Jahre alt. | Вік передає sein.
! Ich bin Hunger. | Ich habe Hunger. | Голод німецькою «мають».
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
Закінчення дієслова повідомляє, *хто діє*. Українською так само: «вчу», «вчиш», «вчить». Тому українською займенник можна пропустити. Німецькою не можна: wir lernen і sie lernen звучать однаково, тож без wir чи sie незрозуміло, про кого мова.
Німецька має лише *один* теперішній час. «Я читаю зараз» і «я читаю щодня» — та сама форма ich lese. Різницю покаже слово на зразок gerade (саме зараз) або oft (часто).
Навіщо зайве e в du arbeit*e*st? Просто для вимови: arbeitst вимовити важко.
Зміна голосної (fahren — fährst) торкається тільки du та er, sie, es. Нового закінчення вона не додає: звичне -st чи -t лишається.
# Правило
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
# Розбір речення
= Er fährt oft nach Bonn, weil seine Eltern dort leben. | Він часто їздить до Бонна, бо там живуть його батьки.
- fährt | закінчення -t для er і зміна a на ä
- oft | показує, що це звичка, форма дієслова та сама
- leben | множина, закінчення -en, підмет — Eltern
# Типові помилки
! Ich bin lernen Deutsch. | Ich lerne Deutsch. | Тривалого часу, як в англійській, немає.
! Lerne Deutsch. (про себе) | Ich lerne Deutsch. | Займенник обов’язковий, без нього це наказ.
! er fahrt | er fährt | Для er голосна теж змінюється, не лише закінчення.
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
Українською порядок слів вільний: «Я сьогодні йду в кіно», «Сьогодні в кіно йду я». Відмінки тримають сенс. Німецькою вільно рухатися може майже все, *крім дієслова*. Воно — цвях, на якому висить речення.
Уяви поїзд. Перший вагон може бути яким завгодно, другий — *завжди дієслово*. Якщо в перший сів час (Heute), підмет пересідає в третій: Heute *gehe* ich.
Навіщо ставити вперед щось інше, ніж підмет? Щоб зв’язати речення з попереднім або наголосити: *Heute* gehe ich — саме сьогодні.
Коли дієслово складається з двох частин, друга йде в самий кінець: Ich *kann* heute nicht *kommen*. Це називають рамкою, і вона трапляється в багатьох уроках.
# Правило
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
# Розбір речення
= Nach dem Kurs möchte ich mit Paul einen Kaffee trinken. | Після курсу я хочу випити кави з Паулем.
- Nach dem Kurs | перше місце: три слова, але один член речення
- möchte | друге місце, відмінюване дієслово
- ich | підмет одразу після дієслова
- trinken | друга частина дієслова в кінці
# Типові помилки
! Heute ich gehe ins Kino. | Heute gehe ich ins Kino. | Перше місце зайнято, далі має йти дієслово.
! Ich heute gehe ins Kino. | Ich gehe heute ins Kino. | Між першим місцем і дієсловом нічого не вставляємо.
? Heute ___ zu Hause. | bleibe ich | ich bleibe | bleiben ich :: Heute на першому місці, тож дієслово одразу за ним.
? Am Abend ___ ein Buch. | liest er | er liest | er lesen :: Am Abend — перше місце, liest — друге.
? Ich ___. | lerne jeden Tag Deutsch | jeden Tag Deutsch lerne | jeden Tag lerne Deutsch :: Дієслово на другому місці, одразу після ich.
? Es ist kalt, aber ___ schwimmen. | wir gehen | gehen wir | wir geht :: aber не займає місця, порядок звичайний.
? Im Sommer ___ nach Italien. | fahren wir | wir fahren | fahrt wir :: Im Sommer на першому місці, далі дієслово.
? Ich fahre ___. | morgen nach Köln | nach Köln fahre morgen | nach morgen Köln :: Спершу час, потім місце.
? Dann ___ einen Tee. | trinken wir | wir trinken | trinkt wir :: Dann займає перше місце.
`],
  ['fragen', 'A1', 'Fragen', 'Запитання', `
Українською запитання можна поставити самою інтонацією: «Ти прийдеш?» Німецькою про запитання сигналить *місце дієслова*.
Якщо дієслово *перше*, слухач одразу знає, що від нього чекають «так» або «ні». Слово «чи» перекладати не треба: його роботу робить порядок слів.
Якщо є питальне слово, воно займає перше місце, а дієслово лишається на звичному другому. Тобто це той самий порядок, що в розповідному реченні, тільки замість відповіді стоїть питання: *Wo* wohnst du? — *In Graz* wohne ich.
Wo, wohin, woher ділять простір: *де* я є, *куди* прямую, *звідки* прийшов. Від цього залежить і прийменник у відповіді.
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
# Розбір речення
= Warum hast du mich gestern nicht angerufen? | Чому ти мені вчора не зателефонував?
- Warum | питальне слово на першому місці
- hast | відмінюване дієслово на другому
- du | підмет одразу за ним
- angerufen | Partizip у кінці, рамка закрита
# Типові помилки
! Du kommst morgen mit? (як звичайне питання) | Kommst du morgen mit? | Без інверсії це радше здивоване перепитування.
! Wo du wohnst? | Wo wohnst du? | Після питального слова одразу дієслово.
! Wo gehst du? | Wohin gehst du? | Напрямок питаємо словом wohin.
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
Артикль — це маленьке слово перед іменником, якого в українській немає. Він робить дві справи одразу.
Перша: показує *рід*. Українською рід видно із закінчення (стіл, лампа, вікно), а німецькою за самим словом Tisch чи Lampe його зазвичай не вгадати. Тому рід «живе» в артиклі, і вчити треба не Tisch, а *der Tisch*.
Друга: показує, чи співрозмовник *уже знає*, про що мова. Ein Hund — якийсь собака, про якого чую вперше. Der Hund — саме той собака, про якого ми вже говорили. Українською ту саму різницю передає порядок слів: «У дворі сидить собака» і «Собака сидить у дворі».
Рід слова не залежить від сенсу: *das* Mädchen (дівчинка) — середнього роду, бо всі слова на -chen такі.
# Правило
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
# Розбір речення
= Ich habe eine Katze. Die Katze heißt Mia. | У мене є кішка. Кішку звати Мія.
- eine Katze | згадуємо вперше, слухач про неї ще не знає, тому неозначений артикль
- Die Katze | тепер обоє знаємо, про яку кішку мова, тому означений
- eine, die | обидві форми показують той самий жіночий рід
# Типові помилки
! Ich habe Hund. | Ich habe einen Hund. | Українською артикля немає, тому його легко забути. Одну річ, яку можна порахувати, називаємо з артиклем.
! Sie ist eine Lehrerin. | Sie ist Lehrerin. | Професія тут — ознака людини, а не «одна з предметів», тому артикля немає.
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
Українською множину видно лише із закінчення: стіл — столи. Німецькою її показують *одразу два* сигнали: артикль die і нова форма слова.
Навіщо вчити форму окремо? Бо закінчень кілька, і рід лише підказує, яке ймовірніше. Єдиного правила немає навіть для самих німців: вони просто знають слово разом із множиною.
Зате є приємна новина: у множині *роди зникають*. Der Tisch, die Lampe, das Buch стають die Tische, die Lampen, die Bücher. Тому займенник, прикметник і артикль у множині мають одну форму для всіх трьох родів.
Умлаут (a → ä, o → ö, u → ü) — це частина форми, а не прикраса. Часом множину видно лише з нього: der Vater — die V*ä*ter.
# Правило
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
# Розбір речення
= Die Kinder spielen im Garten. | Діти граються в саду.
- Die | артикль множини, хоча в однині було das Kind
- Kinder | закінчення -er, типове для коротких слів середнього роду
- spielen | дієслово теж у множині, бо дітей кілька
# Типові помилки
! zwei Kind | zwei Kinder | Після числа, більшого за один, іменник стоїть у множині.
! die Lehrers | die Lehrer | Слова на -er зазвичай не мають закінчення, множину видно з артикля.
! Die Leute ist nett. | Die Leute sind nett. | Leute буває лише в множині, тому й дієслово в множині.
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
Уяви дію як стрілку. Вона виходить від того, хто діє (Nominativ), і влучає в когось або щось. Те, *у що влучає* стрілка, стоїть в Akkusativ.
Ich kaufe einen Tisch: я — той, хто купує, а стіл — те, що купують.
Чому змінюється тільки чоловічий рід? Історично форми жіночого, середнього роду й множини злилися. Українською так само: «бачу вікно» і «вікно відчинене» мають ту саму форму, а «брат» і «бачу брата» — різні.
Зверни увагу на *haben* і *es gibt*. Українською кажемо «у мене є брат», і брат стоїть у називному. Німецькою логіка інша: «я маю брата», тому Ich habe *einen* Bruder.
# Правило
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
# Розбір речення
= Meine Schwester kauft heute einen Mantel. | Моя сестра сьогодні купує пальто.
- Meine Schwester | хто купує? Nominativ
- kauft | дія, яка потребує предмета: купувати що?
- einen Mantel | що купує? der Mantel в Akkusativ, тому einen
# Типові помилки
! Ich habe ein Bruder. | Ich habe einen Bruder. | Після haben завжди Akkusativ, навіть якщо українською кажемо «у мене є брат».
! Es gibt hier ein Park. | Es gibt hier einen Park. | Підмет тут es, а парк — те, що «дається». Тому Akkusativ.
! Das ist für er. | Das ist für ihn. | Für вимагає Akkusativ і від займенників.
? Ich kaufe ___ Tisch. | einen | ein | eine :: Tisch — чоловічий рід, у Akkusativ einen.
? Sie liest ___ Buch. | das | den | der :: Середній рід не змінюється: das.
? Siehst du ___ Bus? | den | der | das :: der Bus в Akkusativ — den.
? Wir haben ___ Tochter. | eine | einen | ein :: Жіночий рід не змінюється: eine.
? Ich verstehe ___ nicht. | dich | du | dir :: Кого? — dich.
? Das Geschenk ist für ___. | ihn | er | ihm :: Після für — Akkusativ: ihn.
? Es gibt hier ___ Supermarkt. | einen | ein | einem :: Після es gibt — Akkusativ, рід чоловічий.
? Der Hund läuft um ___ Haus. | das | dem | den :: Після um — Akkusativ, середній рід: das.
`],
  ['dativ', 'A1', 'Dativ', 'Давальний відмінок', `
Якщо Akkusativ — це річ, яку передають, то Dativ — це *той, хто її отримує*. Ich gebe *dem Kind* einen Apfel: яблуко переходить з рук у руки, а дитина — його адресат.
Звідси й решта значень. Допомога, подяка, відповідь теж «адресовані» комусь: helfen, danken, antworten.
Крім того, Dativ узяв на себе роботу українських орудного й місцевого відмінків. «З другом», «у школі», «після роботи» — усе це Dativ: mit *dem* Freund, in *der* Schule, nach *der* Arbeit.
Найбільша пастка — форма *der*. Вона буває і чоловічим родом у Nominativ (der Mann), і жіночим у Dativ (mit der Frau). Розрізняй за прийменником і за родом іменника.
# Правило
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
# Розбір речення
= Nach der Arbeit helfe ich meinem Vater. | Після роботи я допомагаю татові.
- Nach der Arbeit | nach завжди з Dativ, die Arbeit стає der Arbeit
- helfe | дієслово з Dativ: допомагати кому?
- ich | підмет після дієслова, бо перше місце зайняв час
- meinem Vater | кому? Dativ чоловічого роду
# Типові помилки
! Ich helfe meine Mutter. | Ich helfe meiner Mutter. | Питання «кому?», тому die стає der, а meine стає meiner.
! mit die Kinder | mit den Kindern | У Dativ множини змінюються обидва слова: артикль і сам іменник (-n).
! mit mein Freund | mit meinem Freund | Mit завжди вимагає Dativ, отже закінчення -em.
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
Слово mein відповідає на два різні питання, і їх легко сплутати.
*Чиє це?* — від цього залежить, яке слово взяти: mein, dein, sein, ihr. *Яка це річ?* — від цього залежить закінчення: mein Tisch, mein*e* Lampe.
Українською так само: «його» чи «її» залежить від власника, а «мій» чи «моя» — від речі. Відмінність у тому, що німецькою закінчення отримують *усі* ці слова, навіть «його» і «її»: sein Hund, sein*e* Katze.
Ще одна різниця: слова «свій» немає. Українське «Анна любить свого чоловіка» німецькою звучить як «Анна любить її чоловіка». Чий саме, зрозуміло з контексту.
# Правило
| хто? | чий?
| ich ~ я | mein ~ мій
| du ~ ти | dein ~ твій
| er, es ~ він, воно | sein ~ його
| sie ~ вона | ihr ~ її
| wir ~ ми | unser ~ наш
| ihr ~ ви | euer ~ ваш
| sie ~ вони | ihr ~ їхній
| Sie ~ Ви | Ihr ~ Ваш
Закінчення такі самі, як у *ein* і *kein*.
| | хто? що? | кого? що? | кому?
| чол. | mein ~ мій | mein*en* ~ мій, мого | mein*em* ~ моєму
| жін. | mein*e* ~ моя | mein*e* ~ мою | mein*er* ~ моїй
| сер. | mein ~ моє | mein ~ моє | mein*em* ~ моєму
| множина | mein*e* ~ мої | mein*e* ~ мої, моїх | mein*en* ~ моїм
Українське «свій» німецькою залежить від особи: Ich nehme *meine* Tasche, er nimmt *seine* Tasche.
Euer втрачає e перед закінченням: eu*re* Mutter.
> Anna liebt ihren Mann. | Анна кохає свого чоловіка.
> Wie ist Ihre Adresse? | Яка у вас адреса?
# Розбір речення
= Paul sucht seine Brille und seinen Schlüssel. | Пауль шукає свої окуляри і свій ключ.
- sein- | власник — Пауль (він), тому обидва рази sein
- seine Brille | die Brille жіночого роду, однина, тому -e
- seinen Schlüssel | der Schlüssel в Akkusativ, тому -en
# Типові помилки
! Anna liebt sein Mann. | Anna liebt ihren Mann. | Власниця — вона, тому ihr. Чоловік — те, на кого спрямована дія, тому -en.
! mein Mutter | meine Mutter | Mutter жіночого роду, тому -e, хто б це не казав.
? Ich suche ___ Schlüssel. (один) | meinen | mein | meine :: der Schlüssel в Akkusativ: meinen.
? Das ist Paul und das ist ___ Schwester. | seine | ihre | sein :: Paul = er, Schwester — жіночий рід: seine.
? Maria besucht ___ Bruder. (свого) | ihren | seinen | ihr :: Maria = sie: ihr; Bruder в Akkusativ: ihren.
? Wo wohnen ___ Eltern, Lena? | deine | dein | deinen :: До Lena звертаємося на du; множина: deine.
? Wir verkaufen ___ Auto. | unser | unsere | unseren :: das Auto в Akkusativ не змінюється: unser.
? Frau Klein, ist das ___ Koffer? | Ihr | Ihre | dein :: Ввічливе «Ваш», чоловічий рід: Ihr.
? Ich fahre mit ___ Freundin. | meiner | meine | meinem :: mit + Dativ, жіночий рід: meiner.
`],
  ['modalverben', 'A1', 'Modalverben', 'Модальні дієслова', `
Модальне дієслово не називає дії, воно каже, *як ти до неї ставишся*: можеш, мусиш, хочеш, маєш дозвіл. Саму дію називає друге дієслово.
У реченні вони ділять роботу. Модальне стоїть на другому місці й *відмінюється*. Основне чекає в кінці *незмінним*. Разом вони утворюють *рамку*, а все інше потрапляє всередину.
Ця рамка — серце німецького речення. Вона повториться в Perfekt, у майбутньому часі, у пасиві. Тому німці дослуховують до кінця: головне слово часто останнє.
Müssen чи sollen? *Müssen* — необхідність, яку ти сам відчуваєш. *Sollen* — чужа воля: лікар сказав, начальник просив.
Обережно із запереченням. Ich *muss nicht* — це не «мені не можна», а «я *не зобов’язаний*». Заборона — *darf nicht*.
# Правило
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
# Розбір речення
= Der Arzt sagt, ich soll viel Wasser trinken. | Лікар каже, щоб я пив багато води.
- soll | чужа воля: так порадив лікар; для ich без закінчення
- viel Wasser | усе, що стосується дії, — всередині рамки
- trinken | інфінітив у кінці, без zu
# Типові помилки
! Ich muss zu gehen. | Ich muss gehen. | Після модальних zu не ставимо.
! Er kannt schwimmen. | Er kann schwimmen. | Для er закінчення -t немає.
! Ich kann sprechen Deutsch. | Ich kann Deutsch sprechen. | Інфінітив закриває рамку, тому стоїть останнім.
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
Префікс змінює значення дієслова, як і українською: іти — *вийти*, *зайти*, *прийти*. Різниця в тому, що деякі німецькі префікси *не приклеєні намертво*.
Дослухайся до наголосу. Якщо наголошено префікс (*AUF*stehen), він самостійний і може відійти. Якщо наголошено корінь (ver*STE*hen), префікс слабкий і лишається на місці.
Чому він іде саме в кінець? Це та сама *рамка*, що й з модальними дієсловами: відмінювана частина на другому місці, решта дієслова закриває речення.
Тому речення треба дослухати: Ich mache das Fenster … *auf* (відчиняю) чи … *zu* (зачиняю)? До останнього слова невідомо.
Коли дієслово й так стоїть у кінці (після модального, у підрядному), відходити нікуди, і воно пишеться разом.
# Правило
Деякі дієслова мають наголошений префікс, який у реченні відходить *у кінець*.
> Ich stehe um sieben Uhr auf. | Я встаю о сьомій. (aufstehen)
> Er ruft seine Mutter an. | Він телефонує мамі. (anrufen)
Відокремлюються: *ab, an, auf, aus, ein, mit, vor, zu, zurück*.
Ніколи не відокремлюються: *be, ent, er, ge, ver, zer*.
> Ich verstehe dich. | Я тебе розумію. (verstehen)
Після модального дієслова префікс лишається на місці.
> Ich muss früh aufstehen. | Мені треба рано вставати.
# Розбір речення
= Am Wochenende räumt sie immer ihre Wohnung auf. | На вихідних вона завжди прибирає свою квартиру.
- räumt | відмінювана частина aufräumen на другому місці
- immer ihre Wohnung | усе інше — всередині рамки
- auf | префікс закриває речення
# Типові помилки
! Ich aufstehe um sieben. | Ich stehe um sieben auf. | У головному реченні префікс відділяється.
! Ich muss früh stehen auf. | Ich muss früh aufstehen. | Інфінітив у кінці пишеться разом.
! Ich stehe dich ver. | Ich verstehe dich. | Ver- ненаголошене й не відокремлюється.
? Ich ___ dich morgen an. | rufe | anrufe | rufen :: anrufen: rufe … an.
? Der Zug kommt um acht Uhr ___. | an | ankommt | zu :: ankommen: префікс an іде в кінець.
? Wann ___ du auf? | stehst | aufstehst | stehe :: aufstehen: du stehst … auf.
? Ich möchte am Sonntag nicht früh ___. | aufstehen | stehen auf | aufstehe :: Після möchte дієслово в кінці й разом.
? Er ___ im Supermarkt ein. | kauft | einkauft | kaufen :: einkaufen: er kauft … ein.
? Kommst du heute Abend ___? | mit | mitkommen | bei :: mitkommen: kommst … mit.
? Wir ___ das nicht. | verstehen | stehen ver | stehen :: Префікс ver- не відокремлюється.
`],
  ['negation', 'A1', 'nicht і kein', 'Заперечення', `
Українською є одне «не». Німецькою спершу подумай, *що саме* ти заперечуєш.
Якщо відсутній *предмет*, бери kein. Це буквально «жоден»: ich habe *kein* Auto — «не маю жодного авто». Kein стоїть на місці ein і так само відмінюється.
Якщо не відбувається *дія* або не підходить *ознака*, бери nicht: ich schlafe *nicht*, das ist *nicht* gut.
Чому nicht mein Auto, а не kein? Бо місце артикля вже зайняв mein, і kein туди не стане. Так само з der та іменами: das ist *nicht* der Chef, das ist *nicht* Paul.
Місце nicht теж має сенс: воно стоїть *перед тим, що заперечує*. Ich komme *nicht heute* — прийду, але не сьогодні. Ich komme heute *nicht* — сьогодні взагалі не прийду.
# Правило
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
# Розбір речення
= Ich habe heute keine Lust und möchte nicht kochen. | Сьогодні я не маю бажання і не хочу готувати.
- keine Lust | заперечуємо іменник без артикля: Lust haben
- möchte nicht kochen | заперечуємо дію, nicht перед інфінітивом
# Типові помилки
! Ich habe nicht Auto. | Ich habe kein Auto. | Іменник без означеного артикля заперечує kein.
! Ich nicht verstehe. | Ich verstehe nicht. | Дієслово має бути другим, nicht іде після нього.
! Das ist kein mein Buch. | Das ist nicht mein Buch. | Перед mein стоїть nicht.
? Ich habe ___ Hunger. | keinen | nicht | keine :: Hunger без артикля, чоловічий рід в Akkusativ: keinen.
? Das Essen ist ___ gut. | nicht | kein | keine :: Прикметник заперечує nicht.
? Wir haben ___ Kinder. | keine | nicht | kein :: Множина без артикля: keine.
? Das ist ___ mein Koffer. | nicht | kein | keinen :: Перед mein — nicht.
? Er wohnt ___ in Berlin. | nicht | kein | keinen :: Місце заперечує nicht.
? Ich trinke ___ Bier. | kein | nicht | keine :: Bier без артикля, середній рід: kein.
? Ich verstehe dich ___. | nicht | kein | nichts :: Заперечуємо дієслово: nicht у кінці.
? Sie hat ___ Zeit. | keine | nicht | kein :: die Zeit без артикля: keine.
`],
  ['perfekt', 'A1', 'Perfekt', 'Минулий час', `
Perfekt складається з *двох частин*. Перша (habe, bin) каже, хто діяв. Друга (gemacht, gegangen) каже, що саме зробили. Разом це знайома рамка: допоміжне на другому місці, Partizip у кінці.
Допоміжне слово тут не перекладається. Ich *habe* gekauft — не «маю куплене», а просто «я купив».
Коли sein? Постав питання: чи людина після дії опинилася *в іншому місці або в іншому стані*? Поїхав, прийшов — інше місце. Прокинувся, виріс — інший стан. Тоді *sein*. Якщо ж дія спрямована на щось інше (купив, прочитав, побачив), — *haben*.
Префікс *ge-* — позначка минулого. Але якщо в дієслові вже є ненаголошений префікс (be-, ver-), місце зайняте, і ge- не додають: *be*sucht.
Українських пар «робив — зробив» немає: Ich habe gelesen — і «читав», і «прочитав».
# Правило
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
# Розбір речення
= Gestern sind wir früh aufgestanden und haben lange gefrühstückt. | Учора ми рано встали й довго снідали.
- sind | встати — це змінити стан, тому sein
- aufgestanden | auf + ge + standen: ge всередині
- haben | снідати — не рух і не зміна стану, тому haben
- gefrühstückt | правильне дієслово: ge- і -t
# Типові помилки
! Ich habe nach Wien gefahren. | Ich bin nach Wien gefahren. | Рух до іншого місця — sein.
! Ich habe gekauft ein Buch. | Ich habe ein Buch gekauft. | Partizip закриває рамку.
! Ich habe gebesucht ihn. | Ich habe ihn besucht. | Після be- немає ge-.
? Ich ___ gestern gearbeitet. | habe | bin | hat :: arbeiten — без руху: haben.
? Wir ___ nach Wien gefahren. | sind | haben | seid :: fahren — рух: sein.
? Er hat ein Buch ___. | gelesen | gelest | lesen :: lesen — неправильне: gelesen.
? Hast du die Tür ___? | zugemacht | gezumacht | zumacht :: Відокремлюване: ge всередині.
? Sie hat ihre Oma ___. | besucht | gebesucht | besuchen :: be- не має ge: besucht.
? Wann ___ du aufgestanden? | bist | hast | ist :: aufstehen — зміна стану: sein.
? Gestern ___ ich müde. | war | habe | hatte :: Для sein вживаємо war.
? Ich habe in Kyjiw ___. | studiert | gestudiert | studieren :: Дієслова на -ieren не мають ge.
`],
  ['wechsel', 'A1', 'in, an, auf …', 'Прийменники місця', `
Ці дев’ять прийменників самі відмінка не вирішують. Вони чекають на *сенс речення*.
Уяви фотографію і відео. На фото все стоїть на своїх місцях: книжка *на столі*. Це Dativ, питання *Wo?* На відео щось змінює місце: книжка летить *на стіл*. Це Akkusativ, питання *Wohin?*
Українська робить те саме, тільки іншими закінченнями: «на стол*і*» і «на сті*л*», «у школ*і*» і «в школ*у*». Тож підказка завжди під рукою: якщо українською місцевий відмінок, німецькою Dativ.
Важливий не рух узагалі, а *перетин межі*. Ich laufe *im* Park: бігаю, але весь час у парку, тому Dativ. Ich laufe *in den* Park: був поза парком і вбігаю, тому Akkusativ.
# Правило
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
# Розбір речення
= Ich hänge das Bild an die Wand. Jetzt hängt es an der Wand. | Я вішаю картину на стіну. Тепер вона висить на стіні.
- an die Wand | куди? картина змінює місце, Akkusativ
- an der Wand | де? картина вже там, Dativ
- hängt | те саме дієслово, а відмінок інший, бо інше питання
# Типові помилки
! Ich bin in die Schule. | Ich bin in der Schule. | Bin — це стан, питання «де?».
! Ich gehe in der Schule. | Ich gehe in die Schule. | Іду туди, межу ще треба перетнути: «куди?».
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
Підрядне речення не може жити само. «Бо я хворий» — слухач чекає на головну частину. Німецька позначає цю залежність *положенням дієслова*: у головному воно друге, у підрядному — *останнє*.
Сполучник (weil, dass, wenn) відкриває двері, дієслово їх зачиняє. Усе, що між ними, належить підрядному реченню. Почувши дієслово, слухач знає: частину завершено.
Чому після підрядного головне починається з дієслова? Бо все підрядне речення займає *перше місце*, як одне велике «коли» чи «чому». А друге місце належить дієслову: *Wenn es regnet*, *nehme* ich den Bus.
Чому denn поводиться інакше? Denn, und, aber з’єднують *рівні* речення, жодне з яких не залежить від іншого. Тому порядок звичайний.
# Правило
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
# Розбір речення
= Weil ich morgen früh aufstehen muss, gehe ich jetzt schlafen. | Оскільки завтра мені треба рано встати, я йду зараз спати.
- Weil … muss | підрядне речення цілком займає перше місце
- aufstehen muss | інфінітив, а за ним відмінюване дієслово: воно останнє
- gehe | друге місце всього речення, тому одразу після коми
# Типові помилки
! …, weil ich bin krank. | …, weil ich krank bin. | Після weil дієслово в кінці.
! Wenn es regnet, ich bleibe zu Hause. | Wenn es regnet, bleibe ich zu Hause. | Після коми — дієслово.
! Ich denke, dass er kommt heute. | Ich denke, dass er heute kommt. | Після дієслова підрядного нічого не додаємо.
? Ich lerne Deutsch, weil ich in Wien ___. | wohne | wohnen | wohnt :: Дієслово в кінці, форма для ich: wohne.
? Er sagt, dass ___. | er keine Zeit hat | er hat keine Zeit | hat er keine Zeit :: Після dass дієслово в кінці.
? Wenn ich Zeit habe, ___ dich. | besuche ich | ich besuche | ich besuchen :: Підрядне перше, тож головне починається з дієслова.
? Sie kommt nicht, weil sie ___. | arbeiten muss | muss arbeiten | arbeiten müssen :: Модальне дієслово в самому кінці.
? Ich gehe schlafen, ___ ich bin müde. | denn | weil | dass :: Порядок звичайний (ich bin), тому denn.
? Weißt du, ___ der Supermarkt offen ist? | ob | dass er | wenn er :: «Чи» — ob.
? Wir gehen spazieren, ___ es regnet. | obwohl | aber | denn :: «Хоча» — obwohl, дієслово в кінці.
`],
  ['komparation', 'A2', 'größer, am größten', 'Ступені порівняння', `
Німецька порівнює *одним закінченням*, як українське «-іш-»: швидкий — швидший, schnell — schnell*er*. Окреме слово «більш» не використовують, хоч би яким довгим був прикметник.
Навіщо найвищому ступеню *am*? Форма schnellst- сама стояти не може. Після дієслова їй потрібна підпора: am schnellst*en*. Перед іменником цю роль грає артикль: *der* schnellst*e* Zug.
Als чи wie? Подумай про терези. Якщо шальки *на різній висоті*, кажемо *als*: größer als. Якщо *на одному рівні* — *wie*: so groß wie.
Після als та wie відмінок не змінюється: порівнюємо двох діячів, тому Er ist größer als *ich*, а не mich.
# Правило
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
# Розбір речення
= Mein Bruder läuft schneller als ich, aber Anna läuft am schnellsten. | Мій брат бігає швидше за мене, але Анна бігає найшвидше.
- schneller | вищий ступінь: -er
- als ich | терези нерівні, тому als; порівнюємо двох підметів, тому ich
- am schnellsten | найвищий ступінь після дієслова, без іменника
# Типові помилки
! mehr interessant | interessanter | Одне закінчення замість окремого слова.
! größer wie du | größer als du | Різниця — als. Wie у цьому місці чути в діалектах, але це помилка.
! gern, gerner | gern, lieber | Gern змінює корінь, як «добре — краще».
? Der Zug ist ___ als der Bus. | schneller | mehr schnell | am schnellsten :: Вищий ступінь — закінчення -er.
? Mein Bruder ist älter ___ ich. | als | wie | so :: Після вищого ступеня — als.
? Dieser Kuchen schmeckt ___. | am besten | am gutesten | am bessersten :: gut — besser — am besten.
? Sie ist so groß ___ ihre Mutter. | wie | als | dass :: Однакове: so … wie.
? Ich trinke ___ Tee als Kaffee. | lieber | gerner | am liebsten :: gern — lieber.
? Heute ist es ___ als gestern. | wärmer | warmer | mehr warm :: warm отримує умлаут: wärmer.
? Welcher Berg ist ___? | am höchsten | am hochsten | höher als :: hoch — höher — am höchsten.
`],
  ['praeteritum', 'B1', 'Präteritum', 'Простий минулий час', `
Perfekt і Präteritum *не різняться за значенням*. Ich habe gemacht і ich machte — обидва «я зробив». Різниться *ситуація*: Perfekt — коли говоримо, Präteritum — коли оповідаємо на письмі.
Чому тоді в розмові кажуть war, hatte, konnte? Ці слова дуже часті, і коротка форма зручніша: *ich war krank* замість ich bin krank gewesen.
Правильні дієслова отримують *-te* між коренем і закінченням. Воно працює, як українське «-в-/-л-»: сигнал минулого.
Неправильні змінюють сам корінь: gehen — *ging*, kommen — *kam*. Сигнал уже є в корені, тому -te їм не потрібне.
Форми ich та er не мають закінчення особи, тому однакові: ich kam, er kam. Згадай модальні дієслова: ich kann, er kann — той самий візерунок.
# Правило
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
# Розбір речення
= Es war spät, und niemand wusste, wo der Schlüssel lag. | Було пізно, і ніхто не знав, де лежав ключ.
- war | sein: коротка форма, звична і в розмові
- wusste | wissen: змінює голосну і водночас має -te
- lag | liegen: змінився корінь, -te не потрібне
# Типові помилки
! er kamt | er kam | Для er у минулому закінчення немає.
! ich gehte | ich ging | Gehen — неправильне дієслово, змінюється корінь.
! ich könnte gestern nicht | ich konnte gestern nicht | Könnte — «міг би». Минуле без умлаута.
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
Уяви, що ти розповідаєш історію в минулому, і раптом треба згадати щось, що сталося *ще раніше*. Українською ми ставимо «вже» або «перед тим»: «Коли я прийшов, він *уже* пішов». Німецька має для цього окремий час.
Він потрібен тільки поруч з іншим минулим. Сам по собі, без другої події, він звучить незавершено.
Як його утворити? Візьми Perfekt і пересунь допоміжне слово на крок назад: *habe* gegessen — *hatte* gegessen, *bin* gegangen — *war* gegangen. Більше нічого не змінюється.
*Nachdem* завжди вказує на ранішу подію, тому саме в його частині стоїть Plusquamperfekt.
# Правило
Коли одна минула дія сталася *раніше* за іншу, для першої беремо Plusquamperfekt: *hatte* або *war* + Partizip II.
| | haben | sein
| ich | hatte gegessen | war gegangen
| er, sie, es | hatte gegessen | war gegangen
| wir | hatten gegessen | waren gegangen
Правило вибору haben чи sein таке саме, як у Perfekt.
Часто трапляється зі сполучником *nachdem* (після того як).
> Nachdem wir gegessen hatten, gingen wir spazieren. | Після того як ми поїли, ми пішли гуляти.
> Der Zug war schon abgefahren, als ich ankam. | Коли я прибув, поїзд уже поїхав.
# Розбір речення
= Als wir im Kino ankamen, hatte der Film schon begonnen. | Коли ми прийшли в кіно, фільм уже почався.
- ankamen | друга подія, звичайне минуле
- hatte … begonnen | перша подія, сталася раніше
- schon | «уже», часто супроводжує цей час
# Типові помилки
! Nachdem ich gegessen habe, ging ich schlafen. | Nachdem ich gegessen hatte, ging ich schlafen. | Якщо головна дія в минулому, раніша — у Plusquamperfekt.
! Er hatte schon gegangen. | Er war schon gegangen. | Вибір haben чи sein такий самий, як у Perfekt.
? Nachdem er gegessen ___, ging er schlafen. | hatte | hat | war :: Перша дія раніша: hatte gegessen.
? Der Film ___ schon begonnen, als wir kamen. | hatte | war | wurde :: beginnen утворює минулий час із haben.
? Sie ___ schon gegangen, als ich anrief. | war | hatte | ist :: gehen — рух, тому war gegangen.
? Nachdem ich die Prüfung ___, feierten wir. | bestanden hatte | hatte bestanden | bestanden habe :: У підрядному реченні hatte стоїть у кінці.
? Ich war müde, weil ich schlecht ___. | geschlafen hatte | hatte geschlafen | geschlafen war :: Причина раніша: geschlafen hatte, дієслово в кінці.
? Als wir ankamen, ___ alle schon gegessen. | hatten | waren | haben :: essen — haben: hatten gegessen.
? Er fand den Schlüssel, den er ___. | verloren hatte | verloren war | verlieren hatte :: Partizip II від verlieren — verloren.
`],
  ['adjektive', 'A2', 'Adjektivendungen', 'Закінчення прикметників', `
Усе тримається на одній ідеї: *хтось один* перед іменником має чітко показати рід і відмінок. Назвімо це «сигналом».
Якщо сигнал уже дав артикль (*der*, *dem*, *einen*), прикметнику лишається нейтральне закінчення -e або -en. Він ніби каже: «усе вже зрозуміло».
Якщо артикль сигналу *не дав*, його дає прикметник. Ein може бути й чоловічим, і середнім родом, тому: ein neu*er* Tisch (сигнал від de*r*), ein neu*es* Buch (сигнал від da*s*).
Якщо артикля немає зовсім, прикметник бере на себе всю роботу: kalt*es* Wasser, mit kalt*em* Wasser.
А чому після sein закінчення немає? Бо там прикметник не стоїть перед іменником і йому нічого показувати.
# Правило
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
# Розбір речення
= Ein alter Mann mit einem kleinen Hund sitzt auf der grünen Bank. | Старий чоловік із маленьким собакою сидить на зеленій лавці.
- Ein alter Mann | ein роду не показує, тому сигнал -er дає прикметник
- mit einem kleinen Hund | einem уже показало Dativ, тому -en
- auf der grünen Bank | der — сигнал Dativ жіночого роду, тому -en
# Типові помилки
! ein neue Auto | ein neues Auto | Das Auto: сигнал -s має прозвучати в прикметнику.
! der neuer Tisch | der neue Tisch | Сигнал -r уже є в der, двічі не треба.
! Das Haus ist großes. | Das Haus ist groß. | Після sein закінчення немає.
? Das ist ein ___ Film. | guter | gute | guten :: ein + чоловічий рід: guter.
? Ich kaufe den ___ Mantel. | roten | rote | roter :: Akkusativ чоловічого роду: -en.
? Sie wohnt in einer ___ Wohnung. | kleinen | kleine | kleiner :: Dativ — завжди -en.
? Wir haben ein ___ Auto. | neues | neue | neuen :: ein + середній рід: neues.
? Die ___ Kinder spielen draußen. | kleinen | kleine | kleiner :: Множина після die: -en.
? Ich trinke gern ___ Wasser. | kaltes | kalte | kalt :: Без артикля: das Wasser — kaltes.
? Die ___ Frau ist meine Nachbarin. | alte | alten | alter :: die + жіночий рід: -e.
? Er hat keine ___ Schuhe. | warmen | warme | warmer :: Множина після keine: -en.
`],
  ['relativsaetze', 'A2', 'Relativsätze', 'Означальні речення', `
Означальне речення — це довгий прикметник. Замість «*знайомий* чоловік» кажемо «чоловік, *якого я знаю*». Воно пояснює іменник, тому й стоїть одразу після нього.
Насправді тут зливаються два речення: Das ist der Mann. Ich kenne *den Mann*. Друге den Mann скорочується до *den* і пересувається наперед: Das ist der Mann, *den* ich kenne.
Звідси й обидва правила. *Рід і число* — від іменника, бо займенник говорить про нього. *Відмінок* — від ролі в другому реченні, бо він звідти прийшов.
Українською так само: «чоловік, *якого* я знаю» і «чоловік, *якому* я допомагаю». Можеш перевіряти себе цим «якого» чи «якому».
Форми майже збігаються з артиклем. Нове лише *denen* у Dativ множини.
# Правило
Українське «який» — це *der, die, das*. Рід беремо від іменника, до якого слово належить, а відмінок — від ролі в самому підрядному реченні. Дієслово стоїть у кінці.
| | хто? що? | кого? що? | кому?
| чол. | der ~ який | den ~ якого | dem ~ якому
| жін. | die ~ яка | die ~ яку | der ~ якій
| сер. | das ~ яке | das ~ яке | dem ~ якому
| мн. | die ~ які | die ~ яких | denen ~ яким
> Das ist der Mann, der hier arbeitet. | Це чоловік, який тут працює.
> Das ist der Mann, den ich kenne. | Це чоловік, якого я знаю.
Прийменник стоїть *перед* займенником.
> Die Frau, mit der ich spreche, ist Ärztin. | Жінка, з якою я розмовляю, — лікарка.
Для місця можна вжити *wo*: die Stadt, wo ich wohne. Після alles, etwas, nichts — *was*.
# Розбір речення
= Die Kollegin, der ich geholfen habe, hat mir gedankt. | Колега, якій я допоміг, подякувала мені.
- Die Kollegin | про кого мова: жіночий рід, однина
- der | «якій»: helfen вимагає Dativ, жіночий рід — der
- geholfen habe | дієслово підрядного в кінці, допоміжне останнє
- hat … gedankt | головне речення продовжується після коми
# Типові помилки
! Der Mann, wer hier wohnt, … | Der Mann, der hier wohnt, … | «Який» — це der, а не питальне wer.
! Die Leute, die ich helfe, … | Die Leute, denen ich helfe, … | Helfen + Dativ, множина: denen.
! Die Frau, die ich spreche mit, … | Die Frau, mit der ich spreche, … | Прийменник стоїть перед займенником.
? Das ist die Frau, ___ nebenan wohnt. | die | der | den :: Жіночий рід, хто? — die.
? Der Film, ___ wir gesehen haben, war lang. | den | der | dem :: Чоловічий рід, кого? що? — den.
? Das Buch, ___ auf dem Tisch liegt, gehört mir. | das | der | was :: Середній рід, що? — das.
? Der Freund, ___ ich geholfen habe, heißt Jan. | dem | den | der :: helfen + Dativ: dem.
? Die Leute, mit ___ ich arbeite, sind nett. | denen | den | die :: mit + Dativ множини: denen.
? Kennst du jemanden, der ___? | Ukrainisch spricht | spricht Ukrainisch | sprechen Ukrainisch :: Дієслово в кінці.
? Das ist alles, ___ ich weiß. | was | das | die :: Після alles — was.
? Die Firma, für ___ sie arbeitet, ist groß. | die | der | den :: für + Akkusativ, жіночий рід: die.
`],
  ['konjunktiv', 'A2', 'Konjunktiv II', 'Умовний спосіб', `
Konjunktiv II переносить нас *із реальності в уяву*. Ich habe Zeit — факт. Ich *hätte* Zeit — уявна картина: «я б мав час».
Українською для цього є «б» або «би». Тому перша перевірка проста: якщо в українському реченні є *би*, німецькою потрібен Konjunktiv II.
Чому ним передають ввічливість? Könn*ten* Sie … ? звучить так, ніби я лише *припускаю*, що ви можете, і лишаю вам вибір. Українською теж: «чи не могли *б* ви».
Форми виросли з минулого часу: war — w*ä*re, hatte — h*ä*tte, konnte — k*ö*nnte. Умлаут і відрізняє уяву від спогаду. Для решти дієслів є помічник *würde*.
На відміну від української, «би» потрібне в *обох* частинах: Wenn ich Zeit *hätte*, *würde* ich kommen.
# Правило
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
# Розбір речення
= Wenn das Wetter besser wäre, würden wir draußen essen. | Якби погода була краща, ми б їли надворі.
- wäre | уявна умова; погода насправді погана; дієслово в кінці
- würden | головне речення починається з дієслова, бо перше місце зайняло підрядне
- essen | інфінітив у кінці закриває рамку
# Типові помилки
! Wenn ich Zeit habe, würde ich kommen. | Wenn ich Zeit hätte, würde ich kommen. | Уява має бути в обох частинах.
! Ich würde haben Zeit. | Ich hätte Zeit. | Для haben і sein беремо власні форми hätte, wäre.
? Wenn ich reich ___, würde ich reisen. | wäre | würde | war :: Нереальна умова: sein — wäre.
? Ich ___ gern ein Glas Wasser. | hätte | hatte | habe würde :: Ввічливе замовлення: ich hätte gern.
? ___ Sie mir bitte sagen, wo der Bahnhof ist? | Könnten | Konnten | Können würden :: Ввічливе прохання: könnten, з умлаутом.
? An deiner Stelle ___ ich zum Arzt gehen. | würde | wäre | hätte :: würde + інфінітив.
? Wenn wir mehr Geld ___, würden wir umziehen. | hätten | hatten | wären :: «Якби мали» — hätten.
? Du ___ weniger arbeiten. | solltest | sollst würdest | wärst :: Порада — solltest.
? Ohne dich ___ ich den Zug verpasst. | hätte | wäre | würde :: Минуле: hätte + Partizip II (verpassen — haben).
`],
  ['passiv', 'A2', 'Passiv', 'Пасивний стан', `
У звичайному реченні в центрі той, хто діє: *Der Bäcker* backt das Brot. А якщо пекар нікого не цікавить? Тоді в центр ставимо хліб: *Das Brot* wird gebacken.
Те, що було в Akkusativ (на що спрямована дія), стає *підметом* у Nominativ. Той, хто діяв, зникає або стає доповненням з von.
Werden тут не перекладається. Воно лише показує, що з підметом *щось роблять*. Українською ми зазвичай кажемо безособово: «хліб *печуть*», «дім *збудували*».
Процес чи результат? Die Tür *wird* geschlossen: її саме зачиняють. Die Tür *ist* geschlossen: вона вже зачинена. Українською: «зачиняють» і «зачинено».
Пасив часто трапляється в інструкціях, новинах і правилах, де важлива справа, а не людина.
# Правило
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
# Розбір речення
= Die Rechnung wurde gestern von meinem Chef bezahlt. | Рахунок учора оплатив мій начальник.
- Die Rechnung | підмет: з нею щось зробили
- wurde | werden у минулому часі
- von meinem Chef | хто це зробив: von + Dativ, можна й пропустити
- bezahlt | Partizip II у кінці
# Типові помилки
! Das Haus wird bauen. | Das Haus wird gebaut. | Werden + інфінітив — це майбутній час. Для пасиву потрібен Partizip II.
! Den Brief wurde geschrieben. | Der Brief wurde geschrieben. | Лист тепер підмет, тому Nominativ.
! Das Haus ist gebaut geworden. | Das Haus ist gebaut worden. | У пасиві worden без ge-.
? Das Auto ___ gerade repariert. | wird | ist | hat :: Дія триває: wird repariert.
? Die Brücke ___ 1990 gebaut. | wurde | wird | hatte :: Минуле: wurde gebaut.
? Der Kuchen wurde ___ meiner Oma gebacken. | von | mit | bei :: Виконавець — von + Dativ.
? Die Rechnung muss heute bezahlt ___. | werden | worden | sein werden :: Після модального: Partizip II + werden.
? In Österreich ___ Deutsch gesprochen. | wird | werden | spricht :: Однина: wird gesprochen.
? Das Fenster ist gestern geöffnet ___. | worden | geworden | werden :: Perfekt пасиву: ist … worden.
? Die Fenster ___ jeden Tag geputzt. | werden | wird | worden :: Множина: werden.
`],
  ['infinitiv-zu', 'B1', 'Infinitiv mit zu', 'Інфінітив із zu', `
Коли в реченні двоє дієслів, лише одне відмінюється. Друге стоїть в інфінітиві, і *zu* показує, що воно приєднане до першого. Українською нічого не додаємо: «намагаюся *вчитися*», тому zu легко забути.
Zu не перекладається й не означає «до». Це просто з’єднувач.
Чому після модальних дієслів його немає? Können, müssen, wollen так тісно зрослися з другим дієсловом, що з’єднувач їм не потрібен. Те саме з gehen, sehen, hören, lassen.
Хто виконує другу дію? *Та сама особа*, що й першу, або та, до кого звернене прохання. Саме тому в um … zu немає власного підмета. Якщо ж діє хтось інший, потрібне повне речення з damit чи dass: Ich möchte, *dass du* kommst.
# Правило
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
# Розбір речення
= Er hat vergessen, die Tür abzuschließen. | Він забув замкнути двері.
- hat vergessen | головна дія
- die Tür | що замкнути? додаток другого дієслова
- abzuschließen | abschließen: zu стає між префіксом і коренем
# Типові помилки
! Ich versuche lernen. | Ich versuche zu lernen. | Після versuchen потрібне zu.
! Ich möchte zu schlafen. | Ich möchte schlafen. | Після модальних zu немає.
! Ich will, du zu kommen. | Ich will, dass du kommst. | Діє інша особа, тому dass і повне речення.
? Ich habe keine Lust, heute ___. | zu kochen | kochen | koche zu :: Після Lust haben — zu + інфінітив.
? Er muss morgen ___. | arbeiten | zu arbeiten | arbeitet :: Після модального дієслова zu немає.
? Vergiss nicht, mich ___! | anzurufen | zu anrufen | anrufen zu :: Відокремлюване: zu всередині.
? Sie spart Geld, ___ ein Auto zu kaufen. | um | damit | für :: Мета з тим самим підметом: um … zu.
? Ich erkläre es noch einmal, ___ alle es verstehen. | damit | um | ohne :: Різні підмети: damit.
? Er ging, ohne etwas ___. | zu sagen | sagen | sagte :: ohne … zu + інфінітив.
? Wir gehen heute ___. | schwimmen | zu schwimmen | um schwimmen :: Після gehen zu не потрібне.
`],
  ['genitiv', 'B1', 'Genitiv', 'Родовий відмінок', `
Genitiv з’єднує два іменники й показує, що один *належить* до іншого: дах будинку, колега брата, кінець фільму. Українською тут теж родовий відмінок, і порядок той самий: спершу річ, потім власник.
Різниця в тому, як це позначено. Українською змінюється саме слово: брат — брата. Німецькою працюють *обидва*: артикль (des, der) і, в чоловічому та середньому роді, закінчення -s.
Чому жіночий рід не має -s? Бо його форма der відрізняється від die, і цього досить, щоб побачити зв’язок.
Імена поводяться інакше: власник стоїть *попереду*, як в англійській: Annas Auto. Тоді артикль перед річчю зникає, адже вже зрозуміло, чиє воно.
# Правило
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
# Розбір речення
= Am Ende des Tages war die Freundin meines Bruders müde. | Наприкінці дня подруга мого брата була втомлена.
- des Tages | кінець чого? der Tag у Genitiv: des і -es
- die Freundin | хто була втомлена? Nominativ, головне слово
- meines Bruders | чия подруга? Genitiv: -es у meines і -s у Bruders
# Типові помилки
! das Auto mein Bruder | das Auto meines Bruders | Просто поставити слова поруч не можна, зв’язок показує Genitiv.
! das Annas Auto | Annas Auto | Ім’я власника стоїть замість артикля, а не разом із ним.
! die Farbe des Türs | die Farbe der Tür | Tür — жіночий рід: der і жодного -s.
? Das ist die Tasche ___ Lehrerin. | der | die | des :: Жіночий рід у Genitiv: der.
? Der Name ___ Kindes ist Leo. | des | der | dem :: Середній рід у Genitiv: des Kindes.
? Wegen ___ Wetters blieben wir zu Hause. | des | dem | der :: wegen + Genitiv: des Wetters.
? Am Ende des ___ bin ich müde. | Tages | Tag | Tagen :: der Tag у Genitiv: des Tages.
? Das ist ___ Fahrrad. | Annas | Anna's | der Anna :: Ім’я + s без апострофа.
? Während ___ Pause trinke ich Kaffee. | der | die | des :: die Pause у Genitiv: der Pause.
? Die Eltern meiner ___ wohnen in Linz. | Freundin | Freundins | Freundinnens :: Жіночий рід закінчення не отримує.
`],
  ['verben-praepositionen', 'A2', 'warten auf, denken an …', 'Дієслова з прийменниками', `
Українською кажемо «чекати *на* когось», «мріяти *про*», «залежати *від*». Дієслово само обирає прийменник, і ми не питаємо, чому саме такий. Німецькою так само, тільки пари інші.
Тут прийменник утрачає буквальний сенс. *Auf* у warten auf не означає «на поверхні». Тому правило «де чи куди» не діє, і відмінок треба запам’ятати разом із парою: warten auf *+ Akkusativ*.
А навіщо da- і wo-? Німецька не любить казати «на це», «про нього» про речі. Замість auf es береться одне слово *darauf*. *Wo-* утворює питання, *da-* — відповідь: Wo*rauf*? — Da*rauf*.
Людину так «склеїти» не можна: про неї лишаємо прийменник і займенник, auf *ihn*.
# Правило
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
# Розбір речення
= Ich freue mich auf den Urlaub. Freust du dich auch darauf? | Я чекаю на відпустку з радістю. Ти теж її чекаєш?
- mich | sich freuen — зворотне дієслово
- auf den Urlaub | прийменник, який вимагає дієслово; der Urlaub в Akkusativ
- darauf | замість auf den Urlaub, бо це річ, а не людина
# Типові помилки
! Ich warte dich. | Ich warte auf dich. | Без прийменника дієслово неповне.
! Ich denke über dich. | Ich denke an dich. | Думати про когось — denken an.
! Ich warte auf es. | Ich warte darauf. | Про річ — da- і прийменник.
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
Українське «коли» німецька ділить на три слова, і кожне бачить час по-своєму.
*Als* — один епізод у минулому, ніби одна світлина. Навіть якщо він тривав роками: *Als* ich Kind war — дитинство було одне. *Wenn* — те, що повторюється, або те, що ще буде. *Wann* — лише запитання про час.
Перевірка: чи можна сказати «щоразу»? Якщо так, бери wenn. Якщо подія одна й минула — als.
Bevor, nachdem, während показують *порядок* подій: одна до одної, одна після одної або водночас.
Українською кажемо «поки ти *не* прийдеш», і це «не» нічого не заперечує. Німецькою його немає: bis du kommst.
# Правило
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
# Розбір речення
= Als ich nach Hause kam, schlief meine Tochter schon. | Коли я прийшов додому, моя донька вже спала.
- Als | один конкретний вечір у минулому
- kam | дієслово підрядного в кінці
- schlief | головне речення починається з дієслова
# Типові помилки
! Wenn ich zehn war, lebte ich in Kyjiw. | Als ich zehn war, lebte ich in Kyjiw. | Десять років буває раз у житті: als.
! Ich warte, bis du nicht kommst. | Ich warte, bis du kommst. | Українське «не» тут не перекладаємо.
! Wann ich Zeit habe, lese ich. | Wenn ich Zeit habe, lese ich. | Wann — тільки в запитаннях.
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
    } else if (line.startsWith('= ')) {
      const [de, uk] = text.split(' | ');
      blocks.push({ type: 'breakdown', de, uk, parts: [] });
    } else if (line.startsWith('- ')) {
      const [part, role] = text.split(' | ');
      last.parts.push({ part, role });
    } else if (line.startsWith('! ')) {
      const [wrong, right, why] = text.split(' | ');
      blocks.push({ type: 'mistake', wrong, right, why });
    } else if (line.startsWith('# ')) blocks.push({ type: 'heading', text });
    else blocks.push({ type: 'text', text: line });
  }
  return { blocks, quiz };
}

// Розділи й порядок уроків у них, від простішого до складнішого. Новий урок треба додати сюди.
const SECTIONS = [
  ['Відмінки', ['artikel', 'plural', 'komposita', 'faelle', 'akkusativ', 'dativ', 'deklination', 'dativ-verben', 'zwei-objekte', 'genitiv', 'n-deklination']],
  ['Займенники', ['personalpronomen', 'possessiv', 'possessiv-faelle', 'demonstrativ', 'wer-wen-wem', 'welcher', 'jeder-alle', 'reflexiv', 'man-es', 'einer-keiner', 'jemand-niemand', 'derselbe']],
  ['Числа, час, країни', ['zahlen', 'uhrzeit', 'datum', 'laender']],
  ['Прийменники', ['praep-zeit', 'praep-akkusativ', 'praep-dativ', 'wechsel', 'legen-liegen', 'wohin', 'hin-her', 'praep-zeit-2', 'praep-genitiv', 'verben-praepositionen', 'verben-praep-2', 'adjektive-praep']],
  ['Прикметники', ['komparation', 'adjektive', 'adjektive-alle', 'adjektiv-substantiv']],
  ['Дієслова', ['sein-haben', 'praesens', 'modalverben', 'trennbar', 'imperativ', 'war-hatte', 'perfekt', 'konnte-musste', 'praeteritum', 'plusquamperfekt', 'futur', 'konjunktiv', 'passiv']],
  ['Речення', ['wortstellung', 'fragen', 'negation', 'und-aber', 'nebensatz', 'deshalb-trotzdem', 'temporal', 'relativsaetze', 'relativ-genitiv', 'indirekte-fragen', 'infinitiv-zu']],
];

const byId = new Map([...RAW, ...CASES, ...BASICS].map((lesson) => [lesson[0], lesson]));

export const LESSONS = SECTIONS.flatMap(([section, ids]) => ids.map((id) => {
  const [, level, title, titleUk, source] = byId.get(id);
  return { id, section, level, title, titleUk, ...parse(source) };
}));
export const LESSON_SECTIONS = SECTIONS.map(([title]) => title);
