/*
 * The extra emoji ("#@include emoji", emoji-extra.json). Examples are taken
 * from emoji-extra.json itself, so the tests follow the data as it is
 * reviewed. (Names from the user's own file: custom-names.test.js.)
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const {Session} = require('./harness');

const EXTRA = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'emoji-extra.json'), 'utf8'));
const WITH = 'include "%L"\n#@include emoji\n';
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

const named = EXTRA.filter((r) => r[5]);
const sample = [named[0], named[Math.floor(named.length / 2)], named[named.length - 1]];

test('the extra set is there and has typed names', () => {
  assert.ok(EXTRA.length > 1000, `${EXTRA.length} rows`);
  assert.ok(named.length > 100, `${named.length} with typed names`);
  for (const r of EXTRA) assert.deepEqual(r[0], [], 'by name only: no keys');
});

for (const r of sample) {
  const word = r[5].split(' ')[0];
  test(`with #@include emoji, Compose ${word} types ${r[1]}`, async () => {
    const s = await session(WITH);
    await byName(s, word);
    assert.ok(texts(s).startsWith(r[1]), JSON.stringify(texts(s)));
  });

  test(`without it, Compose ${word} does not type ${r[1]}`, async () => {
    const s = await session(WITHOUT);
    await byName(s, word);
    assert.ok(!texts(s).includes(r[1]), JSON.stringify(texts(s)));
  });
}

test('search finds an extra emoji by a CLDR keyword, shown with its name', async () => {
  // An emoji whose keyword is not a word of its name.
  const r = EXTRA.find((x) => !x[2].includes('skin tone') && x[3].split('|').some(
      (k) => /^[a-z]{5,}$/.test(k) && !x[2].includes(k)));
  const kw = r[3].split('|').find((k) => /^[a-z]{5,}$/.test(k) && !r[2].includes(k));
  const s = await session(WITH);
  await search(s, kw);
  const hit = s.rec.ui.candidates.find((c) => c.candidate === r[1]);
  assert.ok(hit, `${kw} finds ${r[1]} among ${rows(s).join(' ')}`);
  assert.equal(hit.annotation, r[2]);
});

test('skin-tone variants only show when the query asks for a tone', async () => {
  const base = EXTRA.find((x) => !x[2].includes(':') &&
      EXTRA.some((y) => y[2].startsWith(x[2] + ': ') && y[2].includes('skin tone')));
  const tone = EXTRA.find((y) => y[2] === base[2] + ': dark skin tone');
  let s = await session(WITH);
  await search(s, base[2]);
  assert.equal(rows(s)[0], base[1]);
  assert.ok(!rows(s).includes(tone[1]), 'no tones for a plain query');
  s = await session(WITH);
  await search(s, base[2] + ' dark');
  assert.equal(rows(s)[0], tone[1]);
});

test('with the extras on, a built-in name or letter sequence and Space types what it did', async () => {
  // Every built-in typed name and every built-in sequence of lowercase
  // letters that an extra name starts with, and some others: typed and
  // ended with Space, the result must not depend on the extras. (Without
  // the ending key it may now wait: "fire" for "fireworks".) One session
  // per setting types them all.
  const vm = require('vm');
  const run = async (file) => {
    const s = await session(file);
    const words = vm.runInContext(
        '[...new Set(builtinSequences.flatMap((r) => [...(r[5] ? r[5].split(" ") : []),'
        + ' ...(r[0].length >= 2 && r[0].every((k) => /^[a-z]$/.test(k)) ? [r[0].join("")] : [])]))]'
        + '.filter((w) => /^[a-z]{2,}$/.test(w)).sort()', s.worker.context);
    // Only a word that an extra name starts with (or equals) can be affected;
    // 30 others are typed as a control.
    const extra = EXTRA.flatMap((r) => (r[5] ? r[5].split(' ') : []));
    const risky = words.filter((w) => extra.some((x) => x.startsWith(w)));
    const control = words.filter((w, i) => !risky.includes(w) && i % 23 === 0).slice(0, 30);
    const out = [];
    for (const w of [...risky, ...control]) {
      const before = s.rec.commits.length;
      await s.compose();
      for (const ch of w) await s.tap(ch);
      await s.tap(' ');
      // What reaches the text field: the commits, and Space if the
      // extension let it through to the app.
      const space = s.rec.handled.get(s.rec.lastKeydown[' ']) === false ? ' ' : '';
      out.push(w + ' ' + s.rec.commits.slice(before).map((c) => c.text).join('') + space +
               '|' + s.rec.ui.composition);
      await s.tapNamed('Escape');
    }
    return out;
  };
  const a = await run(WITHOUT);
  const b = await run(WITH);
  assert.ok(a.length > 50, `${a.length} names and sequences`);
  assert.deepEqual(b.filter((x, i) => x !== a[i]), []);
});

test('a missing emoji-extra.json is a warning, not a broken file', async () => {
  const s = new Session();
  s.setComposeFile(WITH);
  s.start();
  s.worker.context.fetch = async () => { throw new Error('gone'); };
  await s.settle();
  s.worker.focus();
  await s.settle();
  await s.type('"a');
  assert.ok(texts(s).includes('ä'));
});

test('fireworks: with the extras on, fire waits for the next key', async () => {
  let s = await session(WITH);
  await byName(s, 'fireworks');
  assert.equal(texts(s).trim(), '🎆');
  s = await session(WITH);
  await byName(s, 'fire');
  assert.equal(texts(s).trim(), '🔥', 'fire and Space is still 🔥');
  s = await session(WITHOUT);
  await s.compose();
  for (const ch of 'fire') await s.tap(ch);
  assert.equal(texts(s), '🔥', 'without the extras, fire is typed at once');
});
