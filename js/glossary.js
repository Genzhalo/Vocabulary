import { WORDS } from './words.js';

// Додаткові слова для читання. Після двокрапки — форми, у яких слово трапляється в тексті;
// без двокрапки достатньо самого слова. Звичайні закінчення додає generatedForms().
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

=sein: bist, seid, gewesen, wäre, wären, waren
=haben: hast, habt, hätte, hätten, hattest
=werden: wirst, werdet, worden, geworden, würde, würden, wurden
=können: kannst, könnt, könnte, könnten, konnten
=müssen: musst, müsst, müsste, müssten, mussten
=wollen: willst, wollten
=wissen: Wissen, weißt, wisst, wussten
=nehmen: nimmst
=lesen: liest
=essen: isst
=sehen: siehst
=geben: gibst
=gut: besser, bessere, besseren, beste, besten
=groß: größer, größere, größeren, größte
=alt: älter, ältere, älteren
=Mann: Mannes
=Haus: Hauses
=Jahr: Jahres

-|sollen|soll, sollte, hat gesollt|мати, бути повинним: soll, sollst, sollen, sollte, sollten
-|dürfen|darf, durfte, hat gedurft|могти, мати дозвіл: dürfen, darfst, durfte, durften, dürfte
-|mögen|mag, mochte, hat gemocht|любити, подобатися (möchte — хотів би): mögen, mag, magst, möchtest, mochte
-|bringen|bringt, brachte, hat gebracht|приносити: brachte, brachten
-|denken|denkt, dachte, hat gedacht|думати: dachte, dachten
-|kennen|kennt, kannte, hat gekannt|знати, бути знайомим: kannte, kannten
-|glauben|glaubt, glaubte, hat geglaubt|вірити, вважати
-|halten|hält, hielt, hat gehalten|тримати; зупинятися
-|zeigen|zeigt, zeigte, hat gezeigt|показувати
-|führen|führt, führte, hat geführt|вести
-|lösen|löst, löste, hat gelöst|розв’язувати, вирішувати
-|reisen|reist, reiste, ist gereist|подорожувати
-|treffen|trifft, traf, hat getroffen|зустрічати
-|brauchen|braucht, brauchte, hat gebraucht|потребувати
-|warten|wartet, wartete, hat gewartet|чекати
-|folgen|folgt, folgte, ist gefolgt|іти слідом, слідувати
-|entstehen|entsteht, entstand, ist entstanden|виникати
-|verlieren|verliert, verlor, hat verloren|губити, втрачати
-|gewinnen|gewinnt, gewann, hat gewonnen|вигравати, здобувати
-|erklären|erklärt, erklärte, hat erklärt|пояснювати
-|versuchen|versucht, versuchte, hat versucht|намагатися, пробувати
-|verkaufen|verkauft, verkaufte, hat verkauft|продавати
-|vergessen|vergisst, vergaß, hat vergessen|забувати
-|erreichen|erreicht, erreichte, hat erreicht|досягати
-|schließen|schließt, schloss, hat geschlossen|зачиняти
-|fallen|fällt, fiel, ist gefallen|падати
-|sterben|stirbt, starb, ist gestorben|помирати
-|fliegen|fliegt, flog, ist geflogen|літати
-|schwimmen|schwimmt, schwamm, ist geschwommen|плавати
-|singen|singt, sang, hat gesungen|співати
-|tanzen|tanzt, tanzte, hat getanzt|танцювати
-|backen|backt, backte, hat gebacken|пекти
-|bezahlen|bezahlt, bezahlte, hat bezahlt|платити, оплачувати
-|besuchen|besucht, besuchte, hat besucht|відвідувати
-|benutzen|benutzt, benutzte, hat benutzt|користуватися
-|erhalten|erhält, erhielt, hat erhalten|отримувати
-|steigen|steigt, stieg, ist gestiegen|підніматися, зростати
-|planen|plant, plante, hat geplant|планувати
-|berichten|berichtet, berichtete, hat berichtet|повідомляти
-|hoffen|hofft, hoffte, hat gehofft|сподіватися
-|lieben|liebt, liebte, hat geliebt|кохати, любити
-|passieren|passiert, passierte, ist passiert|траплятися
-|bedeuten|bedeutet, bedeutete, hat bedeutet|означати

