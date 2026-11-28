#!/usr/bin/env node
/*
 * Benchmark for the finder's search index (searchIndex in finder.js): how to
 * find the words one typo away from a query word, and the words starting
 * with it. Compares, on the real word list (built-in table plus the extra
 * emoji):
 *   - deletes: each word and each word with one letter left out -> words,
 *     with sorted-array binary search for prefixes;
 *   - trie: a letter trie walked with a budget of one edit (a letter added,
 *     dropped, changed, or two neighbours swapped), and walked plainly for
 *     prefixes.
 * finder.js uses the trie for typos (it builds faster and smaller, and the
 * index is rebuilt after every worker start) and the sorted array for
 * prefixes (faster, and needed anyway).
 * Both must find exactly the same words; the script stops otherwise.
 *
 *     node --expose-gc tools/bench-search-index.js
 */
'use strict';

const vm = require('vm');
const path = require('path');
const {Session} = require(path.join(__dirname, '..', 'test', 'harness'));

function heapMB() {
  global.gc();
  return process.memoryUsage().heapUsed / 1e6;
}

function time(fn, reps = 1) {
  const t = process.hrtime.bigint();
  let r;
  for (let i = 0; i < reps; i++) r = fn();
  return [r, Number(process.hrtime.bigint() - t) / 1e6 / reps];
}

// --- deletes ---------------------------------------------------------------
function buildDeletes(words) {
  const m = new Map();
  const add = (k, w) => { const a = m.get(k); if (!a) m.set(k, [w]); else if (a[a.length - 1] !== w) a.push(w); };
  for (const w of words) {
    if (w.length < 3) continue;
    add(w, w);
    for (let i = 0; i < w.length; i++) add(w.slice(0, i) + w.slice(i + 1), w);
  }
  return m;
}
function nearDeletes(m, w, oneEdit) {
  const near = new Set();
  for (const d of [w, ...[...w].map((_, i) => w.slice(0, i) + w.slice(i + 1))]) {
    for (const v of m.get(d) || []) near.add(v);
  }
  return [...near].filter((v) => oneEdit(w, v)).sort();
}
function prefixSorted(sorted, x) {
  let lo = 0, hi = sorted.length;
  while (lo < hi) { const m = (lo + hi) >> 1; if (sorted[m] < x) lo = m + 1; else hi = m; }
  const out = [];
  for (let i = lo; i < sorted.length && sorted[i].startsWith(x); i++) out.push(sorted[i]);
  return out;
}

// --- trie ------------------------------------------------------------------
function buildTrie(words) {
  const root = new Map();
  for (const w of words) {
    let n = root;
    for (const ch of w) { let c = n.get(ch); if (!c) n.set(ch, c = new Map()); n = c; }
    n.set('', w);   // end of word
  }
  return root;
}
/** Words one edit from w (not w itself), walking the trie with a budget. */
function nearTrie(root, w) {
  const out = new Set();
  const exact = (n, i) => {   // the rest of w, no edits left
    for (; n && i < w.length; i++) n = n.get(w[i]);
    if (n && n.has('')) out.add(n.get(''));
  };
  const walk = (n, i) => {
    if (!n) return;
    if (i < w.length) {
      walk(n.get(w[i]), i + 1);                         // same letter
      exact(n, i + 1);                                  // w has a letter too many
      for (const [ch, c] of n) {
        if (ch === '') continue;
        if (ch !== w[i]) exact(c, i + 1);               // a letter changed
        exact(c, i);                                    // w lacks a letter
      }
      if (i + 1 < w.length && w[i] !== w[i + 1]) {      // two neighbours swapped
        const a = n.get(w[i + 1]);
        exact(a && a.get(w[i]), i + 2);
      }
    } else {
      for (const [ch, c] of n) if (ch !== '' && c.has('')) out.add(c.get(''));   // one more at the end
    }
  };
  walk(root, 0);
  out.delete(w);
  return [...out].filter((v) => v.length >= 3).sort();
}
function prefixTrie(root, x) {
  let n = root;
  for (const ch of x) { n = n.get(ch); if (!n) return []; }
  const out = [];
  const all = (m) => { for (const [ch, c] of m) { if (ch === '') out.push(c); else all(c); } };
  all(n);
  return out.sort();
}

(async () => {
  const s = new Session();
  s.setComposeFile('include "%L"\n#@include emoji\n');
  s.start();
  await s.settle();
  const ctx = s.worker.context;
  const words = vm.runInContext('searchIndex().sorted', ctx);
  const oneEdit = vm.runInContext('oneEdit', ctx);
  // Query words: real words with one typo of each kind, and the words as they are.
  const qs = [];
  for (const w of words.filter((x, i) => /^[a-z]{4,}$/.test(x) && i % 5 === 0)) {
    qs.push(w, w.slice(1), w.slice(0, 2) + 'e' + w.slice(2), w[1] + w[0] + w.slice(2),
            w.slice(0, -1) + 'x');
  }
  const prefixes = [...new Set(words.filter((x) => /^[a-z]{2,}$/.test(x)).map((x) => x.slice(0, 2)))];

  let h = heapMB();
  const [dm, dBuild] = time(() => buildDeletes(words));
  const dMem = heapMB() - h;
  h = heapMB();
  const [trie, tBuild] = time(() => buildTrie(words));
  const tMem = heapMB() - h;

  const [dNear, dQuery] = time(() => qs.map((q) => nearDeletes(dm, q, oneEdit)), 5);
  const [tNear, tQuery] = time(() => qs.map((q) => nearTrie(trie, q)), 5);
  const [dPre, dPreT] = time(() => prefixes.map((p) => prefixSorted(words, p)), 5);
  const [tPre, tPreT] = time(() => prefixes.map((p) => prefixTrie(trie, p)), 5);

  const typoDiff = qs.filter((q, i) => dNear[i].join() !== tNear[i].join());
  const preDiff = prefixes.filter((p, i) => dPre[i].join() !== tPre[i].join());
  console.log(`${words.length} words; ${qs.length} typo queries; ${prefixes.length} prefixes`);
  console.log(`deletes: build ${dBuild.toFixed(1)} ms, ~${dMem.toFixed(1)} MB; ` +
              `typo lookups ${(dQuery / qs.length * 1000).toFixed(1)} µs each; ` +
              `prefix (sorted array) ${(dPreT / prefixes.length * 1000).toFixed(1)} µs each`);
  console.log(`trie:    build ${tBuild.toFixed(1)} ms, ~${tMem.toFixed(1)} MB; ` +
              `typo lookups ${(tQuery / qs.length * 1000).toFixed(1)} µs each; ` +
              `prefix ${(tPreT / prefixes.length * 1000).toFixed(1)} µs each`);
  const hits = tNear.reduce((n, r) => n + r.length, 0);
  console.log(`typo lookups found ${hits} words in all (must not be 0)`);
  if (!hits) process.exit(1);
  console.log(`typo results differ for ${typoDiff.length} queries` +
              (typoDiff.length ? ': ' + typoDiff.slice(0, 5).join(' ') : ''));
  console.log(`prefix results differ for ${preDiff.length} prefixes` +
              (preDiff.length ? ': ' + preDiff.slice(0, 5).join(' ') : ''));
  if (typoDiff.length || preDiff.length) process.exit(1);
})();
