import * as F from '../vendor/firebase.js';
import * as config from '../config.js';
import { WrongKey, changePassphrase, createVault, unlock } from './crypto.js';
import { clearKeys, loadKeys, saveKeys } from './device.js';
import { finishSignIn, startSignIn } from './auth.js';
import { finishCalendar, openCalendar } from './gcal.js';
import { createVaultRecord, openStore, readVault, saveVaultRecord } from './store.js';

let lang = localStorage.getItem('lang') || (navigator.language.startsWith('ro') ? 'ro' : 'en');
const L = (en, ro) => lang === 'ro' ? ro : en;
const $ = id => document.getElementById(id);
function el(tag, props = {}, ...kids) { const x = document.createElement(tag); Object.assign(x, props); x.append(...kids); return x; }
const btn = (text, onclick, className = '') => el('button', { type: 'button', textContent: text, onclick, className });

// never run inside another website's page
if (window.top !== window.self) { document.body.replaceChildren(); throw new Error('framed'); }

let draw = () => {}, opened = null, calendarBack = null;
function screen(f) { draw = () => $('screen').replaceChildren(...f()); draw(); }
$('lang').onclick = () => { lang = lang === 'ro' ? 'en' : 'ro'; localStorage.setItem('lang', lang); paint(); };
const dark = matchMedia('(prefers-color-scheme: dark)').matches, mode = localStorage.getItem('mode');
document.documentElement.dataset.mode = mode === 'light' || mode === 'dark' ? mode : dark ? 'dark' : 'light';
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
  await clearKeys(); await F.signOut(auth);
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
// opens the full app in place of these screens. Locking or signing out reloads the page, so nothing readable stays in it
async function mainScreen(user, keys) {
  await navigator.storage?.persist?.().catch(() => {});
  $('lock').remove(); document.body.append($('ledger').content);
  $('lockCss').media = 'not all'; $('ledgerCss').media = 'all';
  opened = user.uid;
  const { openLedger } = await import('./ledger.js');
  openLedger({ email: user.email, openStore: on => openStore(db, user.uid, keys, on),
    calendar: openCalendar({ clientId: config.googleClientId, email: user.email, keys, back: calendarBack }),
    lock: async () => { await clearKeys(); location.reload(); }, signOut: signOutAll });
}
async function start(user) {
  if (opened) { if (user?.uid !== opened) location.reload(); return; }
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
// a new version or a new day reloads the page, but never while something is being typed
{
  const sw = navigator.serviceWorker, day = new Date().toDateString(); let fresh = !!sw?.controller, stale = false;
  const free = () => opened && !$('q')?.value && !$('restoreText')?.value && !['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName) && $('ask')?.hidden && $('slotSheet')?.hidden && $('pxSheet')?.hidden;
  sw?.register('sw.js').catch(console.error);
  sw?.addEventListener('controllerchange', () => { if (fresh) { stale = true; if (performance.now() < 15000 && free()) location.reload(); } fresh = true; });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    if ((stale || day !== new Date().toDateString()) && free()) return location.reload();
    sw?.getRegistration().then(r => r?.update()).catch(() => {});
  });
}
calendarBack = finishCalendar();
try { await finishSignIn(auth); }
catch (e) { signInScreen.message = () => L('Sign-in did not finish. Please try again.', 'Intrarea în cont nu s-a terminat. Încearcă din nou.') + ' (' + (e.code || e.message) + ')'; }
F.onAuthStateChanged(auth, start);
