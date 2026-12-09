import assert from 'node:assert/strict';
import test from 'node:test';
import { isoWeekNumber, msUntilNextMidnight, nextDays, sameCalendarDay, whoEmpties } from './dishwasher.js';

function expectDays(cases) {
  for (const [year, month, day, name] of cases) {
    const date = new Date(year, month, day);
    assert.equal(
      whoEmpties(date),
      name,
      `${year}-${month + 1}-${day} skulle være ${name}`,
    );
  }
}

test('ulige uge: Magnus man/ons/fre/søn, Malthe tir/tor/lør', () => {
  // ISO-uge 1 i 2026 (ulige). Ugen starter mandag 29. december 2025.
  assert.equal(isoWeekNumber(new Date(2026, 0, 1)), 1);
  expectDays([
    [2025, 11, 29, 'Magnus'],
    [2025, 11, 30, 'Malthe'],
    [2025, 11, 31, 'Magnus'],
    [2026, 0, 1, 'Malthe'],
    [2026, 0, 2, 'Magnus'],
    [2026, 0, 3, 'Malthe'],
    [2026, 0, 4, 'Magnus'],
  ]);
});

test('lige uge bytter, så søndag ikke bliver hos samme dreng', () => {
  // ISO-uge 2 i 2026 (lige): 5.–11. januar.
  assert.equal(isoWeekNumber(new Date(2026, 0, 5)), 2);
  expectDays([
    [2026, 0, 5, 'Malthe'],
    [2026, 0, 6, 'Magnus'],
    [2026, 0, 7, 'Malthe'],
    [2026, 0, 8, 'Magnus'],
    [2026, 0, 9, 'Malthe'],
    [2026, 0, 10, 'Magnus'],
    [2026, 0, 11, 'Malthe'],
  ]);

  assert.equal(whoEmpties(new Date(2026, 0, 4)), 'Magnus');
  assert.equal(whoEmpties(new Date(2026, 0, 11)), 'Malthe');
  assert.notEqual(whoEmpties(new Date(2026, 0, 5)), whoEmpties(new Date(2026, 0, 12)));
});

test('onsdag 9. december 2026 er uge 50 og Malthe', () => {
  const date = new Date(2026, 11, 9);
  assert.equal(isoWeekNumber(date), 50);
  assert.equal(whoEmpties(date), 'Malthe');
});

test('skuddag og årsskifte følger samme ugeregel', () => {
  const leapDay = new Date(2024, 1, 29);
  assert.equal(isoWeekNumber(leapDay), 9);
  assert.equal(whoEmpties(leapDay), 'Malthe');

  const newYear = new Date(2021, 0, 1);
  assert.equal(isoWeekNumber(newYear), 53);
  assert.equal(whoEmpties(newYear), 'Magnus');

  assert.equal(isoWeekNumber(new Date(2026, 11, 31)), 53);
});

test('to hele uger giver hver dreng syv dage', () => {
  const counts = { Magnus: 0, Malthe: 0 };
  for (let day = 5; day <= 18; day += 1) {
    counts[whoEmpties(new Date(2026, 0, day))] += 1;
  }
  assert.deepEqual(counts, { Magnus: 7, Malthe: 7 });
});

test('hele 2026 er næsten delt lige over, kun årets længde tipper', () => {
  const counts = { Magnus: 0, Malthe: 0 };
  for (let day = 1; day <= 365; day += 1) {
    const name = whoEmpties(new Date(2026, 0, day));
    assert.ok(name === 'Magnus' || name === 'Malthe');
    counts[name] += 1;
  }
  assert.deepEqual(counts, { Magnus: 182, Malthe: 183 });
});

test('klokkeslættet og gentagne kald ændrer ikke resultatet', () => {
  const morning = new Date(2026, 11, 9, 0, 5);
  const evening = new Date(2026, 11, 9, 23, 59);
  const stamp = evening.getTime();

  assert.equal(whoEmpties(morning), 'Malthe');
  assert.equal(whoEmpties(evening), whoEmpties(evening));
  assert.equal(evening.getTime(), stamp);
});

test('ugyldig dato afvises', () => {
  assert.throws(() => whoEmpties(new Date('nej')), TypeError);
  assert.throws(() => isoWeekNumber('2026-12-09'), TypeError);
  assert.throws(() => nextDays(new Date(2026, 11, 9), 0), RangeError);
});

test('de næste 7 dage starter i morgen og bruger samme regel', () => {
  const from = new Date(2026, 11, 9, 15, 0);
  const days = nextDays(from);

  assert.equal(days.length, 7);
  assert.equal(days[0].date.getFullYear(), 2026);
  assert.equal(days[0].date.getMonth(), 11);
  assert.equal(days[0].date.getDate(), 10);
  assert.equal(days[0].name, 'Magnus');
  assert.equal(days[6].date.getDate(), 16);
  assert.equal(days[6].name, 'Magnus');

  for (const day of days) {
    assert.equal(day.name, whoEmpties(day.date));
  }
});

test('samme kalenderdag ignorerer klokken', () => {
  assert.equal(
    sameCalendarDay(new Date(2026, 11, 9, 0, 1), new Date(2026, 11, 9, 23, 59)),
    true,
  );
  assert.equal(
    sameCalendarDay(new Date(2026, 11, 9, 23, 59), new Date(2026, 11, 10, 0, 0)),
    false,
  );
});

test('ventetid til næste midnat er resten af døgnet', () => {
  const evening = new Date(2026, 11, 9, 22, 30, 0, 0);
  const stamp = evening.getTime();
  assert.equal(msUntilNextMidnight(evening), 90 * 60 * 1000);
  assert.equal(evening.getTime(), stamp);

  const midnight = new Date(2026, 11, 10, 0, 0, 0, 0);
  assert.equal(msUntilNextMidnight(midnight), 24 * 60 * 60 * 1000);
});
