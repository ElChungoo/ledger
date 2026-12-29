import test from 'node:test'; import assert from 'node:assert/strict';
import { WrongKey, changePassphrase, createVault, nameOf, open, seal, unlock } from '../js/crypto.js';
const PASS = 'copper lantern winter șah';
const made = await createVault(PASS);
test('round trip on a second device', async () => {
  const k2 = await unlock(JSON.parse(JSON.stringify(made.record)), { passphrase: PASS });
  const s = await seal(made.keys, 't-1', { name: 'Sună la bancă €' });
  assert.deepEqual(await open(k2, s.name, s.record), { id: 't-1', data: { name: 'Sună la bancă €' } });
});
test('wrong passphrase and wrong code are refused', async () => {
  await assert.rejects(unlock(made.record, { passphrase: PASS + 'x' }), WrongKey);
  await assert.rejects(unlock(made.record, { code: 'AAAA-BBBB' }), WrongKey);
});
test('recovery code opens it, typed loosely, and can set a new passphrase', async () => {
  const code = made.recoveryCode.toLowerCase().replaceAll('-', ' ');
  const next = await changePassphrase(made.record, { code }, 'another long phrase here');
  const s = await seal(made.keys, 'a', { x: 1 });
  assert.deepEqual((await open(await unlock(next, { passphrase: 'another long phrase here' }), s.name, s.record)).data, { x: 1 });
  await assert.rejects(unlock(next, { passphrase: PASS }), WrongKey);
  assert.equal((await open(await unlock(next, { code }), s.name, s.record)).data.x, 1);
});
test('a record moved to another name or altered is refused', async () => {
  const s = await seal(made.keys, 'a', { x: 1 });
  await assert.rejects(open(made.keys, await nameOf(made.keys, 'b'), s.record));
  await assert.rejects(open(made.keys, s.name, { ...s.record, c: (s.record.c[0] === 'A' ? 'B' : 'A') + s.record.c.slice(1) }));
});
test('names and lengths reveal nothing, and nothing repeats', async () => {
  const a = await seal(made.keys, 'm-2026-12', { amt: 45 }), b = await seal(made.keys, 'm-2026-12', { amt: 45000 });
  assert.equal(a.name, b.name); assert.doesNotMatch(a.name, /2026/); assert.equal(a.record.c.length, b.record.c.length);
  assert.notEqual(a.record.n, b.record.n);
  const other = await createVault(PASS); assert.notEqual(await nameOf(other.keys, 'm-2026-12'), a.name);
});
test('keys can not be read out and a weakened lock is refused', async () => {
  await assert.rejects(crypto.subtle.exportKey('raw', made.keys.enc));
  await assert.rejects(unlock({ ...made.record, pass: { ...made.record.pass, i: 1000 } }, { passphrase: PASS }), /weak/);
});
