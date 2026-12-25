import { WORDS } from './words.js';

// Слова з текстів для читання. Після двокрапки — форми, у яких слово трапляється в тексті.
//   =слово: форми                              слово вже є у words.js
//   артикль|слово|множина|переклад: форми      іменник, якого там немає
//   -|слово|форми дієслова|переклад: форми     інше слово
//   !|ім’я|пояснення: форми                    власна назва, її не зберігають у словник

const RAW = `
=Tag: Tages
=sein: bin, ist, sind, war, waren
=haben: habe, hat
=werden: wird
=müssen: muss
=gehen: gehe, geht
=kommen: kommt
=fahren: fahre, fährt
=machen: macht
=sprechen: spricht
=sagen: sagt
=fragen: fragt
=sehen: sehe, sieht
=hören: hört
=lesen: lese, liest
=essen: esse
=trinken: trinke, trinkt
=kaufen: kauft
=geben: gib, gibt
=nehmen: nehme, nimmt
=finden: findet
=helfen: hilft
=arbeiten: arbeite, gearbeitet
=wohnen: wohne, wohnt
=schlafen: schläft
=aufstehen: aufgestanden
=anrufen: angerufen
=groß: größten
=klein: kleine, kleinen, kleines
=gut: Guten
=alt: alte, altes
=schwer: schweres
=warm: warmer
=wichtig: wichtige
=neu: neue

die|Adresse|Adressen|адреса: Adresse
der|Aufzug|Aufzüge|ліфт: Aufzug
der|Bahnsteig|Bahnsteige|перон: Bahnsteig
der|Balkon|Balkons|балкон: Balkon
der|Besuch|Besuche|візит, гості: Besuch
das|Blatt|Blätter|листок, аркуш: Blätter, Blättern
der|Blumenstrauß|Blumensträuße|букет квітів: Blumenstrauß
der|Boden|Böden|підлога, земля: Boden
der|Brief|Briefe|лист: Brief
das|Café|Cafés|кафе: Café
der|Dienstag|Dienstage|вівторок: Dienstag
der|Euro|Euros|євро: Euro
der|Flur|Flure|коридор: Flur
das|Foto|Fotos|фотографія: Foto
das|Futter|–|корм, їжа для тварин: Futter
die|Geige|Geigen|скрипка: Geige
das|Gemüse|–|овочі: Gemüse
der|Herr|Herren|пан: Herr
das|Hotel|Hotels|готель: Hotel
der|Igel|Igel|їжак: Igel
der|Käfer|Käfer|жук: Käfer
das|Kaffeehaus|Kaffeehäuser|кав’ярня: Kaffeehaus, Kaffeehäusern
der|Kellner|Kellner|офіціант: Kellner
das|Kilo|Kilos|кілограм: Kilo
die|Kiste|Kisten|коробка, ящик: Kisten
die|Mama|Mamas|мама: Mama
die|Melange|Melangen|меланж, кава з молоком і пінкою: Melange
der|Mensch|Menschen|людина: Menschen
der|Milchschaum|–|молочна пінка: Milchschaum
der|Mittwoch|Mittwoche|середа: Mittwoch
die|Musik|–|музика: Musik
die|Nachbarin|Nachbarinnen|сусідка: Nachbarin
das|Nest|Nester|гніздо: Nest
die|Nummer|Nummern|номер: Nummer
das|Obst|–|фрукти: Obst
der|Papa|Papas|тато: Papa
der|Park|Parks|парк: Park
die|Pizza|Pizzas|піца: Pizza
die|Reihe|Reihen|ряд, черга: Reihe
die|Rückseite|Rückseiten|зворотний бік: Rückseite
die|Schale|Schalen|миска: Schale
der|Schriftsteller|Schriftsteller|письменник: Schriftsteller
die|Sorge|Sorgen|турбота, хвилювання: Sorgen
der|Stachel|Stacheln|голка, колючка: Stacheln
der|Stock|Stockwerke|поверх (erster Stock — другий поверх): Stock
das|Stück|Stücke|шматок: Stück
der|Student|Studenten|студент: Studenten
der|Tourist|Touristen|турист: Touristen
der|Umzug|Umzüge|переїзд: Umzug
die|Verkäuferin|Verkäuferinnen|продавчиня: Verkäuferin
der|Wurm|Würmer|черв’як: Würmer
die|Zeitung|Zeitungen|газета: Zeitung
die|Zitrone|Zitronen|лимон: Zitrone

-|antworten|antwortet, antwortete, hat geantwortet|відповідати: antwortet
-|aufwachen|wacht auf, wachte auf, ist aufgewacht|прокидатися: aufwacht
-|bauen|baut, baute, hat gebaut|будувати: baut
-|sich beeilen|beeilt sich, beeilte sich, hat sich beeilt|поспішати: beeilen
-|beginnen|beginnt, begann, hat begonnen|починати(ся): beginnt
-|bekommen|bekommt, bekam, hat bekommen|отримувати: bekommt, bekommen
-|bestellen|bestellt, bestellte, hat bestellt|замовляти: bestellt
-|bleiben|bleibt, blieb, ist geblieben|залишатися: bleibt, bleiben
-|bringen|bringt, brachte, hat gebracht|приносити: bringt
-|denken|denkt, dachte, hat gedacht|думати: denkt, gedacht
-|dürfen|darf, durfte, hat gedurft|могти, мати дозвіл: darf
-|erzählen|erzählt, erzählte, hat erzählt|розповідати: erzählt
-|fressen|frisst, fraß, hat gefressen|їсти (про тварин): frisst, fressen
-|gehören|gehört, gehörte, hat gehört|належати: gehört
-|heißen|heißt, hieß, hat geheißen|називатися, зватися: heiße
-|kennen|kennt, kannte, hat gekannt|знати, бути знайомим: kennen
-|klingeln|klingelt, klingelte, hat geklingelt|дзвонити (у двері): klingelt
-|kochen|kocht, kochte, hat gekocht|готувати їжу, варити: koche, kocht
-|kosten|kostet, kostete, hat gekostet|коштувати: kostet
-|lächeln|lächelt, lächelte, hat gelächelt|усміхатися: lächelt
-|lachen|lacht, lachte, hat gelacht|сміятися: lacht, lachen
-|lassen|lässt, ließ, hat gelassen|залишати, дозволяти: lassen
-|laufen|läuft, lief, ist gelaufen|бігти, іти: läuft
-|leben|lebt, lebte, hat gelebt|жити: leben
-|legen|legt, legte, hat gelegt|класти (sich legen — лягати): legt
-|liegen|liegt, lag, hat gelegen|лежати: liegen
-|mögen|mag, mochte, hat gemocht|любити, подобатися (möchte — хотів би): möchte, möchten
-|nennen|nennt, nannte, hat genannt|називати: nennt
-|öffnen|öffnet, öffnete, hat geöffnet|відчиняти: öffnet
-|probieren|probiert, probierte, hat probiert|куштувати, пробувати: probiert
-|regnen|regnet, regnete, hat geregnet|іти (про дощ): regnet
-|rufen|ruft, rief, hat gerufen|кликати, вигукувати (rufe … an — телефоную): rufe, ruft
-|schauen|schaut, schaute, hat geschaut|дивитися: schauen
-|scheinen|scheint, schien, hat geschienen|світити; здаватися: scheint
-|schenken|schenkt, schenkte, hat geschenkt|дарувати: geschenkt
-|schlagen|schlägt, schlug, hat geschlagen|бити, битися: schlägt
-|schmecken|schmeckt, schmeckte, hat geschmeckt|смакувати: schmeckt
-|sitzen|sitzt, saß, hat gesessen|сидіти: sitzt, sitzen
-|spielen|spielt, spielte, hat gespielt|грати: spielt
-|springen|springt, sprang, ist gesprungen|стрибати: springt
-|stehen|steht, stand, hat gestanden|стояти (stehe … auf — встаю): stehe, steht, stehen
-|stellen|stellt, stellte, hat gestellt|ставити: stellen
-|studieren|studiert, studierte, hat studiert|навчатися в університеті: studieren
-|suchen|sucht, suchte, hat gesucht|шукати: sucht, gesucht
-|tragen|trägt, trug, hat getragen|носити: tragen
-|weinen|weint, weinte, hat geweint|плакати: weinen
-|zahlen|zahlt, zahlte, hat gezahlt|платити: zahlen
-|ziehen|zieht, zog, hat gezogen|тягти (zieht … an — одягає): zieht

-|allein||сам, на самоті: allein
-|andere||інший: anderen
-|beliebt|beliebter, am beliebtesten|популярний: beliebt
-|blau||синій, блакитний: blau, blauer, blauen
-|dunkel|dunkler, am dunkelsten|темний: dunkel
-|falsch||неправильний, не той: falsche
-|frisch|frischer, am frischesten|свіжий: frisch
-|grau||сірий: grau
-|grün||зелений: grüne
-|hell|heller, am hellsten|світлий: helle
-|lang|länger, am längsten|довгий (drei Monate lang — упродовж трьох місяців): lang, lange
-|laut|lauter, am lautesten|гучний, голосно: laut
-|leicht|leichter, am leichtesten|легкий: leicht
-|leise|leiser, am leisesten|тихий, тихо: leise
-|letzte||останній: letzten
-|nächste||наступний: nächsten
-|nett|netter, am nettesten|приємний, люб’язний: nett
-|rot||червоний: rot, rote, roten, roter
-|selten|seltener, am seltensten|рідкісний, рідко: selten
-|still|stiller, am stillsten|тихий: still
-|Wiener||віденський: Wiener

-|aber||але: aber
-|als||ніж; коли (про минуле): als
-|also||отже, тож: also
-|auch||також, теж: auch
-|da||тут; тоді (da sein — бути на місці): da
-|dann||потім, тоді: dann
-|darüber||про це: darüber
-|denn||бо; у питанні — «ж»: denn
-|dort||там: dort
-|draußen||надворі: draußen
-|endlich||нарешті: endlich
-|fast||майже: fast
-|früher||раніше: früher
-|gern||охоче, із задоволенням: gern
-|gestern||учора: gestern
-|heute||сьогодні: heute
-|hier||тут: hier
-|immer||завжди (immer noch — досі): immer
-|ja||так: ja
-|jetzt||тепер, зараз: jetzt
-|leider||на жаль: leider
-|los||геть, у дорогу (losfahren — вирушати): los
-|mehr||більше (nicht mehr — більше не): mehr
-|morgen||завтра: morgen
-|nebenan||поруч, по сусідству: nebenan
-|nein||ні: nein
-|nicht||не: nicht
-|nie||ніколи: nie
-|noch||ще: noch
-|nur||лише, тільки: nur
-|oder||або: oder
-|oft||часто: oft
-|plötzlich||раптом: plötzlich
-|schon||вже: schon
-|sehr||дуже: sehr
-|so||так: so
-|sofort||одразу: sofort
-|und||і, та: und
-|viel||багато: viel, viele, vielen
-|wieder||знову: wieder
-|willkommen||ласкаво просимо: willkommen
-|zuerst||спочатку: zuerst
-|zu Hause||удома (nach Hause — додому): Hause
-|ein bisschen||трохи: bisschen
-|ein paar||кілька, трохи: paar
-|die beiden||обоє, двоє: beiden
-|die meisten||більшість: meisten
-|erste||перший: ersten

-|was||що: was
-|wie||як: wie
-|wo||де: wo
-|alle||усі: alle
-|jeder||кожен (jeden Tag — щодня): jeden
-|dieser||цей: diesem
-|kein||жоден, не: keine, keinen
-|man||безособове «хтось, люди»: man
-|niemand||ніхто: niemand
-|ich||я: ich
-|mir||мені: mir
-|er||він: er
-|ihm||йому: ihm
-|ihr||їй; їхній, її: ihr
-|ihnen||їм: ihnen
-|Ihnen||Вам: Ihnen
-|es||воно (es regnet — іде дощ): es
-|wir||ми: wir
-|sie||вона; вони; її, їх: sie
-|Sie||Ви (на початку речення також «вона», «вони»): Sie
-|sich||себе, -ся: sich
-|mein||мій: mein, meine
-|sein / seine||його (чий?): seine, seinen, seiner, Sein, Seine
-|Ihr||Ваш: Ihre
-|der, die, das||означений артикль (також «той, цей»): der, die, das, den, dem
-|ein, eine||неозначений артикль (один, якийсь): ein, eine, einen, einem, einer, eines

-|zwei||два: zwei
-|drei||три: drei
-|vier||чотири: vier
-|vierte||четвертий: vierten
-|fünf||п’ять: fünf
-|sechs||шість: sechs
-|sieben||сім: sieben
-|acht||вісім: acht
-|zehn||десять: zehn
-|siebzig||сімдесят: siebzig

-|am||прийменник an + dem: у, біля: am
-|an||на, біля, до: an
-|auf||на: auf
-|aus||з, із: aus
-|bei||при, біля, під час (beim = bei dem): beim
-|bis||до: bis
-|für||для: für
-|im||прийменник in + dem: у, в: im
-|in||у, в: in
-|ins||прийменник in + das: у, до: ins
-|mit||з (кимось, чимось): mit
-|nach||після; до (міста, країни): nach
-|neben||поруч із: neben
-|seit||з, від (про час): seit
-|um||о (котрій годині); навколо: um
-|von||від, з: von
-|vor||перед: vor
-|zu||до; занадто: zu
-|zum||прийменник zu + dem: до: zum
-|zur||прийменник zu + der: до: zur

!|Bauer|прізвище (також «селянин»): Bauer
!|Gartenstraße|назва вулиці, «Садова»: Gartenstraße
!|Graz|Грац, місто в Австрії: Graz
!|Hamburg|Гамбург: Hamburg
!|Jonas|ім’я: Jonas
!|Klein|прізвище: Klein
!|Lena|ім’я: Lena
!|Lindenstraße|назва вулиці, «Липова»: Lindenstraße
!|Mia|ім’я: Mia
!|Mimi|ім’я: Mimi
!|München|Мюнхен: München
!|Olena|ім’я: Olena
!|Paul|ім’я: Paul
!|Rosa|ім’я: Rosa
!|Taras|ім’я: Taras
!|Wien|Відень: Wien
`;

function build() {
  const index = new Map();
  for (const word of WORDS) {
    index.set(word.de, word);
    if (word.article && !index.has(word.forms)) index.set(word.forms, word);
  }
  const known = new Map(WORDS.map((w) => [w.de, w]));
  for (const line of RAW.split('\n').filter(Boolean)) {
    const split = line.lastIndexOf(': ');
    const head = line.slice(0, split);
    const surfaces = line.slice(split + 2).split(', ');
    let entry;
    if (head.startsWith('=')) {
      entry = known.get(head.slice(1));
      if (!entry) throw new Error(`Немає у words.js: ${head}`);
    } else if (head.startsWith('!')) {
      const [, de, uk] = head.split('|');
      entry = { article: '', de, forms: '', uk, isName: true };
    } else {
      const [article, de, forms, uk] = head.split('|');
      entry = { article: article === '-' ? '' : article, de, forms, uk };
    }
    for (const surface of surfaces) index.set(surface, entry);
  }
  return index;
}

const INDEX = build();

/** Словникова стаття для форми з тексту: «fährt» → fahren. */
export function lookup(surface) {
  return INDEX.get(surface) ?? INDEX.get(surface.toLowerCase());
}
