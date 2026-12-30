import { dayKey } from '../../utils/events';
import { dailyTotals, type EventStats, type EventStatsDay, type OrganizerEvent } from '../organizer/organizerApi';
import { count, isUpcoming } from './format';
import type { FormPart } from './eventForm';

// Rechenlogik für den Tab „Zahlen“. Nur Summen aus SQL 26 und 38, nichts geschätzt. Jeder Vergleich hat eine
// Mindestmenge an Daten; reicht sie nicht, kommt null zurück und die Seite sagt es, statt eine Zahl zu zeigen.

export const metricLabels = { views: 'Aufrufe', saves: 'Gemerkt', ticketClicks: 'Ticket-Klicks', snaps: 'Shots' } as const;
export type Metric = keyof typeof metricLabels;
export type Totals = Record<Metric, number>;
export type Day = Omit<EventStatsDay, 'eventId'>;
export type Period = '7' | '30' | '90' | 'all';
export const periodLabels: Record<Period, string> = { 7: '7 Tage', 30: '30 Tage', 90: '90 Tage', all: 'Gesamt' };

/** So weit reicht der Verlauf zurück (Grenze von SQL 38). */
export const HISTORY_DAYS = 365;
const METRICS = Object.keys(metricLabels) as Metric[];
/** Erst ab so vielen im Zeitraum davor steht eine Veränderung in Prozent da. */
const MIN_FOR_PERCENT = 10;
/** Ein Event zählt für Vergleiche ab so vielen Aufrufen. */
const MIN_VIEWS = 20;
const MIN_PACE_EVENTS = 3;
const MIN_PACE_VIEWS = 10;

export function shiftDay(day: string, offset: number): string {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}
export const daysBetween = (from: string, to: string) => Math.round((Date.parse(`${to}T12:00:00Z`) - Date.parse(`${from}T12:00:00Z`)) / 86_400_000);
const eventDay = (event: { startsAt: string }) => dayKey(new Date(event.startsAt));

export const sumTotals = (rows: Totals[]): Totals => {
  const total: Totals = { views: 0, saves: 0, ticketClicks: 0, snaps: 0 };
  for (const row of rows) for (const metric of METRICS) total[metric] += row[metric];
  return total;
};

/** Summe eines Zeitraums und des gleich langen Zeitraums direkt davor. */
export function periodTotals(rows: EventStatsDay[], today: string, days: number): { current: Totals; previous: Totals } {
  return { current: sumTotals(dailyTotals(rows, today, days)), previous: sumTotals(dailyTotals(rows, shiftDay(today, -days), days)) };
}

/** „+18 %“ gegenüber dem Zeitraum davor. Bei kleinen Zahlen null: Prozente aus einer Handvoll täuschen. */
export function change(current: number, previous: number): { label: string; trend: 'up' | 'down' | 'same' } | null {
  const trend = current > previous ? 'up' : 'down';
  if (previous < MIN_FOR_PERCENT) return null;
  const percent = Math.round(((current - previous) / previous) * 100);
  if (percent === 0) return { label: 'wie vorher', trend: 'same' };
  return { label: `${percent > 0 ? '+' : '−'}${count.format(Math.abs(percent))} %`, trend };
}

export type Bar = Totals & { from: string; to: string };
/** Punkte für die Kurve: bis 31 Tage einer pro Tag, darüber einer pro Woche (vom Ende aus gezählt). */
export function historyBars(rows: EventStatsDay[], end: string, days: number): Bar[] {
  const list = dailyTotals(rows, end, days);
  const size = days <= 31 ? 1 : 7;
  const bars: Bar[] = [];
  for (let stop = list.length; stop > 0; stop -= size) {
    const part = list.slice(Math.max(0, stop - size), stop);
    bars.unshift({ from: part[0].day, to: part[part.length - 1].day, ...sumTotals(part) });
  }
  return bars;
}

/** Länge des Verlaufs für „Gesamt“: seit dem ersten gezählten Tag, mindestens 30 Tage, höchstens ein Jahr. */
export function historyLength(rows: EventStatsDay[], today: string): number {
  const first = rows.reduce<string | null>((min, row) => min === null || row.day < min ? row.day : min, null);
  return first ? Math.min(HISTORY_DAYS, Math.max(30, daysBetween(first, today) + 1)) : 30;
}

