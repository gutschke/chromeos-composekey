/*
 * Search looks words up in an index (searchIndex in finder.js) instead of
 * scoring every entry on every key. The index must find exactly what scoring
 * every entry finds, in the same order, with the same scores. This checks it
 * over generated queries that exercise each kind of match: whole words,
 * starts of words, inside words, one typo of each kind, plurals, British
 * spellings, single letters, several words.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('vm');
const {Session} = require('./harness');

async function worker(file) {
  const s = new Session();
  s.setComposeFile(file);
  s.start();
  await s.settle();
  return s.worker.context;
}

/** Queries from the index's own words, so every kind of match is hit. */
function queries(words) {
  const pick = words.filter((w, i) => i % 61 === 0 && /^[a-z]{3,}$/.test(w));
  const out = ['a', 'e', 'x', 'pi', 'up', 'colour', 'grey', 'hearts', 'flags', 'faces',
               'fier', 'thumbs up', 'up thumbs', 'red heart', 'heart red', 'smiling face',
               'zzzzq', 'arrow left', 'skin', 'dark thumbs'];
  for (const w of pick) {
    out.push(w, w.slice(0, 2), w.slice(0, 3), w.slice(1, 4), w + 's');
    if (w.length >= 4) {
      out.push(w.slice(0, 1) + w.slice(2));                         // a letter left out
      out.push(w.slice(0, 2) + 'q' + w.slice(2));                   // one too many
      out.push(w.slice(0, 1) + (w[1] === 'z' ? 'y' : 'z') + w.slice(2));   // one changed
      out.push(w[1] + w[0] + w.slice(2));                           // two swapped
    }
  }
  for (let i = 0; i + 1 < pick.length; i += 5) out.push(pick[i] + ' ' + pick[i + 1]);
  return [...new Set(out)];
}

for (const [label, file] of [['built-in table', 'include "%L"\n'],
                             ['with the extra emoji', 'include "%L"\n#@include emoji\n']]) {
  test(`search: the index finds what scoring every entry finds (${label})`, async () => {
    const ctx = await worker(file);
    const words = vm.runInContext('searchIndex().sorted', ctx);
    const qs = queries(words);
    assert.ok(qs.length > 150, `${qs.length} queries`);
    ctx.__qs = qs;
    const differ = vm.runInContext(`__qs.flatMap((q) => {
      const ws = q.split(' ');
      const show = (r) => r.map((x) => x.text + ':' + x.score).join(' ');
      const a = show(searchScored(ws, q)), b = show(searchScored(ws, q, {linear: true}));
      return a === b ? [] : [q + '\\n  index:  ' + a.slice(0, 200) + '\\n  linear: ' + b.slice(0, 200)];
    })`, ctx);
    assert.deepEqual(differ, []);
    // And the comparison can fail: it is not comparing a thing with itself.
    const found = vm.runInContext('searchScored(["heart"], "heart").length', ctx);
    assert.ok(found > 5, `${found} results for heart`);
  });
}
