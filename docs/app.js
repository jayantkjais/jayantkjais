import { checkRedirects } from './redirects/check.js';
import { checkPath, isRequestPath } from './redirects/path-check.js';

const get = (id) => document.getElementById(id);
const choices = [...document.querySelectorAll('.tools a[href^="#"]')];
const examples = choices.map((link) => get(link.hash.slice(1)));

function select(hash, focus = false) {
  const active = choices.findIndex((item) => item.hash === hash);
  if (active < 0 && document.body.classList.contains('ready')) return;
  const index = Math.max(0, active);
  choices.forEach((link, i) => {
    if (index === i) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
    examples[i].hidden = i !== index;
  });
  document.body.classList.add('ready');
  if (focus) {
    const heading = examples[index].querySelector('h3');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  if (active >= 0) {
    const target = innerWidth < 720 ? examples[index] : get('tools');
    const rect = target.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > innerHeight) target.scrollIntoView({ block: 'start' });
  }
}

for (const link of choices)
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    select(link.hash, event.detail === 0);
  });
window.addEventListener('hashchange', () => select(location.hash));

const path = get('pathname');
const editor = get('rule-edit');
const sample = [...get('rule-list').querySelectorAll('[data-line]')]
  .map((node) => node.textContent)
  .join('\n');
const feedback = get('rule-status');
const saveRules = get('save-rules');
editor.value = sample;
get('edit').hidden = false;
let parsed = checkRedirects(sample);
let previewLimit = '';

function showRules() {
  if (previewLimit) {
    get('rule-list').replaceChildren();
    get('rule-list').hidden = true;
    return;
  }
  get('rule-list').replaceChildren(
    ...editor.value.split(/\r?\n/).map((text, index) => {
      const row = document.createElement('code');
      row.dataset.line = String(index + 1);
      row.textContent = text || ' ';
      if (text.trimStart().startsWith('#')) row.className = 'comment';
      return row;
    })
  );
}
function inspectRules() {
  // Bound both the parsing work and the number of rendered line nodes.
  previewLimit =
    editor.value.length > 16000
      ? 'The preview accepts up to 16,000 characters.'
      : editor.value.split('\n').length > 2100
        ? 'The preview accepts up to 2,100 lines.'
        : '';
  parsed = previewLimit
    ? { rules: [], diagnostics: [{ line: null, severity: 'error', message: previewLimit }] }
    : checkRedirects(editor.value);
  const notes = parsed.diagnostics;
  const entries = notes.slice(0, 4).map((note) => {
    const row = document.createElement('p');
    row.textContent = (note.line === null ? 'File' : 'Line ' + note.line) + ' · ' + note.message;
    return row;
  });
  feedback.hidden = !notes.length;
  if (notes.length > entries.length) {
    const other = document.createElement('p');
    other.textContent = 'And ' + (notes.length - entries.length) + ' more. Fix these first.';
    entries.push(other);
  }
  feedback.replaceChildren(...entries);
  editor.setAttribute('aria-invalid', String(notes.some((note) => note.severity === 'error')));
  const changed = editor.value !== sample;
  saveRules.hidden = !changed;
  get('rule-file').hidden = changed;
  redirect();
}
function redirect() {
  const value = path.value;
  const valid = isRequestPath(value);
  const route = get('route');
  const errors = parsed.diagnostics.some((note) => note.severity === 'error');
  const tooLong = !previewLimit && editor.value.split('\n').some((line) => line.length > 1000);
  const preview = valid && !errors && !tooLong && checkPath(parsed.rules, value);
  const result = preview && preview.matches[0];
  const unknown =
    preview && preview.unmodeledLines.some((number) => !result || number < result.line);
  const issue = !valid || errors || tooLong || unknown;
  const list = get('rule-list');
  const last = list.querySelector('.matched');
  const next = !issue && result ? list.children[result.line - 1] : null;
  if (last !== next) {
    last?.classList.remove('matched');
    next?.classList.add('matched');
    if (!list.hidden && next && list.scrollHeight > list.clientHeight) {
      list.scrollTop =
        next.offsetTop - list.offsetTop - (list.clientHeight - next.offsetHeight) / 2;
    }
  }
  path.setAttribute('aria-invalid', String(!valid));
  route.classList.toggle('error', !!issue || !result);
  route.textContent = !valid
    ? 'Enter a path starting with / and omit spaces, queries and fragments.'
    : previewLimit
      ? 'Use the command below to check the full file.'
      : errors
        ? 'Fix the file errors before previewing this path.'
        : tooLong
          ? 'Shorten lines to 1,000 characters for this preview.'
          : unknown
            ? 'An earlier rule uses syntax the preview cannot evaluate.'
            : result
              ? result.status +
                (result.status === 200 ? ' proxy to ' : ' redirect to ') +
                result.destination
              : 'No rule matches this path.';
  get('route-command').textContent = valid
    ? 'node bin/pages-redirect-check.js --path ' +
      "'" +
      value.replaceAll("'", "'\\''") +
      "' " +
      (editor.value === sample ? 'examples/_redirects' : './_redirects')
    : 'Enter a valid path first.';
  const copy = get('route-command').closest('details').querySelector('button');
  if (copy) copy.disabled = !valid;
}
function toggleEditor(edit, focus = true) {
  editor.hidden = get('edit-note').hidden = !edit;
  get('rule-list').hidden = edit;
  get('edit').textContent = edit ? 'Show match' : 'Edit rules';
  get('edit').setAttribute('aria-expanded', String(edit));
  if (!edit) {
    showRules();
    redirect();
  } else if (focus) editor.focus();
}

