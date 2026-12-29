import test, { after } from 'node:test'; import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const req = createRequire(process.env.TOOLS + '/x.js');
const { initializeTestEnvironment, assertFails, assertSucceeds } = req('@firebase/rules-unit-testing');
const { doc, getDoc, setDoc, deleteDoc, collection, getDocs, collectionGroup } = req('firebase/firestore');
const ME = 'owner@example.com', google = { sign_in_provider: 'google.com' };
const env = await initializeTestEnvironment({ projectId: 'demo-rules', firestore: { host: '127.0.0.1', port: 8080,
  rules: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8').replace('OWNER_EMAIL', ME) } });
after(() => env.cleanup());
const as = (uid, t = {}) => env.authenticatedContext(uid, { email: ME, email_verified: true, firebase: google, ...t }).firestore();
const w = { s: 'x', i: 600000, n: 'x', c: 'x' }, lock = { v: 1, id: 'one', pass: w, rec: w }, sealed = { v: 2, e: { eabc: 'zzz' } };
const me = as('me');
await env.withSecurityRulesDisabled(async c => { await setDoc(doc(c.firestore(), 'vault/me'), lock); await setDoc(doc(c.firestore(), 'vault/me/e/r'), sealed); });
test('owner can use it', async () => {
  await assertSucceeds(getDoc(doc(me, 'vault/me'))); await assertSucceeds(getDocs(collection(me, 'vault/me/e')));
  await assertSucceeds(setDoc(doc(me, 'vault/me/e/new'), sealed)); await assertSucceeds(deleteDoc(doc(me, 'vault/me/e/new')));
  await assertSucceeds(setDoc(doc(me, 'vault/me'), { ...lock, pass: { ...w, c: 'y' } }));
});
const strangers = { 'signed out': env.unauthenticatedContext().firestore(), 'another Google account': as('you', { email: 'you@example.com' }),
  'another account using the owner id': as('me', { email: 'you@example.com' }), 'unverified email': as('me', { email_verified: false }),
  'password sign-in with the same email': as('me', { firebase: { sign_in_provider: 'password' } }), 'owner email, different id': as('two') };
for (const [name, db] of Object.entries(strangers)) test(name + ' is refused', async () => {
  await assertFails(getDoc(doc(db, 'vault/me'))); await assertFails(getDoc(doc(db, 'vault/me/e/r'))); await assertFails(getDocs(collection(db, 'vault/me/e')));
  await assertFails(setDoc(doc(db, 'vault/me/e/r'), sealed)); await assertFails(deleteDoc(doc(db, 'vault/me/e/r'))); await assertFails(setDoc(doc(db, 'vault/me'), lock));
  await assertFails(getDocs(collectionGroup(db, 'e')));
});
test('adding to a box keeps what is in it', async () => {
  await assertSucceeds(setDoc(doc(me, 'vault/me/e/r'), { v: 2, e: { two: 'yyy' } }, { merge: true }));
  const e = (await getDoc(doc(me, 'vault/me/e/r'))).data().e; if (e.eabc !== 'zzz' || e.two !== 'yyy') throw new Error('lost');
});
test('stranger can not start a Ledger of their own', () => assertFails(setDoc(doc(strangers['another Google account'], 'vault/you'), lock)));
test('readable data is refused', async () => {
  await assertFails(setDoc(doc(me, 'vault/me/e/x'), { name: 'rent', amt: 500 })); await assertFails(setDoc(doc(me, 'vault/me/e/x'), { ...sealed, note: 'rent' }));
  await assertFails(setDoc(doc(me, 'vault/me/e/r'), { note: 'rent' }, { merge: true })); await assertFails(setDoc(doc(me, 'vault/me/e/x'), { v: 2, e: 'rent' }));
});
test('the lock can not be swapped or deleted', async () => {
  await assertFails(setDoc(doc(me, 'vault/me'), { ...lock, id: 'two' })); await assertFails(deleteDoc(doc(me, 'vault/me')));
});
test('nothing else in the database is open', () => assertFails(setDoc(doc(me, 'other/x'), { a: 1 })));