das|Land|Länder|країна, земля
die|Welt|Welten|світ
das|Leben|Leben|життя
das|Beispiel|Beispiele|приклад (zum Beispiel — наприклад)
der|Teil|Teile|частина
die|Seite|Seiten|сторінка, бік
das|Ende|Enden|кінець
der|Anfang|Anfänge|початок
der|Grund|Gründe|причина
die|Regierung|Regierungen|уряд
der|Staat|Staaten|держава
das|Gesetz|Gesetze|закон
die|Polizei|–|поліція
der|Präsident|Präsidenten|президент
die|Politik|–|політика
der|Krieg|Kriege|війна
der|Frieden|–|мир
die|Wirtschaft|–|економіка
der|Bürger|Bürger|громадянин
die|Million|Millionen|мільйон
das|Prozent|Prozente|відсоток
die|Zahl|Zahlen|число
die|Leute|nur Plural|люди
der|Ort|Orte|місце
die|Geschichte|Geschichten|історія
das|Spiel|Spiele|гра
die|Mannschaft|Mannschaften|команда
der|Film|Filme|фільм
das|Bild|Bilder|картина, зображення
das|Licht|Lichter|світло
die|Hilfe|Hilfen|допомога
die|Idee|Ideen|ідея
die|Möglichkeit|Möglichkeiten|можливість
das|Ziel|Ziele|мета, ціль
der|Mitarbeiter|Mitarbeiter|працівник
der|Kunde|Kunden|клієнт
das|Essen|Essen|їжа
der|Gast|Gäste|гість
die|Küste|Küsten|узбережжя
der|Januar|Januare|січень
der|Februar|Februare|лютий
der|März|Märze|березень
der|April|Aprile|квітень
der|Mai|Maie|травень
der|Juni|Junis|червень
der|Juli|Julis|липень
der|August|Auguste|серпень
der|September|September|вересень
der|Oktober|Oktober|жовтень
der|November|November|листопад
der|Dezember|Dezember|грудень
der|Donnerstag|Donnerstage|четвер
der|Freitag|Freitage|п’ятниця

-|stark|stärker, am stärksten|сильний
-|schwach|schwächer, am schwächsten|слабкий
-|hoch|höher, am höchsten|високий: hoch, hohe, hohen, hoher, hohes, höher, höchste, höchsten
-|kurz|kürzer, am kürzesten|короткий
-|spät|später, am spätesten|пізній, пізно
-|früh|früher, am frühesten|ранній, рано
-|weiß||білий; (я, він) знаю, знає — від wissen
-|schwarz||чорний
-|gelb||жовтий
-|braun||коричневий
-|bekannt|bekannter, am bekanntesten|відомий
-|möglich||можливий
-|deutsch||німецький: deutsch, deutsche, deutschen, deutscher, deutsches
-|österreichisch||австрійський
-|ukrainisch||український
-|voll|voller, am vollsten|повний
-|leer||порожній
-|sicher|sicherer, am sichersten|безпечний; напевно
-|interessant|interessanter, am interessantesten|цікавий
-|verschieden||різний
-|ganz||увесь, цілий; зовсім
-|weit|weiter, am weitesten|далекий, далеко
-|besonders||особливо
-|traurig|trauriger, am traurigsten|сумний
-|froh|froher, am frohsten|радий

-|weil||тому що, бо
-|dass||що (сполучник)
-|wenn||якщо; коли
-|ob||чи
-|obwohl||хоча
-|damit||щоб; цим
-|sondern||а (nicht … sondern — не …, а)
-|doch||проте; таки
-|während||під час; тоді як
-|bevor||перш ніж
-|nachdem||після того як
-|sowie||а також
-|sobald||щойно
-|deshalb||тому: deshalb, deswegen, darum
-|trotzdem||попри це
-|jedoch||однак
-|sogar||навіть
-|wer||хто: wer, wen, wem
-|wann||коли
-|warum||чому
-|woher||звідки
-|wohin||куди
-|wessen||чий
-|welcher||який, котрий: welcher, welche, welches, welchen, welchem
-|du||ти
-|dich||тебе
-|dir||тобі
-|ihr (ви)||ви: euch
-|mich||мене
-|uns||нас, нам
-|ihn||його
-|unser||наш: unser, unsere, unseren, unserem, unserer, unseres
-|euer||ваш: euer, eure, euren, eurem, eurer
-|dein||твій: dein, deine, deinen, deinem, deiner, deines
-|mein||мій: meinen, meinem, meiner, meines
-|sein / seine||його (чий?): seinem, seines
-|ihr / ihre||її, їхній (чий?): ihre, ihren, ihrem, ihrer, ihres
-|Ihr||Ваш: Ihren, Ihrem, Ihrer, Ihres
-|kein||жоден, не: kein, keinem, keiner, keines
-|dieser||цей: dieser, diese, dieses, diesen
-|jener||той: jener, jene, jenes, jenen, jenem
-|jeder||кожен (jeden Tag — щодня): jeder, jede, jedes, jedem
-|der, die, das||означений артикль (також «той, цей»): des, denen, dessen, deren
-|derselbe||той самий: derselbe, dieselbe, dasselbe, denselben, derselben
-|alle||усі: allen, aller, alles
-|andere||інший: andere, anderer, anderes, anderem
-|einige||деякі, кілька: einige, einigen, einiger
-|mehrere||декілька: mehrere, mehreren
-|manche||деякі: manche, manchen, mancher
-|wenig|weniger, am wenigsten|мало: wenig, wenige, wenigen, weniger
-|solcher||такий: solche, solchen, solcher, solches
-|etwas||щось; трохи
-|nichts||нічого
-|jemand||хтось: jemand, jemanden, jemandem
-|selbst||сам; навіть: selbst, selber
-|sowohl||як … (sowohl … als auch — як …, так і …)

