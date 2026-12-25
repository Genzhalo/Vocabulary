// Інтервальне повторення за системою Лейтнера: що вища коробка, то рідше слово.

export const INTERVALS = [0, 1, 3, 7, 14, 30, 60]; // днів до наступного показу
export const LEARNED_BOX = 3;

const STEP = { good: 1, easy: 2 };

/** Номер календарного дня за місцевим часом. */
export function dayNumber(date = new Date()) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5;
}

/** Новий стан картки { box, due } після відповіді 'again', 'good' або 'easy'. */
export function schedule(card, grade, today) {
  const box = grade === 'again' ? 0 : Math.min((card?.box ?? 0) + STEP[grade], INTERVALS.length - 1);
  return { box, due: today + INTERVALS[box] };
}

/** Які слова час повторити і які ще жодного разу не показували. */
export function splitByDue(words, cards, today) {
  return {
    due: words.filter((w) => cards[w.id] && cards[w.id].due <= today),
    fresh: words.filter((w) => !cards[w.id]),
  };
}

/** Скільки днів поспіль були заняття. Сьогодні ще можна встигнути, тому серія не згорає зранку. */
export function streak(days, today) {
  let day = days[today] ? today : today - 1;
  let count = 0;
  while (days[day]) {
    count += 1;
    day -= 1;
  }
  return count;
}

export function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