/** Veröffentlichte, nicht abgesagte Events, die vorbei sind – die Grundlage aller Vergleiche. */
export function pastRows(rows: EventStats[], events: OrganizerEvent[], now: number): EventStats[] {
  return rows.filter((row) => {
    const event = events.find((item) => item.id === row.eventId);
    return row.isPublished && event?.status !== 'cancelled' && !isUpcoming({ startsAt: row.startsAt, endsAt: event?.endsAt ?? null }, now);
  });
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

/** Bis zu acht frühere Events, deren Vorlauf vollständig im geladenen Jahr liegt (gut drei Monate Vorverkauf). */
function comparable(target: EventStats, past: EventStats[], today: string): EventStats[] {
  const oldest = shiftDay(today, -(HISTORY_DAYS - 100));
  return past.filter((row) => row.eventId !== target.eventId && row.views >= MIN_VIEWS && eventDay(row) >= oldest)
    .sort((a, b) => b.startsAt.localeCompare(a.startsAt)).slice(0, 8);
}

/** Laufende Summe: So steigt die Kurve bis zur Gesamtzahl des Zeitraums. */
export function runningTotal(values: number[]): number[] {
  let total = 0;
  return values.map((value) => (total += value));
}

/** „Sonst üblich“: dieselbe Kurve im Mittel eurer früheren Events, gleich viele Tage vor deren Beginn. */
export function usualCurve(target: EventStats, past: EventStats[], daily: EventStatsDay[], bars: Bar[], today: string): number[] | null {
  const basis = comparable(target, past, today);
  if (basis.length < MIN_PACE_EVENTS || bars.length === 0) return null;
  const curves = basis.map((row) => {
    const shift = daysBetween(eventDay(target), eventDay(row));
    const own = daily.filter((day) => day.eventId === row.eventId);
    return bars.map((bar) => own.reduce((sum, day) => day.day >= shiftDay(bars[0].from, shift) && day.day <= shiftDay(bar.to, shift) ? sum + day.views : sum, 0));
  });
  const usual = bars.map((_, index) => median(curves.map((curve) => curve[index])));
  return usual[usual.length - 1] >= MIN_PACE_VIEWS ? usual : null;
}

export type Pace = { verdict: 'ahead' | 'even' | 'behind'; views: number; usual: number; daysLeft: number; basis: number };
/**
 * „Liegt ihr im Plan?“: Aufrufe bis gestern, verglichen mit dem mittleren Wert eurer früheren Events, als bei ihnen gleich
 * viele Tage bis zum Beginn fehlten. Der laufende Tag zählt bei beiden nicht mit, sonst läge das neue Event immer zurück.
 */
export function pace(target: EventStats, past: EventStats[], daily: EventStatsDay[], today: string): Pace | null {
  const daysLeft = daysBetween(today, eventDay(target));
  if (daysLeft < 0) return null;
  const until = (row: EventStats) => {
    const limit = shiftDay(eventDay(row), -daysLeft);
    return daily.reduce((sum, day) => day.eventId === row.eventId && day.day < limit ? sum + day.views : sum, 0);
  };
  const basis = comparable(target, past, today);
  if (basis.length < MIN_PACE_EVENTS) return null;
  const usual = Math.round(median(basis.map(until)));
  const views = until(target);
  if (Math.max(usual, views) < MIN_PACE_VIEWS) return null;
  const verdict = views > usual * 1.15 ? 'ahead' : views < usual * 0.85 ? 'behind' : 'even';
  return { verdict, views, usual, daysLeft, basis: basis.length };
}

const weekdayShort = new Intl.DateTimeFormat('de-DE', { timeZone: 'UTC', weekday: 'short' });
/** Aufrufe nach Wochentag, Montag zuerst. null, solange es für ein Muster zu wenige sind (50 Aufrufe an mindestens 7 Tagen). */
export function viewsByWeekday(rows: EventStatsDay[]): { label: string; value: number }[] | null {
  const total = rows.reduce((sum, row) => sum + row.views, 0);
  if (total < 50 || new Set(rows.map((row) => row.day)).size < 7) return null;
  // 5. Januar 2026 war ein Montag.
  return Array.from({ length: 7 }, (_, index) => shiftDay('2026-01-05', index)).map((sample) => {
    const label = weekdayShort.format(new Date(`${sample}T12:00:00Z`)).replace('.', '');
    return { label, value: rows.reduce((sum, row) => weekdayShort.format(new Date(`${row.day}T12:00:00Z`)).replace('.', '') === label ? sum + row.views : sum, 0) };
  });
}

export type Tip = { id: string; text: string; label: string; action: { kind: 'part'; part: FormPart } | { kind: 'open' } | { kind: 'share' } };
/** Der eine wichtigste nächste Schritt für ein kommendes Event, oder null, wenn nichts zu tun ist. */
export function nextStep(event: OrganizerEvent, current: Pace | null, today: string): Tip | null {
  if (event.status === 'cancelled') return null;
  if (!event.isPublished) return { id: 'draft', text: 'Noch ein Entwurf: Gäste sehen das Event nicht.', label: 'Event öffnen', action: { kind: 'open' } };
  if (!event.imageUrl) return { id: 'flyer', text: 'Es fehlt ein Flyer. Er ist das Erste, was Gäste sehen.', label: 'Flyer hinzufügen', action: { kind: 'part', part: 'flyer' } };
  if (current?.verdict === 'behind') return { id: 'share', text: 'Weniger Aufrufe als sonst um diese Zeit. Teilt das Event noch einmal.', label: 'Event teilen', action: { kind: 'share' } };
  if (!event.description?.trim()) return { id: 'text', text: 'Es fehlt eine Beschreibung. Line-up und Einlass gehören hinein.', label: 'Beschreibung schreiben', action: { kind: 'part', part: 'description' } };
  const daysLeft = daysBetween(today, eventDay(event));
  if (daysLeft >= 0 && daysLeft <= 3) return { id: 'story', text: 'Bald geht es los. Zeigt mit einer Story, was Gäste erwartet.', label: 'Event öffnen', action: { kind: 'open' } };
  return null;
}
