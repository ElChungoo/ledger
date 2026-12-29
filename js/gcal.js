// Google Calendar, read only. Google's own page asks for permission and sends back a pass that works for about an hour.
// Events go straight from Google to this device and stay here, sealed like everything else; they are never uploaded.
import { open, seal } from './crypto.js';
import { loadCalendar, saveCalendar } from './device.js';
const ASKED = 'ledger-calendar', PASS = 'ledger-calendar-pass', API = 'https://www.googleapis.com/calendar/v3/';
const SCOPES = ['calendar.calendarlist.readonly', 'calendar.events.readonly'].map(s => 'https://www.googleapis.com/auth/' + s);
const token = () => Array.from(crypto.getRandomValues(new Uint8Array(24)), b => b.toString(16).padStart(2, '0')).join('');
const here = () => location.origin + location.pathname.replace(/index\.html$/, '');
const fail = code => Object.assign(new Error(code), { code });
const parse = s => { try { return JSON.parse(s); } catch { return null; } };

// run before the sign-in check. Returns null, or {ok} / {error} when this page load is the way back from Google
export function finishCalendar() {
  const back = new URLSearchParams(location.hash.slice(1)), want = parse(localStorage.getItem(ASKED));
  const ours = !!want && back.get('state') === want.state;
  if (!ours && !back.has('access_token')) return null;
  history.replaceState(null, '', here());
  // a pass this device did not ask for in the last 10 minutes is thrown away
  if (!ours) return null;
  localStorage.removeItem(ASKED);
  if (Date.now() - want.at > 6e5) return { error: 'stale' };
  if (back.has('error')) return { error: back.get('error') };
  if (!back.get('access_token')) return { error: 'empty' };
  const got = back.get('scope');
  if (got && !SCOPES.every(s => got.split(' ').includes(s))) return { error: 'partial' };
  sessionStorage.setItem(PASS, JSON.stringify({ token: back.get('access_token'), until: Date.now() + (+back.get('expires_in') || 3600) * 1000 - 6e4 }));
  return { ok: true };
}

export function openCalendar({ clientId, email, keys, back }) {
  const pass = () => { const p = parse(sessionStorage.getItem(PASS)); return p && p.until > Date.now() ? p.token : null; };
  async function get(path, query) {
    const t = pass(); if (!t) throw fail('expired');
    let r;
    try { r = await fetch(API + path + '?' + new URLSearchParams(query), { headers: { authorization: 'Bearer ' + t }, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' }); }
    catch { throw fail('offline'); }
    if (r.ok) return r.json();
    if (r.status === 401) { sessionStorage.removeItem(PASS); throw fail('expired'); }
    const e = JSON.stringify(await r.json().catch(() => ''));
    throw fail(/accessNotConfigured|SERVICE_DISABLED/.test(e) ? 'api_off' : /insufficientPermissions|SCOPE_INSUFFICIENT/.test(e) ? 'partial' : 'http_' + r.status);
  }
  async function pages(path, query) {
    const out = []; let pageToken;
    for (let i = 0; i < 10; i++) {
      const p = await get(path, pageToken ? { ...query, pageToken } : query);
      out.push(...(p.items || [])); pageToken = p.nextPageToken; if (!pageToken) break;
    }
    return out;
  }
  return {
    back,
    ready: () => !!pass(),
    connect() {
      const want = { state: token(), at: Date.now() }; localStorage.setItem(ASKED, JSON.stringify(want));
      // without "prompt", Google asks only the first time and comes straight back after that
      location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: clientId, redirect_uri: here(),
        response_type: 'token', scope: SCOPES.join(' '), state: want.state, login_hint: email }));
    },
    // the events last read on this device, or null
    async load() {
      try { const s = await loadCalendar(); return s ? (await open(keys, 'device', 'calendar', s)).data : null; } catch { return null; }
    },
    // from and to are local days, YYYY-MM-DD; to is not included
    async read(from, to) {
      const cals = (await pages('users/me/calendarList', { maxResults: 250, fields: 'nextPageToken,items(id,summary,summaryOverride)' }))
        .filter(c => c?.id).map(c => ({ id: String(c.id), name: String(c.summaryOverride || c.summary || c.id) }));
      const range = { timeMin: new Date(from + 'T00:00:00').toISOString(), timeMax: new Date(to + 'T00:00:00').toISOString() };
      let failed = 0, last = null;
      const lists = await Promise.all(cals.map(c => pages('calendars/' + encodeURIComponent(c.id) + '/events',
        { ...range, singleEvents: true, orderBy: 'startTime', maxResults: 2500, fields: 'nextPageToken,items(id,status,summary,htmlLink,start,end)' })
        .then(l => l.map(e => ({ ...e, cal: c.id })), e => { if (e.code === 'expired' || e.code === 'offline' || e.code === 'partial') throw e; failed++; last = e; return []; })));
      if (failed && failed === cals.length) throw last;
      const data = { at: Date.now(), from, to, cals, failed, events: lists.flat() };
      await saveCalendar(await seal(keys, 'device', 'calendar', 'calendar', data)).catch(console.error);
      return data;
    },
    forget() { sessionStorage.removeItem(PASS); return saveCalendar(null).catch(console.error); },
  };
}
