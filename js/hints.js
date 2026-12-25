// Підказки, чому в іменника саме такий артикль.

const ENDINGS = [
  ['die', ['ung', 'heit', 'keit', 'schaft', 'tät', 'ion', 'ik', 'ei', 'in']],
  ['das', ['chen', 'lein', 'ment', 'um']],
  ['der', ['ling', 'ismus', 'or', 'ig']],
];

const CALENDAR = new Set([
  'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag',
  'Frühling', 'Sommer', 'Herbst', 'Winter',
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
]);

const PEOPLE = {
  der: new Set(['Vater', 'Bruder', 'Sohn', 'Mann', 'Junge', 'Freund', 'Nachbar', 'Arzt', 'Chef', 'Kollege', 'Lehrer', 'Schüler']),
  die: new Set(['Mutter', 'Schwester', 'Tochter', 'Frau']),
};

// Лише збіг літер: Preis не складається з Reis, а Sport не має нічого спільного з Ort.
const NOT_COMPOUND = new Set([
  'Alarm', 'Bahnsteig', 'Beschwerde', 'Brand', 'Brauch', 'Bürgersteig', 'Decke', 'Diebstahl', 'Export', 'Fotoapparat',
  'Gast', 'Gegenwart', 'Gleis', 'Import', 'Klage', 'Komfort', 'Kontrolle', 'Kreis', 'Langeweile', 'Mitglied', 'Palast',
  'Preis', 'Programm', 'Protest', 'Reform', 'Rente', 'Rohr', 'Schriftsteller', 'Sport', 'Strand', 'Strauch', 'Strecke',
  'Sturm', 'Transport', 'Uniform', 'Verbrauch', 'Verbraucher', 'Zebrastreifen', 'Zeile', 'Zeitraum',
]);

/** Коротке пояснення або порожній рядок, якщо надійного правила немає. */
export function articleHint(word, allWords) {
  const { de, article } = word;
  if (article === 'der' && CALENDAR.has(de)) {
    return 'Дні тижня, місяці та пори року мають артикль der.';
  }
  if (PEOPLE[article]?.has(de)) {
    return article === 'der' ? 'Чоловіки зазвичай мають артикль der.' : 'Жінки зазвичай мають артикль die.';
  }
  // Найдовша остання частина найточніша: Notausgang — це Ausgang, а не Gang.
  const base = NOT_COMPOUND.has(de) ? undefined : allWords
    .filter((w) => w !== word && w.article === article && w.de.length > 2 && de.endsWith(w.de.toLowerCase()))
    .sort((a, b) => b.de.length - a.de.length)[0];
  if (base) return `У складеному слові вирішує остання частина: ${base.article} ${base.de}.`;

  const endings = ENDINGS.find(([a]) => a === article)?.[1] ?? [];
  const ending = endings.find((e) => de.length > e.length + 2 && de.endsWith(e));
  if (ending) return `Слова на -${ending} зазвичай мають артикль ${article}.`;

  if (article === 'die' && de.endsWith('e')) return 'Більшість слів на -e мають артикль die.';
  return '';
}
