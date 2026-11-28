/*
Copyright 2014 Google Inc. All rights reserved.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

for (let eventType of ['keydown', 'keypress', 'keyup', 'textInput']) {
  document.getElementById('testArea').addEventListener(eventType, (event) => {
    console.log('testArea ', eventType, ': ', event);
  }, {passive: true});
}

/**
 * Restores the options from storage.
 */
async function restore() {
  const response = await chrome.runtime.sendMessage({command: 'getOptions'});
  let keyElem = document.getElementById('key');
  if (keyElem.value != response.composeKey) {
    keyElem.value = response.composeKey;
    document.getElementById('keepModifierLabel').style.display =
        (keyElem.value == 'ContextMenu') ? 'none' : 'unset';
  }

  let keepModifierElem = document.getElementById('keepModifier');
  if (keepModifierElem.checked != response.keepModifier) {
    keepModifierElem.checked = response.keepModifier;
  }

  const delay = response.finderDelayMs;
  document.getElementById('finderPause').checked = delay >= 0;
  document.getElementById('finderDelay').disabled = delay < 0;
  if (delay >= 0) document.getElementById('finderDelay').value = String(delay);
  document.getElementById('finderTab').checked = response.finderTab;
  document.getElementById('finderCommitDelay').value = String(response.finderCommitDelayMs);

  let composeFileElem = document.getElementById('composeFile');
  if (composeFileElem.value != response.composeFile) {
    composeFileElem.value = response.composeFile;
    updateComposeFileStatus();
  }
  showExtraEmoji();
}

// "More emoji" is the line "#@include emoji" in the compose file, and
// nothing else: the checkbox shows whether the line is there, and adds or
// removes it. Two separate switches could disagree.
const EXTRA_EMOJI_LINE = /^[ \t]*#@include\s+emoji\s*$/m;

function showExtraEmoji() {
  document.getElementById('extraEmoji').checked =
      EXTRA_EMOJI_LINE.test(document.getElementById('composeFile').value);
}

