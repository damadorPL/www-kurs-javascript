import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseHTML } from 'linkedom';

import { slugify } from '../solutions/01-slugify/index.js';
import { summarizePaidOrders } from '../solutions/02-group-orders/index.js';
import { createCounter, debounce } from '../solutions/03-counter-debounce/index.js';
import { diffTags } from '../solutions/04-diff-tags/index.js';
import { addBookmark } from '../solutions/05-deep-clone-bookmarks/index.js';
import { ConfigError, loadPort } from '../solutions/06-config-error/index.js';
import { simulatedStep, runWithTimeout } from '../solutions/07-abort-timeout/index.js';
import { summarizeBatch } from '../solutions/08-batch-all-settled/index.js';
import { updateQuery } from '../solutions/09-update-query/index.js';
import { attachNotesDelegation } from '../solutions/10-notes-delegation/index.js';

describe('solutions - Kurs JavaScript', () => {
  it('01: slugify normalizes accents, punctuation, and Polish ł/Ł', () => {
    assert.equal(slugify('  Café & Modern JS: 2026!  '), 'cafe-modern-js-2026');
    assert.equal(slugify('Hello---World'), 'hello-world');
    assert.equal(slugify('Łódź i Żółć'), 'lodz-i-zolc');
  });

  it('02: summarizePaidOrders filters paid, groups, sums, and sorts descending', () => {
    const orders = [
      { category: 'books', status: 'paid', cents: 2900 },
      { category: 'courses', status: 'paid', cents: 9900 },
      { category: 'books', status: 'refunded', cents: 1900 },
      { category: 'books', status: 'paid', cents: 2400 },
    ];
    assert.deepEqual(summarizePaidOrders(orders), [
      { category: 'courses', total: 9900, formatted: '$99.00' },
      { category: 'books', total: 5300, formatted: '$53.00' },
    ]);
  });

  it('03: createCounter keeps private state and debounce runs only latest call', async () => {
    const c = createCounter(10);
    assert.equal(c.inc(), 11);
    assert.equal(c.inc(5), 16);
    assert.equal(c.value(), 16);

    const calls = [];
    const logQuery = debounce((q) => calls.push(q), 30);
    logQuery('n');
    logQuery('no');
    logQuery('node');
    await new Promise((r) => setTimeout(r, 70));
    assert.deepEqual(calls, ['node']);
  });

  it('04: diffTags computes sorted added, removed, and kept sets', () => {
    assert.deepEqual(
      diffTags(['js', 'css', 'html'], ['ts', 'js', 'node', 'html']),
      {
        added: ['node', 'ts'],
        removed: ['css'],
        kept: ['html', 'js'],
      }
    );
  });

  it('05: addBookmark deep-clones state without mutating original', () => {
    const initial = { user: 'Anna', folders: { js: ['https://developer.mozilla.org'] } };
    const updated = addBookmark(initial, 'js', 'https://nodejs.org');
    assert.equal(initial.folders.js.length, 1);
    assert.equal(updated.folders.js.length, 2);
    const created = addBookmark(initial, 'css', 'https://web.dev');
    assert.equal(initial.folders.css, undefined);
    assert.deepEqual(created.folders.css, ['https://web.dev']);
  });

  it('06: loadPort wraps invalid JSON in ConfigError preserving SyntaxError cause', () => {
    assert.equal(loadPort('{"port":3000}'), 3000);
    assert.throws(
      () => loadPort('{"port":"3000"}'),
      (err) => err instanceof ConfigError && err.key === 'port'
    );
    assert.throws(
      () => loadPort('{bad}'),
      (err) =>
        err instanceof ConfigError &&
        err.key === 'json' &&
        err.message === 'nieprawidłowy JSON konfiguracji' &&
        err.cause instanceof SyntaxError
    );
  });

  it('07: runWithTimeout resolves fast tasks and aborts slow tasks with TimeoutError', async () => {
    const fast = await runWithTimeout((sig) => simulatedStep('cache', 15, sig), 150);
    assert.equal(fast, 'cache done');
    await assert.rejects(
      () => runWithTimeout((sig) => simulatedStep('slow-api', 200, sig), 35),
      (err) => err.name === 'TimeoutError'
    );
  });

  it('08: summarizeBatch aggregates fulfilled and rejected tasks', async () => {
    const report = await summarizeBatch([
      ['users', Promise.resolve(12)],
      ['billing', Promise.reject(new Error('503'))],
      ['emails', Promise.resolve(4)],
    ]);
    assert.deepEqual(report, {
      ok: ['users', 'emails'],
      failed: ['billing: 503'],
    });
  });

  it('09: updateQuery updates, deletes empty/null keys, and sorts params', () => {
    const out = updateQuery('https://site.test/posts?tag=js&page=3&draft=1', {
      page: 1,
      draft: '',
      sort: 'top',
    });
    assert.equal(out, 'https://site.test/posts?page=1&sort=top&tag=js');
  });

  it('10: attachNotesDelegation pins and deletes dynamically added notes', () => {
    const { document } = parseHTML(
      '<ul id="notes"><li data-id="a1"><span>Kup kawę</span><button data-action="pin">Przypnij</button><button data-action="delete">Usuń</button></li></ul>'
    );
    const notes = document.querySelector('#notes');
    const logs = [];
    const detach = attachNotesDelegation(notes, (msg) => logs.push(msg));

    notes.querySelector('button[data-action="pin"]').click();
    assert.equal(notes.querySelector('li[data-id="a1"]').classList.contains('pinned'), true);
    notes.querySelector('button[data-action="delete"]').click();
    assert.equal(notes.querySelector('li[data-id="a1"]'), null);
    const dynamicItem = document.createElement('li');
    dynamicItem.dataset.id = 'a2';
    dynamicItem.innerHTML = '<span>Napisz testy</span><button data-action="pin">Przypnij</button><button data-action="delete">Usuń</button>';
    notes.append(dynamicItem);
    dynamicItem.querySelector('button[data-action="pin"]').click();
    assert.equal(dynamicItem.classList.contains('pinned'), true);
    assert.deepEqual(logs, ['notatka a1 przypięta: true', 'notatka a1 usunięta', 'notatka a2 przypięta: true']);
    detach();
    dynamicItem.querySelector('button[data-action="delete"]').click();
    assert.notEqual(notes.querySelector('li[data-id="a2"]'), null);
    assert.equal(logs.length, 3);
  });
});
