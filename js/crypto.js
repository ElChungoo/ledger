// Everything that scrambles and unscrambles entries. Uses only the browser's built-in cryptography.
// A random master key protects the entries. The passphrase and the recovery code each unlock that master key.
const te = new TextEncoder(), td = new TextDecoder();
const ITER = 600000;
const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // 32 symbols, no 0/O/1/I
const S = crypto.subtle;
const rand = n => crypto.getRandomValues(new Uint8Array(n));
export const b64 = u8 => { let s = ''; for (const b of u8) s += String.fromCharCode(b); return btoa(s); };
export const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

export class WrongKey extends Error {}

const normPass = p => String(p).normalize('NFKC');
const normCode = c => String(c).toUpperCase().replace(/[^A-Z0-9]/g, '');

async function kek(secret, salt, iter) {
  const base = await S.importKey('raw', te.encode(secret), 'PBKDF2', false, ['deriveKey']);
  return S.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, base,
    { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function wrap(master, secret, vaultId, use) {
  const salt = rand(16), n = rand(12);
  const c = await S.encrypt({ name: 'AES-GCM', iv: n, additionalData: te.encode(vaultId + use) }, await kek(secret, salt, ITER), master);
  return { s: b64(salt), i: ITER, n: b64(n), c: b64(new Uint8Array(c)) };
}
async function unwrap(w, secret, vaultId, use) {
  if (!(w.i >= ITER)) throw new Error('weak key record');
  try {
    return new Uint8Array(await S.decrypt({ name: 'AES-GCM', iv: unb64(w.n), additionalData: te.encode(vaultId + use) },
      await kek(secret, unb64(w.s), w.i), unb64(w.c)));
  } catch { throw new WrongKey(); }
}
// the keys handed to the rest of the app can be used but never read out
async function working(master, vaultId) {
  const base = await S.importKey('raw', master, 'HKDF', false, ['deriveKey']);
  const from = info => ({ name: 'HKDF', hash: 'SHA-256', salt: te.encode(vaultId), info: te.encode(info) });
  return {
    vaultId,
    enc: await S.deriveKey(from('entries'), base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']),
    mac: await S.deriveKey(from('names'), base, { name: 'HMAC', hash: 'SHA-256', length: 256 }, false, ['sign']),
  };
}

export function newRecoveryCode() {
  return Array.from(rand(28), b => ALPHABET[b & 31]).join('').replace(/(.{4})(?=.)/g, '$1-'); // 140 random bits
}

export async function createVault(passphrase) {
  const master = rand(32), vaultId = b64(rand(12)), recoveryCode = newRecoveryCode();
  const record = { v: 1, id: vaultId,
    pass: await wrap(master, normPass(passphrase), vaultId, 'pass'),
    rec: await wrap(master, normCode(recoveryCode), vaultId, 'rec') };
  const keys = await working(master, vaultId);
  master.fill(0);
  return { record, recoveryCode, keys };
}
const masterFrom = (record, { passphrase, code }) => code !== undefined
  ? unwrap(record.rec, normCode(code), record.id, 'rec')
  : unwrap(record.pass, normPass(passphrase), record.id, 'pass');

export async function unlock(record, secret) {
  const master = await masterFrom(record, secret), keys = await working(master, record.id);
  master.fill(0);
  return keys;
}
export async function changePassphrase(record, secret, next) {
  const master = await masterFrom(record, secret);
  const out = { ...record, pass: await wrap(master, normPass(next), record.id, 'pass') };
  master.fill(0);
  return out;
}

// the name of a record in the database: always the same for one entry, but says nothing about it
export async function nameOf(keys, id) {
  const m = new Uint8Array(await S.sign('HMAC', keys.mac, te.encode(id)));
  return b64(m.slice(0, 20)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
// one entry becomes one string; box and name are bound into it, so it can't be moved elsewhere unnoticed
export async function seal(keys, box, name, id, data) {
  const n = rand(12);
  let text = JSON.stringify({ id, data });
  text += ' '.repeat((256 - te.encode(text).length % 256) % 256); // hides the exact length
  const c = await S.encrypt({ name: 'AES-GCM', iv: n, additionalData: te.encode([keys.vaultId, box, name].join('/')) }, keys.enc, te.encode(text));
  return b64(n) + b64(new Uint8Array(c));
}
export async function open(keys, box, name, sealed) {
  const p = await S.decrypt({ name: 'AES-GCM', iv: unb64(sealed.slice(0, 16)), additionalData: te.encode([keys.vaultId, box, name].join('/')) }, keys.enc, unb64(sealed.slice(16)));
  return JSON.parse(td.decode(p)); // {id, data}
}
