// Увесь стан живе в localStorage цього телефона.

const KEY = 'wortschild.v1';

const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
const isText = (v) => typeof v === 'string';
const isCount = (v) => Number.isInteger(v) && v >= 0;

function cleanMap(map, isValid) {
  return isObject(map) ? Object.fromEntries(Object.entries(map).filter(([, v]) => isValid(v))) : {};
}

const isOwnWord = (w) =>
  isObject(w) && [w.id, w.article, w.de, w.forms, w.uk, w.ex, w.exUk].every(isText) &&
  w.id.startsWith('own-') && w.de !== '' && w.uk !== '' && ['', 'der', 'die', 'das'].includes(w.article);

/** Приводить будь-які дані (з пам’яті чи з файлу) до правильної форми. */
export function normalize(data) {
  const source = isObject(data) ? data : {};
  return {
    cards: cleanMap(source.cards, (c) => isObject(c) && isCount(c.box) && c.box <= 6 && isCount(c.due)),
    articles: cleanMap(source.articles, (a) => isObject(a) && isCount(a.right) && isCount(a.wrong)),
    days: cleanMap(source.days, isCount),
    own: Array.isArray(source.own) ? source.own.filter(isOwnWord).map((w) => ({ ...w, topic: 'own' })) : [],
    saved: Array.isArray(source.saved) ? source.saved.filter(isText) : [], // слова зі словника застосунку, які додано до «Моїх слів»
    read: cleanMap(source.read, (v) => v === true),
    topic: isText(source.topic) ? source.topic : 'all',
    direction: source.direction === 'uk' ? 'uk' : 'de',
  };
}

export function load() {
  try {
    return normalize(JSON.parse(localStorage.getItem(KEY)));
  } catch {
    return normalize(null);
  }
}

/** Повертає false, якщо браузер не дав зберегти (наприклад, приватний режим). */
export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function serialize(state) {
  return JSON.stringify({ app: 'wortschild', ...state }, null, 2);
}

export function parseBackup(text) {
  const data = JSON.parse(text);
  if (data?.app !== 'wortschild') throw new Error('not a backup');
  return normalize(data);
}
