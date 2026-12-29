// Keeps this device unlocked: stores the working keys in a form the browser will use but never reveal.
const idb = () => new Promise((ok, no) => {
  const r = indexedDB.open('ledger-device', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('k');
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
async function run(mode, f) {
  const db = await idb();
  try {
    return await new Promise((ok, no) => {
      const t = db.transaction('k', mode), q = f(t.objectStore('k'));
      t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error);
    });
  } finally { db.close(); }
}
export const saveKeys = (uid, keys) => run('readwrite', s => s.put({ uid, keys }, 'keys'));
export async function loadKeys(uid) { const v = await run('readonly', s => s.get('keys')); return v && v.uid === uid ? v.keys : null; }
// the last calendar events read on this device, already sealed
export const saveCalendar = v => run('readwrite', s => v ? s.put(v, 'calendar') : s.delete('calendar'));
export const loadCalendar = () => run('readonly', s => s.get('calendar'));
export async function clearKeys() { sessionStorage.clear(); await run('readwrite', s => s.clear()); }
