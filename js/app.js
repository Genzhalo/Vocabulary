import { TOPICS, WORDS } from './words.js';
import { INTERVALS, LEARNED_BOX, dayNumber, schedule, shuffle, splitByDue, streak } from './srs.js';
import { articleHint } from './hints.js';
import { load, parseBackup, save, serialize } from './store.js';

const NEW_PER_SESSION = 10;
const CARDS_PER_SESSION = 20;
const ROUND_LENGTH = 10;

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
  app.replaceChildren(...children.filter(Boolean));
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
const topicWords = (id) => (id === 'all' ? allWords() : allWords().filter((w) => w.topic === id));
const hasGender = (w) => w.article !== '' && w.forms !== 'nur Plural';
const isLearned = (w) => (state.cards[w.id]?.box ?? 0) >= LEARNED_BOX;
const fullForm = (w) => (w.article ? `${w.article} ${w.de}` : w.de);

function topics() {
  return state.own.length ? [...TOPICS, { id: 'own', title: 'Мої слова' }] : TOPICS;
}

function currentTopic() {
  return topics().find((t) => t.id === state.topic) ?? { id: 'all', title: 'Усі теми' };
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
    h('p', { class: 'translation' }, w.exUk));
}

/** Довгі слова зменшуємо, щоб вони не вилазили за межі таблички. */
function sizeClass(text) {
  const longest = Math.max(...text.split(/\s/).map((part) => part.length));
  if (longest > 15 || text.length > 26) return 'small';
  return longest > 10 || text.length > 16 ? 'medium' : '';
}

function sessionHeader(done, total) {
  return h('header', { class: 'session-header' },
    h('a', { class: 'close', href: '#/' }, 'Завершити'),
    h('progress', { max: total, value: done, 'aria-label': 'Прогрес заняття' }),
    h('span', { class: 'counter' }, `${done} / ${total}`));
}

function finish(title, text, again) {
  show(h('section', { class: 'finish' },
    h('div', { class: 'plate' }, h('h1', { class: 'plate-word medium' }, title)),
    h('p', {}, text),
    h('button', { class: 'primary', type: 'button', onclick: again }, 'Ще одне заняття'),
    h('a', { class: 'secondary', href: '#/' }, 'На головну')));
}

function emptySession(text) {
  show(h('section', { class: 'finish' },
    h('h1', {}, 'Тут поки порожньо'),
    h('p', {}, text),
    h('a', { class: 'primary', href: '#/' }, 'Вибрати іншу тему')));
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

  const topicRow = ({ id, title }) => {
    const list = topicWords(id);
    const learned = list.filter(isLearned).length;
    const select = () => {
      state.topic = id;
      persist();
      home();
      scrollTo(0, 0);
    };
    return h('li', {}, h('button', { type: 'button', 'aria-pressed': String(id === topic.id), onclick: select },
      h('span', {}, title),
      h('span', { class: 'topic-count' }, `${learned} / ${list.length}`),
      h('progress', { max: list.length, value: learned, 'aria-hidden': 'true' })));
  };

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
      mode('#/sentences', 'Речення', 'Склади зі слів')),
    h('h2', {}, 'Теми'),
    h('p', { class: 'note' }, 'Число показує, скільки слів уже вивчено.'),
    h('ul', { class: 'topics' }, [{ id: 'all', title: 'Усі теми' }, ...topics()].map(topicRow)));
}

// ---------- Флеш-картки ----------

function cardsSession() {
  const today = dayNumber();
  const words = topicWords(currentTopic().id);
  const { due, fresh } = splitByDue(words, state.cards, today);
  const repeats = shuffle(due).slice(0, CARDS_PER_SESSION);
  const room = Math.min(NEW_PER_SESSION, CARDS_PER_SESSION - repeats.length);
  let queue = [...repeats, ...shuffle(fresh).slice(0, room)];
  // Усе повторено наперед: даємо позачергову практику, яка не зсуває розклад уперед.
  const extra = queue.length === 0;
  if (extra) queue = shuffle(words).slice(0, ROUND_LENGTH);
  if (!queue.length) return emptySession('У цій темі ще немає слів.');

  const total = queue.length;
  let done = 0;

  const answer = (grade) => {
    const word = queue.shift();
    if (!extra || grade === 'again') state.cards[word.id] = schedule(state.cards[word.id], grade, today);
    countAnswer();
    if (grade === 'again') queue.splice(Math.min(3, queue.length), 0, word);
    else done += 1;
    next();
  };

  const gradeButton = (word, grade, label) => {
    const days = INTERVALS[schedule(state.cards[word.id], grade, today).box];
    const when = grade === 'again' ? 'ще раз зараз' : extra ? 'далі' : `через ${days === 1 ? 'день' : daysCount(days)}`;
    return h('button', { type: 'button', class: grade, onclick: () => answer(grade) },
      h('strong', {}, label), h('span', {}, when));
  };

  function front(word) {
    const german = state.direction === 'de';
    const text = german ? word.de : word.uk;
    show(
      sessionHeader(done, total),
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
      sessionHeader(done, total),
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
    else finish('Fertig!', `${wordsCount(total)} пройдено. Застосунок сам покаже їх знову, коли прийде час.`, cardsSession);
  }
  next();
}

// ---------- Артиклі ----------

function articlesSession() {
  const nouns = topicWords(currentTopic().id).filter(hasGender);
  if (!nouns.length) return emptySession('У цій темі немає іменників, тож артиклі тренувати ні на чому.');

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
      sessionHeader(done, total),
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
      sessionHeader(done, total),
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
    else finish('Fertig!', `${total - missed.size} з ${total} артиклів з першої спроби.`, articlesSession);
  }
  next();
}

