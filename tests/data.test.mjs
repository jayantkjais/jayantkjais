import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { readFile } from 'node:fs/promises';

test('bookmarks keep query strings and fragments on the portfolio origin', async () => {
  const script = await readFile(new URL('../docs/moved.js', import.meta.url), 'utf8');
  const index = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8');
  assert.match(index, /<script src="moved\.js"><\/script>/);
  for (const [search, hash] of [
    ['', ''],
    ['?view=compact', '#vim-table-mode'],
    ['?from=https://example.com', '#//example.com'],
    ['', '#patches'],
    ['?from=profile', '#tabspool'],
    ['', '#movelint'],
  ]) {
    const targets = [];
    const location = { search, hash, replace: (url) => targets.push(url) };
    runInNewContext(script, { location });
    assert.deepEqual(targets, ['https://jayantkjais.github.io/' + search + hash]);
  }
});

test('the fallback page offers a tool example without JavaScript', async () => {
  const html = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8');
  assert.ok(html.includes('href="https://jayantkjais.github.io/#frameassay"'));
});
