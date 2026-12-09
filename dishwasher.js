// Hvem tømmer opvaskeren?
//
// Reglen:
//   Ulige ISO-uge: Magnus har mandag, onsdag, fredag og søndag.
//                  Malthe har tirsdag, torsdag og lørdag.
//   Lige ISO-uge:  de to bytter.
//
// En ulige uge giver Magnus 4 dage og Malthe 3. Den næste (lige) uge
// giver Magnus 3 og Malthe 4. Over to uger får de 7 dage hver.
// Søndag er derfor Magnus i ulige uger og Malthe i lige uger.
//
// ISO-uge: ugen starter mandag. Uge 1 er ugen med årets første torsdag.

export const MAGNUS = 'Magnus';
export const MALTHE = 'Malthe';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// JavaScript: 0 = søndag, 1 = mandag, ... 6 = lørdag.
const MAGNUS_I_ULIGE_UGE = new Set([0, 1, 3, 5]);

function calendarDayUtc(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError('Forventer en gyldig Date');
  }
  return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
}

export function isoWeekNumber(date) {
  const day = calendarDayUtc(date);
  const weekday = day.getUTCDay() || 7;
  const thursday = new Date(day.getTime());
  thursday.setUTCDate(thursday.getUTCDate() + 4 - weekday);

  const yearStart = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 1));
  const dayOfYear = Math.round((thursday.getTime() - yearStart.getTime()) / MS_PER_DAY) + 1;
  return Math.ceil(dayOfYear / 7);
}

export function whoEmpties(date) {
  const day = calendarDayUtc(date);
  const magnusInOddWeek = MAGNUS_I_ULIGE_UGE.has(day.getUTCDay());
  const oddWeek = isoWeekNumber(date) % 2 === 1;

  if (oddWeek) {
    return magnusInOddWeek ? MAGNUS : MALTHE;
  }
  return magnusInOddWeek ? MALTHE : MAGNUS;
}

// De næste dage efter `from`, uden dagen selv.
export function nextDays(from, count = 7) {
  if (!Number.isInteger(count) || count < 1) {
    throw new RangeError('Antal dage skal være et positivt heltal');
  }

  const days = [];
  for (let i = 1; i <= count; i += 1) {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    days.push({ date, name: whoEmpties(date) });
  }
  return days;
}

export function sameCalendarDay(a, b) {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();
}

// Millisekunder til næste lokale midnat. Bruges til at tegne siden igen,
// når kalenderdagen skifter. Næste midnat som Date håndterer også sommertid.
export function msUntilNextMidnight(date) {
  const nextMidnight = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  return Math.max(0, nextMidnight.getTime() - date.getTime());
}
