/*
 * What a user's own compose file says about its sequences, for the finder:
 * the comment at the end of a line names the result ("|" adds search
 * words), and Compose Compose and letters is a name typed after Compose,
 * which wins over a built-in one.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {Session} = require('./harness');

const WITHOUT = 'include "%L"\n';

async function session(file) {
  const s = new Session();
  s.storage.areas.sync.set('finderDelayMs', 60000);
  if (file) s.setComposeFile(file);
  s.start();
  await s.settle();
  s.worker.focus();
  await s.settle();
  return s;
}

const texts = (s) => s.rec.commits.map((c) => c.text).join('');
const rows = (s) => s.rec.ui.candidates.map((r) => r.candidate);

async function search(s, query) {
  await s.compose();
  await s.tapNamed('Tab');
  for (const ch of query) await s.tap(ch);
}

/** Compose, the name, then Space (which ends a name that could grow). */
async function byName(s, name) {
  await s.compose();
  for (const ch of name) await s.tap(ch);
  await s.tap(' ');
}

test('a comment names a sequence of the user\'s file; "|" adds keywords', async () => {
  const s = await session(WITHOUT + '<Multi_key> <x> <q> : "⛄"  # frosty friend | snowy\n');
  await search(s, 'frosty');
  assert.equal(rows(s)[0], '⛄');
  assert.equal(s.rec.ui.candidates[0].annotation, 'frosty friend');
  const t = await session(WITHOUT + '<Multi_key> <x> <q> : "⛄"  # frosty friend | snowy\n');
  await search(t, 'snowy');
  assert.equal(rows(t)[0], '⛄');
});

test('an all-capitals comment, as X11 writes them, is a lowercase name', async () => {
  const s = await session(WITHOUT + '<Multi_key> <x> <q> : "⛄"  # SNOWMAN WITHOUT SNOW\n');
  await search(s, 'without snow');
  assert.equal(rows(s)[0], '⛄');
  assert.equal(s.rec.ui.candidates[0].annotation, 'snowman without snow');
});

test('a comment on a built-in character adds a search word, not a new name', async () => {
  const s = await session(WITHOUT + '<Multi_key> <x> <q> : "€"  # schmeckles\n');
  await search(s, 'schmeckles');
  assert.equal(rows(s)[0], '€');
  assert.notEqual(s.rec.ui.candidates[0].annotation, 'schmeckles');
});

test('Compose Compose and letters in the user\'s file is a name after one Compose', async () => {
  const s = await session(WITHOUT + '<Multi_key> <Multi_key> <q> <z> <w> <x> : "⛄"\n');
  await byName(s, 'qzwx');
  assert.ok(texts(s).startsWith('⛄'), JSON.stringify(texts(s)));
});

test('the user\'s name wins over a built-in one', async () => {
  const s = await session(WITHOUT + '<Multi_key> <Multi_key> <f> <i> <r> <e> : "🚒"\n');
  await byName(s, 'fire');
  assert.ok(texts(s).startsWith('🚒'), JSON.stringify(texts(s)));
});
