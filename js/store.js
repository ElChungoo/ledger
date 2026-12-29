// Encrypted records in Firestore. Firestore keeps its own offline copy, which holds only sealed records too.
import { collection, deleteDoc, deleteField, doc, getDoc, getDocFromServer, onSnapshot, runTransaction, setDoc, writeBatch } from '../vendor/firebase.js';
import { nameOf, open, seal } from './crypto.js';
import { boxOf, join, split } from './books.js';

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

// onDocs({id: data}) runs when entries changed elsewhere; onStatus({state, damaged}) when the sync state changed
export function openStore(db, uid, keys, { onDocs, onStatus }) {
  const all = collection(db, 'vault', uid, 'e'), SEEN = 'ledger-synced';
  let truth = new Map();  // part -> json, as last read from the database
  let view = new Map();   // part -> json, exactly what the app is showing
  const mine = new Map(); // part -> edit made here that the database copy does not show yet
  const read = new Map(), names = new Map();
  let turn = 0, settled = 0, shown = false, refused = false, line = Promise.resolve(), meta = null, damaged = 0, failed = false;
  const name = async t => { if (!names.has(t)) names.set(t, await nameOf(keys, t)); return names.get(t); };
  const same = (a, b) => a.size === b.size && [...a].every(([k, v]) => b.get(k) === v);

  function status() {
    onStatus({ damaged, state: refused ? 'refused' : failed ? 'error' : !shown ? 'loading' : meta.offline ? (meta.pending || mine.size ? 'waiting' : 'offline') : meta.pending || mine.size ? 'saving' : 'synced' });
  }
  function show() {
    const next = new Map(truth);
    for (const [k, o] of mine) o.json === null ? next.delete(k) : next.set(k, o.json);
    if (!shown || !same(next, view)) { view = next; shown = true; onDocs(join(view)); }
    status();
  }
  const drop = ops => { for (const [k, o] of ops) if (mine.get(k) === o) mine.delete(k); };
  const dropSeen = () => drop([...mine].filter(([, o]) => o.seen));

  onSnapshot(all, { includeMetadataChanges: true }, async snap => {
    const now = ++turn, boxes = new Map(), next = new Map(); let bad = 0;
    for (const d of snap.docs) {
      const v = d.data();
      if (v.v === 1) deleteDoc(d.ref).catch(console.error); // made-up entries left from the first sync trial
      else boxes.set(d.id, v.e || {});
    }
    for (const o of mine.values()) if (o.sent) {
      const there = boxes.get(o.box)?.[o.name];
      if (o.json === null ? there === undefined : there === o.sealed) o.seen = true;
    }
    await Promise.all([...boxes].flatMap(([box, e]) => Object.entries(e).map(async ([n, sealed]) => {
      const at = box + '/' + n; let r = read.get(at);
      try {
        if (r?.sealed !== sealed) { const { id, data } = await open(keys, box, n, sealed); r = { sealed, id, json: JSON.stringify(data) }; read.set(at, r); }
        next.set(r.id, r.json);
      } catch { bad++; }
    })));
    if (now !== turn) return; // a newer answer is already on its way
    settled = now;
    const offline = snap.metadata.fromCache;
    if (!offline) localStorage.setItem(SEEN, keys.vaultId);
    // a device that never finished a first sync must not pass its empty copy off as the real thing
    else if (localStorage.getItem(SEEN) !== keys.vaultId) return onStatus({ state: 'first' });
    truth = next; damaged = bad; meta = { offline, pending: snap.metadata.hasPendingWrites };
    dropSeen(); show();
  }, e => { console.error(e); refused = e.code === 'permission-denied'; failed = true; status(); });

  // changes: part -> json, or null to delete
  function write(changes) {
    if (!changes.size) return;
    const ops = [...changes].map(([k, json]) => { const o = { json }; mine.set(k, o); json === null ? view.delete(k) : view.set(k, json); return [k, o]; });
    const undo = e => { console.error(e); failed = true; drop(ops); show(); };
    failed = false; status();
    line = line.then(async () => {
      const boxes = new Map();
      for (const [k, o] of ops) {
        o.box = await name('box/' + boxOf(k)); o.name = 'e' + await name(k);
        o.sealed = o.json === null ? null : await seal(keys, o.box, o.name, k, JSON.parse(o.json));
        if (!boxes.has(o.box)) boxes.set(o.box, {});
        boxes.get(o.box)[o.name] = o.sealed ?? deleteField();
      }
      for (const [, o] of ops) o.sent = true;
      // saved on this device at once; the promise ends when the server has it, which can be much later
      // one batch: another device gets all of it or none of it
      const batch = writeBatch(db); for (const [box, e] of boxes) batch.set(doc(all, box), { v: 2, e }, { merge: true });
      batch.commit().then(() => { for (const [, o] of ops) o.seen = true; if (settled === turn) { dropSeen(); show(); } }, undo);
    }).catch(undo);
  }
  const partsOf = id => [...view.keys()].filter(k => k === id || k.startsWith(id + '/'));
  return {
    set(id, data) {
      const next = split(id, data), changes = new Map();
      for (const k of partsOf(id)) if (!next.has(k)) changes.set(k, null);
      for (const [k, v] of next) if (view.get(k) !== v) changes.set(k, v);
      write(changes);
    },
    // swaps everything for these documents, as one change
    replaceAll(docs) {
      const next = new Map(Object.entries(docs).flatMap(([id, d]) => [...split(id, d)])), changes = new Map();
      for (const k of view.keys()) if (!next.has(k)) changes.set(k, null);
      for (const [k, v] of next) if (view.get(k) !== v) changes.set(k, v);
      write(changes);
    },
    remove(id) { write(new Map(partsOf(id).map(k => [k, null]))); },
    matches(docs) { return same(new Map(Object.entries(docs).flatMap(([id, d]) => [...split(id, d)])), view); },
  };
}
