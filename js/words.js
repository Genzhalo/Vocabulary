// Словник. Один рядок — одне слово, поля розділені знаком «|»:
//   іменник:  артикль | слово | множина (– якщо немає) | переклад | речення | переклад речення
//   інше:     -       | слово | форми (або порожньо)   | переклад | речення | переклад речення
// Слово в межах словника має бути унікальним: за ним зберігається прогрес.

const RAW = [
  ['family', 'Родина і люди', `
der|Vater|Väter|батько|Mein Vater arbeitet heute.|Мій батько сьогодні працює.
die|Mutter|Mütter|мати|Meine Mutter kocht sehr gut.|Моя мама дуже добре готує.
der|Bruder|Brüder|брат|Mein Bruder wohnt in Berlin.|Мій брат живе в Берліні.
die|Schwester|Schwestern|сестра|Meine Schwester ist älter als ich.|Моя сестра старша за мене.
der|Sohn|Söhne|син|Ihr Sohn geht schon zur Schule.|Її син уже ходить до школи.
die|Tochter|Töchter|донька|Unsere Tochter lernt Deutsch.|Наша донька вчить німецьку.
das|Kind|Kinder|дитина|Das Kind spielt im Garten.|Дитина грається в саду.
die|Eltern|nur Plural|батьки|Meine Eltern kommen am Sonntag.|Мої батьки приїдуть у неділю.
der|Großvater|Großväter|дідусь|Mein Großvater erzählt gern Geschichten.|Мій дідусь любить розповідати історії.
die|Großmutter|Großmütter|бабуся|Meine Großmutter backt einen Kuchen.|Моя бабуся пече пиріг.
der|Mann|Männer|чоловік|Der Mann wartet auf den Bus.|Чоловік чекає на автобус.
die|Frau|Frauen|жінка, дружина|Die Frau liest eine Zeitung.|Жінка читає газету.
der|Junge|Jungen|хлопець|Der Junge hat einen Hund.|У хлопця є собака.
das|Mädchen|Mädchen|дівчина, дівчинка|Das Mädchen singt ein Lied.|Дівчинка співає пісню.
der|Freund|Freunde|друг|Mein Freund kommt aus Österreich.|Мій друг з Австрії.
die|Freundin|Freundinnen|подруга|Meine Freundin heißt Anna.|Мою подругу звати Анна.
der|Nachbar|Nachbarn|сусід|Unser Nachbar ist sehr nett.|Наш сусід дуже приємний.
die|Familie|Familien|родина|Meine Familie ist groß.|Моя родина велика.
der|Name|Namen|ім’я, прізвище|Wie ist Ihr Name?|Як вас звати?
der|Geburtstag|Geburtstage|день народження|Ich habe morgen Geburtstag.|У мене завтра день народження.
die|Hochzeit|Hochzeiten|весілля|Die Hochzeit ist im Juni.|Весілля в червні.
das|Baby|Babys|немовля|Das Baby schläft schon.|Немовля вже спить.
`],
  ['food', 'Їжа і напої', `
das|Brot|Brote|хліб|Ich kaufe ein frisches Brot.|Я купую свіжий хліб.
das|Brötchen|Brötchen|булочка|Ich möchte zwei Brötchen, bitte.|Мені, будь ласка, дві булочки.
die|Butter|–|масло|Die Butter ist im Kühlschrank.|Масло в холодильнику.
der|Käse|–|сир|Der Käse kommt aus der Schweiz.|Цей сир зі Швейцарії.
das|Ei|Eier|яйце|Er isst ein Ei zum Frühstück.|Він їсть яйце на сніданок.
die|Milch|–|молоко|Die Milch ist leider schon sauer.|Молоко, на жаль, уже кисле.
der|Kaffee|–|кава|Ich trinke meinen Kaffee ohne Zucker.|Я п’ю каву без цукру.
der|Tee|Tees|чай|Möchtest du einen Tee?|Хочеш чаю?
das|Wasser|–|вода|Ich trinke viel Wasser.|Я п’ю багато води.
der|Saft|Säfte|сік|Das Kind trinkt einen Saft.|Дитина п’є сік.
das|Bier|Biere|пиво|Er bestellt ein kleines Bier.|Він замовляє мале пиво.
der|Wein|Weine|вино|Der Wein schmeckt wunderbar.|Вино чудове на смак.
der|Apfel|Äpfel|яблуко|Der Apfel ist rot und süß.|Яблуко червоне й солодке.
die|Banane|Bananen|банан|Die Banane ist noch grün.|Банан ще зелений.
die|Kartoffel|Kartoffeln|картопля|Die Kartoffeln sind noch heiß.|Картопля ще гаряча.
die|Tomate|Tomaten|помідор|Ich brauche drei Tomaten für den Salat.|Мені потрібні три помідори для салату.
der|Salat|Salate|салат|Sie isst nur einen Salat.|Вона їсть лише салат.
das|Fleisch|–|м’ясо|Ich esse kein Fleisch.|Я не їм м’яса.
der|Fisch|Fische|риба|Der Fisch ist ganz frisch.|Риба зовсім свіжа.
die|Suppe|Suppen|суп|Die Suppe ist zu salzig.|Суп занадто солоний.
der|Kuchen|Kuchen|пиріг|Der Kuchen schmeckt sehr gut.|Пиріг дуже смачний.
das|Eis|–|морозиво, лід|Die Kinder möchten ein Eis.|Діти хочуть морозива.
der|Zucker|–|цукор|Nimmst du Zucker in den Tee?|Ти кладеш цукор у чай?
das|Salz|Salze|сіль|Kannst du mir das Salz geben?|Можеш передати мені сіль?
das|Frühstück|Frühstücke|сніданок|Das Frühstück ist fertig.|Сніданок готовий.
das|Abendessen|Abendessen|вечеря|Das Abendessen beginnt um sieben Uhr.|Вечеря починається о сьомій.
`],
  ['home', 'Дім і квартира', `
das|Haus|Häuser|будинок|Das Haus hat einen großen Garten.|Будинок має великий сад.
die|Wohnung|Wohnungen|квартира|Unsere Wohnung ist klein, aber hell.|Наша квартира маленька, але світла.
das|Zimmer|Zimmer|кімната|Mein Zimmer ist im ersten Stock.|Моя кімната на другому поверсі.
die|Küche|Küchen|кухня|Wir essen immer in der Küche.|Ми завжди їмо на кухні.
das|Bad|Bäder|ванна кімната|Das Bad ist gerade besetzt.|Ванна зараз зайнята.
das|Schlafzimmer|Schlafzimmer|спальня|Das Schlafzimmer ist sehr ruhig.|Спальня дуже тиха.
die|Tür|Türen|двері|Mach bitte die Tür zu!|Зачини, будь ласка, двері!
das|Fenster|Fenster|вікно|Das Fenster ist offen.|Вікно відчинене.
der|Tisch|Tische|стіл|Das Buch liegt auf dem Tisch.|Книжка лежить на столі.
der|Stuhl|Stühle|стілець|Der Stuhl ist sehr bequem.|Стілець дуже зручний.
das|Bett|Betten|ліжко|Ich liege noch im Bett.|Я ще лежу в ліжку.
der|Schrank|Schränke|шафа|Die Jacke hängt im Schrank.|Куртка висить у шафі.
der|Kühlschrank|Kühlschränke|холодильник|Der Kühlschrank ist leer.|Холодильник порожній.
das|Sofa|Sofas|диван|Die Katze schläft auf dem Sofa.|Кішка спить на дивані.
die|Lampe|Lampen|лампа|Die Lampe steht neben dem Bett.|Лампа стоїть біля ліжка.
der|Schlüssel|Schlüssel|ключ|Ich finde meinen Schlüssel nicht.|Я не можу знайти свій ключ.
die|Treppe|Treppen|сходи|Die Treppe ist sehr steil.|Сходи дуже круті.
der|Garten|Gärten|сад|Wir sitzen abends im Garten.|Увечері ми сидимо в саду.
die|Miete|Mieten|орендна плата|Die Miete ist leider sehr hoch.|Орендна плата, на жаль, дуже висока.
der|Teller|Teller|тарілка|Der Teller ist kaputt.|Тарілка розбита.
die|Tasse|Tassen|чашка|Ich möchte eine Tasse Tee.|Я хочу чашку чаю.
das|Glas|Gläser|склянка, скло|Das Glas steht auf dem Tisch.|Склянка стоїть на столі.
der|Löffel|Löffel|ложка|Ich brauche einen Löffel für die Suppe.|Мені потрібна ложка для супу.
die|Gabel|Gabeln|виделка|Die Gabel liegt links.|Виделка лежить ліворуч.
das|Messer|Messer|ніж|Das Messer ist sehr scharf.|Ніж дуже гострий.
der|Müll|–|сміття|Kannst du den Müll rausbringen?|Можеш винести сміття?
`],
  ['city', 'Місто і транспорт', `
die|Stadt|Städte|місто|Die Stadt ist sehr alt.|Місто дуже старе.
das|Dorf|Dörfer|село|Das Dorf liegt in den Bergen.|Село розташоване в горах.
die|Straße|Straßen|вулиця|Die Straße ist heute gesperrt.|Вулиця сьогодні перекрита.
der|Platz|Plätze|площа, місце|Ist dieser Platz noch frei?|Це місце ще вільне?
der|Bahnhof|Bahnhöfe|вокзал|Wie komme ich zum Bahnhof?|Як мені дістатися до вокзалу?
der|Zug|Züge|поїзд|Der Zug hat zehn Minuten Verspätung.|Поїзд запізнюється на десять хвилин.
der|Bus|Busse|автобус|Der Bus fährt alle zehn Minuten.|Автобус їздить кожні десять хвилин.
die|Straßenbahn|Straßenbahnen|трамвай|Die Straßenbahn hält hier nicht.|Трамвай тут не зупиняється.
das|Auto|Autos|автомобіль|Mein Auto ist in der Werkstatt.|Моя машина в майстерні.
das|Fahrrad|Fahrräder|велосипед|Er fährt mit dem Fahrrad zur Arbeit.|Він їздить на роботу велосипедом.
das|Flugzeug|Flugzeuge|літак|Das Flugzeug landet in München.|Літак сідає в Мюнхені.
der|Flughafen|Flughäfen|аеропорт|Der Flughafen ist weit weg.|Аеропорт далеко.
die|Haltestelle|Haltestellen|зупинка|Die Haltestelle ist um die Ecke.|Зупинка за рогом.
die|Fahrkarte|Fahrkarten|квиток|Ich brauche eine Fahrkarte nach Köln.|Мені потрібен квиток до Кельна.
die|Brücke|Brücken|міст|Die Brücke geht über den Rhein.|Міст веде через Рейн.
die|Kirche|Kirchen|церква|Die Kirche ist sehr schön.|Церква дуже гарна.
das|Krankenhaus|Krankenhäuser|лікарня|Das Krankenhaus ist in der Nähe.|Лікарня поблизу.
die|Apotheke|Apotheken|аптека|Die Apotheke ist heute geschlossen.|Аптека сьогодні зачинена.
der|Supermarkt|Supermärkte|супермаркет|Der Supermarkt schließt um zwanzig Uhr.|Супермаркет зачиняється о двадцятій.
das|Restaurant|Restaurants|ресторан|Das Restaurant ist sehr teuer.|Ресторан дуже дорогий.
das|Rathaus|Rathäuser|ратуша|Das Rathaus steht am Marktplatz.|Ратуша стоїть на ринковій площі.
die|Ampel|Ampeln|світлофор|Die Ampel ist rot.|На світлофорі червоне.
der|Weg|Wege|шлях, дорога|Können Sie mir den Weg zeigen?|Можете показати мені дорогу?
der|Koffer|Koffer|валіза|Mein Koffer ist zu schwer.|Моя валіза заважка.
die|Reise|Reisen|подорож|Die Reise dauert drei Stunden.|Подорож триває три години.
`],
  ['time', 'Час і календар', `
der|Tag|Tage|день|Der Tag war lang.|День був довгий.
die|Woche|Wochen|тиждень|Nächste Woche habe ich Urlaub.|Наступного тижня в мене відпустка.
der|Monat|Monate|місяць|Der Monat hat dreißig Tage.|У місяці тридцять днів.
das|Jahr|Jahre|рік|Das Jahr hat zwölf Monate.|У році дванадцять місяців.
die|Stunde|Stunden|година (тривалість)|Ich warte schon eine Stunde.|Я чекаю вже годину.
die|Minute|Minuten|хвилина|Der Film beginnt in einer Minute.|Фільм починається за хвилину.
die|Uhr|Uhren|годинник; година (на годиннику)|Die Uhr an der Wand ist kaputt.|Годинник на стіні зламаний.
die|Zeit|Zeiten|час|Ich habe heute keine Zeit.|Я сьогодні не маю часу.
der|Morgen|Morgen|ранок|Der Morgen ist kalt.|Ранок холодний.
der|Mittag|Mittage|полудень|Wir essen am Mittag zusammen.|Опівдні ми їмо разом.
der|Abend|Abende|вечір|Der Abend war sehr schön.|Вечір був дуже гарний.
die|Nacht|Nächte|ніч|Die Nacht ist kurz.|Ніч коротка.
das|Wochenende|Wochenenden|вихідні|Was machst du am Wochenende?|Що ти робиш на вихідних?
der|Montag|Montage|понеділок|Am Montag beginnt der Kurs.|У понеділок починається курс.
der|Samstag|Samstage|субота|Am Samstag schlafe ich lange.|У суботу я довго сплю.
der|Sonntag|Sonntage|неділя|Am Sonntag sind die Geschäfte geschlossen.|У неділю магазини зачинені.
der|Frühling|Frühlinge|весна|Im Frühling blühen die Bäume.|Навесні цвітуть дерева.
der|Sommer|Sommer|літо|Im Sommer fahren wir ans Meer.|Улітку ми їдемо на море.
der|Herbst|Herbste|осінь|Im Herbst regnet es oft.|Восени часто йде дощ.
der|Winter|Winter|зима|Im Winter ist es kalt.|Узимку холодно.
der|Termin|Termine|запис, призначена зустріч|Ich habe einen Termin beim Arzt.|У мене запис до лікаря.
der|Urlaub|Urlaube|відпустка|Der Urlaub war viel zu kurz.|Відпустка була занадто короткою.
`],
  ['health', 'Тіло і здоров’я', `
der|Kopf|Köpfe|голова|Mein Kopf tut weh.|У мене болить голова.
das|Auge|Augen|око|Sie hat blaue Augen.|У неї блакитні очі.
das|Ohr|Ohren|вухо|Mein linkes Ohr tut weh.|У мене болить ліве вухо.
die|Nase|Nasen|ніс|Meine Nase läuft.|У мене тече з носа.
der|Mund|Münder|рот|Bitte öffnen Sie den Mund.|Відкрийте, будь ласка, рот.
der|Zahn|Zähne|зуб|Der Zahn tut sehr weh.|Зуб дуже болить.
der|Hals|Hälse|шия, горло|Mein Hals ist rot.|У мене червоне горло.
das|Haar|Haare|волосся, волосина|Ihre Haare sind lang.|У неї довге волосся.
der|Arm|Arme|рука (від плеча)|Mein Arm ist gebrochen.|У мене зламана рука.
die|Hand|Hände|рука, долоня|Gib mir bitte die Hand!|Дай мені, будь ласка, руку!
der|Finger|Finger|палець (руки)|Der Finger blutet noch.|Палець ще кровить.
das|Bein|Beine|нога|Das linke Bein ist müde.|Ліва нога втомилася.
der|Fuß|Füße|стопа|Ich gehe zu Fuß nach Hause.|Я йду додому пішки.
der|Rücken|Rücken|спина|Mein Rücken tut seit gestern weh.|У мене з учорашнього дня болить спина.
der|Bauch|Bäuche|живіт|Das Kind liegt auf dem Bauch.|Дитина лежить на животі.
das|Herz|Herzen|серце|Mein Herz schlägt schnell.|Моє серце б’ється швидко.
der|Arzt|Ärzte|лікар|Der Arzt kommt gleich.|Лікар зараз прийде.
die|Ärztin|Ärztinnen|лікарка|Die Ärztin ist sehr freundlich.|Лікарка дуже привітна.
das|Medikament|Medikamente|ліки|Das Medikament hilft sofort.|Ліки допомагають одразу.
die|Tablette|Tabletten|таблетка|Nehmen Sie eine Tablette pro Tag.|Приймайте одну таблетку на день.
das|Fieber|–|температура, гарячка|Das Kind hat hohes Fieber.|У дитини висока температура.
der|Schmerz|Schmerzen|біль|Der Schmerz ist weg.|Біль минув.
die|Krankheit|Krankheiten|хвороба|Die Krankheit ist nicht gefährlich.|Хвороба не небезпечна.
die|Gesundheit|–|здоров’я|Sport ist gut für die Gesundheit.|Спорт корисний для здоров’я.
`],
  ['work', 'Робота і навчання', `
die|Arbeit|Arbeiten|робота|Die Arbeit macht mir Spaß.|Робота приносить мені задоволення.
der|Beruf|Berufe|професія|Was sind Sie von Beruf?|Хто ви за професією?
das|Büro|Büros|офіс|Das Büro ist im dritten Stock.|Офіс на четвертому поверсі.
der|Chef|Chefs|начальник|Mein Chef ist heute nicht da.|Мого начальника сьогодні немає.
der|Kollege|Kollegen|колега (чоловік)|Mein Kollege hilft mir oft.|Мій колега часто мені допомагає.
die|Firma|Firmen|фірма|Die Firma sucht neue Mitarbeiter.|Фірма шукає нових працівників.
der|Computer|Computer|комп’ютер|Der Computer funktioniert nicht.|Комп’ютер не працює.
das|Handy|Handys|мобільний телефон|Mein Handy ist leer.|Мій телефон розрядився.
die|Schule|Schulen|школа|Die Schule beginnt um acht Uhr.|Школа починається о восьмій.
der|Lehrer|Lehrer|учитель|Der Lehrer erklärt die Regel.|Учитель пояснює правило.
die|Lehrerin|Lehrerinnen|учителька|Die Lehrerin spricht langsam.|Учителька говорить повільно.
der|Schüler|Schüler|учень|Der Schüler schreibt einen Test.|Учень пише тест.
die|Universität|Universitäten|університет|Die Universität ist sehr bekannt.|Університет дуже відомий.
der|Kurs|Kurse|курс|Der Kurs dauert drei Monate.|Курс триває три місяці.
die|Prüfung|Prüfungen|іспит|Die Prüfung war nicht schwer.|Іспит був неважкий.
die|Sprache|Sprachen|мова|Deutsch ist eine schöne Sprache.|Німецька — гарна мова.
das|Wort|Wörter|слово|Ich verstehe dieses Wort nicht.|Я не розумію цього слова.
der|Satz|Sätze|речення|Der Satz ist zu lang.|Речення занадто довге.
die|Frage|Fragen|питання|Ich habe eine Frage.|У мене є питання.
die|Antwort|Antworten|відповідь|Die Antwort ist richtig.|Відповідь правильна.
das|Buch|Bücher|книжка|Das Buch ist sehr spannend.|Книжка дуже захоплива.
der|Stift|Stifte|ручка, олівець|Hast du einen Stift für mich?|Маєш для мене ручку?
der|Fehler|Fehler|помилка|Der Fehler ist nicht schlimm.|Ця помилка не страшна.
das|Problem|Probleme|проблема|Das ist kein Problem.|Це не проблема.
die|Lösung|Lösungen|розв’язання, рішення|Wir finden bestimmt eine Lösung.|Ми точно знайдемо рішення.
`],
  ['shopping', 'Покупки і одяг', `
das|Geld|Gelder|гроші|Ich habe kein Geld dabei.|Я не маю з собою грошей.
der|Preis|Preise|ціна|Der Preis ist zu hoch.|Ціна зависока.
die|Rechnung|Rechnungen|рахунок|Die Rechnung, bitte!|Рахунок, будь ласка!
die|Kasse|Kassen|каса|Bitte zahlen Sie an der Kasse.|Платіть, будь ласка, на касі.
das|Geschäft|Geschäfte|магазин|Das Geschäft öffnet um neun Uhr.|Магазин відчиняється о дев’ятій.
der|Markt|Märkte|ринок|Der Markt ist jeden Samstag.|Ринок працює щосуботи.
das|Geschenk|Geschenke|подарунок|Das Geschenk ist für dich.|Подарунок для тебе.
die|Tasche|Taschen|сумка, кишеня|Die Tasche ist aus Leder.|Сумка зі шкіри.
das|Hemd|Hemden|сорочка|Das Hemd passt mir gut.|Сорочка мені пасує за розміром.
die|Hose|Hosen|штани|Die Hose ist zu eng.|Штани затісні.
das|Kleid|Kleider|сукня|Das Kleid steht dir gut.|Сукня тобі личить.
der|Rock|Röcke|спідниця|Der Rock ist zu kurz.|Спідниця закоротка.
der|Pullover|Pullover|светр|Der Pullover ist schön warm.|Светр приємно теплий.
die|Jacke|Jacken|куртка|Zieh bitte deine Jacke an!|Одягни, будь ласка, куртку!
der|Mantel|Mäntel|пальто|Der Mantel war sehr teuer.|Пальто було дуже дороге.
der|Schuh|Schuhe|черевик|Die Schuhe sind neu.|Черевики нові.
der|Hut|Hüte|капелюх|Der Hut gehört meinem Großvater.|Капелюх належить моєму дідусеві.
die|Mütze|Mützen|шапка|Im Winter trage ich eine Mütze.|Узимку я ношу шапку.
die|Brille|Brillen|окуляри|Ich brauche eine neue Brille.|Мені потрібні нові окуляри.
die|Größe|Größen|розмір|Welche Größe haben Sie?|Який у вас розмір?
die|Farbe|Farben|колір|Die Farbe gefällt mir nicht.|Цей колір мені не подобається.
der|Regenschirm|Regenschirme|парасолька|Nimm bitte einen Regenschirm mit!|Візьми, будь ласка, парасольку!
`],
  ['nature', 'Природа і погода', `
die|Sonne|Sonnen|сонце|Die Sonne scheint heute.|Сьогодні світить сонце.
der|Mond|Monde|місяць (на небі)|Der Mond ist heute voll.|Сьогодні повний місяць.
der|Himmel|Himmel|небо|Der Himmel ist blau.|Небо блакитне.
die|Wolke|Wolken|хмара|Keine Wolke ist am Himmel.|На небі ані хмаринки.
der|Regen|–|дощ|Der Regen hört bald auf.|Дощ скоро припиниться.
der|Schnee|–|сніг|Der Schnee liegt auf den Bergen.|Сніг лежить на горах.
der|Wind|Winde|вітер|Der Wind ist sehr stark.|Вітер дуже сильний.
das|Wetter|–|погода|Das Wetter ist heute schön.|Погода сьогодні гарна.
der|Baum|Bäume|дерево|Der Baum ist hundert Jahre alt.|Цьому дереву сто років.
die|Blume|Blumen|квітка|Die Blume braucht Wasser.|Квітці потрібна вода.
das|Gras|Gräser|трава|Das Gras ist noch nass.|Трава ще мокра.
der|Wald|Wälder|ліс|Der Wald ist dunkel und still.|Ліс темний і тихий.
der|Berg|Berge|гора|Der Berg ist sehr hoch.|Гора дуже висока.
der|Fluss|Flüsse|річка|Der Fluss ist hier sehr tief.|Річка тут дуже глибока.
der|See|Seen|озеро|Der See ist ganz ruhig.|Озеро зовсім спокійне.
das|Meer|Meere|море|Das Meer ist heute warm.|Море сьогодні тепле.
die|Insel|Inseln|острів|Die Insel ist sehr klein.|Острів дуже маленький.
der|Hund|Hunde|собака|Der Hund ist mein bester Freund.|Собака — мій найкращий друг.
die|Katze|Katzen|кішка|Die Katze trinkt Milch.|Кішка п’є молоко.
der|Vogel|Vögel|птах|Der Vogel singt im Baum.|Птах співає на дереві.
das|Pferd|Pferde|кінь|Das Pferd läuft sehr schnell.|Кінь біжить дуже швидко.
das|Tier|Tiere|тварина|Welches Tier magst du?|Яка тварина тобі подобається?
die|Luft|Lüfte|повітря|Die Luft ist hier sauber.|Повітря тут чисте.
das|Feuer|Feuer|вогонь|Das Feuer ist noch warm.|Вогонь ще теплий.
`],
  ['verbs', 'Дієслова', `
-|sein|ist, war, ist gewesen|бути|Ich bin heute sehr müde.|Я сьогодні дуже втомлений.
-|haben|hat, hatte, hat gehabt|мати|Wir haben zwei Kinder.|У нас двоє дітей.
-|werden|wird, wurde, ist geworden|ставати|Es wird langsam dunkel.|Поволі темнішає.
-|können|kann, konnte, hat gekonnt|могти, вміти|Ich kann gut schwimmen.|Я добре вмію плавати.
-|müssen|muss, musste, hat gemusst|мусити|Ich muss jetzt nach Hause gehen.|Мені вже треба йти додому.
-|wollen|will, wollte, hat gewollt|хотіти|Er will Arzt werden.|Він хоче стати лікарем.
-|gehen|geht, ging, ist gegangen|іти|Wir gehen heute ins Kino.|Ми сьогодні йдемо в кіно.
-|kommen|kommt, kam, ist gekommen|приходити, приїжджати|Woher kommen Sie?|Звідки ви?
-|fahren|fährt, fuhr, ist gefahren|їхати|Sie fährt morgen nach Wien.|Вона завтра їде до Відня.
-|machen|macht, machte, hat gemacht|робити|Was machst du gerade?|Що ти зараз робиш?
-|sprechen|spricht, sprach, hat gesprochen|говорити|Sprechen Sie Englisch?|Ви розмовляєте англійською?
-|sagen|sagt, sagte, hat gesagt|сказати|Was hat er gesagt?|Що він сказав?
-|fragen|fragt, fragte, hat gefragt|питати|Darf ich Sie etwas fragen?|Можна вас щось запитати?
-|sehen|sieht, sah, hat gesehen|бачити|Ich sehe dich nicht.|Я тебе не бачу.
-|hören|hört, hörte, hat gehört|чути, слухати|Sie hört gern Musik.|Вона любить слухати музику.
-|lesen|liest, las, hat gelesen|читати|Er liest jeden Abend ein Buch.|Він щовечора читає книжку.
-|schreiben|schreibt, schrieb, hat geschrieben|писати|Ich schreibe dir eine Nachricht.|Я напишу тобі повідомлення.
-|lernen|lernt, lernte, hat gelernt|вчити, вчитися|Ich lerne seit einem Jahr Deutsch.|Я вчу німецьку вже рік.
-|verstehen|versteht, verstand, hat verstanden|розуміти|Ich verstehe dich gut.|Я добре тебе розумію.
-|wissen|weiß, wusste, hat gewusst|знати|Ich weiß es leider nicht.|Я, на жаль, цього не знаю.
-|essen|isst, aß, hat gegessen|їсти|Was isst du gern?|Що ти любиш їсти?
-|trinken|trinkt, trank, hat getrunken|пити|Möchten Sie etwas trinken?|Бажаєте щось випити?
-|kaufen|kauft, kaufte, hat gekauft|купувати|Sie kauft ein neues Kleid.|Вона купує нову сукню.
-|geben|gibt, gab, hat gegeben|давати|Gibst du mir dein Buch?|Даси мені свою книжку?
-|nehmen|nimmt, nahm, hat genommen|брати|Ich nehme den Bus.|Я поїду автобусом.
-|finden|findet, fand, hat gefunden|знаходити; вважати|Ich finde den Film gut.|Мені подобається цей фільм.
-|helfen|hilft, half, hat geholfen|допомагати|Kannst du mir bitte helfen?|Можеш мені, будь ласка, допомогти?
-|arbeiten|arbeitet, arbeitete, hat gearbeitet|працювати|Er arbeitet in einem Krankenhaus.|Він працює в лікарні.
-|wohnen|wohnt, wohnte, hat gewohnt|жити, мешкати|Wo wohnen Sie?|Де ви живете?
-|schlafen|schläft, schlief, hat geschlafen|спати|Ich habe schlecht geschlafen.|Я погано спав.
-|aufstehen|steht auf, stand auf, ist aufgestanden|вставати|Ich stehe um sechs Uhr auf.|Я встаю о шостій.
-|anrufen|ruft an, rief an, hat angerufen|телефонувати|Ich rufe dich morgen an.|Я зателефоную тобі завтра.
`],
  ['adjectives', 'Прикметники', `
-|groß|größer, am größten|великий, високий|Berlin ist eine große Stadt.|Берлін — велике місто.
-|klein|kleiner, am kleinsten|маленький|Das Zimmer ist zu klein.|Кімната замала.
-|gut|besser, am besten|добрий, добре|Das ist eine gute Idee.|Це гарна ідея.
-|schlecht|schlechter, am schlechtesten|поганий, погано|Das Wetter ist heute schlecht.|Погода сьогодні погана.
-|neu|neuer, am neuesten|новий|Ich habe einen neuen Job.|У мене нова робота.
-|alt|älter, am ältesten|старий|Wie alt bist du?|Скільки тобі років?
-|jung|jünger, am jüngsten|молодий|Sie ist noch sehr jung.|Вона ще дуже молода.
-|schön|schöner, am schönsten|гарний|Du hast eine schöne Stimme.|У тебе гарний голос.
-|teuer|teurer, am teuersten|дорогий|Das Hotel ist mir zu teuer.|Цей готель для мене задорогий.
-|billig|billiger, am billigsten|дешевий|Diese Schuhe waren billig.|Ці черевики були дешеві.
-|schnell|schneller, am schnellsten|швидкий, швидко|Du sprichst zu schnell.|Ти говориш занадто швидко.
-|langsam|langsamer, am langsamsten|повільний, повільно|Bitte sprechen Sie langsam.|Говоріть, будь ласка, повільно.
-|warm|wärmer, am wärmsten|теплий|Das Wasser ist schön warm.|Вода приємно тепла.
-|kalt|kälter, am kältesten|холодний|Mir ist kalt.|Мені холодно.
-|einfach|einfacher, am einfachsten|простий, просто|Die Aufgabe ist ganz einfach.|Завдання зовсім просте.
-|schwer|schwerer, am schwersten|важкий, складний|Deutsch ist nicht so schwer.|Німецька не така вже й складна.
-|wichtig|wichtiger, am wichtigsten|важливий|Dieser Termin ist sehr wichtig.|Ця зустріч дуже важлива.
-|richtig|richtiger, am richtigsten|правильний|Das ist leider nicht richtig.|Це, на жаль, неправильно.
-|müde|müder, am müdesten|втомлений|Die Kinder sind schon müde.|Діти вже втомлені.
-|krank|kränker, am kränksten|хворий|Er ist seit Montag krank.|Він хворіє з понеділка.
-|gesund|gesünder, am gesündesten|здоровий|Obst ist sehr gesund.|Фрукти дуже корисні.
-|glücklich|glücklicher, am glücklichsten|щасливий|Wir sind sehr glücklich hier.|Ми тут дуже щасливі.
-|hungrig|hungriger, am hungrigsten|голодний|Ich bin schon sehr hungrig.|Я вже дуже голодний.
-|frei|freier, am freiesten|вільний|Sind Sie morgen frei?|Ви завтра вільні?
`],
  ['phrases', 'Корисні фрази', `
-|bitte||будь ласка|Einen Kaffee, bitte!|Каву, будь ласка!
-|danke||дякую|Danke für deine Hilfe!|Дякую за твою допомогу!
-|Entschuldigung!||Перепрошую!|Entschuldigung, wo ist die Toilette?|Перепрошую, де туалет?
-|Guten Morgen!||Доброго ранку!|Guten Morgen, Frau Müller!|Доброго ранку, пані Мюллер!
-|Auf Wiedersehen!||До побачення!|Auf Wiedersehen und bis morgen!|До побачення і до завтра!
-|Wie geht’s?||Як справи?|Wie geht es Ihnen heute?|Як ви сьогодні почуваєтеся?
-|Es tut mir leid.||Мені шкода.|Es tut mir wirklich leid.|Мені справді шкода.
-|Ich hätte gern …||Я б хотів / хотіла … (замовлення)|Ich hätte gern ein Glas Wasser.|Я б хотів склянку води.
-|Wie viel kostet das?||Скільки це коштує?|Wie viel kostet diese Jacke?|Скільки коштує ця куртка?
-|Ich verstehe nicht.||Я не розумію.|Ich verstehe diese Frage nicht.|Я не розумію цього питання.
-|Noch einmal, bitte.||Ще раз, будь ласка.|Können Sie das noch einmal sagen?|Можете сказати це ще раз?
-|Wie spät ist es?||Котра година?|Es ist halb acht.|Зараз пів на восьму.
-|Keine Ahnung.||Гадки не маю.|Ich habe leider keine Ahnung.|Я, на жаль, гадки не маю.
-|natürlich||звичайно|Natürlich kannst du mitkommen.|Звичайно, ти можеш піти з нами.
-|vielleicht||можливо|Vielleicht komme ich später.|Можливо, я прийду пізніше.
-|zusammen||разом|Wir lernen oft zusammen.|Ми часто вчимося разом.
`],
];

export const TOPICS = RAW.map(([id, title]) => ({ id, title }));

export const WORDS = RAW.flatMap(([topic, , text]) =>
  text.trim().split('\n').map((line) => {
    const [article, de, forms, uk, ex, exUk] = line.split('|');
    return { id: de, topic, article: article === '-' ? '' : article, de, forms, uk, ex, exUk };
  }),
);