-|bei||при, біля, під час (beim = bei dem): bei
-|über||над; про; понад
-|unter||під; серед
-|hinter||за, позаду
-|zwischen||між
-|durch||через, крізь
-|gegen||проти
-|ohne||без
-|wegen||через (причину)
-|trotz||попри
-|gegenüber||навпроти
-|ab||від, починаючи з
-|vom||прийменник von + dem: від, з
-|ans||прийменник an + das: до, на
-|aufs||прийменник auf + das: на
-|außer||крім
-|statt||замість
-|innerhalb||у межах, протягом
-|pro||на, за (pro Tag — на день)

-|damals||тоді, у той час
-|bald||скоро
-|gleich||зараз, одразу; однаковий
-|gerade||якраз, щойно
-|manchmal||іноді
-|meistens||здебільшого
-|bereits||уже
-|erst||лише, тільки; спершу
-|danach||після цього
-|vorher||перед тим
-|später||пізніше
-|übermorgen||післязавтра
-|vorgestern||позавчора
-|abends||вечорами
-|morgens||вранці
-|links||ліворуч
-|rechts||праворуч
-|oben||угорі
-|unten||унизу
-|innen||усередині
-|überall||усюди
-|weg||геть; немає
-|zurück||назад
-|hin||туди
-|her||сюди
-|dabei||при цьому
-|dafür||для цього; за це
-|dagegen||проти цього; натомість
-|daran||на цьому, про це
-|darauf||на це, на цьому
-|daraus||з цього
-|darin||у цьому
-|dazu||до цього
-|davon||від цього, про це
-|dadurch||завдяки цьому
-|außerdem||крім того
-|allerdings||щоправда
-|eigentlich||власне
-|einmal||один раз; колись
-|fertig||готовий
-|genau||точно
-|genug||достатньо
-|kaum||ледве
-|nämlich||а саме; адже
-|sonst||інакше
-|ungefähr||приблизно: ungefähr, etwa, circa
-|wirklich||справді
-|wohl||мабуть
-|zwar||щоправда
-|mal||раз; -но (Komm mal! — Ходи-но!)
-|hallo||привіт
-|tschüss||бувай
-|usw.||і так далі: usw
-|z. B.||наприклад: z

-|eins||один
-|neun||дев’ять
-|elf||одинадцять
-|zwölf||дванадцять
-|zwanzig||двадцять
-|dreißig||тридцять
-|vierzig||сорок
-|fünfzig||п’ятдесят
-|sechzig||шістдесят
-|achtzig||вісімдесят
-|neunzig||дев’яносто
-|hundert||сто
-|tausend||тисяча
-|zweite||другий: zweite, zweiten, zweiter, zweites
-|dritte||третій: dritte, dritten, dritter, drittes
-|erste||перший: erste, erster, erstes
-|letzte||останній: letzte, letzter, letztes
-|nächste||наступний: nächste, nächster, nächstes

!|Deutschland|Німеччина
!|Österreich|Австрія
!|Schweiz|Швейцарія
!|Ukraine|Україна
!|Europa|Європа
!|Berlin|Берлін
!|Kyjiw|Київ: Kyjiw, Kiew

