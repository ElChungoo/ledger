// Encrypted records in Firestore. Firestore keeps its own offline copy, which holds only sealed records too.
import { collection, deleteDoc, doc, getDoc, getDocFromServer, onSnapshot, runTransaction, setDoc } from '../vendor/firebase.js';
import { nameOf, open, seal } from './crypto.js';

const vaultDoc = (db, uid) => doc(db, 'vault', uid);

// null only when the server itself says there is no vault yet; offline with no copy throws
export async function readVault(db, uid) {
  try { const s = await getDocFromServer(vaultDoc(db, uid)); return s.exists() ? s.data() : null; }
  catch (e) {
    if (e.code !== 'unavailable') throw e;
    const s = await getDoc(vaultDoc(db, uid));
    if (s.exists()) return s.data();
    throw e;
  }
}
export const createVaultRecord = (db, uid, record) => runTransaction(db, async t => {
  if ((await t.get(vaultDoc(db, uid))).exists()) throw new Error('vault_exists');
  t.set(vaultDoc(db, uid), record);
});
export const saveVaultRecord = (db, uid, record) => setDoc(vaultDoc(db, uid), record);

export function openStore(db, uid, keys, onError) {
  const all = collection(db, 'vault', uid, 'e'), seen = new Map();
  let turn = 0;
  return {
    // cb({docs:[{id,data}], damaged, waiting, fromCache})
    subscribe: cb => onSnapshot(all, { includeMetadataChanges: true }, async snap => {
      const mine = ++turn; let damaged = 0; const docs = [];
      for (const d of snap.docs) {
        const r = d.data(), old = seen.get(d.id);
        try {
          const v = old && old.n === r.n ? old.v : await open(keys, d.id, r);
          seen.set(d.id, { n: r.n, v }); docs.push(structuredClone(v));
        } catch { damaged++; }
      }
      if (mine === turn) cb({ docs, damaged, waiting: snap.metadata.hasPendingWrites, fromCache: snap.metadata.fromCache });
    }, onError),
    // resolves once the server has it; offline it waits, and the entry is already safe on this device
    async set(id, data) { const { name, record } = await seal(keys, id, data); return setDoc(doc(all, name), record); },
    async remove(id) { return deleteDoc(doc(all, await nameOf(keys, id))); },
  };
}
