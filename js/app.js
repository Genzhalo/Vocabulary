import { TOPICS, WORDS } from './words.js';
import { INTERVALS, LEARNED_BOX, dayNumber, schedule, shuffle, splitByDue, streak } from './srs.js';
import { TEXTS, cleanText, ownParagraphs, tokenize } from './texts.js';
import { LESSONS, LESSON_SECTIONS } from './grammar.js';
import { lookup } from './glossary.js';
import { articleHint } from './hints.js';
import { load, parseBackup, save, serialize } from './store.js';

const NEW_PER_SESSION = 10;
const CARDS_PER_SESSION = 20;
const ROUND_LENGTH = 10;
const MAX_TILES = 12;
const WORDS_PER_PAGE = 100;
const MAX_TEXT_LENGTH = 30000;

const app = document.getElementById('app');
const tabs = document.getElementById('tabs');
const toastBox = document.getElementById('toast');

let state = load();

// ---------- Дрібниці ----------

/** Створює елемент. Текст завжди вставляється як текст, а не як HTML. */
function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === false) continue;
    if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value === true ? '' : value);
  }
  el.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false && c !== ''));
  return el;
}

function show(...children) {
  app.replaceChildren(...children.flat().filter(Boolean));
}

let toastTimer;
function toast(text) {
  toastBox.textContent = text;
  toastBox.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastBox.classList.remove('visible'), 3500);
}

function persist() {
  if (!save(state)) toast('Не вдалося зберегти прогрес: браузер заборонив доступ до пам’яті.');
}

const pluralRules = new Intl.PluralRules('uk');
/** count(3, 'слово', 'слова', 'слів') → «3 слова» */
function count(n, one, few, many) {
  const form = { one, few }[pluralRules.select(n)] ?? many;
  return `${n} ${form}`;
}
const wordsCount = (n) => count(n, 'слово', 'слова', 'слів');
const daysCount = (n) => count(n, 'день', 'дні', 'днів');

const allWords = () => [...WORDS, ...state.own];
const LEVELS = [
  { id: 'level-a1', title: 'Рівень A1', level: 'A1' },
  { id: 'level-a2', title: 'Рівень A2', level: 'A2' },
  { id: 'level-b1', title: 'Рівень B1', level: 'B1' },
].map((l) => ({ ...l, topics: TOPICS.filter((t) => t.level === l.level) }));
const WORDS_BY_TOPIC = new Map(TOPICS.map((t) => [t.id, []]));
for (const word of WORDS) WORDS_BY_TOPIC.get(word.topic).push(word);

const myWords = () => [...state.own, ...WORDS.filter((w) => state.saved.includes(w.id))];

function topicWords(id) {
  if (id === 'all') return allWords();
  const level = LEVELS.find((l) => l.id === id);
  if (level) return level.topics.flatMap((t) => topicWords(t.id));
  return id === 'own' ? myWords() : WORDS_BY_TOPIC.get(id) ?? [];
}
const hasGender = (w) => w.article !== '' && w.forms !== 'nur Plural';
const nounsOf = (id) => topicWords(id).filter(hasGender);
const isLearned = (w) => (state.cards[w.id]?.box ?? 0) >= LEARNED_BOX;
const fullForm = (w) => (w.article ? `${w.article} ${w.de}` : w.de);

function generalTopics() {
  const all = { id: 'all', title: 'Усі слова' };
  return myWords().length ? [all, { id: 'own', title: 'Мої слова' }] : [all];
}

const findTopic = (id) => [...generalTopics(), ...LEVELS, ...TOPICS].find((t) => t.id === id);

/** Тема щоденних занять. */
const currentTopic = () => findTopic(state.topic) ?? LEVELS[0];

/** Заняття, відкрите зі сторінки теми, повертає туди, а решта — на головну. */
const sessionBack = (id) => (findTopic(id)
  ? { href: `#/topic/${id}`, label: 'Назад до теми' }
  : { href: '#/', label: 'На головну' });

function removeOwnWord(word) {
  state.own = state.own.filter((w) => w !== word);
  delete state.cards[word.id];
  delete state.articles[word.id];
  persist();
}

function countAnswer() {
  const today = dayNumber();
  state.days[today] = (state.days[today] ?? 0) + 1;
  persist();
}

// ---------- Озвучення ----------

const canSpeak = 'speechSynthesis' in window;
if (canSpeak) speechSynthesis.getVoices(); // деякі браузери завантажують голоси лише після першого запиту

function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text.replace('…', ''));
  utterance.lang = 'de-DE';
  utterance.rate = 0.9;
  const voice = speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith('de'));
  if (voice) utterance.voice = voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function speakButton(text, label = 'Послухати') {
  if (!canSpeak) return null;
  return h('button', { class: 'speak', type: 'button', onclick: () => speak(text) }, label);
}

// ---------- Спільні частини ----------

const shield = (article) => h('span', { class: `shield ${article}`, lang: 'de' }, article);

function formsLine(w) {
  if (!w.forms) return null;
  const text = !w.article ? w.forms
    : w.forms === '–' ? 'без множини'
    : w.forms === 'nur Plural' ? 'лише множина'
    : `множина: die ${w.forms.replace(/^die /, '')}`;
  return h('p', { class: 'forms' }, text);
}

function example(w) {
  if (!w.ex) return null;
  return h('div', { class: 'example' },
    h('p', { lang: 'de' }, w.ex),
    w.exUk ? h('p', { class: 'translation' }, w.exUk) : null);
}

/** Довгі слова зменшуємо, щоб вони не вилазили за межі таблички. */
function sizeClass(text) {
  const longest = Math.max(...text.split(/\s/).map((part) => part.length));
  if (longest > 15 || text.length > 26) return 'small';
  return longest > 10 || text.length > 16 ? 'medium' : '';
}

/** Рядок списку слів, який розгортається. */
function wordRow(w) {
  return h('li', {}, h('details', {},
    h('summary', {},
      w.article ? shield(w.article) : h('span', { class: 'shield none' }),
      h('span', { class: 'word-de', lang: 'de' }, w.de),
      h('span', { class: 'word-uk' }, w.uk)),
    formsLine(w),
    example(w),
    h('div', { class: 'speak-row' },
      speakButton(fullForm(w), 'Слово'),
      w.ex ? speakButton(w.ex, 'Речення') : null,
      w.topic === 'own' ? h('a', { class: 'speak', href: `#/edit/${w.id}` }, 'Змінити') : null)));
}