// ---------- Речення ----------

function sentencesSession() {
  const words = topicWords(currentTopic().id).filter((w) => w.ex.split(' ').length > 2);
  if (!words.length) return emptySession('У цій темі ще немає речень.');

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
        sessionHeader(done, total),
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
      sessionHeader(done, total),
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
    else finish('Fertig!', `${firstTry} з ${total} речень з першої спроби.`, sentencesSession);
  }
  next();
}

// ---------- Словник ----------

let search = '';

const fold = (text) => text.toLowerCase()
  .replaceAll('ä', 'a').replaceAll('ö', 'o').replaceAll('ü', 'u').replaceAll('ß', 'ss');

function dictionary() {
  const list = h('ul', { class: 'word-list' });
  const summary = h('p', { class: 'note', role: 'status' });

  function fill() {
    const query = fold(search.trim());
    const found = [...state.own, ...WORDS].filter((w) => fold(`${fullForm(w)} ${w.uk}`).includes(query));
    summary.textContent = found.length ? wordsCount(found.length) : 'Нічого не знайдено. Можеш додати це слово сам.';
    list.replaceChildren(...found.map((w) => h('li', {}, h('details', {},
      h('summary', {},
        w.article ? shield(w.article) : h('span', { class: 'shield none' }),
        h('span', { class: 'word-de', lang: 'de' }, w.de),
        h('span', { class: 'word-uk' }, w.uk)),
      formsLine(w),
      example(w),
      h('div', { class: 'speak-row' },
        speakButton(fullForm(w), 'Слово'),
        w.ex ? speakButton(w.ex, 'Речення') : null,
        w.topic === 'own' ? h('a', { class: 'speak', href: `#/edit/${w.id}` }, 'Змінити') : null)))));
  }

  show(
    h('header', { class: 'page-header' },
      h('h1', {}, 'Словник'),
      h('a', { class: 'secondary', href: '#/edit' }, 'Додати слово')),
    h('input', { type: 'search', placeholder: 'Німецькою або українською', 'aria-label': 'Пошук слова',
      autocapitalize: 'off', autocomplete: 'off', value: search,
      oninput: (event) => { search = event.target.value; fill(); } }),
    summary,
    list);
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
    const saved = { ...data, topic: 'own', id: existing?.id ?? `own-${Date.now()}` };
    state.own = existing ? state.own.map((w) => (w === existing ? saved : w)) : [saved, ...state.own];
    persist();
    toast('Слово збережено.');
    location.hash = '#/words';
  };

  const remove = () => {
    state.own = state.own.filter((w) => w !== existing);
    delete state.cards[existing.id];
    delete state.articles[existing.id];
    persist();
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
    h('p', {}, 'Прогрес зберігається лише на цьому телефоні. Збережи копію, щоб перенести його на інший.'),
    h('div', { class: 'backup' },
      h('button', { class: 'secondary', type: 'button', onclick: exportBackup }, 'Зберегти копію'),
      h('label', { class: 'secondary file' }, 'Відновити з копії',
        h('input', { type: 'file', accept: '.json,application/json', onchange: importBackup }))));
}

// ---------- Навігація ----------

const route = () => location.hash.replace(/^#\/?/, '');

function render() {
  const [page, param] = route().split('/');
  const session = { cards: cardsSession, articles: articlesSession, sentences: sentencesSession }[page];
  const view = session ?? { words: dictionary, edit: () => editWord(param), settings }[page] ?? home;
  if (canSpeak) speechSynthesis.cancel();

  document.body.classList.toggle('in-session', Boolean(session));
  const section = page === 'edit' ? 'words' : page;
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
