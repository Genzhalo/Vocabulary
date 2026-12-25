// Словник зібраний із трьох файлів, по одному на рівень: words-a1.js, words-a2.js, words-b1.js.
// Тема — це [id, назва, рядки]. Один рядок — одне слово, поля розділені знаком «|»:
//   іменник:  артикль | слово | множина (– якщо немає) | переклад | речення | переклад речення
//   інше:     -       | слово | форми (або порожньо)   | переклад | речення | переклад речення
// Слово має бути унікальним у межах усіх рівнів: за ним зберігається прогрес,
// тож перейменування слова скидає прогрес, а перенесення в іншу тему — ні.

import { A1 } from './words-a1.js';
import { A2 } from './words-a2.js';
import { B1 } from './words-b1.js';

const RAW = [
  ...A1.map((topic) => ['A1', ...topic]),
  ...A2.map((topic) => ['A2', ...topic]),
  ...B1.map((topic) => ['B1', ...topic]),
];

export const TOPICS = RAW.map(([level, id, title]) => ({ id, title, level }));

export const WORDS = RAW.flatMap(([, topic, , text]) =>
  text.trim().split('\n').map((line) => {
    const [article, de, forms, uk, ex, exUk] = line.split('|');
    return { id: de, topic, article: article === '-' ? '' : article, de, forms, uk, ex, exUk };
  }),
);
