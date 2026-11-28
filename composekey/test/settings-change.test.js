/*
 * A new compose file from the options page must take effect fully and at
 * once: nothing cached from the old file may survive, and a file sent while
 * the worker is still starting must not be overwritten by the one start-up
 * read from storage a moment earlier.
 *
 * Both happened right after the extension was loaded: Compose "scuba"
 * stayed underlined after "More emoji" was switched on, until ChromeOS
 * next restarted the worker. The words that decide whether letters may
 * still become a name were kept from before the switch.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {Session} = require('./harness');

const WITHOUT = 'include "%L"\n';
const WITH = 'include "%L"\n#@include emoji\n';

/** Send the options page's message; resolves with the worker's answer. */
function send(s, message) {
  return new Promise((resolve) => {
    for (const fn of s.worker.chrome.runtime.onMessage.listeners) fn(message, {}, resolve);
  });
}

const texts = (s) => s.rec.commits.map((c) => c.text).join('');

async function byName(s, name) {
  await s.compose();
  for (const ch of name) await s.tap(ch);
}

test('switching on the extra emoji after typing: Compose scuba is 🤿', async () => {
  const s = new Session();
  s.setComposeFile(WITHOUT);
  s.start();
  await s.settle();
  s.worker.focus();
  await s.settle();
  // Use the finder with the old file first: a name, a typo, a search.
  await byName(s, 'heart');
  await s.tap(' ');
  await byName(s, 'fier');
  await s.tapNamed('Escape');
  await s.compose();
  await s.tapNamed('Tab');
  await s.tap('s');
  await s.tapNamed('Escape');
  assert.equal(await new Promise((r) => r(send(s, {command: 'storeComposeFile', data: WITH}))).then((x) => x.result), 'OK');
  await s.settle();
  const before = s.rec.commits.length;
  await byName(s, 'scuba');
  assert.equal(s.rec.commits.slice(before).map((c) => c.text).join(''), '🤿');
});

test('after a new file, names and search answer from it at once, whatever is asked first', async () => {
  // Each lookup on its own, first thing after the change: the names that
  // decide whether letters may become a name, the words of names, search.
  const vm = require('vm');
  for (const probe of ['nameFor("scuba")', 'startsName("scu") ? "🤿" : ""',
                       'startsAName("scub") ? "🤿" : ""', 'isWholeName("scuba") ? "🤿" : ""',
                       'searchRows("scuba")[0].candidate']) {
    const s = new Session();
    s.setComposeFile(WITHOUT);
    s.start();
    await s.settle();
    s.worker.focus();
    await s.settle();
    // Everything built from the old file.
    vm.runInContext('searchRows("heart"); nameFor("heart"); startsName("he"); ' +
                    'startsAName("he"); isWholeName("heart")', s.worker.context);
    assert.equal((await send(s, {command: 'storeComposeFile', data: WITH})).result, 'OK');
    await s.settle();
    assert.equal(vm.runInContext(probe, s.worker.context), '🤿', probe);
  }
});

for (const [from, to, label] of [[WITHOUT, WITH, 'switching the extras on'],
                                  [WITH, WITHOUT, 'switching them off']]) {
  test(`a file sent while the worker starts is not replaced by the stored one (${label})`, async () => {
    const vm = require('vm');
    const s = new Session();
    s.setComposeFile(from);
    s.start();
    // No settling: start-up is still reading storage when the page writes.
    const answer = send(s, {command: 'storeComposeFile', data: to});
    await s.settle();
    assert.equal((await answer).result, 'OK');
    s.worker.focus();
    await s.settle();
    assert.equal(vm.runInContext('composeFile', s.worker.context), to, 'the file in use');
    assert.equal(vm.runInContext('extraRows.length > 0', s.worker.context), to === WITH,
                 'the extras are on exactly when the file asks for them');
    assert.equal(JSON.parse(JSON.stringify(s.storage.areas.sync.get('composeFile'))), to, 'stored');
  });
}

test('a Compose key chosen while the worker starts is the one in use', async () => {
  const s = new Session();
  s.storage.areas.sync.set('key', 'AltRight');
  s.start();
  // No settling: start-up is still reading storage when the page writes.
  const answer = send(s, {command: 'storeKeyOptions',
                          data: {key: 'AltRight ControlRight', keepModifier: false}});
  await s.settle();
  assert.equal((await answer).result, 'OK');
  s.worker.focus();
  await s.settle();
  await s.compose('ControlRight');
  await s.tap('"', {shift: true});
  await s.tap('a');
  assert.equal(texts(s), 'ä');
});

test('the options page asking during start-up gets the stored settings', async () => {
  const s = new Session();
  s.storage.areas.sync.set('key', 'AltRight ControlRight');
  s.start();
  const answer = await send(s, {command: 'getOptions'});
  assert.equal(answer.composeKey, 'AltRight ControlRight');
});
