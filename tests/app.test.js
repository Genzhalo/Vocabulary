import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { TOPICS, WORDS } from '../js/words.js';
import { dayNumber, schedule, splitByDue, streak } from '../js/srs.js';
import { TEXTS, cleanText, ownParagraphs, tokenize } from '../js/texts.js';
import { LESSONS } from '../js/grammar.js';
import { lookup } from '../js/glossary.js';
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
    assert.ok(TOPICS.some((t) => t.id === w.topic && t.level), w.de);
  }
});

test('кожен рівень має обіцяну кількість слів', () => {
  const size = (level) => {
    const topics = TOPICS.filter((t) => t.level === level).map((t) => t.id);
    return WORDS.filter((w) => topics.includes(w.topic)).length;
  };
  assert.ok(size('A1') >= 900);
  assert.ok(size('A2') >= 1000);
  assert.ok(size('B1') >= 1950);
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
  assert.match(hint('Notausgang'), /der Ausgang/);
  assert.equal(hint('Tisch'), '');
  assert.equal(hint('Preis'), '');
});

test('кожне речення в текстах має переклад, а кожне слово є у словнику', () => {
  const ids = TEXTS.flatMap((t) => t.parts.map((p) => p.id));
  assert.equal(new Set(ids).size, ids.length);
  for (const { parts } of TEXTS) {
    for (const sentence of parts.flatMap((p) => p.paragraphs.flat())) {
      assert.ok(sentence.de && sentence.uk, sentence.de);
      for (const { text } of tokenize(sentence.de).filter((t) => t.isWord)) {
        assert.ok(lookup(text)?.uk, `«${text}» у реченні: ${sentence.de}`);
      }
    }
  }
});

test('форма слова з тексту веде до словникової', () => {
  assert.equal(lookup('fährt').de, 'fahren');
  assert.equal(lookup('Kaffeehäusern').de, 'Kaffeehaus');
  assert.equal(lookup('Café').article, 'das');
  assert.equal(lookup('Jeden').de, 'jeder');
  assert.equal(lookup('Straße').id, 'Straße');
});

test('утворені форми теж знаходяться, а незнайоме слово ні', () => {
  assert.equal(lookup('gegangen').de, 'gehen');
  assert.equal(lookup('lernst').de, 'lernen');
  assert.equal(lookup('Hauses').de, 'Haus');
  assert.equal(lookup('Weg').article, 'der');
  assert.equal(lookup('weg').article, '');
  assert.equal(lookup('Quarkstrudel'), undefined);
});

test('вставлений текст ділиться на абзаци й речення', () => {
  const body = cleanText('  Hallo,  Welt! Wie geht es?\r\n\r\nGu\u00ADten Tag.  ');
  assert.equal(body, 'Hallo, Welt! Wie geht es?\nGuten Tag.');
  assert.deepEqual(ownParagraphs(body).map((p) => p.map((s) => s.de)),
    [['Hallo, Welt!', 'Wie geht es?'], ['Guten Tag.']]);
});

test('власні тексти потрапляють у копію, а пошкоджені відкидаються', () => {
  const texts = [{ id: 'text-1', title: 'A', body: 'Hallo.' }, { id: 'text-2', title: 'B' }];
  assert.deepEqual(parseBackup(serialize(normalize({ texts }))).texts, [texts[0]]);
});

test('уроки граматики мають рівні таблиці та повні вправи', () => {
  const written = ['js/grammar.js', 'js/grammar-cases.js', 'js/grammar-basics.js']
    .flatMap((file) => [...readFileSync(new URL(file, root), 'utf8').matchAll(/^  \['([\w-]+)', '[AB]\d'/gm)].map((m) => m[1]));
  assert.deepEqual(LESSONS.map((l) => l.id).sort(), written.sort());
  for (const { id, blocks, quiz } of LESSONS) {
    assert.ok(quiz.length >= 7, id);
    assert.equal(blocks[0].type, 'text', `${id}: спершу пояснення, а не таблиця`);
    assert.ok(blocks.some((b) => b.type === 'mistake'), id);
    const breakdowns = blocks.filter((b) => b.type === 'breakdown');
    assert.ok(breakdowns.length, id);
    for (const { de, parts } of breakdowns) {
      // Кожна названа частина справді є в реченні; «…» позначає пропуск, а «-» — основу слова.
      for (const { part } of parts) {
        for (const piece of part.split(/ … |, /)) assert.ok(de.toLowerCase().includes(piece.replace(/-$/, '').toLowerCase()), `${id}: ${part}`);
      }
    }
    for (const block of blocks) {
      const text = block.rows?.flat() ?? [block.text ?? block.uk ?? block.why];
      for (const part of text) assert.equal(part.split('*').length % 2, 1, `${id}: ${part}`);
      if (block.rows) assert.equal(new Set(block.rows.map((row) => row.length)).size, 1, `${id}: ${block.rows[0]}`);
    }
    for (const item of quiz) {
      assert.equal(item.sentence.split('___').length, 2, item.sentence);
      assert.equal(new Set(item.options).size, 3, item.sentence);
      assert.ok(item.why, item.sentence);
    }
  }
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
