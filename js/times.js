// Finds the time and the length of a task in what was typed: "14:00 gym 2h", "gym 14-16", "from 2 to 4pm study", "la 18 film timp de o oră"
const plain = w => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), pad = n => String(n).padStart(2, '0');
export const tok = s => s.replace(/,/g, ' , ').split(/\s+/).filter(Boolean);
export const joinTok = a => a.join(' ').replace(/ ,/g, ',').replace(/^[,\s]+|[,\s]+$/g, '');
const tidy = s => joinTok(tok(s));
// "10 AM", "10:30pm", "14:00", "at 14.30", "la 8": found anywhere in the text
const TIMES = [
  /(^|[\s,])(?:(?:at|la|ora|@)\s*)*(1[0-2]|0?[1-9])(?:[:.]([0-5]\d))?\s*([ap])\.?m\.?(?=$|[\s,])/i,
  /(^|[\s,])(?:(?:at|la|ora|@)\s*)*([01]?\d|2[0-3]):([0-5]\d)(?=$|[\s,])/i,
  /(^|[\s,])(?:(?:at|la|ora|@)\s*)+([01]?\d|2[0-3])\.([0-5]\d)(?=$|[\s,])/i,
  /(^|[\s,])(?:(?:at|la|ora|@)\s*)+([01]?\d|2[0-3])(?=$|,|\s+(?:today|tomorrow|azi|m[aâ]ine|with|cu|for|timp)(?![\p{L}]))/iu,
  /(^|^(?:today|tomorrow|azi|m[aâ]ine)[\s,]+)(?:(?:at|la|ora)\s+)+([01]?\d|2[0-3])(?=\s)/i];
// "14:00-16:00", "2-4pm", "from 9 to 5", "de la 14 la 16", "14-16"
const RANGE = /(^|[\s,])((?:from|between|de la|[iî]ntre)\s+)?(?:(?:at|la|ora|@)\s*)?(\d{1,2})(?:([:.])([0-5]\d))?\s*([ap]\.?m\.?)?\s*(-|–|—|(?:to|until|till|p[aâ]n[aă] la|la|and|[sș]i)\s)\s*(\d{1,2})(?:([:.])([0-5]\d))?\s*([ap]\.?m\.?)?(?=$|[\s,])/giu;
// words before a plain "3-5" that make it something other than hours
const COUNTED = /^(pages?|pp?|chapters?|ch|pagini(le)?|pag|cap|capitole(le)?|ex|exercises?|exercitii(le)?|questions?|problems?|probleme(le)?|units?|lessons?|lectii(le)?|parts?|steps?|weeks?|days?|score|scor)$/;
const LEN = /(^|[\s,])(?:(?:for|timp de)\s+)?(?:(\d{1,2}(?:[.,]\d+)?)\s*(?:h|hrs?|hours?|ore|or[aă])(?:\s*(?:and |[sș]i )?\s*([0-5]?\d)\s*(?:m|min|mins|minutes?|minute)?|\s+(and a half|[sș]i jum[aă]tate))?|(\d{1,3})\s*(?:min|mins|minutes?|minute)|(half an hour|(?:o )?jum[aă]tate de or[aă])|(an hour and a half|o or[aă] [sș]i jum[aă]tate)|(an hour|o or[aă]))(?=$|[\s,])/iu;
const MOST = 960; // 16 hours

function range(text, { isDay, isMoney }) {
  for (const m of text.matchAll(RANGE)) {
    const [, , from, h1, s1, m1, a1, sep, h2, s2, m2, a2] = m, before = text.slice(0, m.index + m[1].length), after = text.slice(m.index + m[0].length);
    let a = +h1, b = +h2; const colon = s1 === ':' || s2 === ':', ap = a1 || a2;
    if ((s1 === '.' || s2 === '.') && !from && !ap) continue; // 12.05-14.05 may be dates
    if (/^(and|[sș]i)/iu.test(sep) && !/^(between|[iî]ntre)/iu.test(from || '')) continue;
    if (a > 24 || b > 24 || (ap && (a > 12 || b > 12 || !a || !b))) continue;
    if (!from && !colon && !ap) { // only "14-16": take it as hours when nothing suggests otherwise
      const w = tok(before), next = tok(after)[0];
      if (!/^[-–—]$/.test(sep) || a < 7 || b <= a || (w.length && next && !isDay(before)) || (w.length && COUNTED.test(plain(w.at(-1)))) || (next && isMoney(next))) continue;
    }
    const pm = x => /^p/i.test(x), clock = (h, x) => h % 12 + (pm(x) ? 12 : 0);
    let start, end; const p = +(m1 || 0), q = +(m2 || 0);
    if (a1 && a2) { start = clock(a, a1) * 60 + p; end = clock(b, a2) * 60 + q; }
    else if (a2) { end = clock(b, a2) * 60 + q; start = clock(a, a2) * 60 + p; if (start >= end) start = (start + 720) % 1440; }
    else {
      start = (a1 ? clock(a, a1) : !colon && a > 0 && a < 7 ? a + 12 : a) * 60 + p; end = b * 60 + q;
      if (end <= start && b <= 12 && end + 720 > start) end += 720;
    }
    if (end <= start) end += 1440; // past midnight
    const rest = tidy(before + ' ' + after);
    if (start >= 1440 || end - start > MOST || !rest) continue;
    return { time: pad(Math.floor(start / 60)) + ':' + pad(start % 60), len: end - start, rest };
  }
  return null;
}
export function parseTime(text, ask = { isDay: () => false, isMoney: () => false }) {
  const r = range(text, ask); if (r) return r;
  for (let i = 0; i < TIMES.length; i++) {
    const m = text.match(TIMES[i]); if (!m) continue;
    let h = +m[2];
    if (i === 0) h = h % 12 + (m[4].toLowerCase() === 'p' ? 12 : 0);
    else if (i > 2 && h > 0 && h < 8) h += 12; // "at 5" means the afternoon
    const before = text.slice(0, m.index + m[1].length), after = text.slice(m.index + m[0].length).replace(/^([\s,]*(?:(?:for|timp de)\s+)?\d+)\s*m(?![\p{L}])/iu, '$1 min');
    let rest = tidy(before + ' ' + after), len;
    // right after the time, or anywhere else in the text
    for (const [s, at] of [[after, before], [rest, null]]) {
      const d = s.match(LEN); if (!d || (at !== null && tidy(s.slice(0, d.index)))) continue;
      const n = d[2] ? Math.round(parseFloat(d[2].replace(',', '.')) * 60) + (d[4] ? 30 : +(d[3] || 0)) : d[5] ? +d[5] : d[6] ? 30 : d[7] ? 90 : 60;
      const left = tidy((at ?? '') + ' ' + s.slice(0, d.index) + ' ' + s.slice(d.index + d[0].length));
      if (n > 0 && left) { len = Math.min(MOST, n); rest = left; break; }
    }
    return { time: pad(h) + ':' + (i > 2 ? '00' : m[3] || '00'), len, rest };
  }
  return null;
}
