import test from 'node:test'; import assert from 'node:assert/strict'; import { parseTime } from '../js/times.js';
const ask = { isDay: b => /\b(fri|vineri|tomorrow|maine|15\.01)\s*$/.test(b), isMoney: w => ['food', 'lei', 'ron'].includes(w) };
const cases = {
  '14:00 gym': ['14:00', undefined, 'gym'], '14:00 1h gym': ['14:00', 60, 'gym'], '14:00 45m run': ['14:00', 45, 'run'], 'gym at 5': ['17:00', undefined, 'gym'], '10 AM call bank': ['10:00', undefined, 'call bank'], 'la 8 sala': ['08:00', undefined, 'sala'],
  '14:00 gym 2h': ['14:00', 120, 'gym'], 'gym 14:00 2 hours': ['14:00', 120, 'gym'], '2h gym 14:00': ['14:00', 120, 'gym'], 'gym at 18 for 90 min': ['18:00', 90, 'gym'], '14:00 gym 1h30': ['14:00', 90, 'gym'], '14:00 gym 1h 45m': ['14:00', 105, 'gym'], '14:00 gym 1.5h': ['14:00', 90, 'gym'],
  '18:00 film timp de o oră': ['18:00', 60, 'film'], '18:00 film 2 ore și jumătate': ['18:00', 150, 'film'], '9am study half an hour': ['09:00', 30, 'study'], '9am study for an hour and a half': ['09:00', 90, 'study'], 'tomorrow 14:00 gym 3h': ['14:00', 180, 'tomorrow gym'],
  '14:00-16:00 gym': ['14:00', 120, 'gym'], 'gym 14:00 - 16:30': ['14:00', 150, 'gym'], '14-16 gym': ['14:00', 120, 'gym'], 'gym 14-16': ['14:00', 120, 'gym'], 'fri 14-16 gym': ['14:00', 120, 'fri gym'], '2-4pm gym': ['14:00', 120, 'gym'], '11-1pm lunch': ['11:00', 120, 'lunch'], '11am-1pm lunch': ['11:00', 120, 'lunch'],
  'from 2 to 4 study': ['14:00', 120, 'study'], 'work from 9 to 5': ['09:00', 480, 'work'], 'de la 14 la 16 sală': ['14:00', 120, 'sală'], 'party 22:00-02:00': ['22:00', 240, 'party'], '14:00 to 15:30 call': ['14:00', 90, 'call'], 'între 10 și 12 curs': ['10:00', 120, 'curs'], '15.01 14-16 exam': ['14:00', 120, '15.01 exam'],
};
for (const [t, [time, len, rest]] of Object.entries(cases)) test(t, () => assert.deepEqual(parseTime(t, ask), { time, len, rest }));
for (const t of ['read pages 10-20', 'buy 10-12 eggs', '10-12 lei', 'won 3-1', '45 food', '2h python', 'holiday 12.05-14.05', 'call 0722-123-456', '500 > cash', 'watch 2 films and 3 shows', '14-16']) test('no time in: ' + t, () => assert.equal(parseTime(t, ask), null));
