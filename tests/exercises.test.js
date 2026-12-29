import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseHTML } from 'linkedom';

import { slugify } from '../exercises/01-slugify/index.js';
import { summarizePaidOrders } from '../exercises/02-group-orders/index.js';
import { createCounter, debounce } from '../exercises/03-counter-debounce/index.js';
import { diffTags } from '../exercises/04-diff-tags/index.js';
import { addBookmark } from '../exercises/05-deep-clone-bookmarks/index.js';
import { ConfigError, loadPort } from '../exercises/06-config-error/index.js';
import { simulatedStep, runWithTimeout } from '../exercises/07-abort-timeout/index.js';
import { summarizeBatch } from '../exercises/08-batch-all-settled/index.js';
import { updateQuery } from '../exercises/09-update-query/index.js';
import { attachNotesDelegation } from '../exercises/10-notes-delegation/index.js';

describe('exercises - Kurs JavaScript', () => {
  it('01: slugify', () => {
    assert.equal(slugify('  Café & Modern JS: 2026!  '), 'cafe-modern-js-2026');
    assert.equal(slugify('Łódź'), 'lodz');
  });

  it('02: summarizePaidOrders', () => {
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

  it('03: createCounter and debounce', async () => {
    const c = createCounter(10);
    assert.equal(c.inc(), 11);
    assert.equal(c.inc(5), 16);
    assert.equal(c.value(), 16);
    const calls = [];
    const logQuery = debounce((q) => calls.push(q), 25);
    logQuery('n');
    logQuery('no');
    logQuery('node');
    await new Promise((r) => setTimeout(r, 60));
    assert.deepEqual(calls, ['node']);
  });

  it('04: diffTags', () => {
    assert.deepEqual(
      diffTags(['js', 'css', 'html'], ['ts', 'js', 'node', 'html']),
      { added: ['node', 'ts'], removed: ['css'], kept: ['html', 'js'] }
    );
  });

  it('05: addBookmark', () => {
    const initial = { user: 'Anna', folders: { js: ['https://developer.mozilla.org'] } };
    const updated = addBookmark(initial, 'js', 'https://nodejs.org');
    assert.equal(initial.folders.js.length, 1);
    assert.equal(updated.folders.js.length, 2);
    const created = addBookmark(initial, 'css', 'https://web.dev');
    assert.equal(initial.folders.css, undefined);
    assert.deepEqual(created.folders.css, ['https://web.dev']);
  });

  it('06: loadPort', () => {
    assert.equal(loadPort('{"port":3000}'), 3000);
    assert.throws(
      () => loadPort('{bad}'),
      (err) =>
        err instanceof ConfigError &&
        err.key === 'json' &&
        err.message === 'nieprawidłowy JSON konfiguracji' &&
        err.cause instanceof SyntaxError
    );
    assert.throws(
      () => loadPort('{"port":"3000"}'),
      (err) => err instanceof ConfigError && err.key === 'port'
    );
  });

  it('07: runWithTimeout', async () => {
    const fast = await runWithTimeout((sig) => simulatedStep('cache', 15, sig), 150);
    assert.equal(fast, 'cache done');
    await assert.rejects(
      () => runWithTimeout((sig) => simulatedStep('slow-api', 200, sig), 35),
      (err) => err.name === 'TimeoutError'
    );
  });

  it('08: summarizeBatch', async () => {
    const billingRejection = Promise.reject(new Error('503'));
    billingRejection.catch(() => {});
    const report = await summarizeBatch([
      ['users', Promise.resolve(12)],
      ['billing', billingRejection],
    ]);
    assert.deepEqual(report, { ok: ['users'], failed: ['billing: 503'] });
  });

  it('09: updateQuery', () => {
    const out = updateQuery('https://site.test/posts?tag=js&page=3&draft=1', {
      page: 1,
      draft: '',
      sort: 'top',
    });
    assert.equal(out, 'https://site.test/posts?page=1&sort=top&tag=js');
  });

  it('10: attachNotesDelegation', () => {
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