function sessionHeader(done, total, exit = '#/') {
  return h('header', { class: 'session-header' },
    h('a', { class: 'close', href: exit }, 'Завершити'),
    h('progress', { max: total, value: done, 'aria-label': 'Прогрес заняття' }),
    h('span', { class: 'counter' }, `${done} / ${total}`));
}

function finish(title, text, again, back, againLabel = 'Ще одне заняття') {
  show(h('section', { class: 'finish' },
    h('div', { class: 'plate' }, h('h1', { class: 'plate-word medium' }, title)),
    h('p', {}, text),
    h('button', { class: 'primary', type: 'button', onclick: again }, againLabel),
    h('a', { class: 'secondary', href: back.href }, back.label)));
}

function emptySession(text, back) {
  show(h('section', { class: 'finish' },
    h('h1', {}, 'Тут поки порожньо'),
    h('p', {}, text),
    h('a', { class: 'primary', href: back.href }, back.label)));
}

// ---------- Головна ----------

let installPrompt = null;
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  if (route() === '') home();
});

function installNote() {
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return null;
  if (installPrompt) {
    const install = async () => {
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      if (route() === '') home();
    };
    return h('aside', { class: 'install' },
      h('p', {}, 'Встанови застосунок, і він працюватиме без інтернету.'),
      h('button', { class: 'secondary', type: 'button', onclick: install }, 'Встановити'));
  }
  const isApple = /iPhone|iPad/.test(navigator.userAgent) ||
    (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1);
  if (!isApple) return null;
  return h('aside', { class: 'install' },
    h('p', {}, h('strong', {}, 'Встанови на телефон до початку навчання. '),
      'У Safari натисни «Поділитися», потім «На початковий екран». Прогрес у Safari і в застосунку зберігається окремо.'));
}

function home() {
  const today = dayNumber();
  const topic = currentTopic();
  const words = topicWords(topic.id);
  const { due, fresh } = splitByDue(words, state.cards, today);
  const newCount = Math.min(fresh.length, NEW_PER_SESSION);
  const days = streak(state.days, today);

  const plan = [
    due.length ? `${due.length} на повторення` : '',
    newCount ? `${newCount} нових` : '',
  ].filter(Boolean).join(', ') || 'на сьогодні все повторено';

  const mode = (href, title, text) => h('a', { class: 'mode', href },
    h('strong', {}, title), h('span', {}, text));

  show(
    h('header', { class: 'home-header' },
      h('h1', {}, topic.title),
      h('p', {}, days ? `${daysCount(days)} поспіль` : 'Почни сьогодні')),
    installNote(),
    h('a', { class: 'plate start', href: '#/cards' },
      h('span', { class: 'plate-word' }, 'Картки'),
      h('span', { class: 'plate-sub' }, plan)),
    h('div', { class: 'modes' },
      h('a', { class: 'mode', href: '#/articles' },
        h('strong', {}, 'Артиклі'),
        h('span', { class: 'shields' }, shield('der'), shield('die'), shield('das'))),
      mode('#/sentences', 'Речення', 'Склади зі слів'),
      mode('#/grammar', 'Граматика', `${count(LESSONS.length, 'урок', 'уроки', 'уроків')} із вправами`)),
    h('h2', {}, 'Теми'),
    h('p', { class: 'note' }, 'Вибери рівень, щоб побачити його категорії і повторити слова.'),
    topicList([...LEVELS, ...generalTopics()]));
}

// ---------- Рівні й категорії ----------

function topicList(topics) {
  const selected = currentTopic().id;
  return h('ul', { class: 'topics' }, topics.map(({ id, title }) => {
    const words = topicWords(id);
    const learned = words.filter(isLearned).length;
    return h('li', {}, h('a', { href: `#/topic/${id}`, 'aria-current': id === selected && 'true' },
      h('span', {}, title),
      h('span', { class: 'topic-count' }, `${learned} / ${words.length}`),
      h('progress', { max: words.length, value: learned, 'aria-hidden': 'true' })));
  }));
}

function topicPage(id) {
  const topic = findTopic(id);
  if (!topic) return home();
  const words = topicWords(id);
  const seen = words.filter((w) => state.cards[w.id]).length;
  const hasNouns = nounsOf(id).length > 0;
  const parent = LEVELS.find((l) => l.level === topic.level && l !== topic);

  const mode = (page, title, ...text) => h('a', { class: 'mode', href: `#/${page}/${id}` },
    h('strong', {}, title), h('span', {}, ...text));
  const select = () => {
    state.topic = id;
    persist();
    location.hash = '#/';
  };

  show(
    h('header', { class: 'session-header' },
      h('a', { class: 'close', href: parent ? `#/topic/${parent.id}` : '#/' }, parent ? `Назад до ${parent.level}` : 'На головну')),
    h('h1', {}, topic.title),
    h('p', { class: 'note' }, `Вивчено ${words.filter(isLearned).length} з ${words.length}.`),
    h('a', { class: 'plate start', href: `#/review/${id}` },
      h('span', { class: 'plate-word medium' }, 'Повторити'),
      h('span', { class: 'plate-sub' }, `Усі слова: ${words.length}`)),
    h('div', { class: 'modes' },
      hasNouns ? mode('articles', 'Артиклі', 'der, die чи das') : null,
      mode('sentences', 'Речення', 'Склади зі слів'),
      seen > 0 && seen < words.length
        ? mode('review-seen', 'Лише знайомі', `${wordsCount(seen)}, які вже були на картках`) : null),
    hasNouns || !words.length ? null
      : h('p', { class: 'note' }, 'Вправи з артиклями тут немає: артикль der, die, das мають лише іменники, а в цій темі їх нема.'),
    id === currentTopic().id
      ? h('p', { class: 'note' }, 'Цю тему вибрано для щоденних карток на головній.')
      : h('button', { class: 'secondary', type: 'button', onclick: select }, 'Вибрати для щоденних карток'),
    topic.topics ? [h('h2', {}, 'Категорії'), topicList(topic.topics)] : [],
    topic.topics || id === 'all' ? [] : [
      h('h2', {}, 'Слова'),
      h('ul', { class: 'word-list' }, words.map(wordRow)),
    ]);
}

