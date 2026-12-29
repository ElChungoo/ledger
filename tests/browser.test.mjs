import test, { after } from 'node:test'; import assert from 'node:assert/strict';
import http from 'node:http'; import { readFile } from 'node:fs/promises'; import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(process.env.TOOLS + '/x.js')('playwright-core');
const ROOT = path.resolve(import.meta.dirname, '..'), PORT = 5173, URL_ = `http://localhost:${PORT}/ledger/`, OWNER = 'owner@example.com', PASS = 'copper lantern winter chess';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = http.createServer(async (q, s) => {
  let f = new URL(q.url, URL_).pathname.replace('/ledger/', ''); if (!f) f = 'index.html';
  try {
    let b = await readFile(path.join(ROOT, f));
    if (f === 'index.html') b = String(b).replace("connect-src 'self'", "connect-src 'self' http://127.0.0.1:9099 http://127.0.0.1:8080");
    if (f === 'config.js') b = `export const firebase={apiKey:'demo',projectId:'demo-ledger',appId:'x'};export const googleClientId='cid';export const emulator={auth:'http://127.0.0.1:9099',host:'127.0.0.1',port:8080};`;
    s.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'text/plain' }).end(b);
  } catch { s.writeHead(404).end(); }
}).listen(PORT);
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--no-proxy-server'] });
after(async () => { await browser.close(); server.close(); server.closeAllConnections(); });
const b64u = o => Buffer.from(JSON.stringify(o)).toString('base64url');
async function device(email = OWNER, opts = {}) {
  const ctx = await browser.newContext({ locale: 'en-GB', ...opts }), page = await ctx.newPage(), log = [];
  page.on('console', m => m.type() === 'error' && log.push(m.text())); page.on('pageerror', e => log.push('PAGE ' + e));
  // stands in for Google's sign-in page
  await ctx.route('https://accounts.google.com/**', r => {
    const u = new URL(r.request().url()).searchParams;
    const jwt = b64u({ alg: 'none', typ: 'JWT' }) + '.' + b64u({ iss: 'https://accounts.google.com', aud: 'cid', sub: 'g-' + email, email, email_verified: true, nonce: opts.badNonce || u.get('nonce') }) + '.';
    return r.fulfill({ status: 302, headers: { location: u.get('redirect_uri') + '#state=' + u.get('state') + '&id_token=' + jwt } });
  });
  await page.goto(URL_);
  return { ctx, page, log, signIn: () => page.click('text=Sign in with Google') };
}
const status = (p, s) => p.waitForSelector(`#status[data-state=${s}]`, { timeout: 15000 });
let pc, code;
test('first set-up: weak passphrase refused, code must be confirmed, entry syncs', async () => {
  pc = await device(); const p = pc.page; await pc.signIn();
  await p.fill('#p1', 'aaaaaaaaaaaaaaaaaa'); await p.fill('#p2', 'aaaaaaaaaaaaaaaaaa'); await p.click('text=Continue'); await p.waitForSelector('text=Too easy to guess');
  await p.fill('#p1', PASS); await p.fill('#p2', PASS); await p.click('text=Continue');
  code = await p.textContent('#code'); await p.fill('#last', '0000'); await p.click('text=I wrote it down'); await p.waitForSelector('text=does not match');
  await p.fill('#last', code.slice(-4)); await p.click('text=I wrote it down'); await status(p, 'synced');
  await p.fill('#q', 'pineapple secret'); await p.keyboard.press('Enter'); await p.waitForSelector('.it >> text=pineapple secret'); await status(p, 'synced');
  assert.equal(new URL(p.url()).hash, '');
});
test('the database holds nothing readable', async () => {
  const r = await fetch('http://127.0.0.1:8080/v1/projects/demo-ledger/databases/(default)/documents:runQuery', { method: 'POST', headers: { authorization: 'Bearer owner' }, body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'e', allDescendants: true }] } }) });
  const t = await r.text(); assert.match(t, /"c"/); assert.doesNotMatch(t, /pineapple/);
});
test('nor does the copy on the device', async () => {
  const dump = await pc.page.evaluate(async () => { let out = ''; for (const { name, version } of await indexedDB.databases()) { const db = await new Promise(o => { const r = indexedDB.open(name, version); r.onsuccess = () => o(r.result); });
    for (const s of db.objectStoreNames) out += JSON.stringify(await new Promise(o => { const r = db.transaction(s).objectStore(s).getAll(); r.onsuccess = () => o(r.result); })); db.close(); } return out + JSON.stringify(localStorage); });
  assert.ok(dump.length > 500); assert.doesNotMatch(dump, /pineapple|copper lantern/);
});
test('phone: wrong passphrase refused, right one shows the entry, changes arrive both ways', async () => {
  const ph = await device(OWNER, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), p = ph.page; await ph.signIn();
  await p.fill('#p', 'not the right words'); await p.click('button.go'); await p.waitForSelector('text=That is not right');
  await p.fill('#p', PASS); await p.click('button.go'); await p.waitForSelector('.it >> text=pineapple secret');
  await p.fill('#q', 'from phone'); await p.click('.add button'); await pc.page.waitForSelector('.it >> text=from phone', { timeout: 15000 });
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 390);
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT }); await ph.ctx.close();
});
test('offline: app opens, entry is kept, then syncs', async () => {
  const p = pc.page; await p.evaluate(() => navigator.serviceWorker.ready.then(() => 1)); for (let i = 0; i < 50 && !await p.evaluate(() => !!navigator.serviceWorker.controller); i++) await p.waitForTimeout(100); await pc.ctx.setOffline(true);
  await p.reload(); await p.waitForSelector('.it >> text=from phone', { timeout: 20000 });
  await p.fill('#q', 'typed offline'); await p.keyboard.press('Enter'); await p.waitForSelector('.it >> text=typed offline'); await status(p, 'waiting');
  await p.reload(); await p.waitForSelector('.it >> text=typed offline', { timeout: 20000 });
  await pc.ctx.setOffline(false); await status(p, 'synced');
});
test('lock, then unlock with the recovery code and a new passphrase', async () => {
  const p = pc.page; await p.click('text=Lock this device'); await p.waitForSelector('text=Unlock this device'); assert.equal(await p.locator('.it').count(), 0);
  await p.click('text=I forgot it'); await p.fill('#rc', code); await p.fill('#n1', 'new words for my ledger'); await p.fill('#n2', 'new words for my ledger'); await p.click('text=Save and unlock');
  await p.waitForSelector('.it >> text=typed offline');
  // the Firebase code pings a google.com image when offline; the page rules block it on purpose
  assert.deepEqual(pc.log.filter(x => !/cleardot.gif|ERR_INTERNET_DISCONNECTED|Failed to load resource|Could not reach Cloud Firestore/i.test(x)), []);
});
test('another Google account sees nothing', async () => {
  const d = await device('stranger@example.com'); await d.signIn(); await d.page.waitForSelector('text=This is not your Ledger'); assert.doesNotMatch(await d.page.textContent('body'), /pineapple|from phone/); await d.ctx.close();
});
test('a sign-in answer this device did not ask for is refused', async () => {
  const d = await device(OWNER, { badNonce: 'forged' }); await d.signIn(); await d.page.waitForSelector('text=Sign-in did not finish'); await d.ctx.close();
});