document.getElementById('extraEmoji').addEventListener('change', (event) => {
  const elem = document.getElementById('composeFile');
  let text = elem.value;
  if (event.target.checked) {
    // After include "%L" if there is one, so that the user's own lines,
    // which come later, still win.
    const m = /^[ \t]*include\s+"%L"[ \t]*$/m.exec(text);
    const at = m ? m.index + m[0].length : 0;
    text = text.slice(0, at) + (m ? '\n' : '') + '#@include emoji' +
        (m ? '' : '\n') + text.slice(at);
  } else {
    text = text.replace(/^[ \t]*#@include\s+emoji\s*$\n?/gm, '');
  }
  elem.value = text;
  updateComposeFile();
}, {passive: true});
document.getElementById('composeFile')
    .addEventListener('input', showExtraEmoji, {passive: true});

document.addEventListener('DOMContentLoaded', restore);

// TODO: nkillewald - Make this update when/if sync changes.
// chrome.storage.sync.onChanged.addListener(restore);

// TODO: nkillewald - Also make this update when/if local changes, as that might
// happen if the compose file is too big to store in sync. We don't care about
// anything else in local storage, though, as that's effectively working RAM
// for the ServiceWorker.
/*
chrome.storage.local.onChanged.addListener((changed) => {
  if(!!changed.composeFile) {
    restore();
  }
});
*/

/**
 * Stores the key options in storage on changes.
 */
function keyChanged() {
  let key = document.getElementById('key');
  document.getElementById('keepModifierLabel').style.display =
      (key.value == 'ContextMenu') ? 'none' : 'unset';

  let keepModifier = document.getElementById('keepModifier');

  chrome.runtime.sendMessage({
    command: 'storeKeyOptions',
    data: {
      key: key.value,
      keepModifier: keepModifier.checked,
    }
  });
}
document.getElementById('key')
  .addEventListener('change', keyChanged, {passive: true});
document.getElementById('keepModifier')
  .addEventListener('change', keyChanged, {passive: true});


/**
 * Stores the finder options on changes. A pause of -1 means "never".
 */
function finderChanged() {
  const pause = document.getElementById('finderPause').checked;
  const delay = document.getElementById('finderDelay');
  delay.disabled = !pause;
  chrome.runtime.sendMessage({
    command: 'storeFinderOptions',
    data: {
      finderDelayMs: pause ? Number(delay.value) : -1,
      finderTab: document.getElementById('finderTab').checked,
      finderCommitDelayMs: Number(document.getElementById('finderCommitDelay').value),
    },
  });
}
for (const id of ['finderPause', 'finderDelay', 'finderTab', 'finderCommitDelay']) {
  document.getElementById(id)
      .addEventListener('change', finderChanged, {passive: true});
}

const applyButtonIds = ['applyComposeFileTop', 'applyComposeFileBottom'];
const appliedTexts = ['applyComposeTextTop', 'applyComposeTextBottom'];
let appliedTextTimeoutId = null;

/**
 * Stores the compose file in storage on changes.
 */
async function updateComposeFile() {
  clearTimeout(appliedTextTimeoutId);
  const content = document.getElementById('composeFile').value;
  const response = await chrome.runtime.sendMessage({command: 'getOptions'});

  if (content === response.composeFile) return;

  const storeStatus =
      await chrome.runtime.sendMessage({command: 'storeComposeFile',
         data: content});
  if (storeStatus.result === 'OK') {
    updateComposeFileStatus();

    for(const id of appliedTexts) {
      document.getElementById(id)
        .classList.remove('hidden');
    }

    appliedTextTimeoutId = setTimeout(() => {
      for(const id of appliedTexts) {
        document.getElementById(id)
          .classList.add('hidden');
        appliedTextTimeoutId = null;
      }
    }, 3000);
  }
}

for(const id of applyButtonIds) {
  document.getElementById(id)
    .addEventListener('click', updateComposeFile, {passive: true});
}
document.getElementById('composeFile')
  .addEventListener('change', async () => {
      for(const id of appliedTexts) {
        document.getElementById(id)
          .classList.add('hidden');
      }
  });

document.getElementById('loadComposeFileButton')
  .addEventListener('click', () => {
    let elem = document.getElementById('loadComposeFile');
    elem.value = null;
    elem.click();
  }, {passive: true});

document.getElementById('loadComposeFile')
  .addEventListener('change', (event) => {
    if (event.target.files.length == 0) return;

    let f = event.target.files[0];
    let r = new FileReader();
    r.onload = () => {
      document.getElementById('composeFile').value = r.result;
      showExtraEmoji();
      updateComposeFile();
    };
    r.readAsText(f);
  }, {passive: true});

document.getElementById('saveComposeFile')
    .addEventListener('click', async () => {
      const response =
          await chrome.runtime.sendMessage({command: 'getOptions'});
      if (!response) return;

      let a = document.createElement('a');
      a.style = 'display: none';
      a.href = window.URL.createObjectURL(
          new Blob([response.composeFile], {type: 'application/octet-stream'}));
      a.download = '.XCompose';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(a.href);
      a.remove();
    }, {passive: true});

document.getElementById('resetComposeFile')
  .addEventListener('click', () => {
    document.getElementById('confirmResetDialog').style.display = 'block';
  }, {passive: true});

document.getElementById('confirmResetComposeFile')
    .addEventListener('click', async () => {
      const response =
          await chrome.runtime.sendMessage({command: 'clearComposeFile'});
      if (!response) return;

      restore();
      document.getElementById('confirmResetDialog').style.display = 'none';
    }, {passive: true});

document.getElementById('cancelResetComposeFile')
  .addEventListener('click', () => {
    document.getElementById('confirmResetDialog').style.display = 'none';
  }, {passive: true});

/**
 * Updates the compose file status.
 */
async function updateComposeFileStatus() {
  const status = await chrome.runtime.sendMessage({command: 'getFileStatus'});
  if (!status) return;

  const errors = document.getElementById('errors');
  const warnings = document.getElementById('warnings');
  for (let elem of [errors, warnings]) {
    elem.innerText = '';
    elem.style.display = 'none';
  }

  if (status.errors.length > 0) {
    errors.insertAdjacentText('beforeend', 'Errors:');
    for (let error of status.errors) {
      let div = document.createElement('div');
      div.classList.add('error');
      let code = document.createElement('code');
      code.insertAdjacentText('beforeend', error.line);
      div.appendChild(code);
      let p = document.createElement('p');
      p.insertAdjacentText('beforeend', error.message);
      div.appendChild(p);
      errors.appendChild(div);
    }
    errors.style.display = 'block';
  }

  if (status.warnings.length > 0) {
    warnings.insertAdjacentText('beforeend', 'Warnings:');
    for (let warning of status.warnings) {
      let div = document.createElement('div');
      div.classList.add('warning');
      let code = document.createElement('code');
      code.insertAdjacentText('beforeend', warning.line);
      div.appendChild(code);
      let p = document.createElement('p');
      p.insertAdjacentText('beforeend', warning.message);
      div.appendChild(p);
      warnings.appendChild(div);
    }
    warnings.style.display = 'block';
  }
}

/**
 * @return {Promise<string>!} the event log as text
 */
async function getLog() {
  const response = await chrome.runtime.sendMessage({command: 'getLog'});
  return response.log ?? 'Error: ' + response.error;
}

document.getElementById('showLog')
  .addEventListener('click', async () => {
    const elem = document.getElementById('log');
    elem.value = await getLog();
    elem.scrollTop = elem.scrollHeight;
  }, {passive: true});

document.getElementById('saveLog')
  .addEventListener('click', async () => {
    const a = document.createElement('a');
    a.href = window.URL.createObjectURL(
        new Blob([await getLog()], {type: 'text/plain'}));
    a.download = 'composekey-log.txt';
    a.click();
    window.URL.revokeObjectURL(a.href);
  }, {passive: true});

document.getElementById('clearLog')
  .addEventListener('click', async () => {
    await chrome.runtime.sendMessage({command: 'clearLog'});
    document.getElementById('log').value = '';
  }, {passive: true});