// ---------- Флеш-картки ----------

/** Щоденне заняття: слова, яким настав час, і трохи нових. */
function cardsSession() {
  const words = topicWords(currentTopic().id);
  const { due, fresh } = splitByDue(words, state.cards, dayNumber());
  const repeats = shuffle(due).slice(0, CARDS_PER_SESSION);
  const room = Math.min(NEW_PER_SESSION, CARDS_PER_SESSION - repeats.length);
  let queue = [...repeats, ...shuffle(fresh).slice(0, room)];
  // Усе повторено наперед: даємо позачергову практику.
  if (!queue.length) queue = shuffle(words).slice(0, ROUND_LENGTH);
  const back = sessionBack();
  if (!queue.length) return emptySession('У цій темі ще немає слів.', back);
  flashcards(queue, back.href, () => finish('Fertig!',
    `${wordsCount(queue.length)} пройдено. Застосунок сам покаже їх знову, коли прийде час.`, cardsSession, back));
}

/** Повторення на вимогу: усі слова теми частинами, незалежно від розкладу. */
function reviewSession(id, onlySeen) {
  const back = sessionBack(id);
  const words = shuffle(topicWords(id).filter((w) => !onlySeen || state.cards[w.id]));
  if (!words.length) return emptySession('Тут ще немає слів для повторення.', back);

  function round(start) {
    const end = Math.min(start + CARDS_PER_SESSION, words.length);
    flashcards(words.slice(start, end), back.href, () => (end < words.length
      ? finish('Weiter!', `Повторено ${end} з ${words.length}.`, () => round(end), back, 'Наступні слова')
      : finish('Fertig!', `Повторено всі слова: ${words.length}.`, () => reviewSession(id, onlySeen), back, 'Повторити ще раз')));
  }
  round(0);
}

function flashcards(words, exit, onDone) {
  const today = dayNumber();
  const queue = [...words];
  const total = queue.length;
  let done = 0;

  // Слово, повторене раніше строку, не відсуваємо ще далі: змінює розклад лише «Не знаю».
  const isEarly = (word) => state.cards[word.id]?.due > today;

  const answer = (grade) => {
    const word = queue.shift();
    if (!isEarly(word) || grade === 'again') state.cards[word.id] = schedule(state.cards[word.id], grade, today);
    countAnswer();
    if (grade === 'again') queue.splice(Math.min(3, queue.length), 0, word);
    else done += 1;
    next();
  };

  const gradeButton = (word, grade, label) => {
    const days = INTERVALS[schedule(state.cards[word.id], grade, today).box];
    const when = grade === 'again' ? 'ще раз зараз' : isEarly(word) ? 'далі' : `через ${days === 1 ? 'день' : daysCount(days)}`;
    return h('button', { type: 'button', class: grade, onclick: () => answer(grade) },
      h('strong', {}, label), h('span', {}, when));
  };

  function front(word) {
    const german = state.direction === 'de';
    const text = german ? word.de : word.uk;
    show(
      sessionHeader(done, total, exit),
      h('div', { class: 'plate card', onclick: () => back(word) },
        german && word.article ? shield(word.article) : null,
        h('p', { class: `plate-word ${sizeClass(text)}`, lang: german ? 'de' : 'uk' }, text),
        !german && word.article ? h('p', { class: 'plate-sub' }, 'Згадай слово разом з артиклем') : null),
      h('div', { class: 'actions' },
        german ? speakButton(fullForm(word)) : null,
        h('button', { class: 'primary', type: 'button', onclick: () => back(word) }, 'Показати відповідь')));
  }

  function back(word) {
    show(
      sessionHeader(done, total, exit),
      h('div', { class: 'plate card turned' },
        word.article ? shield(word.article) : null,
        h('p', { class: `plate-word ${sizeClass(word.de)}`, lang: 'de' }, word.de),
        formsLine(word),
        h('p', { class: 'meaning' }, word.uk),
        example(word)),
      h('div', { class: 'actions' },
        h('div', { class: 'speak-row' },
          speakButton(fullForm(word), 'Слово'),
          word.ex ? speakButton(word.ex, 'Речення') : null),
        h('div', { class: 'grades' },
          gradeButton(word, 'again', 'Не знаю'),
          gradeButton(word, 'good', 'Знаю'),
          gradeButton(word, 'easy', 'Легко'))));
  }

  function next() {
    if (queue.length) front(queue[0]);
    else onDone();
  }
  next();
}

// ---------- Артиклі ----------