get('edit').addEventListener('click', () => toggleEditor(editor.hidden));
editor.addEventListener('input', inspectRules);
editor.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    toggleEditor(false);
    get('edit').focus();
  }
});
path.addEventListener('input', redirect);
saveRules.addEventListener('click', () => {
  const file = new Blob([editor.value], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = '_redirects';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 15000);
});
get('restore').addEventListener('click', () => {
  path.value = path.defaultValue;
  editor.value = sample;
  inspectRules();
  toggleEditor(false);
  path.focus();
});

function inventory() {
  const duplicate = document.querySelector('[name=csv]:checked').value === 'duplicate';
  const rows = document.querySelectorAll('tbody tr');
  const final = rows[2].cells;
  final[1].textContent = duplicate ? 'notebook' : 'pencil';
  final[3].textContent = duplicate ? '15' : '30';
  for (const index of [0, 2]) rows[index].classList.toggle('duplicate', duplicate);
  const output = get('inventory');
  output.classList.toggle('error', duplicate);
  output.textContent = duplicate
    ? 'line 4: duplicate_key: Key duplicates record starting on line 2.'
    : 'OK: 3 data record(s) checked.';
  const file = 'examples/inventory' + (duplicate ? '-duplicate' : '') + '.csv';
  get('csv-file').href = 'https://github.com/jayantkjais/csv-intake-check/blob/main/' + file;
  get('csv-command').textContent =
    'python3 csv_intake_check.py ' + file + ' --key item --key batch';
}

function copyDiff() {
  const full = document.querySelector('[name=diff]:checked').value === 'all';
  const rows = [
    ' Welcome to the garden',
    '-Explore our seasonal collection.',
    ...(full ? ['-Cookie preferences', '-Garden shop footer, updated in March'] : []),
    '+Explore our spring collection.',
    ...(full ? ['+Manage cookie settings', '+Garden shop footer, updated in April'] : []),
  ];
  get('delta').replaceChildren(
    ...rows.map((text) => {
      const line = document.createElement('span');
      line.className = text[0] === '+' ? 'added' : text[0] === '-' ? 'removed' : '';
      line.textContent = text;
      return line;
    })
  );
  get('diff-command').textContent =
    'python3 -m static_copy_diff ' +
    (full ? '' : '--include main --exclude .cookie-banner ') +
    'examples/before.html examples/after.html';
}

for (const input of document.querySelectorAll('[name=csv]'))
  input.addEventListener('change', inventory);
for (const input of document.querySelectorAll('[name=diff]'))
  input.addEventListener('change', copyDiff);
for (const details of document.querySelectorAll('details')) {
  const copy = document.createElement('button');
  const code = details.querySelector('code');
  copy.type = 'button';
  copy.textContent = 'Copy command';
  copy.setAttribute('aria-live', 'polite');
  let timer;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent = 'Copied';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = 'Selected for copying';
    }
    clearTimeout(timer);
    timer = setTimeout(() => (copy.textContent = 'Copy command'), 2500);
  };
  details.append(copy);
}

toggleEditor(false);
inspectRules();
inventory();
copyDiff();
select(location.hash);
