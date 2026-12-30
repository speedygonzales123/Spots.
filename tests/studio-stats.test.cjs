// Spots Studio, Tab „Zahlen“: Rechenlogik (stats.ts). Vergleiche nur mit genug Daten, Fehler sind keine Nullen. Ohne Netz.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), test = require('node:test'), vm = require('node:vm'), ts = require('typescript');
const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
function load(file, requireMap = {}) {
  const module = { exports: {} };
  const source = ts.transpileModule(read(file), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(source, { module, exports: module.exports, Intl, Date, Math, JSON, URL, require: (name) => {
    if (name in requireMap) return requireMap[name];
    throw new Error(`unexpected import ${name}`);
  } });
  return module.exports;
}
const plain = (value) => JSON.parse(JSON.stringify(value));
const utils = load('src/utils/events.ts');
const status = load('src/utils/eventStatus.ts', { './events': utils });
const format = load('src/features/studio/format.ts', { '../../utils/eventStatus': status, '../../utils/events': utils });
const api = load('src/features/organizer/organizerApi.ts', { '../accounts/client': {}, '../../services/organizerStories': {}, '../../services/organizers': {}, './signup': {} });
const stats = load('src/features/studio/stats.ts', { '../../utils/events': utils, '../organizer/organizerApi': api, './format': format });

const today = '2026-12-29', now = Date.parse('2026-12-29T12:00:00Z');
const day = (eventId, date, views, more = {}) => ({ eventId, day: date, views, ticketClicks: 0, saves: 0, snaps: 0, ...more });
const row = (eventId, startsAt, views, more = {}) => ({ eventId, title: eventId, startsAt, isPublished: true, views, ticketClicks: 0, saves: 0, snaps: 0, ...more });
const event = (id, startsAt, more = {}) => ({ id, title: id, startsAt, endsAt: null, description: 'Text', imageUrl: 'x', ticketUrl: 'https://t.example', genre: null, status: 'scheduled', isPublished: true, ...more });

test('period: sums the window and the equally long one before', () => {
  const rows = [day('a', '2026-12-29', 5), day('a', '2026-12-23', 7), day('b', '2026-12-22', 3), day('a', '2026-12-16', 4), day('a', '2026-12-15', 99)];
  const { current, previous } = stats.periodTotals(rows, today, 7);
  assert.equal(current.views, 12);
  assert.equal(previous.views, 7);
});

test('change: percent only from a solid basis', () => {
  assert.deepEqual(plain(stats.change(118, 100)), { label: '+18 %', trend: 'up' });
  assert.deepEqual(plain(stats.change(50, 100)), { label: '−50 %', trend: 'down' });
  assert.deepEqual(plain(stats.change(100, 100)), { label: 'wie vorher', trend: 'same' });
  assert.equal(stats.change(40, 4), null, 'no +900 % from four views');
});

test('history: days up to a month, weeks above, nothing lost', () => {
  const rows = [day('a', '2026-12-29', 5), day('a', '2026-10-01', 7)];
  assert.equal(stats.historyBars(rows, today, 30).length, 30);
  const weeks = stats.historyBars(rows, today, 90);
  assert.equal(weeks.length, 13);
  assert.equal(weeks.at(-1).to, today);
  assert.equal(stats.sumTotals(weeks).views, 12);
  assert.equal(stats.historyLength([], today), 30);
  assert.equal(stats.historyLength(rows, today), 90);
});

test('pace: compares the same number of days before the start, today does not count', () => {
  const past = [row('p1', '2026-11-28T22:00:00Z', 100), row('p2', '2026-12-05T22:00:00Z', 100), row('p3', '2026-12-12T22:00:00Z', 100)];
  // Ziel in 4 Tagen; bei jedem früheren Event 40 Aufrufe bis fünf Tage vorher, der Rest später.
  const target = row('t', '2027-01-02T22:00:00Z', 90);
  const daily = [day('p1', '2026-11-23', 40), day('p1', '2026-11-24', 60), day('p2', '2026-11-30', 40), day('p2', '2026-12-01', 60), day('p3', '2026-12-07', 40), day('p3', '2026-12-08', 60),
    day('t', '2026-12-28', 60), day('t', today, 30)];
  assert.deepEqual(plain(stats.pace(target, past, daily, today)), { verdict: 'ahead', views: 60, usual: 40, daysLeft: 4, basis: 3 });
  assert.equal(stats.pace(target, past.slice(0, 2), daily, today), null, 'two events are no basis');
  assert.equal(stats.pace(target, past, [], today), null, 'no verdict without views');
});

test('past events: published, not cancelled, over', () => {
  const events = [event('a', '2026-12-01T22:00:00Z'), event('b', '2026-12-02T22:00:00Z', { status: 'cancelled' }), event('c', '2027-01-02T22:00:00Z'), event('d', '2026-12-03T22:00:00Z')];
  const rows = events.map((item) => row(item.id, item.startsAt, 1, { isPublished: item.id !== 'd' }));
  assert.deepEqual(plain(stats.pastRows(rows, events, now).map((item) => item.eventId)), ['a']);
});

test('curve: running total ends at the sum, the usual line follows earlier events at the same distance', () => {
  assert.deepEqual(plain(stats.runningTotal([1, 0, 4])), [1, 1, 5]);
  const past = [row('p1', '2026-11-28T22:00:00Z', 50), row('p2', '2026-12-05T22:00:00Z', 50), row('p3', '2026-12-12T22:00:00Z', 50)];
  const target = row('t', '2027-01-02T22:00:00Z', 90);
  // Je 20 Aufrufe fünf Tage und 30 Aufrufe vier Tage vor dem Beginn; der Tag drei Tage vorher liegt noch in der Zukunft.
  const daily = ['2026-11-23', '2026-11-30', '2026-12-07'].flatMap((first, index) => [day(past[index].eventId, first, 20), day(past[index].eventId, stats.shiftDay(first, 1), 30), day(past[index].eventId, stats.shiftDay(first, 2), 99)]);
  const bars = stats.historyBars([], today, 7);
  assert.deepEqual(plain(stats.usualCurve(target, past, daily, bars, today)), [0, 0, 0, 0, 0, 20, 50]);
  assert.equal(stats.usualCurve(target, past.slice(1), daily, bars, today), null);
});

test('next step: only the most important one, none for cancelled events', () => {
  const start = '2027-01-10T22:00:00Z';
  const id = (more = {}, pace = null) => stats.nextStep(event('e', start, more), pace, today)?.id ?? null;
  assert.equal(id(), null);
  assert.equal(id({ imageUrl: null, description: null }), 'flyer');
  assert.equal(id({ description: null }, { verdict: 'behind' }), 'share');
  assert.equal(id({ isPublished: false }), 'draft');
  assert.equal(id({ status: 'cancelled', imageUrl: null }), null);
});

test('weekdays: Monday first, no pattern from a handful of views', () => {
  const week = Array.from({ length: 7 }, (_, index) => day('a', stats.shiftDay('2026-12-21', index), index === 4 ? 40 : 5));
  assert.deepEqual(plain(stats.viewsByWeekday(week)).map((item) => [item.label, item.value]), [['Mo', 5], ['Di', 5], ['Mi', 5], ['Do', 5], ['Fr', 40], ['Sa', 5], ['So', 5]]);
  assert.equal(stats.viewsByWeekday(week.slice(0, 5)), null);
  assert.equal(stats.viewsByWeekday(week.map((item) => ({ ...item, views: 1 }))), null);
});

const testSalesIn = (dev) => {
  const module = { exports: {} };
  const source = ts.transpileModule(read('src/features/studio/testSales.ts'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(source, { module, exports: module.exports, Date, Math, __DEV__: dev, process: { env: {} }, require: () => utils });
  return module.exports;
};
const salesIn = (dev) => load('src/features/studio/sales.ts', { './testSales': testSalesIn(dev) });

test('money: 10 % commission, rounded per event, the parts always add up', () => {
  const sales = salesIn(false);
  assert.deepEqual(plain(sales.settle([{ grossCents: 288000 }])), { grossCents: 288000, commissionCents: 28800, netCents: 259200 });
  assert.deepEqual(plain(sales.settle([{ grossCents: 1005 }, { grossCents: 1005 }])), { grossCents: 2010, commissionCents: 202, netCents: 1808 });
  assert.deepEqual(plain(sales.settle([])), { grossCents: 0, commissionCents: 0, netCents: 0 });
  assert.equal(sales.euro(259200).replace(/\s/g, ' '), '2.592 €');
  assert.equal(sales.euro(1085).replace(/\s/g, ' '), '10,85 €');
  const one = { eventId: 'a', sold: 10, capacity: 100, grossCents: 100, guests: 8, daily: [] };
  assert.deepEqual(plain(sales.sumSales([one, { ...one, capacity: null, guests: null }])), { sold: 20, capacity: null, grossCents: 200, guests: 8 });
});

test('no made-up sales in a release build; in development they are marked as TEST on the page', () => {
  const events = [event('a', '2026-12-12T22:00:00Z'), event('b', '2027-01-02T22:00:00Z'), event('c', '2027-01-02T22:00:00Z', { isPublished: false })];
  assert.deepEqual(plain(salesIn(false).eventSales(events, now)), { rows: null, test: false });
  const dev = salesIn(true).eventSales(events, now);
  assert.equal(dev.test, true);
  assert.deepEqual(plain(dev.rows.map((item) => [item.eventId, item.guests === null])), [['a', false], ['b', true]], 'no guests before the start, no drafts');
  for (const item of dev.rows) assert.equal(item.daily.reduce((sum, entry) => sum + entry.grossCents, 0), item.grossCents);
  // Haupt- und Unterseiten schreiben TEST dazu.
  assert.match(read('src/features/studio/StatsView.tsx'), /hasSales && numbers\.test && <Pill tone="amber" label="TEST/);
  assert.match(read('src/features/studio/NumbersView.tsx'), /test && topic !== 'views' && <Pill tone="amber" label="TEST/);
});

test('page: a failed load is shown as an error, never as zeros', () => {
  const hook = read('src/features/studio/hooks.ts').split('useEventStatsDaily')[1];
  assert.ok(!/setRows\(\[\]\)/.test(hook.split('export function')[0]));
  assert.match(read('src/features/studio/NumbersScreen.tsx'), /stats\.rows\?\.length && daily\.rows\)/, 'subpages wait for real values');
});