function articlesSession(id) {
  const back = sessionBack(id);
  const topic = findTopic(id) ?? currentTopic();
  // У дієсловах, займенниках чи фразах артиклів немає: беремо іменники того самого рівня.
  const level = LEVELS.find((l) => l.level === topic.level) ?? LEVELS[0];
  const own = nounsOf(topic.id);
  const nouns = own.length ? own : nounsOf(level.id);

  // Частіше даємо слова, у яких було більше помилок.
  const weight = (w) => {
    const { right = 0, wrong = 0 } = state.articles[w.id] ?? {};
    return (wrong + 1) / (right + wrong + 2);
  };
  const queue = nouns
    .map((w) => ({ w, key: Math.random() ** (1 / weight(w)) }))
    .sort((a, b) => b.key - a.key)
    .slice(0, ROUND_LENGTH)
    .map(({ w }) => w);

  const total = queue.length;
  const missed = new Set();
  let done = 0;

  function question(word) {
    show(
      sessionHeader(done, total, back.href),
      h('div', { class: 'plate card' },
        h('p', { class: `plate-word ${sizeClass(word.de)}`, lang: 'de' }, word.de),
        h('p', { class: 'plate-sub' }, word.uk)),
      h('div', { class: 'actions' },
        h('div', { class: 'article-buttons' }, ['der', 'die', 'das'].map((article) =>
          h('button', { type: 'button', class: article, lang: 'de', onclick: () => result(word, article) }, article)))));
  }

  function result(word, chosen) {
    const correct = chosen === word.article;
    const stats = state.articles[word.id] ?? { right: 0, wrong: 0 };
    state.articles[word.id] = correct
      ? { ...stats, right: stats.right + 1 }
      : { ...stats, wrong: stats.wrong + 1 };
    countAnswer();

    queue.shift();
    if (correct) done += 1;
    else {
      missed.add(word.id);
      queue.splice(Math.min(3, queue.length), 0, word);
    }

    const hint = articleHint(word, allWords());
    show(
      sessionHeader(done, total, back.href),
      h('div', { class: `plate card ${word.article}` },
        h('p', { class: `plate-word ${sizeClass(fullForm(word))}`, lang: 'de' }, fullForm(word)),
        formsLine(word),
        h('p', { class: 'meaning' }, word.uk)),
      h('div', { class: 'actions' },
        h('div', { class: 'verdict', role: 'status' },
          h('strong', {}, correct ? 'Правильно' : `Ні, не ${chosen}, а ${word.article}`),
          hint ? h('p', {}, hint) : null),
        speakButton(fullForm(word)),
        h('button', { class: 'primary', type: 'button', onclick: next }, 'Далі')));
  }

  function next() {
    if (queue.length) question(queue[0]);
    else finish('Fertig!', `${total - missed.size} з ${total} артиклів з першої спроби.`, () => articlesSession(id), back);
  }
  next();
}

// ---------- Речення ----------

function sentencesSession(id) {
  const back = sessionBack(id);
  const words = topicWords(findTopic(id)?.id ?? currentTopic().id).filter((w) => {
    const length = w.ex.split(' ').length;
    return w.exUk && length > 2 && length <= MAX_TILES;
  });
  if (!words.length) return emptySession('У цій темі ще немає речень.', back);

  // Спершу речення зі словами, які вже траплялися на картках.
  const seen = words.filter((w) => state.cards[w.id]);
  const unseen = words.filter((w) => !state.cards[w.id]);
  const queue = [...shuffle(seen), ...shuffle(unseen)].slice(0, ROUND_LENGTH);
  const total = queue.length;
  let done = 0;
  let firstTry = 0;
  const missed = new Set();

  function task(word) {
    const target = word.ex.split(' ');
    let tiles = shuffle(target.map((text) => ({ text })));
    if (tiles.every((t, i) => t.text === target[i])) tiles = tiles.reverse();
    let picked = [];

    const tile = (t, onclick, extra = {}) =>
      h('button', { type: 'button', class: 'tile', lang: 'de', onclick, ...extra }, t.text);

    function draw() {
      show(
        sessionHeader(done, total, back.href),
        h('p', { class: 'prompt' }, word.exUk),
        h('div', { class: 'answer', 'aria-label': 'Твоє речення' }, picked.length
          ? picked.map((t) => tile(t, () => { picked = picked.filter((p) => p !== t); draw(); }))
          : h('p', { class: 'note' }, 'Торкайся слів у правильному порядку')),
        h('div', { class: 'bank' }, tiles.map((t) =>
          tile(t, () => { picked.push(t); draw(); }, { disabled: picked.includes(t) }))),
        h('div', { class: 'actions' },
          h('button', { class: 'primary', type: 'button', disabled: picked.length < tiles.length,
            onclick: () => check(word, picked.map((t) => t.text).join(' ')) }, 'Перевірити')));
    }
    draw();
  }

  function check(word, attempt) {
    const correct = attempt === word.ex;
    const settle = (accepted) => {
      queue.shift();
      countAnswer();
      if (accepted) {
        done += 1;
        if (!missed.has(word.id)) firstTry += 1;
      } else {
        missed.add(word.id);
        queue.push(word);
      }
      next();
    };
    show(
      sessionHeader(done, total, back.href),
      h('p', { class: 'prompt' }, word.exUk),
      h('div', { class: `sentence-result ${correct ? 'right' : 'wrong'}`, role: 'status' },
        h('strong', {}, correct ? 'Правильно' : 'Правильний варіант'),
        h('p', { class: 'sentence', lang: 'de' }, word.ex),
        correct ? null : h('p', { class: 'attempt' }, 'У тебе: ', h('span', { lang: 'de' }, attempt))),
      h('div', { class: 'actions' },
        speakButton(word.ex),
        correct ? null : h('button', { class: 'secondary', type: 'button', onclick: () => settle(true) },
          'Мій порядок теж можливий'),
        h('button', { class: 'primary', type: 'button', onclick: () => settle(correct) }, 'Далі')));
  }

  function next() {
    if (queue.length) task(queue[0]);
    else finish('Fertig!', `${firstTry} з ${total} речень з першої спроби.`, () => sentencesSession(id), back);
  }
  next();
}

// ---------- Граматика ----------

/** «Ich *bin* müde» → текст, у якому «bin» виділено. */
const rich = (text) => text.split('*').map((part, i) => (i % 2 ? h('strong', {}, part) : part));

/** Клітинка таблиці: «mich ~ мене» показує переклад під словом. */
function cellContent(text) {
  const [word, translation] = text.split(' ~ ');
  return [...rich(word), translation && h('small', { class: 'gloss' }, translation)];
}

function lessonRow(lesson) {
  const best = state.grammar[lesson.id];
  return h('li', {}, h('a', { href: `#/grammar/${lesson.id}` },
    h('span', { class: 'text-title', lang: 'de' }, lesson.title),
    h('span', { class: 'text-note' }, `${lesson.titleUk}, ${lesson.level}`),
    best === undefined ? null : h('span', { class: 'text-done' }, `${best} / ${lesson.quiz.length}`)));
}

function grammarList() {
  show(
    h('header', { class: 'page-header' },
      h('h1', {}, 'Граматика'),
      h('a', { class: 'secondary', href: '#/' }, 'На головну')),
    h('p', { class: 'note' }, 'Число показує твій найкращий результат у вправах.'),
    LESSON_SECTIONS.flatMap((section) => [
      h('h2', {}, section),
      h('ul', { class: 'texts' }, LESSONS.filter((l) => l.section === section).map(lessonRow)),
    ]));
}

