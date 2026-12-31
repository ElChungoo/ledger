// A made-up person's data in the shape of "Copy full backup". Nothing here is real.
const pad = n => String(n).padStart(2, '0');
export const dkey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
export function fakeBackup(now = new Date()) {
  const day = n => new Date(now.getFullYear(), now.getMonth(), now.getDate() + n), K = n => dkey(day(n));
  let c = 0; const id = n => (day(n).getTime() + 36e6 + 997 * c++).toString(36), uid = n => id(n) + 'ab' + pad(c % 100);
  const money = {}, studyHours = {}, habitLog = {}, waterLog = {}, moodLog = {}, items = {};
  const add = (o, n, e) => (o[K(n).slice(0, 7)] ??= []).push({ ...e, day: day(n).getDate() });
  const bank = 'a-' + uid(-70), cash = 'a-' + uid(-70), eur = 'a-' + uid(-70);
  items[bank] = { name: 'Fakebank', kind: 'bank', cur: 'RON', start: 3000, save: false, main: true };
  items[cash] = { name: 'Cash MDL', kind: 'cash', cur: 'MDL', start: 900, save: false, main: true };
  items[eur] = { name: 'Rainy day', kind: 'cash', cur: 'EUR', start: 250, save: true, main: false };
  const cats = ['food', 'transport', 'home', 'bills', 'health', 'learning', 'fun', 'other'];
  for (let n = -60; n <= 0; n++) {
    if (n % 30 === 0 && n) add(money, n, { id: id(n), cat: 'salary', amt: 6500, inc: true, note: 'made up <b>job</b>', acc: bank });
    add(money, n, { id: id(n), cat: cats[-n % 8], amt: 12.5 + (-n % 7) * 9, inc: false, note: n % 5 ? 'pretend ' + -n : 'ceai & pâine „x”', ...(n % 3 ? { acc: bank } : {}) });
    if (n % 9 === 0) add(money, n, { id: id(n), cat: 'fun', amt: 80, inc: false, note: 'cinema', acc: cash, cur: 'MDL' });
    if (n % 2 === 0) add(studyHours, n, { id: uid(n), skill: n % 4 ? 'python' : 'modelling', hrs: 1.25 });
    const m = K(n).slice(0, 7), d = day(n).getDate(); (habitLog[m] ??= { })[d] = ['h1', 'h2', 'h3'].filter((_, i) => (n + i) % 3); (waterLog[m] ??= {})[d] = (-n % 9) | 0; if (n % 4) (moodLog[m] ??= {})[d] = { s: -n % 5 + 1, ...(n % 3 ? {} : { n: 'made up day ' + -n }) };
  }
  const goal = 'g-' + uid(-40), debt = 'd-' + uid(-12), pipe = 'p-' + uid(-20);
  items[goal] = { name: 'Finish a pretend course', due: K(40), pct: 35 };
  items['t-' + uid(-3)] = { name: 'Water the plastic plant', done: null }; items['t-' + uid(-2)] = { name: 'Imaginary gym', done: null, on: K(0), time: '18:00', mins: 60 };
  items['t-' + uid(-5)] = { name: 'Old chore', done: K(-4), on: K(-4) }; items['t-' + uid(-1)] = { name: 'Weekly thing', done: null, on: K(2), time: '15:00', mins: 45, rep: { type: 'week', days: [day(2).getDay()] }, sid: 'series1' };
  items[pipe] = { name: 'Lemonade stand', next: '', due: K(1), stage: 'Active' };
  items['t-' + uid(-19)] = { name: 'Buy lemons', done: null, p: pipe }; items['p-' + uid(-30)] = { name: 'Kite shop', next: '', due: '', stage: 'Won', won: K(-9) };
  items['j-' + uid(-31)] = { what: 'Paint the shed blue', why: 'Looks nicer', check: K(-1), conf: 70, result: '' }; items['j-' + uid(-50)] = { what: 'Skip the fair', why: '', check: K(-20), conf: 80, result: 'As expected' };
  items['w-' + K(-((now.getDay() + 6) % 7))] = { d: ['One', 'Two', ''], done: [false, true, false] };
  items['b-' + uid(-25)] = { kind: 'book', title: 'The Pretend Book', status: 'reading', why: 'fun', goal, note: '', date: '' }; items['b-s-python'] = { kind: 'skill', skill: 'python', title: 'Python', status: 'reading', why: '', goal: null, note: '', date: '' };
  items['b-' + uid(-45)] = { kind: 'book', title: 'Finished Tale', status: 'done', why: '', goal: null, note: 'a\nb', date: K(-10) };
  items[debt] = { dir: 'owed', who: 'Robin Fake', amt: 300, cur: 'RON', due: K(5), note: 'tent', date: K(-12) };
  items['x-' + uid(-12)] = { debt, open: true, amt: 300, amt2: 300, date: K(-12), from: bank }; items['x-' + uid(-6)] = { debt, amt: 100, amt2: 100, date: K(-6), to: bank };
  items['x-' + uid(-8)] = { date: K(-8), from: bank, to: eur, amt: 500, amt2: 100 };
  items['s-' + uid(-35)] = { name: 'Tram pass', amt: 80, cur: 'RON', day: 3, cat: 'transport', acc: bank, back: 90, from: 'Fake school', added: K(-35) };
  return { exported: now.toISOString(), config: { habits: [{ id: 'h1', name: 'Read for 20 minutes', goal }, { id: 'h2', name: 'Exercise', auto: 'workout' }, { id: 'h3', name: 'Plan tomorrow' }], skills: [{ id: 'python', name: 'Python', target: 4 }, { id: 'modelling', name: 'Modelling', target: 3 }] },
    settings: { limits: { food: 1500, transport: 400, home: 2000, bills: 500, health: 200, learning: 300, fun: 500, other: 400 }, sav: null, inc: 6500, spd: 3000, glasses: 8, theme: 'light', lang: 'en', rates: { EUR: 5 } }, items, money, studyHours, habitLog, waterLog, moodLog };
}