der|Absender|Absender|відправник
das|Altersheim|Altersheime|будинок для літніх людей: Altersheim, Altersheimen
das|Alter|–|вік, старість
der|Arbeitstag|Arbeitstage|робочий день
die|Armut|–|бідність
der|Ausdruck|Ausdrücke|вислів
die|Bäckerei|Bäckereien|пекарня
die|Besitzerin|Besitzerinnen|власниця
der|Dialekt|Dialekte|діалект
das|Einkaufen|–|покупки
der|Feierabend|Feierabende|кінець робочого дня (Feierabend machen — закінчити роботу)
der|Flohmarkt|Flohmärkte|блошиний ринок
der|Fund|Funde|знахідка
der|Gedanke|Gedanken|думка
das|Gespräch|Gespräche|розмова
das|Glück|–|щастя, удача
der|Hafen|Häfen|порт
der|Haushalt|Haushalte|домашнє господарство
das|Heft|Hefte|зошит
der|Heimweg|Heimwege|дорога додому
das|Interesse|Interessen|зацікавлення, інтерес
der|Jänner|Jänner|січень (в Австрії)
der|Joghurt|Joghurts|йогурт
die|Kaffeepause|Kaffeepausen|перерва на каву
die|Kommode|Kommoden|комод
die|Lebensmittel|nur Plural|продукти харчування: Lebensmittel, Lebensmitteln
die|Liebe|–|любов (у листі Liebe … — люба …)
die|Liste|Listen|список
die|Neugier|–|цікавість
das|Paar|Paare|пара
die|Regel|Regeln|правило
das|Regal|Regale|полиця, стелаж
der|Respekt|–|повага
die|Runde|Runden|коло (eine Runde spazieren — трохи прогулятися)
das|Schiff|Schiffe|корабель
die|Schrift|Schriften|почерк, письмо
der|Schreibtisch|Schreibtische|письмовий стіл
der|Schritt|Schritte|крок
die|Schublade|Schubladen|шухляда
die|Semmel|Semmeln|булочка (в Австрії та Баварії)
die|Stimme|Stimmen|голос
die|Strickjacke|Strickjacken|в’язана кофта
der|Umschlag|Umschläge|конверт
der|Verkäufer|Verkäufer|продавець
die|Vorderseite|Vorderseiten|лицьовий бік
die|Wand|Wände|стіна
die|Ware|Waren|товар
die|Wunde|Wunden|рана

-|abholen|holt ab, holte ab, hat abgeholt|забирати
-|bitten|bittet, bat, hat gebeten|просити
-|empfehlen|empfiehlt, empfahl, hat empfohlen|радити, рекомендувати
-|sich engagieren|engagiert sich, engagierte sich, hat sich engagiert|брати активну участь
-|sich fühlen|fühlt sich, fühlte sich, hat sich gefühlt|почуватися
-|sich konzentrieren|konzentriert sich, konzentrierte sich, hat sich konzentriert|зосереджуватися
-|landen|landet, landete, ist gelandet|приземлятися; потрапляти кудись
-|leiden|leidet, litt, hat gelitten|страждати (nicht leiden können — терпіти не могти)
-|meinen|meint, meinte, hat gemeint|вважати, мати на увазі
-|merken|merkt, merkte, hat gemerkt|помічати
-|retten|rettet, rettete, hat gerettet|рятувати
-|riechen|riecht, roch, hat gerochen|пахнути; нюхати
-|sammeln|sammelt, sammelte, hat gesammelt|збирати
-|sich schämen|schämt sich, schämte sich, hat sich geschämt|соромитися
-|siegen|siegt, siegte, hat gesiegt|перемагати
-|sparen|spart, sparte, hat gespart|заощаджувати
-|spazieren gehen|geht spazieren, ging spazieren, ist spazieren gegangen|гуляти: spazieren
-|stammen|stammt, stammte, hat gestammt|походити (aus — з)
-|verlangen|verlangt, verlangte, hat verlangt|вимагати, просити (ціну)
-|verlassen|verlässt, verließ, hat verlassen|покидати
-|vermissen|vermisst, vermisste, hat vermisst|сумувати за кимось
-|verstecken|versteckt, versteckte, hat versteckt|ховати
-|verteilen|verteilt, verteilte, hat verteilt|роздавати, розподіляти
-|vorbeikommen|kommt vorbei, kam vorbei, ist vorbeigekommen|заходити в гості: vorbei
-|vorbereiten|bereitet vor, bereitete vor, hat vorbereitet|готувати
-|wegnehmen|nimmt weg, nahm weg, hat weggenommen|відбирати
-|wegwerfen|wirft weg, warf weg, hat weggeworfen|викидати
-|zögern|zögert, zögerte, hat gezögert|вагатися
-|zuklappen|klappt zu, klappte zu, hat zugeklappt|закривати (кришку): klappt