function lessonBlock(block) {
  if (block.type === 'heading') return h('h2', {}, block.text);
  if (block.type === 'text') return h('p', {}, rich(block.text));
  if (block.type === 'example') {
    return h('div', { class: 'lesson-example' },
      h('div', {}, h('p', { lang: 'de' }, block.de), h('p', { class: 'note' }, block.uk)),
      canSpeak ? h('button', { class: 'link', type: 'button', onclick: () => speak(block.de) }, 'Послухати') : null);
  }
  if (block.type === 'breakdown') {
    return h('div', { class: 'breakdown' },
      h('p', { class: 'sentence', lang: 'de' }, block.de),
      h('p', { class: 'note' }, block.uk),
      h('dl', {}, block.parts.map(({ part, role }) => h('div', {}, h('dt', { lang: 'de' }, part), h('dd', {}, role)))),
      canSpeak ? h('button', { class: 'link', type: 'button', onclick: () => speak(block.de) }, 'Послухати') : null);
  }
  if (block.type === 'mistake') {
    return h('div', { class: 'mistake' },
      h('p', {}, h('del', { lang: 'de' }, block.wrong)),
      h('p', {}, h('strong', { lang: 'de' }, block.right)),
      h('p', { class: 'note' }, block.why));
  }
  const [head, ...rows] = block.rows;
  return h('div', { class: 'table-scroll', tabindex: '0', role: 'group', 'aria-label': 'Таблиця' }, h('table', {},
    h('thead', {}, h('tr', {}, head.map((cell) => h('th', { scope: 'col' }, rich(cell))))),
    h('tbody', {}, rows.map(([first, ...cells]) => h('tr', {},
      h('th', { scope: 'row' }, cellContent(first)),
      cells.map((cell) => h('td', {}, cellContent(cell))))))));
}

function lessonPage(id) {
  const index = LESSONS.findIndex((l) => l.id === id);
  if (index < 0) return grammarList();
  const lesson = LESSONS[index];
  const following = LESSONS[index + 1];
  show(
    h('header', { class: 'session-header' },
      h('a', { class: 'close', href: '#/grammar' }, 'До списку'),
      h('span', { class: 'counter reader-place' }, `Урок ${index + 1} з ${LESSONS.length}`)),
    h('article', { class: 'lesson' },
      h('h1', {}, h('span', { lang: 'de' }, lesson.title), h('small', {}, lesson.titleUk)),
      lesson.blocks.map(lessonBlock)),
    h('a', { class: 'primary', href: `#/grammar-quiz/${id}` }, 'До вправ'),
    following ? h('a', { class: 'secondary', href: `#/grammar/${following.id}` }, 'Наступний урок') : null);
}

function grammarQuiz(id) {
  const lesson = LESSONS.find((l) => l.id === id);
  if (!lesson) return grammarList();
  const exit = `#/grammar/${id}`;
  const queue = shuffle(lesson.quiz);
  const total = queue.length;
  const missed = new Set();
  let done = 0;

  function question(item) {
    show(
      sessionHeader(done, total, exit),
      h('p', { class: 'quiz-sentence', lang: 'de' }, item.sentence.replace('___', '____')),
      h('div', { class: 'actions' }, shuffle(item.options).map((option) =>
        h('button', { class: 'secondary option', type: 'button', lang: 'de', onclick: () => result(item, option) }, option))));
  }

  function result(item, chosen) {
    const correct = chosen === item.answer;
    countAnswer();
    queue.shift();
    if (correct) done += 1;
    else {
      missed.add(item);
      queue.push(item);
    }
    const [before, after] = item.sentence.split('___');
    show(
      sessionHeader(done, total, exit),
      h('div', { class: `sentence-result ${correct ? 'right' : 'wrong'}`, role: 'status' },
        h('strong', {}, correct ? 'Правильно' : 'Правильний варіант'),
        h('p', { class: 'sentence', lang: 'de' }, before, h('mark', {}, item.answer), after),
        correct ? null : h('p', { class: 'attempt' }, 'У тебе: ', h('span', { lang: 'de' }, chosen)),
        h('p', { class: 'why' }, item.why)),
      h('div', { class: 'actions' },
        speakButton((before + item.answer + after).replace(/\(.*?\)/g, '')),
        h('button', { class: 'primary', type: 'button', onclick: next }, 'Далі')));
  }

  function next() {
    if (queue.length) return question(queue[0]);
    const score = total - missed.size;
    state.grammar[id] = Math.max(state.grammar[id] ?? 0, score);
    persist();
    finish('Fertig!', `${score} з ${total} з першої спроби.`, () => grammarQuiz(id), { href: '#/grammar', label: 'До списку уроків' });
  }
  next();
}

// ---------- Читання ----------

function library() {
  const partLink = (part, note) => h('li', {}, h('a', { href: `#/read/${part.id}` },
    h('span', { class: 'text-title', lang: 'de' }, part.title),
    h('span', { class: 'text-note' }, note),
    state.read[part.id] ? h('span', { class: 'text-done' }, 'прочитано') : null));

  show(
    h('header', { class: 'page-header' },
      h('h1', {}, 'Читання'),
      h('a', { class: 'secondary', href: '#/read/new' }, 'Додати текст')),
    h('p', { class: 'note' }, 'Торкнися слова в тексті, щоб побачити переклад і зберегти його у «Мої слова».'),
    state.texts.length ? [
      h('h2', {}, 'Мої тексти'),
      h('ul', { class: 'texts' }, state.texts.map((t) => partLink(t, wordsCount(t.body.split(/\s+/).length)))),
    ] : [],
    h('h2', {}, 'Короткі статті'),
    h('ul', { class: 'texts' }, TEXTS.filter((t) => !t.isBook)
      .map((t) => partLink(t.parts[0], `${t.titleUk}, ${t.level}`))),
    TEXTS.filter((t) => t.isBook).flatMap((t) => [
      h('h2', {}, h('span', { lang: 'de' }, t.title)),
      h('p', { class: 'note' }, `Маленька книжка «${t.titleUk}», ${t.level}`),
      h('ul', { class: 'texts' }, t.parts.map((part, i) => partLink(part, `Розділ ${i + 1}. ${part.titleUk}`))),
    ]));
}

