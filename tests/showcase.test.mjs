import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
const md = await read('README.md');
const base = 'https://jayantkjais.github.io/';
const tools = ['frameassay', 'keepsake-check', 'tabspool', 'pathlift', 'movelint'];

test('one link for the home page and one for each sample in site order', () => {
  const links = [...md.matchAll(/<a href="([^"]+)"><picture>/g)].map(m => m[1]);
  assert.deepEqual(links, [base, ...tools.map(id => base + '#' + id)]);
  const section = md.split('<!-- oss-tools:start -->')[1].split('<!-- oss-tools:end -->')[0];
  assert.equal(section.match(/<picture>/g).length, tools.length);
  for (const id of tools) {
    const repo = 'https://github.com/jayantkjais/' + id;
    assert.ok(md.includes('](' + repo + ')'));
    assert.ok(md.includes('](' + repo + '/releases/latest)'));
  }
});

test('each link has three local, accessible compositions', async () => {
  const pictures = [...md.matchAll(/<picture>(.*?)<\/picture>/g)];
  assert.equal(pictures.length, tools.length + 1);
  const seen = new Set();
  for (const [, markup] of pictures) {
    assert.match(markup, /alt="[^"]{24,}"/);
    const images = [...markup.matchAll(/(?:srcset|src)="(assets\/[a-z/-]+\.svg)"/g)];
    assert.equal(images.length, 3);
    for (const [, path] of images) {
      assert.ok(!seen.has(path));
      seen.add(path);
      const svg = await read(path);
      assert.match(svg, /<title id="title">[^<]+<\/title>/);
      assert.match(svg, /prefers-color-scheme:\s*dark/);
      assert.doesNotMatch(svg, /<script|<foreignObject|(?:href|src)="https?:/i);
      if (svg.includes('animation:')) assert.match(svg, /prefers-reduced-motion:\s*no-preference/);
    }
  }
});
