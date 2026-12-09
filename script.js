import { isoWeekNumber, msUntilNextMidnight, nextDays, sameCalendarDay, whoEmpties } from './dishwasher.js';

const WEEKDAYS = ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag'];
const MONTHS = [
  'januar',
  'februar',
  'marts',
  'april',
  'maj',
  'juni',
  'juli',
  'august',
  'september',
  'oktober',
  'november',
  'december',
];

function capitalize(text) {
  return text.charAt(0).toLocaleUpperCase('da-DK') + text.slice(1);
}

function formatDate(date, showYear) {
  const text = `${date.getDate()}. ${MONTHS[date.getMonth()]}`;
  return showYear ? `${text} ${date.getFullYear()}` : text;
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function personClass(name) {
  return name === 'Magnus' ? 'person-magnus' : 'person-malthe';
}

let shownOn = null;

function render(now = new Date()) {
  shownOn = now;
  const today = now;
  const name = whoEmpties(today);
  const week = isoWeekNumber(today);

  const todaySection = document.querySelector('#today');
  todaySection.className = `today ${personClass(name)}`;

  const sentence = element('p', 'sentence');
  sentence.append(
    element('span', 'lead', 'I dag tømmer'),
    element('span', 'name', name),
    element('span', 'duty', 'opvaskeren'),
  );

  todaySection.replaceChildren(
    element('p', 'weekday', capitalize(WEEKDAYS[today.getDay()])),
    element('p', 'date', formatDate(today, true)),
    sentence,
    element('p', 'week', `Uge ${week} · ${week % 2 === 0 ? 'lige' : 'ulige'} uge`),
  );

  const list = document.querySelector('#upcoming');
  list.replaceChildren();

  for (const day of nextDays(today, 7)) {
    const item = element('li', `day ${personClass(day.name)}`);
    const when = element('span', 'when');
    const otherYear = day.date.getFullYear() !== today.getFullYear();
    when.append(
      element('span', 'when-day', capitalize(WEEKDAYS[day.date.getDay()])),
      element('span', 'when-date', formatDate(day.date, otherYear)),
    );
    item.append(when, element('span', 'who', day.name));
    list.append(item);
  }
}

function refreshIfNewDay() {
  const now = new Date();
  if (!shownOn || !sameCalendarDay(shownOn, now)) {
    render(now);
  }
}

// Et sekund efter lokal midnat, så timeren ikke rammer lige før dagen skifter.
function scheduleMidnightRefresh() {
  const delay = msUntilNextMidnight(new Date()) + 1000;
  setTimeout(() => {
    render();
    scheduleMidnightRefresh();
  }, delay);
}

// En fane i baggrunden kan sove hen over midnat. Tjek datoen når den vises igen.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    refreshIfNewDay();
  }
});

render();
scheduleMidnightRefresh();