function editText(id) {
  const existing = state.texts.find((t) => t.id === id);
  const title = h('input', { name: 'title', value: existing?.title ?? '', lang: 'de', autocomplete: 'off' });
  const body = h('textarea', { name: 'body', rows: 12, lang: 'de', required: true, autocapitalize: 'off' }, existing?.body ?? '');

  const submit = (event) => {
    event.preventDefault();
    const text = cleanText(body.value);
    if (!/\p{L}/u.test(text)) return toast('Встав німецький текст.');
    if (text.length > MAX_TEXT_LENGTH) {
      return toast(`Текст задовгий: ${text.length} знаків із ${MAX_TEXT_LENGTH} можливих. Поділи його на частини.`);
    }
    const firstLine = text.split('\n')[0];
    const saved = {
      id: existing?.id ?? `text-${Date.now()}`,
      title: cleanText(title.value) || (firstLine.length > 50 ? `${firstLine.slice(0, 50).trim()}…` : firstLine),
      body: text,
    };
    const before = state.texts;
    state.texts = existing ? before.map((t) => (t === existing ? saved : t)) : [saved, ...before];
    if (!save(state)) {
      state.texts = before;
      return toast('Текст не вміщується в пам’ять. Видали якийсь зі старих.');
    }
    location.hash = `#/read/${saved.id}`;
  };

  const remove = () => {
    if (!confirm('Видалити цей текст? Збережені з нього слова залишаться.')) return;
    state.texts = state.texts.filter((t) => t !== existing);
    delete state.read[existing.id];
    persist();
    location.hash = '#/read';
  };

  show(
    h('header', { class: 'page-header' }, h('h1', {}, existing ? 'Змінити текст' : 'Новий текст')),
    h('form', { onsubmit: submit },
      h('label', {}, 'Назва (можна пропустити)', title),
      h('label', {}, 'Німецький текст', body),
      h('button', { class: 'primary', type: 'submit' }, existing ? 'Зберегти' : 'Зберегти й читати'),
      existing ? h('button', { class: 'secondary danger', type: 'button', onclick: remove }, 'Видалити текст') : null,
      h('a', { class: 'secondary', href: existing ? `#/read/${existing.id}` : '#/read' }, 'Скасувати')));
}

const translateUrl = (text) =>
  `https://translate.google.com/?${new URLSearchParams({ sl: 'de', tl: 'uk', op: 'translate', text })}`;

/** Слово з «Моїх слів», яке відповідає словниковій статті, якщо його вже збережено. */
function findSaved(entry) {
  return myWords().find((w) => w === entry || (w.de === entry.de && w.article === entry.article));
}

function saveFromText(entry, sentence) {
  let { id } = entry;
  if (id) state.saved.push(id);
  else {
    id = `own-${Date.now()}`;
    const { article, de, forms, uk, seen } = entry;
    state.own.unshift({ id, topic: 'own', article, de, forms, uk, seen, ex: sentence.de, exUk: sentence.uk });
  }
  // Збережене слово має з’явитися вже в наступному занятті.
  state.cards[id] ??= { box: 0, due: dayNumber() };
  persist();
}

function removeSaved(word) {
  if (word.topic === 'own') return removeOwnWord(word);
  state.saved = state.saved.filter((id) => id !== word.id);
  persist();
}

