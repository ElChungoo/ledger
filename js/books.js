// Splits what the app saves into small parts and puts them back together. Each part is encrypted and saved
// on its own, so an edit on the phone and another on the PC both survive, even when both were offline.
// Parts are grouped into boxes (one database document each, mostly one a month) to keep daily reads few.
const LIST = /^[mh]-\d{4}-\d{2}$/, DAYS = /^(hl|wa|mo)-\d{4}-\d{2}$/, ITEM = /^[tpgjwbadxs]-/;
const monthOf = id => { // item ids start with the time they were made
  const m = /^.-(?:.-)?([0-9a-z]{8})/.exec(id), t = m ? parseInt(m[1], 36) : 0;
  return t > 1.5e12 && t < 2.8e12 ? new Date(t).toISOString().slice(0, 7) : 'other';
};
// config, settings -> one part per setting; money and hours -> one per entry; habits -> one per tick; water and how a day was -> one per day
export function boxOf(part) {
  const id = part.split('/')[0];
  if (id.startsWith('mo-')) return 'hl-' + id.slice(3); // how each day was travels in the habits box: no extra reads
  return ITEM.test(id) ? 'i-' + monthOf(id) : id === 'config' || id === 'settings' ? 'setup' : id;
}
export function split(id, data) {
  const out = new Map(), put = (k, v) => { if (v !== undefined) out.set(id + '/' + k, JSON.stringify(v)); };
  if (LIST.test(id)) for (const e of data.items || []) {
    let k = String(e.id ?? 'x'), n = 1; while (out.has(id + '/' + k)) k = (e.id ?? 'x') + '~' + n++; // never lose one of two equal ids
    put(k, e);
  } else if (id.startsWith('hl-')) { for (const [d, l] of Object.entries(data.days || {})) for (const h of l) put(d + '/' + h, true); }
  else if (DAYS.test(id)) for (const [d, n] of Object.entries(data.days || {})) put(d, n);
  else if (id === 'config' || id === 'settings') for (const [k, v] of Object.entries(data)) put(k, v);
  else out.set(id, JSON.stringify(data));
  return out;
}
export function join(parts) {
  const docs = {};
  for (const full of [...parts.keys()].sort()) {
    const v = JSON.parse(parts.get(full)), at = full.indexOf('/'), id = at < 0 ? full : full.slice(0, at), k = full.slice(at + 1);
    if (at < 0) docs[id] = v;
    else if (LIST.test(id)) (docs[id] ??= { items: [] }).items.push(v);
    else if (id.startsWith('hl-')) { const c = k.indexOf('/'), days = (docs[id] ??= { days: {} }).days; (days[k.slice(0, c)] ??= []).push(k.slice(c + 1)); }
    else if (DAYS.test(id)) (docs[id] ??= { days: {} }).days[k] = v;
    else (docs[id] ??= {})[k] = v;
  }
  return docs;
}
