import { dayKey } from '../../utils/events';
import type { EventStats, EventStatsDay, OrganizerEvent } from '../organizer/organizerApi';
import { isUpcoming } from './format';
import { eventSales, settle, sumSales, type SalesDay } from './sales';
import { pastRows, shiftDay, sumTotals } from './stats';

/** Unterseiten von „Zahlen“. Titel und Route (/studio/numbers/[topic]) an einer Stelle. */
export const topics = { revenue: 'Einnahmen', tickets: 'Tickets', guests: 'Gäste', views: 'Aufrufe', compare: 'Events vergleichen' } as const;
export type Topic = keyof typeof topics;

export type NumbersInput = { events: OrganizerEvent[]; rows: EventStats[]; daily: EventStatsDay[] | null; now: number; /** null = Vorauswahl, 'all' = alle. */ choice: string | null };

/** Alles, was die Hauptseite und die Unterseiten über das gewählte Event (oder alle) wissen müssen. */
export function numbersOf({ events, rows: unsorted, daily, now, choice }: NumbersInput) {
  const today = dayKey(new Date(now));
  const rows = [...unsorted].sort((a, b) => b.startsAt.localeCompare(a.startsAt));
  const eventOf = (id: string) => events.find((event) => event.id === id);
  const comes = (row: EventStats) => isUpcoming({ startsAt: row.startsAt, endsAt: eventOf(row.eventId)?.endsAt ?? null }, now);
  // Vorgewählt: das nächste veröffentlichte Event, sonst das letzte veröffentlichte, sonst das neueste.
  const live = rows.filter((row) => row.isPublished && eventOf(row.eventId)?.status !== 'cancelled');
  const wanted = choice ?? [...live].reverse().find(comes)?.eventId ?? live[0]?.eventId ?? rows[0]?.eventId ?? 'all';
  const selected = rows.find((row) => row.eventId === wanted) ?? null;
  const event = selected ? eventOf(selected.eventId) : undefined;
  const ended = !!selected && !comes(selected);
  const sales = eventSales(events, now);
  const sold = sales.rows?.filter((row) => !selected || row.eventId === selected.eventId) ?? [];
  const dayAfter = selected ? shiftDay(dayKey(new Date(selected.startsAt)), 1) : today;
  return {
    today, rows, live, selected, event, eventOf, comes, ended,
    planned: !!selected && !ended && selected.isPublished && event?.status !== 'cancelled',
    past: pastRows(rows, events, now),
    total: selected ?? sumTotals(rows),
    /** Tageswerte des gewählten Events (oder aller). */
    scoped: (daily ?? []).filter((row) => !selected || row.eventId === selected.eventId),
    /** Ein vergangenes Event hat keinen Zeitraum mehr: Sein Verlauf endet am Tag danach. */
    end: ended && dayAfter < today ? dayAfter : today,
    allSales: sales.rows, test: sales.test, sold, sum: sumSales(sold), money: settle(sold), hasSales: sold.length > 0,
    salesDays: sold.flatMap((row) => row.daily),
  };
}
export type Numbers = ReturnType<typeof numbersOf>;

/** Verkaufstage in der Form der Tageswerte, damit Kurven und Balken für beide denselben Weg gehen. */
export const salesAsDays = (list: SalesDay[], key: 'sold' | 'grossCents'): EventStatsDay[] => list.map((day) => ({ eventId: '', day: day.day, views: day[key], saves: 0, ticketClicks: 0, snaps: 0 }));
