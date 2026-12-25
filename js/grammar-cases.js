// Уроки про відмінки, займенники та прийменники. Розмітка описана в grammar.js.

export const CASES = [
  ['faelle', 'A1', 'Die vier Fälle', 'Чотири відмінки: огляд', `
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
Займенник змінюється за відмінком так само, як артикль.
| хто? | кого? | кому?
| ich | mich | mir
| du | dich | dir
| er | ihn | ihm
| sie (вона) | sie | ihr
| es | es | ihm
| wir | uns | uns
| ihr | euch | euch
| sie (вони) | sie | ihnen
| Sie (Ви) | Sie | Ihnen
Порівняй кінцівки з артиклями: de*n* — ih*n*, de*m* — ih*m*, de*r* — ih*r*.
> Ich liebe dich. | Я тебе кохаю.
> Ich helfe dir. | Я тобі допомагаю.
# Рід важливіший за сенс
Займенник залежить від роду слова, а не від того, жива це істота чи річ.
> Der Tisch ist neu. Ich finde ihn schön. | Стіл новий. Мені він подобається.
> Wo ist die Tasche? Ich sehe sie nicht. | Де сумка? Я її не бачу.
# Не сплутай
*ihr* — це і «ви» (до друзів), і «їй». *Ihnen* з великої — «Вам», *ihnen* з малої — «їм».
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
Усі присвійні займенники (*mein, dein, sein, ihr, unser, euer, Ihr*) відмінюються однаково, як *kein*.
| | чол. | сер.
| Nom. | mein Sohn | mein Kind
| Akk. | mein*en* Sohn | mein Kind
| Dat. | mein*em* Sohn | mein*em* Kind
| Gen. | mein*es* Sohn*es* | mein*es* Kind*es*
| | жін. | множина
| Nom. | mein*e* Tochter | mein*e* Kinder
| Akk. | mein*e* Tochter | mein*e* Kinder
| Dat. | mein*er* Tochter | mein*en* Kinder*n*
| Gen. | mein*er* Tochter | mein*er* Kinder
# Два кроки
Спершу питаємо, *чиє* це: він — sein, вона — ihr. Потім дивимося на рід і відмінок *наступного* слова й додаємо закінчення.
> Paul fährt mit seiner Schwester. | Пауль їде зі своєю сестрою.
> Anna fährt mit ihrem Bruder. | Анна їде зі своїм братом.
В *euer* перед закінченням зникає друге e: eu*re* Tochter, eu*rem* Sohn.
> Wie geht es eurem Vater? | Як справи у вашого батька?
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
  ['demonstrativ', 'A2', 'dieser, diese, dieses', 'Вказівні займенники «цей», «той»', `
*Dieser* (цей) має ті самі закінчення, що й означений артикль.
| | чол. | сер.
| Nom. | dies*er* Mann | dies*es* Bild
| Akk. | dies*en* Mann | dies*es* Bild
| Dat. | dies*em* Mann | dies*em* Bild
| Gen. | dies*es* Mannes | dies*es* Bildes
| | жін. | множина
| Nom. | dies*e* Frau | dies*e* Leute
| Akk. | dies*e* Frau | dies*e* Leute
| Dat. | dies*er* Frau | dies*en* Leuten
| Gen. | dies*er* Frau | dies*er* Leute
> Ich nehme diesen Pullover. | Я беру цей светр.
> In diesem Haus wohnt mein Chef. | У цьому будинку живе мій начальник.
# Der замість «цей» і «він»
У розмові *der, die, das* часто стоять самі, з наголосом.
> Kennst du Paul? — Ja, den kenne ich. | Знаєш Пауля? — Так, його знаю.
# Das ist …
Коли щось представляємо, завжди кажемо *das*, незалежно від роду й числа.
> Das ist meine Frau und das sind meine Kinder. | Це моя дружина, а це мої діти.
«Той» у розмові — *der … da* або *der … dort*. Слово *jener* трапляється переважно в книжках.
? ___ Tasche ist zu teuer. | Diese | Dieser | Dieses :: Nominativ жіночого роду: diese.
? Ich kaufe ___ Mantel. | diesen | dieser | diesem :: Akkusativ чоловічого роду: diesen.
? In ___ Stadt gibt es viele Parks. | dieser | diese | diesem :: Де? Dativ жіночого роду: dieser.
? ___ sind meine Eltern. | Das | Dieser | Dieses :: Представляємо завжди словом das.
? ___ Buch gefällt mir. | Dieses | Dieser | Diese :: Nominativ середнього роду: dieses.
? Mit ___ Leuten arbeite ich gern. | diesen | diese | dieser :: mit + Dativ множини: diesen.
? Der Film? ___ habe ich schon gesehen. | Den | Der | Dem :: Що? Akkusativ чоловічого роду: den.
? Ich komme an ___ Tag nicht. | diesem | diesen | dieser :: Коли? an + Dativ: diesem.
`],
  ['welcher', 'A2', 'welcher, was für ein', '«Котрий» і «який»', `
*Welcher* питає про вибір із відомого: котрий саме? Закінчення такі, як у dieser.
| | хто? що? | кого? що? | кому?
| чол. | welch*er* | welch*en* | welch*em*
| жін. | welch*e* | welch*e* | welch*er*
| сер. | welch*es* | welch*es* | welch*em*
| мн. | welch*e* | welch*e* | welch*en*
> Welchen Bus nimmst du? — Den um acht. | Котрим автобусом ти їдеш? — Тим, що о восьмій.
# Was für ein …?
Питає про *вид або якість*: що за? Відповідь зазвичай із неозначеним артиклем.
> Was für ein Auto hast du? — Ein kleines. | Яка в тебе машина? — Маленька.
> Was für einen Mantel suchen Sie? — Einen warmen. | Яке пальто ви шукаєте? — Тепле.
Змінюється лише *ein*. У множині ein зникає: Was für Filme magst du?
Слово *für* тут не вимагає Akkusativ. Відмінок залежить від ролі в реченні: Mit was für *einem* Zug fährst du?
? ___ Kleid gefällt dir besser, das rote oder das blaue? | Welches | Welche | Was für ein :: Вибір із двох відомих, середній рід: welches.
? ___ Tag ist heute? | Welcher | Welchen | Welches :: der Tag у Nominativ: welcher.
? ___ Film habt ihr gesehen? | Welchen | Welcher | Welchem :: Akkusativ чоловічого роду: welchen.
? Mit ___ Linie fährst du? | welcher | welche | welchem :: mit + Dativ, жіночий рід: welcher.
? Was für ___ Wohnung sucht ihr? | eine | einer | einen :: Akkusativ жіночого роду: eine.
? Was für ___ sind das? | Blumen | eine Blumen | einen Blumen :: У множині ein зникає: was für Blumen.
? Was für ___ Hund hat sie? | einen | ein | einem :: Akkusativ чоловічого роду: einen.
? In ___ Haus wohnst du, in Nummer drei oder vier? | welchem | welches | welchen :: Де? Dativ середнього роду: welchem.
`],
  ['wer-wen-wem', 'A2', 'wer, wen, wem, wessen', 'Відмінювання «хто» і «що»', `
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
*Jeder* вживаємо лише в однині, *alle* — у множині. Закінчення такі, як в означеного артикля.
| | чол. | жін. | сер.
| Nom. | jed*er* | jed*e* | jed*es*
| Akk. | jed*en* | jed*e* | jed*es*
| Dat. | jed*em* | jed*er* | jed*em*
| | alle | viele | einige
| Nom. | all*e* | viel*e* | einig*e*
| Akk. | all*e* | viel*e* | einig*e*
| Dat. | all*en* | viel*en* | einig*en*
> Jeder Schüler bekommt ein Buch. | Кожен учень отримує книжку.
> Ich habe mit allen Nachbarn gesprochen. | Я поговорив з усіма сусідами.
«Щодня», «щотижня» — Akkusativ без прийменника: *jeden* Tag, *jede* Woche, *jedes* Jahr.
# Viel чи viele
*Viel* і *wenig* — про незлічуване, без закінчення: viel Zeit, wenig Geld. *Viele* і *wenige* — про злічуване: viele Leute, wenige Fehler.
> Er hat viel Arbeit und wenige Freunde. | У нього багато роботи і мало друзів.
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
Українське «-ся» німецькою — окреме слово, яке змінюється за особою.
| | Akkusativ | Dativ
| ich | mich | *mir*
| du | dich | *dir*
| er, sie, es | sich | sich
| wir | uns | uns
| ihr | euch | euch
| sie, Sie | sich | sich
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
# Man
*Man* означає людей узагалі. Українською це часто речення без підмета: «тут не курять», «можна», «треба». Дієслово стоїть в *однині*, як для er.
> Hier darf man nicht rauchen. | Тут не можна курити.
> Wie sagt man das auf Deutsch? | Як це сказати німецькою?
| Відмінок | Форма
| Nom. | man
| Akk. | einen
| Dat. | einem
> Das kann einem schon Angst machen. | Таке може й налякати.
Займенник *man* пишемо з малої літери й однією n. *Der Mann* — це чоловік.
# Es
Німецьке речення не буває без підмета, тому часто його місце займає *es*.
| Коли | Приклад
| погода | Es regnet.
| час | Es ist spät.
| наявність | Es gibt hier einen Park.
| самопочуття | Es geht mir gut.
> Es gibt keinen Kaffee mehr. | Кави більше немає.
> Es ist wichtig, viel zu schlafen. | Важливо багато спати.
? Hier ___ man gut essen. | kann | können | kannst :: man + третя особа однини: kann.
? ___ regnet schon den ganzen Tag. | Es | Er | Man :: Погода — безособове es.
? In Österreich spricht ___ Deutsch. | man | Mann | es :: Люди взагалі: man, з однією n.
? Es ___ hier zwei Apotheken. | gibt | geben | gebt :: es gibt завжди в однині.
? Es gibt heute ___ Fisch. | keinen | kein | keinem :: Після es gibt — Akkusativ: keinen.
? Wie geht ___ dir? | es | das | man :: Сталий вираз: wie geht es dir?
? Man ___ das nicht vergessen. | darf | dürfen | darfst :: man + третя особа однини: darf.
? Wenn man krank ist, kann ___ niemand die Schmerzen nehmen. | einem | man | einen :: Кому? Dativ від man: einem.
`],
  ['einer-keiner', 'B1', 'einer, keiner, meiner', 'Займенники замість іменника', `
Коли іменник уже зрозумілий, його пропускаємо. Тоді *ein, kein, mein* беруть закінчення артикля, бо рід більше нічим показати.
| | чол. | жін. | сер.
| Nom. | ein*er* | ein*e* | ein*s*
| Akk. | ein*en* | ein*e* | ein*s*
| Dat. | ein*em* | ein*er* | ein*em*
> Hast du einen Stift? — Ja, hier ist einer. | Маєш ручку? — Так, ось одна.
> Ist das dein Auto? — Nein, meins ist rot. | Це твоя машина? — Ні, моя червона.
| з іменником | без іменника
| mein Tisch | mein*er*
| mein Buch | mein*s*
| keine Lampe | kein*e*
| meine Bücher | mein*e*
# Множина
Для *ein* у множині кажемо *welche*, а заперечення — *keine*.
> Brauchst du Eier? — Nein, ich habe noch welche. | Потрібні яйця? — Ні, у мене ще є.
# Один із …
Після *einer* стоїть Genitiv або von + Dativ.
> Einer meiner Freunde lebt in Rom. | Один із моїх друзів живе в Римі.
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
| хтось / щось | ніхто / ніщо
| jemand | niemand
| etwas | nichts
| irgendwo | nirgendwo
| immer, einmal | nie
Німецькою в реченні лише *одне* заперечення: «Ніхто *не* прийшов» — *Niemand* ist gekommen.
> Ich habe nichts gesagt. | Я нічого не сказав.
# Відмінювання
Закінчення для jemand і niemand необов’язкові, але на письмі бажані.
| Відмінок | jemand | niemand
| Nom. | jemand | niemand
| Akk. | jemand*en* | niemand*en*
| Dat. | jemand*em* | niemand*em*
> Ich kenne hier niemanden. | Я тут нікого не знаю.
# Etwas Gutes
Після *etwas, nichts, viel, wenig* прикметник стає іменником: велика літера і закінчення *-es*. Після *alles* — закінчення -e: alles Gute.
> Heute gibt es etwas Süßes. | Сьогодні є щось солодке.
> Alles Gute zum Geburtstag! | Усього найкращого з днем народження!
*Irgend-* підкреслює, що байдуже хто чи що: irgendjemand, irgendetwas, irgendein Buch.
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
*Derselbe* пишемо разом, але відмінюються обидві частини: перша як артикль, друга як прикметник після нього.
| | чол. | жін. | сер.
| Nom. | *der*selbe | *die*selbe | *das*selbe
| Akk. | *den*selb*en* | *die*selbe | *das*selbe
| Dat. | *dem*selb*en* | *der*selb*en* | *dem*selb*en*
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
? Wir arbeiten in ___ Firma. | derselben | dieselbe | demselben :: Де? Dativ жіночого роду: derselben.
? Sie hat ___ Lehrer wie ich. (один) | denselben | derselbe | demselben :: Akkusativ чоловічого роду: denselben.
? Das ist ___ Mann wie gestern. | derselbe | denselben | dasselbe :: Після sein — Nominativ: derselbe.
? Er hat das Haus ___ gebaut. | selbst | selbe | sich :: «Сам, власноруч»: selbst.
? Wir haben am ___ Tag Geburtstag. | selben | selbe | denselben :: am + selben: пишемо окремо.
? Ich wohne ___ in einer kleinen Wohnung. (без інших) | allein | selbst | selber :: «Без інших»: allein.
? Sie sagt immer ___. | dasselbe | derselbe | dieselben :: «Те саме»: середній рід, dasselbe.
`],
  ['relativ-genitiv', 'B1', 'dessen, deren', 'Означальні речення з Genitiv', `
*Dessen* і *deren* означають «чий, чия, чиє» в підрядному реченні.
| Про кого йдеться | Займенник
| чоловічий рід | dessen
| середній рід | dessen
| жіночий рід | deren
| множина | deren
Форма залежить від слова *перед комою*, а не від того, що стоїть після неї.
> Der Mann, dessen Tochter hier lernt, ist Arzt. | Чоловік, чия донька тут навчається, — лікар.
> Die Frau, deren Auto kaputt ist, wartet draußen. | Жінка, чия машина зламалася, чекає надворі.
Після dessen і deren іменник стоїть *без артикля*, а прикметник бере закінчення артикля.
> Das Hotel, dessen großer Garten berühmt ist, ist teuer. | Готель, чий великий сад відомий, дорогий.
# З прийменником
Прийменник стоїть перед dessen або deren і їх не змінює.
> Der Freund, mit dessen Auto wir fahren, heißt Emre. | Друга, чиєю машиною ми їдемо, звати Емре.
? Der Junge, ___ Mutter krank ist, kommt nicht. | dessen | deren | dem :: Junge — чоловічий рід: dessen.
? Die Frau, ___ Sohn ich kenne, ist nett. | deren | dessen | die :: Frau — жіночий рід: deren.
? Die Leute, ___ Haus brennt, brauchen Hilfe. | deren | dessen | denen :: Leute — множина: deren.
? Das Kind, ___ Fahrrad weg ist, weint. | dessen | deren | das :: Kind — середній рід: dessen.
? Ein Land, ___ Sprache ich spreche, ist Österreich. | dessen | deren | dem :: Land — середній рід: dessen.
? Die Firma, für ___ Chef er arbeitet, ist groß. | deren | dessen | den :: Firma — жіночий рід: deren.
? Der Autor, dessen ___ ich lese, lebt in Wien. | Bücher | die Bücher | den Büchern :: Після dessen артикля немає.
`],
  ['praep-akkusativ', 'A2', 'für, ohne, durch …', 'Прийменники з Akkusativ', `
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
? Das Paket ist für ___ Nachbarn. (одного) | den | der | dem :: für + Akkusativ: den Nachbarn.
? Ohne ___ Brille sehe ich nichts. | meine | meiner | meinen :: ohne + Akkusativ, жіночий рід: meine.
? Der Ball fliegt durch ___ Fenster. | das | dem | den :: durch + Akkusativ, середній рід: das.
? Das Auto fuhr gegen ___ Baum. | einen | einem | ein :: gegen + Akkusativ: einen.
? Wir sitzen um ___ Tisch. | den | dem | der :: um + Akkusativ, навіть якщо питаємо «де?».
? Ich mache das nur für ___. | dich | dir | du :: für + Akkusativ: dich.
? Fahren Sie bis ___ Rathaus. | zum | das | den :: Перед артиклем: bis zu, zu + dem = zum.
? Wir gehen den Fluss ___. | entlang | durch | um :: Уздовж: entlang стоїть після іменника.
`],
  ['praep-dativ', 'A2', 'aus, bei, mit, nach …', 'Прийменники з Dativ', `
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
? Ich ___ dir helfen. | werde | wird | will werden :: ich werde + інфінітив.
? Du ___ das schaffen! | wirst | werdest | wird :: Для du: wirst.
? Morgen ___ die Sonne scheinen. | wird | werden | wurde :: die Sonne = sie: wird.
? Wir werden euch bald ___. | besuchen | besucht | zu besuchen :: Інфінітив у кінці, без zu.
? Er ist nicht da. Er ___ wohl im Stau stehen. | wird | ist | hat :: Припущення з wohl: wird.
? ___ ihr zur Party kommen? | Werdet | Werden | Wirst :: Для ihr: werdet.
? Ich werde nicht ___. | kommen können | können kommen | gekommen können :: Модальне дієслово останнє.
`],
  ['indirekte-fragen', 'B1', 'Ich weiß nicht, ob …', 'Непрямі запитання', `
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
? Ich weiß nicht, ___ sie Zeit hat. | ob | wenn | dass :: «Чи»: ob.
? Weißt du, wo ___? | mein Handy ist | ist mein Handy | mein ist Handy :: Дієслово в кінці.
? Können Sie mir sagen, ___ das kostet? | wie viel | ob viel | dass :: Питальне слово лишається: wie viel.
? Er fragt, ob ich ___. | mitkommen möchte | möchte mitkommen | mitkommen möchtet :: Відмінюване дієслово останнє: möchte.
? Ich freue mich, ___ du kommst. | wenn | ob | wer :: «Якщо, коли»: wenn.
? Ich möchte wissen, ___ dieser Schirm gehört. | wem | wen | wer :: gehören + Dativ: wem.
? Sag mir bitte, wann du ___. | ankommst | kommst an | an kommst :: У підрядному реченні префікс пишемо разом.
`],
];
