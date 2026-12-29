import { checkRedirects } from './redirects/check.js';
import { checkPath, isRequestPath } from './redirects/path-check.js';

const get = id => document.getElementById(id);
const choices = [...document.querySelectorAll('.tools a[href^="#"]')];
const examples = choices.map(link => get(link.hash.slice(1)));

function select(hash, focus = false) {
  const active = choices.findIndex(item => item.hash === hash);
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
    heading.focus({preventScroll:true});
  }
  if (active >= 0) {
    const target = innerWidth < 620 ? examples[index] : get('tools');
    target.scrollIntoView({block:'start'});
  }
}

for (const link of choices) link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  select(link.hash, event.detail === 0);
});
window.addEventListener('hashchange', () => select(location.hash));

const path = get('pathname');
const lines = [...document.querySelectorAll('[data-line]')];
const {rules} = checkRedirects(lines.map(node => node.textContent).join('\n'));
function redirect() {
  const value = path.value;
  const valid = isRequestPath(value);
  const route = get('route');
  const result = valid && checkPath(rules, value).matches[0];
  for (const line of lines) line.classList.toggle('matched', Number(line.dataset.line) === result?.line);
  path.setAttribute('aria-invalid', String(!valid));
  route.classList.toggle('error', !result);
  route.textContent = !valid ? 'Enter a path starting with / and omit spaces, queries and fragments.' :
    result ? result.status + ' redirect to ' + result.destination : 'No rule matches this path.';
  get('route-command').textContent = valid ? 'node bin/pages-redirect-check.js --path ' +
    "'" + value.replaceAll("'", "'\\''") + "' examples/_redirects" : 'Enter a valid path first.';
}
path.addEventListener('input', redirect);
get('restore').addEventListener('click', () => { path.value = path.defaultValue; redirect(); path.focus(); });

function inventory() {
  const duplicate = document.querySelector('[name=csv]:checked').value === 'duplicate';
  const rows = document.querySelectorAll('tbody tr');
  const final = rows[2].cells;
  final[1].textContent = duplicate ? 'notebook' : 'pencil';
  final[3].textContent = duplicate ? '15' : '30';
  for (const index of [0, 2]) rows[index].classList.toggle('duplicate', duplicate);
  const output = get('inventory');
  output.classList.toggle('error', duplicate);
  output.textContent = duplicate ? 'line 4: duplicate_key: Key duplicates record starting on line 2.' :
    'OK: 3 data record(s) checked.';
  const file = 'examples/inventory' + (duplicate ? '-duplicate' : '') + '.csv';
  get('csv-file').href = 'https://github.com/jayantkjais/csv-intake-check/blob/main/' + file;
  get('csv-command').textContent = 'python3 csv_intake_check.py ' + file + ' --key item --key batch';
}

function copyDiff() {
  const full = document.querySelector('[name=diff]:checked').value === 'all';
  const rows = [
    ' Welcome to the garden', '-Explore our seasonal collection.',
    ...(full ? ['-Cookie preferences', '-Garden shop footer, updated in March'] : []),
    '+Explore our spring collection.',
    ...(full ? ['+Manage cookie settings', '+Garden shop footer, updated in April'] : [])
  ];
  get('delta').replaceChildren(...rows.map(text => {
    const line = document.createElement('span');
    line.className = text[0] === '+' ? 'added' : text[0] === '-' ? 'removed' : '';
    line.textContent = text;
    return line;
  }));
  get('diff-command').textContent = 'python3 -m static_copy_diff ' +
    (full ? '' : '--include main --exclude .cookie-banner ') + 'examples/before.html examples/after.html';
}

for (const input of document.querySelectorAll('[name=csv]')) input.addEventListener('change', inventory);
for (const input of document.querySelectorAll('[name=diff]')) input.addEventListener('change', copyDiff);
for (const details of document.querySelectorAll('details')) {
  const copy = document.createElement('button');
  const code = details.querySelector('code');
  copy.type = 'button';
  copy.textContent = 'Copy command';
  copy.setAttribute('aria-live','polite');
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
    timer = setTimeout(() => copy.textContent = 'Copy command', 2500);
  };
  details.append(copy);
}

redirect();
inventory();
copyDiff();
select(location.hash);
