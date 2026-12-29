import * as F from '../vendor/firebase.js';
import * as config from '../config.js';
import { WrongKey, changePassphrase, createVault, unlock } from './crypto.js';
import { clearKeys, loadKeys, saveKeys } from './device.js';
import { finishSignIn, startSignIn } from './auth.js';
import { createVaultRecord, openStore, readVault, saveVaultRecord } from './store.js';

let lang = localStorage.getItem('lang') || (navigator.language.startsWith('ro') ? 'ro' : 'en');
const L = (en, ro) => lang === 'ro' ? ro : en;
const $ = id => document.getElementById(id);
function el(tag, props = {}, ...kids) { const x = document.createElement(tag); Object.assign(x, props); x.append(...kids); return x; }
const btn = (text, onclick, className = '') => el('button', { type: 'button', textContent: text, onclick, className });

// never run inside another website's page
if (window.top !== window.self) { document.body.replaceChildren(); throw new Error('framed'); }

let draw = () => {}, stop = null;
function screen(f) { draw = () => $('screen').replaceChildren(...f()); draw(); }
$('lang').onclick = () => { lang = lang === 'ro' ? 'en' : 'ro'; localStorage.setItem('lang', lang); paint(); };
function paint() { document.documentElement.lang = lang; $('lang').textContent = lang === 'ro' ? 'English' : 'Română'; draw(); }

if (!config.firebase.apiKey) {
  screen(() => [el('div', { className: 'card' }, el('h1', { textContent: L('Almost there', 'Aproape gata') }), el('p', { textContent: L('Ledger is online. Its database is not connected yet.', 'Ledger este online. Baza de date nu este conectată încă.') }))]);
  paint(); throw new Error('not set up yet');
}

const app = F.initializeApp(config.firebase);
const auth = F.initializeAuth(app, { persistence: F.indexedDBLocalPersistence });
const db = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) });
if (config.emulator) { F.connectAuthEmulator(auth, config.emulator.auth, { disableWarnings: true }); F.connectFirestoreEmulator(db, config.emulator.host, config.emulator.port); }

const card = (...kids) => el('div', { className: 'card' }, ...kids);
const problem = t => el('p', { className: 'bad', role: 'alert', textContent: t || '' });
const offlineText = () => L('No connection. Check your internet and try again.', 'Fără conexiune. Verifică internetul și încearcă din nou.');
const reason = e => e?.code === 'unavailable' || /network|offline/i.test(e?.code || e?.message || '') ? offlineText()
  : L('Something went wrong: ', 'Ceva nu a mers: ') + (e?.code || e?.message || e);
// a form whose button waits while the work runs
function form(fields, label, work) {
  const err = problem(), go = el('button', { className: 'go', textContent: label });
  const f = el('form', {}, ...fields, err, el('div', { className: 'row' }, go));
  f.onsubmit = async ev => {
    ev.preventDefault(); err.textContent = ''; go.disabled = true; go.textContent = L('One moment…', 'O clipă…');
    try { const t = await work(); if (t) err.textContent = t; }
    catch (e) { err.textContent = e instanceof WrongKey ? L('That is not right. Try again.', 'Nu este corect. Încearcă din nou.') : reason(e); }
    go.disabled = false; go.textContent = label;
  };
  return f;
}
const field = (id, label, props = {}) => [el('label', { htmlFor: id, textContent: label }),
  el('input', { id, type: 'password', autocomplete: 'off', autocapitalize: 'none', spellcheck: false, required: true, ...props })];
const val = id => $(id).value;
const weak = p => p.trim().length < 14 || new Set(p.toLowerCase()).size < 7;
const weakText = () => L('Too easy to guess. Use at least four random words.', 'Prea ușor de ghicit. Folosește cel puțin patru cuvinte la întâmplare.');