-|entfernt||віддалений, на відстані
-|fremd|fremder, am fremdesten|чужий, незнайомий
-|freundlich|freundlicher, am freundlichsten|привітний
-|seltsam|seltsamer, am seltsamsten|дивний
-|unterste||найнижчий: unterste, untersten
-|unverkauft||непроданий: unverkaufte, unverkauften
-|verheiratet||одружений
-|voll|voller, am vollsten|повний: voller
-|ganz||увесь, цілий; зовсім: ganze, ganzen, ganzer, ganzes, ganzem
-|blau||синій, блакитний: blaue, blauem, blaues
-|weiß||білий; (я, він) знаю, знає — від wissen: weiße, weißen, weißer, weißes, weißem
-|rot||червоний: rotem, rotes
-|grün||зелений: grünen, grüner, grünes, grünem
-|schwarz||чорний: schwarze, schwarzen, schwarzer, schwarzes
-|gemeinsam||спільний, разом: gemeinsame, gemeinsamen, gemeinsamer, gemeinsames
-|öffentlich||громадський, публічний: öffentliche, öffentlichen, öffentlicher, öffentliches

-|allem||усьому (vor allem — передусім)
-|anders||інакше
-|weiter||далі
-|dahinter||за цим, позаду
-|davor||перед цим
-|dreimal||тричі
-|heraus||назовні
-|mittags||опівдні
-|offenbar||очевидно
-|schließlich||нарешті, зрештою
-|zweimal||двічі
-|zweiundfünfzig||п’ятдесят два
-|a||діалектне «ein»: a

!|Anton|ім’я
!|Clara|ім’я
!|Emre|ім’я
!|Katrin|ім’я
!|Maksym|ім’я
!|Mozartstraße|назва вулиці
!|Nina|ім’я
-|servus||привіт або бувай (в Австрії та Баварії)
!|Triest|Трієст, місто в Італії
`;

const ADJECTIVE_ENDINGS = ['e', 'en', 'er', 'es', 'em'];

/** Регулярні форми: gehen → gehe, gehst…; Haus → Hauses, Häusern; neu → neue, neuen… */
function generatedForms(entry) {
  const { article } = entry;
  const de = entry.de.replace(/^sich /, '');
  const forms = entry.forms.replaceAll(' sich', '');
  if (de.includes(' ')) return [];
  if (article) {
    const genitive = article === 'die' ? [] : [`${de}s`, `${de}es`];
    const plural = /^\p{L}+$/u.test(forms) ? [forms, forms.endsWith('n') || forms.endsWith('s') ? forms : `${forms}n`] : [];
    return [...genitive, ...plural];
  }
  const parts = forms.split(', ');
  if (forms.includes(', am ')) {
    const comparative = parts[0];
    const superlative = parts[1].slice(3, -2);
    return [de, comparative, superlative]
      .flatMap((stem) => [stem, ...ADJECTIVE_ENDINGS.map((ending) => stem + ending)]);
  }
  if (parts.length === 3) {
    const [present, past, perfect] = parts;
    const participle = perfect.split(' ').at(-1);
    if (present.includes(' ')) return [de, participle]; // відокремлюваний префікс: steht … auf
    const stem = de.replace(/e?n$/, '');
    const weak = past.endsWith('te');
    return [
      de,
      ...['e', 'st', 'est', 't', 'et'].map((ending) => stem + ending),
      present, present.replace(/t$/, 'st'),
      past, ...(weak ? ['n', 'st', 't'] : ['en', 'st', 't']).map((ending) => past + ending),
      participle,
    ];
  }
  return [];
}

function build() {
  const index = new Map(WORDS.map((w) => [w.de, w]));
  const known = new Map(index);
  const entries = [...WORDS];
  for (const line of RAW.split('\n').filter(Boolean)) {
    const split = line.lastIndexOf(': ');
    const head = split < 0 ? line : line.slice(0, split);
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
      // Якщо слово згодом з’явилося у words.js, беремо статтю звідти, щоб його не зберегли двічі,
      // але лишаємо тутешній переклад: він пояснює слово саме для читання.
      const same = known.get(de);
      if (same?.article === entry.article) entry = { ...same, uk };
      else entries.push(entry);
    }
    const surfaces = split < 0 ? [entry.de] : line.slice(split + 2).split(', ');
    for (const surface of surfaces) index.set(surface, entry);
  }
  // Утворені форми не перебивають записаних вручну.
  for (const entry of entries) {
    for (const form of [entry.de, ...generatedForms(entry)]) if (!index.has(form)) index.set(form, entry);
  }
  return index;
}

const INDEX = build();

/** Словникова стаття для форми з тексту: «fährt» → fahren. Невідоме слово дає undefined. */
export function lookup(surface) {
  return INDEX.get(surface) ?? INDEX.get(surface.toLowerCase());
}
