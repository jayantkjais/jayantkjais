import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { readFile } from 'node:fs/promises';

test('the offline return policy is script-free and all sample links resolve', async () => {
  const html = await readFile(new URL('../docs/examples/returns.html', import.meta.url), 'utf8');
  const index = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8');
  const anchors = Array.from(
    index.matchAll(/href="examples\/returns\.html#(change-\d+)"/g),
    (m) => m[1]
  );
  assert.equal(anchors.length, 3);
  for (const id of anchors) assert(html.includes('id="' + id + '"'));
  assert(!/<(?:script|iframe|img|link)\b/i.test(html));
  assert.match(html, /default-src 'none'/);
});

test('bookmarks keep query strings and fragments on the portfolio origin', async () => {
  const script = await readFile(new URL('../docs/moved.js', import.meta.url), 'utf8');
  const index = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8');
  assert.match(index, /<script src="moved\.js"><\/script>/);
  for (const [search, hash] of [
    ['', ''],
    ['?view=compact', '#static-copy-diff'],
    ['?from=https://example.com', '#//example.com'],
    ['', '#patches'],
  ]) {
    const targets = [];
    const location = { search, hash, replace: (url) => targets.push(url) };
    runInNewContext(script, { location });
    assert.deepEqual(targets, ['https://jayantkjais.github.io/' + search + hash]);
  }
});

test('each tool has a phone and desktop preview and a matching portfolio link', async () => {
  const read = (file) => readFile(new URL('../' + file, import.meta.url), 'utf8');
  const fallback = await read('docs/index.html');
  const source = await read('README.md');
  const links = source.split('<!-- oss-tools:start -->')[1].split('<!-- oss-tools:end -->')[0];
  const projects = [...links.matchAll(/href="([^"]+)"[\s\S]*?srcset="([^"]+)"[\s\S]*?src="([^"]+)"/g)];
  assert.ok(projects.length);
  for (const [, href, phone, desktop] of projects) {
    assert.ok(fallback.includes('href="' + href + '"'), href);
    assert.notEqual(phone, desktop);
    for (const file of [phone, desktop]) assert.match(await read(file), /<svg\b/);
  }
});
