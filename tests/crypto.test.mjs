import test from 'node:test'; import assert from 'node:assert/strict';
import { WrongKey, changePassphrase, createVault, nameOf, open, seal, unlock } from '../js/crypto.js';
const PASS = 'copper lantern winter șah';
const made = await createVault(PASS);
const put = async (keys, id, data) => { const name = await nameOf(keys, id); return { name, text: await seal(keys, 'box', name, id, data) }; };
test('round trip on a second device', async () => {
  const k2 = await unlock(JSON.parse(JSON.stringify(made.record)), { passphrase: PASS });
  const s = await put(made.keys, 't-1', { name: 'Sună la bancă €' });
  assert.deepEqual(await open(k2, 'box', s.name, s.text), { id: 't-1', data: { name: 'Sună la bancă €' } });
});
test('wrong passphrase and wrong code are refused', async () => {
  await assert.rejects(unlock(made.record, { passphrase: PASS + 'x' }), WrongKey);
  await assert.rejects(unlock(made.record, { code: 'AAAA-BBBB' }), WrongKey);
});
test('recovery code opens it, typed loosely, and can set a new passphrase', async () => {
  const code = made.recoveryCode.toLowerCase().replaceAll('-', ' ');
  const next = await changePassphrase(made.record, { code }, 'another long phrase here');
  const s = await put(made.keys, 'a', { x: 1 });
  assert.deepEqual((await open(await unlock(next, { passphrase: 'another long phrase here' }), 'box', s.name, s.text)).data, { x: 1 });
  await assert.rejects(unlock(next, { passphrase: PASS }), WrongKey);
  assert.equal((await open(await unlock(next, { code }), 'box', s.name, s.text)).data.x, 1);
});
test('an entry moved to another box or name, or altered, is refused', async () => {
  const s = await put(made.keys, 'a', { x: 1 });
  await assert.rejects(open(made.keys, 'box', await nameOf(made.keys, 'b'), s.text));
  await assert.rejects(open(made.keys, 'box2', s.name, s.text));
  await assert.rejects(open(made.keys, 'box', s.name, s.text.slice(0, 20) + (s.text[20] === 'A' ? 'B' : 'A') + s.text.slice(21)));
});
test('names and lengths reveal nothing, and nothing repeats', async () => {
  const a = await put(made.keys, 'm-2026-12/x', { amt: 45 }), b = await put(made.keys, 'm-2026-12/x', { amt: 45000 });
  assert.equal(a.name, b.name); assert.doesNotMatch(a.name, /2026/); assert.equal(a.text.length, b.text.length);
  assert.notEqual(a.text.slice(0, 16), b.text.slice(0, 16));
  const other = await createVault(PASS); assert.notEqual(await nameOf(other.keys, 'm-2026-12/x'), a.name);
});
test('keys can not be read out and a weakened lock is refused', async () => {
  await assert.rejects(crypto.subtle.exportKey('raw', made.keys.enc));
  await assert.rejects(unlock({ ...made.record, pass: { ...made.record.pass, i: 1000 } }, { passphrase: PASS }), /weak/);
});
