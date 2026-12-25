// Тексти для читання. Рядок — речення: «німецькою | українською», порожній рядок починає новий абзац.
// Кожне слово тексту мусить мати переклад у js/words.js або js/glossary.js (це перевіряє тест).

const article = (id, level, title, titleUk, body) => ({ id, level, title, titleUk, parts: [{ id, title, titleUk, body }] });

const book = (id, level, title, titleUk, chapters) => ({
  id, level, title, titleUk, isBook: true,
  parts: chapters.map(([partTitle, partTitleUk, body], i) => ({
    id: `${id}-${i + 1}`, title: partTitle, titleUk: partTitleUk, body,
  })),
});

const RAW = [
  article('mein-tag', 'A1', 'Mein Tag', 'Мій день', `
Ich heiße Lena und wohne in Graz. | Мене звати Лена, я живу в Граці.
Jeden Tag stehe ich um sechs Uhr auf. | Щодня я встаю о шостій.
Zuerst trinke ich einen Kaffee und esse ein Brötchen mit Käse. | Спочатку я п’ю каву і їм булочку з сиром.

Um sieben Uhr fahre ich mit dem Fahrrad zur Arbeit. | О сьомій я їду велосипедом на роботу.
Ich arbeite in einer kleinen Apotheke. | Я працюю в маленькій аптеці.
Meine Kollegen sind sehr nett, und wir lachen viel. | Мої колеги дуже приємні, і ми багато сміємося.

Am Mittag esse ich eine Suppe oder einen Salat. | Опівдні я їм суп або салат.
Um fünf Uhr gehe ich nach Hause. | О п’ятій я йду додому.
Am Abend koche ich, lese ein Buch und rufe meine Mutter an. | Увечері я готую, читаю книжку і телефоную мамі.
Um zehn Uhr bin ich müde und gehe ins Bett. | О десятій я втомлена і йду спати.
`),
  article('im-cafe', 'A1', 'Im Café', 'У кафе', `
Paul und Mia sitzen in einem kleinen Café. | Пауль і Міа сидять у маленькому кафе.
Draußen regnet es, aber hier ist es warm. | Надворі йде дощ, але тут тепло.

Der Kellner kommt und fragt: „Was möchten Sie trinken?“ | Офіціант підходить і питає: «Що бажаєте випити?»
Mia sagt: „Ich nehme einen Tee mit Zitrone, bitte.“ | Міа каже: «Мені чай з лимоном, будь ласка».
Paul möchte einen Kaffee und ein Stück Kuchen. | Пауль хоче каву і шматок пирога.

Der Kuchen ist frisch und schmeckt sehr gut. | Пиріг свіжий і дуже смачний.
Mia probiert auch ein bisschen. | Міа теж трохи куштує.
Dann bestellt sie auch ein Stück. | Потім вона теж замовляє шматок.

Nach einer Stunde sagt Paul: „Wir möchten bitte zahlen.“ | Через годину Пауль каже: «Ми хотіли б розрахуватися».
Der Kellner bringt die Rechnung. | Офіціант приносить рахунок.
Jetzt scheint wieder die Sonne, und die beiden gehen in den Park. | Тепер знову світить сонце, і вони вдвох ідуть до парку.
`),
  article('markt', 'A1', 'Auf dem Markt', 'На ринку', `
Heute ist Samstag. | Сьогодні субота.
Herr Bauer geht mit seiner Tochter auf den Markt. | Пан Бауер іде з донькою на ринок.
Dort gibt es Obst, Gemüse, Brot und Blumen. | Там є фрукти, овочі, хліб і квіти.

Die Verkäuferin sagt: „Guten Morgen! Was darf es sein?“ | Продавчиня каже: «Доброго ранку! Що бажаєте?»
„Ein Kilo Äpfel und sechs Tomaten, bitte“, sagt Herr Bauer. | «Кілограм яблук і шість помідорів, будь ласка», — каже пан Бауер.
„Wie viel kostet das?“ | «Скільки це коштує?»
„Das macht fünf Euro.“ | «З вас п’ять євро».

Die Tochter sieht die Blumen. | Донька бачить квіти.
„Papa, Mama hat heute Geburtstag!“, ruft sie laut. | «Тату, у мами сьогодні день народження!» — голосно вигукує вона.
Herr Bauer wird rot. | Пан Бауер червоніє.
Schnell kauft er den größten Blumenstrauß. | Він швидко купує найбільший букет.
`),
  article('kaffeehaus', 'A2', 'Das Wiener Kaffeehaus', 'Віденська кав’ярня', `
In Wien ist ein Kaffeehaus mehr als ein Restaurant. | У Відні кав’ярня — це більше, ніж ресторан.
Viele Menschen kommen allein und bleiben lange. | Багато людей приходять самі й залишаються надовго.
Sie lesen die Zeitung, arbeiten oder schauen einfach aus dem Fenster. | Вони читають газету, працюють або просто дивляться у вікно.

Man bestellt hier selten einfach „einen Kaffee“. | Тут рідко замовляють просто «каву».
Sehr beliebt ist die Melange. | Дуже популярний меланж.
Das ist Kaffee mit warmer Milch und Milchschaum. | Це кава з теплим молоком і молочною пінкою.
Zum Kaffee bekommt man fast immer ein kleines Glas Wasser. | До кави майже завжди дають маленьку склянку води.

Früher haben in den Kaffeehäusern viele Schriftsteller gearbeitet. | Раніше в кав’ярнях працювало багато письменників.
Dort war es warm, und zu Hause war es oft kalt. | Там було тепло, а вдома часто було холодно.
Heute sitzen dort Studenten, Touristen und alte Freunde. | Сьогодні там сидять студенти, туристи і старі друзі.
Niemand muss sich beeilen. | Нікому не треба поспішати.
`),
  article('wohnung', 'A2', 'Die neue Wohnung', 'Нова квартира', `
Olena und Taras haben drei Monate lang eine Wohnung gesucht. | Олена і Тарас три місяці шукали квартиру.
Die meisten Wohnungen waren zu teuer oder zu klein. | Більшість квартир були задорогі або замалі.
Gestern haben sie endlich einen Brief bekommen. | Учора вони нарешті отримали листа.
Die Wohnung in der Gartenstraße gehört jetzt ihnen! | Квартира на Ґартенштрасе тепер їхня!

Sie hat zwei Zimmer, eine helle Küche und einen Balkon. | У ній дві кімнати, світла кухня і балкон.
Leider gibt es keinen Aufzug, und die Wohnung ist im vierten Stock. | На жаль, ліфта немає, а квартира на п’ятому поверсі.
Beim Umzug helfen fünf Freunde. | З переїздом допомагають п’ятеро друзів.
Sie tragen Kisten, Stühle und ein sehr schweres Sofa. | Вони носять коробки, стільці й дуже важкий диван.

Am Abend sind alle müde und hungrig. | Увечері всі втомлені й голодні.
Es gibt noch keinen Tisch, also essen sie Pizza auf dem Boden. | Столу ще немає, тож вони їдять піцу на підлозі.
Da klingelt die Nachbarin. | Тут дзвонить у двері сусідка.
Sie bringt Brot und Salz und sagt: „Willkommen im Haus!“ | Вона приносить хліб і сіль та каже: «Ласкаво просимо в наш будинок!»
`),
  article('igel', 'A2', 'Der Igel im Garten', 'Їжак у саду', `
Der Igel ist ein kleines Tier mit vielen Stacheln. | Їжак — маленька тварина з багатьма голками.
Am Tag schläft er, und in der Nacht sucht er Futter. | Удень він спить, а вночі шукає їжу.
Er frisst gern Käfer und Würmer. | Він любить їсти жуків і червів.

Im Herbst muss der Igel viel fressen. | Восени їжак мусить багато їсти.
Dann baut er ein Nest aus Blättern und schläft bis zum Frühling. | Потім він будує гніздо з листя і спить до весни.
Sein Herz schlägt im Winter nur sehr langsam. | Узимку його серце б’ється дуже повільно.

Möchten Sie dem Igel helfen? | Хочете допомогти їжакові?
Dann lassen Sie im Garten ein paar Blätter liegen. | Тоді залиште в саду трохи листя.
Stellen Sie auch eine Schale mit Wasser in den Garten. | Поставте також у саду миску з водою.
Aber geben Sie ihm nie Milch, denn Milch macht Igel krank. | Але ніколи не давайте йому молока, бо від молока їжаки хворіють.
`),
  book('katze', 'A1', 'Die Katze von nebenan', 'Сусідська кішка', [
    ['Der Besuch', 'Гостя', `
Herr Winter ist siebzig Jahre alt und wohnt allein. | Панові Вінтеру сімдесят років, і він живе сам.
Seine Kinder leben in einer anderen Stadt. | Його діти живуть в іншому місті.
Jeden Morgen trinkt er Tee und liest die Zeitung. | Щоранку він п’є чай і читає газету.
Es ist sehr still in der Küche. | На кухні дуже тихо.

Eines Tages sitzt eine Katze vor dem Fenster. | Одного дня перед вікном сидить кішка.
Sie ist grau und hat grüne Augen. | Вона сіра і має зелені очі.
Herr Winter öffnet das Fenster. | Пан Вінтер відчиняє вікно.
„Guten Morgen“, sagt er. | «Доброго ранку», — каже він.
Die Katze springt in die Küche und legt sich auf seine Zeitung. | Кішка стрибає на кухню і лягає на його газету.
`],
    ['Jeden Tag um acht', 'Щодня о восьмій', `
Jetzt kommt die Katze jeden Tag um acht Uhr. | Тепер кішка приходить щодня о восьмій.
Herr Winter nennt sie Mimi. | Пан Вінтер називає її Мімі.
Er kauft Fisch für sie und spricht mit ihr. | Він купує для неї рибу і розмовляє з нею.
Mimi hört immer gut zu. | Мімі завжди уважно слухає.

Aber am Montag kommt sie nicht. | Але в понеділок вона не приходить.
Am Dienstag kommt sie auch nicht. | У вівторок вона теж не приходить.
Herr Winter macht sich Sorgen. | Пан Вінтер хвилюється.
Er zieht seinen Mantel an und sucht sie auf der Straße. | Він одягає пальто і шукає її на вулиці.
Es regnet, und er findet sie nicht. | Іде дощ, і він її не знаходить.
`],
    ['Die Nachbarin', 'Сусідка', `
Am Mittwoch klingelt es an der Tür. | У середу дзвонять у двері.
Eine Frau steht im Regen. | Під дощем стоїть жінка.
„Ich bin Frau Sommer von nebenan“, sagt sie. | «Я пані Зоммер, ваша сусідка», — каже вона.
„Kennen Sie meine Katze? Sie ist grau und geht immer zu Ihnen.“ | «Ви знаєте мою кішку? Вона сіра і завжди ходить до вас».

„Ja! Wo ist sie? Ist sie krank?“, fragt Herr Winter. | «Так! Де вона? Вона хвора?» — питає пан Вінтер.
Frau Sommer lacht. | Пані Зоммер сміється.
„Nein, sie hat vier Babys bekommen!“ | «Ні, у неї народилося четверо малят!»

Herr Winter ist sehr glücklich. | Пан Вінтер дуже щасливий.
Er nimmt den Fisch aus dem Kühlschrank und geht mit Frau Sommer nach nebenan. | Він бере рибу з холодильника і йде з пані Зоммер до сусіднього будинку.
Seit diesem Tag trinkt er seinen Tee nicht mehr allein. | Від того дня він більше не п’є чай на самоті.
`],
  ]),
  book('koffer', 'A2', 'Der rote Koffer', 'Червона валіза', [
    ['Im Zug', 'У поїзді', `
Jonas fährt mit dem Zug von Hamburg nach München. | Йонас їде поїздом із Гамбурга до Мюнхена.
Er hat dort morgen eine wichtige Prüfung. | Завтра в нього там важливий іспит.
Sein roter Koffer steht neben der Tür. | Його червона валіза стоїть біля дверей.

Die Reise ist lang, und Jonas schläft ein. | Подорож довга, і Йонас засинає.
Als er wieder aufwacht, steht der Zug schon in München. | Коли він прокидається, поїзд уже стоїть у Мюнхені.
Schnell nimmt er den roten Koffer und läuft auf den Bahnsteig. | Він швидко бере червону валізу і біжить на перон.
Der Koffer ist plötzlich sehr leicht. | Валіза раптом дуже легка.
Aber Jonas hat keine Zeit und denkt nicht darüber nach. | Але Йонас не має часу і не замислюється про це.
`],
    ['Der falsche Koffer', 'Чужа валіза', `
Im Hotel öffnet Jonas den Koffer. | У готелі Йонас відкриває валізу.
Seine Bücher sind nicht da. | Його книжок немає.
Seine Hemden sind auch nicht da. | Сорочок теж немає.
Er findet nur ein altes Foto, einen Schlüssel und eine kleine Geige. | Він знаходить лише стару фотографію, ключ і маленьку скрипку.

„Das ist nicht mein Koffer!“, ruft er. | «Це не моя валіза!» — вигукує він.
Auf dem Foto steht ein Mädchen vor einem Haus mit blauer Tür. | На фотографії дівчинка стоїть перед будинком із синіми дверима.
Auf der Rückseite liest er einen Namen und eine Adresse: Rosa Klein, Lindenstraße 7. | На звороті він читає ім’я та адресу: Роза Кляйн, Лінденштрасе, 7.
Jonas nimmt seine Jacke und fährt sofort los. | Йонас бере куртку і одразу вирушає.
`],
    ['Das Haus mit der blauen Tür', 'Будинок із синіми дверима', `
Die Lindenstraße ist klein und dunkel. | Лінденштрасе маленька й темна.
Vor dem Haus Nummer sieben bleibt Jonas stehen. | Перед будинком номер сім Йонас зупиняється.
Die Farbe ist alt, aber die Tür ist immer noch blau. | Фарба стара, але двері досі сині.

Er klingelt, und eine alte Frau öffnet. | Він дзвонить, і відчиняє літня жінка.
Sie sieht den Koffer und beginnt zu weinen. | Вона бачить валізу і починає плакати.
„Meine Geige!“, sagt sie leise. | «Моя скрипка!» — тихо каже вона.
„Mein Vater hat sie mir geschenkt, als ich acht Jahre alt war.“ | «Мені її подарував батько, коли мені було вісім років».
„Ich habe gedacht, ich sehe sie nie wieder.“ | «Я думала, що більше ніколи її не побачу».
`],
    ['Die Prüfung', 'Іспит', `
Im Flur steht noch ein roter Koffer. | У коридорі стоїть ще одна червона валіза.
Es ist der Koffer von Jonas! | Це валіза Йонаса!
Frau Klein kocht Tee, und Jonas erzählt von seiner Prüfung. | Пані Кляйн заварює чай, а Йонас розповідає про свій іспит.
„Was studieren Sie denn?“, fragt sie. | «А що ви вивчаєте?» — питає вона.
„Musik“, antwortet Jonas. | «Музику», — відповідає Йонас.

Am nächsten Tag spielt Jonas so gut wie noch nie. | Наступного дня Йонас грає так добре, як ніколи раніше.
In der letzten Reihe sitzt eine alte Frau und lächelt. | В останньому ряду сидить літня жінка й усміхається.
Nach der Prüfung gibt sie ihm die kleine Geige. | Після іспиту вона дає йому маленьку скрипку.
„Für Ihre ersten Schüler“, sagt sie. | «Для ваших перших учнів», — каже вона.
`],
  ]),
];