function signInScreen(message) {
  screen(() => [card(el('h1', { textContent: L('Your private Ledger', 'Ledger-ul tău privat') }),
    el('p', { textContent: L('This Ledger belongs to one person. Sign in with the Google account it was set up for.', 'Acest Ledger aparține unei singure persoane. Intră cu contul Google pentru care a fost făcut.') }),
    problem(message?.()), btn(L('Sign in with Google', 'Intră cu Google'), () => startSignIn(config.googleClientId), 'go'))]);
}
async function signOutAll() {
  stop?.(); stop = null; await clearKeys(); await F.signOut(auth);
}
function wrongAccount(user) {
  screen(() => [card(el('h1', { textContent: L('This is not your Ledger', 'Acesta nu este Ledger-ul tău') }),
    el('p', { textContent: L('The database refused ', 'Baza de date a refuzat ') + user.email + '.' }),
    btn(L('Use another account', 'Folosește alt cont'), signOutAll, 'go'))]);
}
function createScreen(user) {
  screen(() => [card(el('h1', { textContent: L('Choose your passphrase', 'Alege fraza ta secretă') }),
    el('p', { textContent: L('It scrambles your entries before they leave this device. Use at least four random words that you do not use anywhere else.', 'Îți codează datele înainte să plece de pe acest dispozitiv. Folosește cel puțin patru cuvinte la întâmplare, pe care nu le folosești în altă parte.') }),
    form([...field('p1', L('Passphrase', 'Fraza secretă'), { autocomplete: 'new-password' }), ...field('p2', L('Type it again', 'Scrie-o din nou'), { autocomplete: 'new-password' })],
      L('Continue', 'Continuă'), async () => {
        const p = val('p1');
        if (weak(p)) return weakText();
        if (p !== val('p2')) return L('The two are not the same.', 'Cele două nu sunt la fel.');
        recoveryScreen(user, await createVault(p));
      }))]);
}
// the lock is saved only after the code was written down, so nobody ends up without one
function recoveryScreen(user, made) {
  screen(() => [card(el('h1', { textContent: L('Write this code on paper', 'Scrie acest cod pe hârtie') }),
    el('p', { textContent: L('It is the only way back in if you forget your passphrase. Nobody can send it to you again.', 'Este singura cale de intrare dacă uiți fraza secretă. Nimeni nu ți-l poate trimite din nou.') }),
    el('p', { className: 'code', id: 'code', textContent: made.recoveryCode }),
    form(field('last', L('Type the last 4 characters from your paper', 'Scrie ultimele 4 caractere de pe hârtie'), { type: 'text', autocapitalize: 'characters', maxLength: 4 }),
      L('I wrote it down', 'L-am scris'), async () => {
        if (val('last').trim().toUpperCase() !== made.recoveryCode.slice(-4)) return L('That does not match the end of the code.', 'Nu se potrivește cu finalul codului.');
        await createVaultRecord(db, user.uid, made.record);
        await saveKeys(user.uid, made.keys); mainScreen(user, made.keys);
      }))]);
}
function unlockScreen(user, record) {
  screen(() => [card(el('h1', { textContent: L('Unlock this device', 'Deblochează acest dispozitiv') }),
    form(field('p', L('Passphrase', 'Fraza secretă'), { autocomplete: 'current-password' }), L('Unlock', 'Deblochează'), async () => {
      const keys = await unlock(record, { passphrase: val('p') });
      await saveKeys(user.uid, keys); mainScreen(user, keys);
    }),
    el('div', { className: 'row' }, btn(L('I forgot it', 'Am uitat-o'), () => recoverScreen(user, record), 'link'), btn(L('Sign out', 'Ieși din cont'), signOutAll, 'link')))]);
}
function recoverScreen(user, record) {
  screen(() => [card(el('h1', { textContent: L('Use your recovery code', 'Folosește codul de recuperare') }),
    form([...field('rc', L('Code from your paper', 'Codul de pe hârtie'), { type: 'text', autocapitalize: 'characters' }), ...field('n1', L('New passphrase', 'Frază secretă nouă'), { autocomplete: 'new-password' }), ...field('n2', L('Type it again', 'Scrie-o din nou'), { autocomplete: 'new-password' })],
      L('Save and unlock', 'Salvează și deblochează'), async () => {
        if (weak(val('n1'))) return weakText();
        if (val('n1') !== val('n2')) return L('The two are not the same.', 'Cele două nu sunt la fel.');
        const next = await changePassphrase(record, { code: val('rc') }, val('n1')), keys = await unlock(next, { passphrase: val('n1') });
        await saveVaultRecord(db, user.uid, next); await saveKeys(user.uid, keys); mainScreen(user, keys);
      }), el('div', { className: 'row' }, btn(L('Back', 'Înapoi'), () => unlockScreen(user, record), 'link')))]);
}
function mainScreen(user, keys) {
  let state = null, bad = null;
  const store = openStore(db, user.uid, keys, e => { if (e.code === 'permission-denied') wrongAccount(user); else { bad = e; draw(); } });
  stop?.();
  const input = el('input', { id: 'q', autocomplete: 'off', maxLength: 150 }), list = el('div'), status = el('p', { className: 'soft', id: 'status' }), err = problem();
  const watch = p => p.catch(e => { err.textContent = reason(e); });
  const add = el('form', { className: 'add' }, input, el('button', { className: 'go', textContent: '+', ariaLabel: 'Add' }));
  add.onsubmit = ev => {
    ev.preventDefault(); const text = input.value.trim(); if (!text) return; input.value = '';
    watch(store.set('t-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), { name: text, at: Date.now() }));
  };
  screen(() => {
    input.placeholder = L('Type a fake test entry', 'Scrie o înregistrare de test, inventată'); input.ariaLabel = input.placeholder;
    const docs = (state?.docs || []).sort((a, b) => b.data.at - a.data.at);
    list.replaceChildren(...docs.map(d => el('div', { className: 'it' }, el('span', { textContent: d.data.name }), btn(L('Delete', 'Șterge'), () => watch(store.remove(d.id))))));
    status.textContent = !state ? L('Loading…', 'Se încarcă…') : state.waiting ? L('Saved on this device, waiting to sync.', 'Salvat pe acest dispozitiv, așteaptă sincronizarea.')
      : state.fromCache ? L('Offline. Showing what is on this device.', 'Offline. Arăt ce este pe acest dispozitiv.') : L('Synced.', 'Sincronizat.');
    status.dataset.state = !state ? 'loading' : state.waiting ? 'waiting' : state.fromCache ? 'offline' : 'synced';
    if (bad) err.textContent = reason(bad); else if (state?.damaged) err.textContent = L(state.damaged + ' entries could not be read.', state.damaged + ' înregistrări nu au putut fi citite.');
    return [card(el('h1', { textContent: L('Sync trial', 'Test de sincronizare') }),
      el('p', { className: 'soft', textContent: L('Use made-up entries only. Your real data comes later.', 'Folosește doar date inventate. Datele tale reale vin mai târziu.') }), add, status, err, list),
      card(el('p', { className: 'soft', textContent: user.email }), el('div', { className: 'row' },
        btn(L('Lock this device', 'Blochează dispozitivul'), async () => { stop?.(); stop = null; await clearKeys(); start(user); }), btn(L('Sign out', 'Ieși din cont'), signOutAll)))];
  });
  stop = store.subscribe(s => { state = s; draw(); if (document.activeElement === document.body && matchMedia('(pointer:fine)').matches) input.focus(); });
}
async function start(user) {
  if (!user) return signInScreen(signInScreen.message);
  screen(() => [card(el('p', { className: 'soft', textContent: L('Opening…', 'Se deschide…') }))]);
  try {
    const keys = await loadKeys(user.uid);
    if (keys) return mainScreen(user, keys);
    const record = await readVault(db, user.uid);
    record ? unlockScreen(user, record) : createScreen(user);
  } catch (e) {
    if (e.code === 'permission-denied') return wrongAccount(user);
    screen(() => [card(problem(reason(e)), btn(L('Try again', 'Încearcă din nou'), () => start(user), 'go'))]);
  }
}

paint();
navigator.serviceWorker?.register('sw.js').catch(console.error);
navigator.storage?.persist?.().catch(() => {});
try { await finishSignIn(auth); }
catch (e) { signInScreen.message = () => L('Sign-in did not finish. Please try again.', 'Intrarea în cont nu s-a terminat. Încearcă din nou.') + ' (' + (e.code || e.message) + ')'; }
F.onAuthStateChanged(auth, start);
