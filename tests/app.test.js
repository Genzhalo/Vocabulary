import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { TOPICS, WORDS } from '../js/words.js';
import { dayNumber, schedule, splitByDue, streak } from '../js/srs.js';
import { articleHint } from '../js/hints.js';
import { normalize, parseBackup, serialize } from '../js/store.js';

const root = new URL('../', import.meta.url);

test('кожне слово заповнене і не повторюється', () => {
  assert.equal(new Set(WORDS.map((w) => w.id)).size, WORDS.length);
  for (const w of WORDS) {
    assert.ok(['', 'der', 'die', 'das'].includes(w.article), w.de);
    assert.ok(w.de && w.uk && w.ex && w.exUk, w.de);
    assert.ok(!w.exUk.includes('|'), w.de);
    assert.ok(!w.article || w.forms, `${w.de}: немає множини`);
    assert.ok(TOPICS.some((t) => t.id === w.topic), w.de);
  }
});

test('відповіді зсувають картку на правильний день', () => {
  assert.deepEqual(schedule(undefined, 'good', 100), { box: 1, due: 101 });
  assert.deepEqual(schedule(undefined, 'easy', 100), { box: 2, due: 103 });
  assert.deepEqual(schedule({ box: 4, due: 100 }, 'again', 100), { box: 0, due: 100 });
  assert.deepEqual(schedule({ box: 6, due: 100 }, 'easy', 100), { box: 6, due: 160 });
});

test('на повторення потрапляють лише слова, для яких настав час', () => {
  const words = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  const cards = { a: { box: 1, due: 10 }, b: { box: 1, due: 11 } };
  const { due, fresh } = splitByDue(words, cards, 10);
  assert.deepEqual(due.map((w) => w.id), ['a']);
  assert.deepEqual(fresh.map((w) => w.id), ['c']);
});

test('серія не згорає, поки сьогоднішній день не минув', () => {
  assert.equal(streak({ 8: 1, 9: 1 }, 10), 2);
  assert.equal(streak({ 8: 1, 9: 1, 10: 1 }, 10), 3);
  assert.equal(streak({ 8: 1 }, 10), 0);
});

test('день змінюється опівночі за місцевим часом', () => {
  assert.equal(dayNumber(new Date(2026, 2, 30, 0, 1)) - dayNumber(new Date(2026, 2, 29, 23, 59)), 1);
});

test('підказки пояснюють артикль', () => {
  const hint = (de) => articleHint(WORDS.find((w) => w.de === de), WORDS);
  assert.match(hint('Kühlschrank'), /der Schrank/);
  assert.match(hint('Wohnung'), /-ung/);
  assert.match(hint('Mädchen'), /-chen/);
  assert.match(hint('Montag'), /Дні тижня/);
  assert.equal(hint('Tisch'), '');
});

test('копія прогресу відновлюється, а сміття відкидається', () => {
  const state = normalize({ cards: { Tisch: { box: 2, due: 5 }, Bett: 'x' }, direction: 'uk' });
  assert.deepEqual(Object.keys(state.cards), ['Tisch']);
  assert.deepEqual(parseBackup(serialize(state)), state);
  assert.throws(() => parseBackup('{}'));
  assert.throws(() => parseBackup('не json'));
});

test('service worker зберігає всі файли застосунку', () => {
  const sw = readFileSync(new URL('sw.js', root), 'utf8');
  for (const dir of ['css', 'js', 'fonts', 'icons']) {
    for (const file of readdirSync(new URL(dir, root)).filter((f) => f !== 'LICENSE')) {
      assert.ok(sw.includes(`'${dir}/${file}'`), `${dir}/${file} немає в sw.js`);
    }
  }
});