const parseBody = (body) => body.trim().split('\n\n').map((paragraph) =>
  paragraph.split('\n').map((line) => {
    const [de, uk] = line.split(' | ');
    return { de, uk };
  }));

export const TEXTS = RAW.map((text) => ({
  ...text,
  parts: text.parts.map((part) => ({ ...part, paragraphs: parseBody(part.body) })),
}));

/** Готує вставлений текст: прибирає м’які переноси та зайві пробіли, рядок стає абзацом. */
export function cleanText(raw) {
  return raw.normalize('NFC').replace(/[\u00AD\u200B\uFEFF]/g, '')
    .split(/\r?\n/).map((line) => line.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');
}

/** Абзаци й речення власного тексту в тому самому вигляді, що й у вбудованих, але без перекладу. */
export function ownParagraphs(body) {
  const segmenter = 'Segmenter' in Intl ? new Intl.Segmenter('de', { granularity: 'sentence' }) : null;
  return body.split('\n').map((line) => {
    const sentences = segmenter ? [...segmenter.segment(line)].map((s) => s.segment) : line.split(/(?<=[.!?]) /);
    return sentences.map((s) => ({ de: s.trim(), uk: '' })).filter((s) => s.de);
  });
}

/** Ділить речення на слова та розділові знаки: [{ text, isWord }]. */
export function tokenize(sentence) {
  return sentence.split(/(\p{L}+)/u).filter(Boolean)
    .map((text) => ({ text, isWord: /^\p{L}/u.test(text) }));
}