function reader(partId) {
  const own = state.texts.find((t) => t.id === partId);
  const text = own
    ? { level: 'Мій текст', parts: [{ ...own, paragraphs: ownParagraphs(own.body) }] }
    : TEXTS.find((t) => t.parts.some((p) => p.id === partId));
  if (!text) return library();
  const index = text.parts.findIndex((p) => p.id === partId);
  const part = text.parts[index];
  const nextPart = text.parts[index + 1];
  const wordButtons = [];
  const sheet = h('section', { class: 'sheet', 'aria-label': 'Переклад слова', hidden: true });

  // Слова, перекладені вручну, впізнаємо і за словниковою формою, і за тією, що була в тексті.
  let ownEntries;
  const resolve = (token) => lookup(token) ?? ownEntries.get(token);

  const markSaved = () => {
    const mine = myWords();
    const keys = new Set(mine.map((w) => fullForm(w)));
    ownEntries = new Map(state.own.flatMap((w) => [[w.de, w], [w.seen ?? w.de, w]]));
    for (const { button, token } of wordButtons) {
      const entry = resolve(token);
      button.classList.toggle('saved', Boolean(entry) && keys.has(fullForm(entry)));
    }
  };

  function close() {
    sheet.hidden = true;
    for (const { button } of wordButtons) button.classList.remove('active');
  }

  /** Слова немає у словнику: пропонуємо подивитися переклад і зберегти власний. */
  function unknownWord(token, sentence, refresh) {
    const isNoun = /^\p{Lu}/u.test(token);
    const article = h('select', { 'aria-label': 'Артикль' },
      [['', 'без артикля'], ['der', 'der'], ['die', 'die'], ['das', 'das']]
        .map(([value, label]) => h('option', { value }, label)));
    const de = h('input', { value: token, lang: 'de', 'aria-label': 'Слово німецькою', autocapitalize: 'off', autocomplete: 'off' });
    const uk = h('input', { placeholder: 'Твій переклад', 'aria-label': 'Переклад', autocapitalize: 'off', autocomplete: 'off' });
    const submit = (event) => {
      event.preventDefault();
      const entry = { article: article.value, de: cleanText(de.value), forms: '', uk: cleanText(uk.value), seen: token };
      if (!entry.de || !entry.uk) return toast('Заповни слово і переклад.');
      saveFromText(entry, sentence);
      refresh();
    };
    return [
      h('div', { class: 'sheet-head' },
        h('strong', { class: 'sheet-word', lang: 'de' }, token),
        h('button', { class: 'sheet-close', type: 'button', onclick: close }, 'Закрити')),
      h('p', { class: 'note' }, 'Цього слова ще немає у словнику.'),
      h('div', { class: 'speak-row' },
        speakButton(token),
        h('a', { class: 'speak', href: translateUrl(token), target: '_blank', rel: 'noopener noreferrer' }, 'Google Перекладач')),
      h('form', { class: 'sheet-form', onsubmit: submit },
        h('div', { class: 'speak-row' }, isNoun ? article : null, de),
        uk,
        h('button', { class: 'primary', type: 'submit' }, 'Зберегти слово')),
    ];
  }

  function reveal(button) {
    sheet.hidden = false;
    // Панель не повинна закривати слово, якого торкнулися.
    const overlap = button.getBoundingClientRect().bottom + 16 - sheet.getBoundingClientRect().top;
    if (overlap > 0) scrollBy({ top: overlap });
  }

  function open(button, token, sentence) {
    for (const other of wordButtons) other.button.classList.toggle('active', other.button === button);
    const entry = resolve(token);
    if (!entry) {
      const refresh = () => { markSaved(); open(button, token, sentence); };
      sheet.replaceChildren(...unknownWord(token, sentence, refresh));
      return reveal(button);
    }
    const saved = findSaved(entry);
    const toggle = () => {
      if (saved) removeSaved(saved);
      else saveFromText(entry, sentence);
      markSaved();
      open(button, token, sentence);
    };
    sheet.replaceChildren(...[
      h('div', { class: 'sheet-head' },
        entry.article ? shield(entry.article) : null,
        h('strong', { class: 'sheet-word', lang: 'de' }, entry.de),
        h('button', { class: 'sheet-close', type: 'button', onclick: close }, 'Закрити')),
      formsLine(entry),
      h('p', { class: 'sheet-meaning', role: 'status' }, entry.uk),
      sentence.uk ? h('p', { class: 'note' }, sentence.uk) : null,
      h('div', { class: 'speak-row' },
        speakButton(fullForm(entry)),
        entry.isName ? null : h('button', { class: saved ? 'secondary' : 'primary', type: 'button', onclick: toggle },
          saved ? 'Прибрати з моїх слів' : 'Зберегти слово')),
    ].filter(Boolean));
    reveal(button);
  }

  const sentenceNodes = (sentence) => [...tokenize(sentence.de).map(({ text: token, isWord }) => {
    if (!isWord) return token;
    const button = h('button', { class: 'w', type: 'button', onclick: () => open(button, token, sentence) }, token);
    wordButtons.push({ button, token });
    return button;
  }), ' '];

  const listen = (sentences) => (canSpeak ? h('button', { class: 'link', type: 'button',
    onclick: () => speak(sentences.map((s) => s.de).join(' ')) }, 'Послухати') : null);

  const ownParagraph = (sentences) => h('div', { class: 'paragraph' },
    h('p', { lang: 'de' }, sentences.flatMap(sentenceNodes)),
    h('div', { class: 'paragraph-tools' },
      h('a', { class: 'link', target: '_blank', rel: 'noopener noreferrer',
        href: translateUrl(sentences.map((s) => s.de).join(' ').slice(0, 1500)) }, 'Google Перекладач'),
      listen(sentences)));

  const paragraph = (sentences) => {
    const translation = h('p', { class: 'paragraph-uk', hidden: true }, sentences.map((s) => s.uk).join(' '));
    const toggle = h('button', { class: 'link', type: 'button', 'aria-expanded': 'false', onclick: () => {
      translation.hidden = !translation.hidden;
      toggle.textContent = translation.hidden ? 'Переклад' : 'Сховати переклад';
      toggle.setAttribute('aria-expanded', String(!translation.hidden));
    } }, 'Переклад');
    return h('div', { class: 'paragraph' },
      h('p', { lang: 'de' }, sentences.flatMap(sentenceNodes)),
      translation,
      h('div', { class: 'paragraph-tools' }, toggle, listen(sentences)));
  };

  const finishPart = () => {
    state.read[part.id] = true;
    persist();
    location.hash = nextPart ? `#/read/${nextPart.id}` : '#/read';
  };

  show(
    h('header', { class: 'session-header' },
      h('a', { class: 'close', href: '#/read' }, 'До списку'),
      h('span', { class: 'counter reader-place' }, text.isBook ? `Розділ ${index + 1} з ${text.parts.length}` : text.level)),
    h('article', { class: 'reader' },
      h('h1', { lang: 'de' }, part.title),
      part.paragraphs.map(own ? ownParagraph : paragraph)),
    h('button', { class: 'primary', type: 'button', onclick: finishPart },
      nextPart ? 'Наступний розділ' : 'Прочитано'),
    own ? h('a', { class: 'secondary', href: `#/edit-text/${own.id}` }, 'Змінити або видалити текст') : null,
    sheet);
  markSaved();
}

// ---------- Словник ----------

let search = '';

const fold = (text) => text.toLowerCase()
  .replaceAll('ä', 'a').replaceAll('ö', 'o').replaceAll('ü', 'u').replaceAll('ß', 'ss');

function dictionary() {
  const list = h('ul', { class: 'word-list' });
  const summary = h('p', { class: 'note', role: 'status' });
  const more = h('button', { class: 'secondary', type: 'button', onclick: () => addPage() }, 'Показати ще');
  let found = [];

  function fill() {
    const query = fold(search.trim());
    const mine = myWords();
    const rest = WORDS.filter((w) => !mine.includes(w));
    const matches = [...mine, ...rest].filter((w) => fold(`${fullForm(w)} ${w.uk}`).includes(query));
    // Спершу слова, які починаються з набраного: «ei» має показати das Ei, а не arbeiten.
    const startsWithQuery = (w) => [w.de, fullForm(w), w.uk].some((text) => fold(text).startsWith(query));
    found = [...matches.filter(startsWithQuery), ...matches.filter((w) => !startsWithQuery(w))];
    summary.textContent = found.length ? wordsCount(found.length) : 'Нічого не знайдено. Можеш додати це слово сам.';
    list.replaceChildren();
    addPage();
  }

  /** Тисячі рядків одразу гальмували б телефон, тому додаємо їх частинами. */
  function addPage() {
    const shown = list.children.length;
    more.hidden = shown + WORDS_PER_PAGE >= found.length;
    list.append(...found.slice(shown, shown + WORDS_PER_PAGE).map(wordRow));
  }

  show(
    h('header', { class: 'page-header' },
      h('h1', {}, 'Словник'),
      h('a', { class: 'secondary', href: '#/edit' }, 'Додати слово')),
    h('input', { type: 'search', placeholder: 'Німецькою або українською', 'aria-label': 'Пошук слова',
      autocapitalize: 'off', autocomplete: 'off', value: search,
      oninput: (event) => { search = event.target.value; fill(); } }),
    summary,
    list,
    more);
  fill();
}

