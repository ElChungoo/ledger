import test from 'node:test'; import assert from 'node:assert/strict';
import { boxOf, join, split } from '../js/books.js'; import { fakeBackup } from './fake.mjs';
const b = fakeBackup(new Date(2026, 11, 29, 12));
const docs = { config: b.config, settings: b.settings, ...b.items };
for (const [k, v] of Object.entries(b.money)) docs['m-' + k] = { items: v }; for (const [k, v] of Object.entries(b.studyHours)) docs['h-' + k] = { items: v };
for (const [k, v] of Object.entries(b.habitLog)) docs['hl-' + k] = { days: Object.fromEntries(Object.entries(v).filter(([, l]) => l.length)) }; for (const [k, v] of Object.entries(b.waterLog)) docs['wa-' + k] = { days: v };
for (const [k, v] of Object.entries(b.moodLog)) docs['mo-' + k] = { days: v };
const all = d => new Map(Object.entries(d).flatMap(([id, x]) => [...split(id, x)]));
test('everything survives being split up and put back', () => assert.deepEqual(join(all(docs)), docs));
test('two entries with the same id are both kept', () => assert.equal(join(split('m-2026-12', { items: [{ id: 'a', amt: 1 }, { id: 'a', amt: 2 }, { amt: 3 }] }))['m-2026-12'].items.length, 3));
test('edits to one month from two devices combine', () => {
  const base = { items: [{ id: 'a', amt: 1 }, { id: 'b', amt: 2 }] }, parts = split('m-2026-12', base);
  const pc = split('m-2026-12', { items: [...base.items, { id: 'c', amt: 3 }] }), phone = split('m-2026-12', { items: [{ id: 'b', amt: 9 }] }); // adds c / deletes a, edits b
  for (const [k, v] of pc) if (parts.get(k) !== v) parts.set(k, v); parts.delete('m-2026-12/a'); parts.set('m-2026-12/b', phone.get('m-2026-12/b'));
  assert.deepEqual(join(parts)['m-2026-12'].items, [{ id: 'b', amt: 9 }, { id: 'c', amt: 3 }]);
});
test('few boxes, so daily use stays far below the free limit', () => {
  const boxes = new Set([...all(docs).keys()].map(boxOf)); assert.ok(boxes.size < 20, [...boxes].join()); assert.equal(boxOf('w-2026-12-28'), 'i-other'); assert.equal(boxOf('b-s-python'), 'i-other'); assert.match(boxOf(Object.keys(b.items)[0]), /^i-2026-\d\d$/);
});
