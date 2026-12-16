import { articles, CATS } from '../data/articles.mjs';
import assert from 'node:assert/strict';
const want = { global: 5, entertainment: 5, tech: 5, music: 4, viral: 4, products: 4, country: 3 };
for (const [c, n] of Object.entries(want)) assert.equal(articles.filter(a => a.cat === c).length, n, c);
assert.equal(articles.length, 30);
assert.equal(new Set(articles.map(a => a.slug)).size, 30);
for (const a of articles) {
  assert.ok(CATS[a.cat] && a.country && a.source && a.summary.length > 40 && a.context, a.slug);
  assert.match(a.url, /^https:\/\//, a.slug);
  assert.match(a.date, /^\d{4}(-\d{2}(-\d{2})?)?$/, a.slug);
}
console.log(articles.length + ' articles passed');