function editWord(id) {
  const existing = state.own.find((w) => w.id === id);
  const word = existing ?? { article: '', de: '', forms: '', uk: '', ex: '', exUk: '' };

  const field = (name, label, props = {}) => h('label', {}, label,
    h('input', { name, value: word[name], autocomplete: 'off', ...props }));

  const submit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(
      [...new FormData(event.target)].map(([key, value]) => [key, value.trim().replace(/\s+/g, ' ')]));
    if (!data.de || !data.uk) return toast('Заповни слово і переклад.');
    const saved = { ...existing, ...data, topic: 'own', id: existing?.id ?? `own-${Date.now()}` };
    state.own = existing ? state.own.map((w) => (w === existing ? saved : w)) : [saved, ...state.own];
    persist();
    toast('Слово збережено.');
    location.hash = '#/words';
  };

  const remove = () => {
    removeOwnWord(existing);
    toast('Слово видалено.');
    location.hash = '#/words';
  };

  show(
    h('header', { class: 'page-header' }, h('h1', {}, existing ? 'Змінити слово' : 'Нове слово')),
    h('form', { onsubmit: submit },
      h('fieldset', {},
        h('legend', {}, 'Артикль'),
        ['', 'der', 'die', 'das'].map((article) => h('label', { class: 'radio' },
          h('input', { type: 'radio', name: 'article', value: article, checked: word.article === article }),
          article || 'немає'))),
      field('de', 'Слово німецькою', { lang: 'de', required: true, autocapitalize: 'off' }),
      field('forms', 'Множина або форми дієслова (можна пропустити)', { lang: 'de', autocapitalize: 'off' }),
      field('uk', 'Переклад', { required: true, autocapitalize: 'off' }),
      field('ex', 'Речення німецькою (можна пропустити)', { lang: 'de' }),
      field('exUk', 'Переклад речення (можна пропустити)'),
      h('button', { class: 'primary', type: 'submit' }, 'Зберегти'),
      existing ? h('button', { class: 'secondary danger', type: 'button', onclick: remove }, 'Видалити слово') : null,
      h('a', { class: 'secondary', href: '#/words' }, 'Скасувати')));
}

// ---------- Прогрес і налаштування ----------

async function exportBackup() {
  const file = new File([serialize(state)], 'wortschild.json', { type: 'application/json' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  const url = URL.createObjectURL(file);
  h('a', { href: url, download: file.name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

async function importBackup(event) {
  const [file] = event.target.files;
  if (!file) return;
  try {
    const restored = parseBackup(await file.text());
    if (!confirm('Замінити поточний прогрес даними з файлу?')) return;
    state = restored;
    persist();
    settings();
    toast('Прогрес відновлено.');
  } catch {
    toast('Це не схоже на копію прогресу з цього застосунку.');
  } finally {
    event.target.value = '';
  }
}

function settings() {
  const today = dayNumber();
  const words = allWords();
  const started = words.filter((w) => state.cards[w.id]).length;
  const learned = words.filter(isLearned).length;
  const row = (label, value) => h('div', {}, h('dt', {}, label), h('dd', {}, value));

  const direction = (value, label) => h('label', { class: 'radio' },
    h('input', { type: 'radio', name: 'direction', value, checked: state.direction === value,
      onchange: () => { state.direction = value; persist(); } }), label);

  show(
    h('header', { class: 'page-header' }, h('h1', {}, 'Прогрес')),
    h('dl', { class: 'stats' },
      row('Вивчено', `${learned} з ${words.length}`),
      row('У роботі', String(started - learned)),
      row('Відповідей сьогодні', String(state.days[today] ?? 0)),
      row('Днів поспіль', String(streak(state.days, today)))),
    h('p', { class: 'note' }, 'Слово вважається вивченим, коли наступне повторення аж за тиждень або пізніше.'),
    h('fieldset', {},
      h('legend', {}, 'Що показувати на картці спочатку'),
      direction('de', 'Німецьке слово'),
      direction('uk', 'Український переклад')),
    h('h2', {}, 'Резервна копія'),
    h('p', {}, 'Прогрес, твої слова і тексти зберігаються лише на цьому телефоні. Збережи копію, щоб перенести його на інший.'),
    h('div', { class: 'backup' },
      h('button', { class: 'secondary', type: 'button', onclick: exportBackup }, 'Зберегти копію'),
      h('label', { class: 'secondary file' }, 'Відновити з копії',
        h('input', { type: 'file', accept: '.json,application/json', onchange: importBackup }))));
}

// ---------- Навігація ----------

const route = () => location.hash.replace(/^#\/?/, '');

function render() {
  const [page, param] = route().split('/');
  const isReader = page === 'read' && Boolean(param) && param !== 'new';
  const read = isReader ? () => reader(param) : param === 'new' ? () => editText() : library;
  const session = {
    cards: cardsSession,
    review: () => reviewSession(param),
    'review-seen': () => reviewSession(param, true),
    articles: () => articlesSession(param),
    sentences: () => sentencesSession(param),
    'grammar-quiz': () => grammarQuiz(param),
  }[page];
  const view = session ?? { read, topic: () => topicPage(param), grammar: param ? () => lessonPage(param) : grammarList, words: dictionary, edit: () => editWord(param), 'edit-text': () => editText(param), settings }[page] ?? home;
  if (canSpeak) speechSynthesis.cancel();

  document.body.classList.toggle('in-session', Boolean(session) || isReader || (page === 'grammar' && Boolean(param)));
  const section = { edit: 'words', 'edit-text': 'read', grammar: '', topic: '' }[page] ?? page;
  for (const tab of tabs.children) {
    if (tab.hash === `#/${section}`) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  view();
  scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();

navigator.storage?.persist?.().catch(() => {});
navigator.serviceWorker?.register('sw.js').catch(() => {});
