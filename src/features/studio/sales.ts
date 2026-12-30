import type { OrganizerEvent } from '../organizer/organizerApi';
import { testSales } from './testSales';

// Verkauf und Einlass für den Tab „Zahlen“. Spots verkauft noch keine Tickets und zählt keine Gäste: Es gibt dafür keine
// Tabellen (SQL 17: „no orders or payments“). Diese Datei ist die eine Stelle, an der die echten Daten später ankommen.

/** Provision von Spots auf den Ticketpreis. */
export const COMMISSION_PERCENT = 10;

export type SalesDay = { day: string; sold: number; grossCents: number };
export type EventSales = {
  eventId: string;
  sold: number; /** Kontingent; null = unbegrenzt oder unbekannt. */ capacity: number | null;
  /** Summe der Ticketpreise, vor der Provision. */
  grossCents: number;
  /** Eingelassene Gäste; null = der Einlass hat noch nicht begonnen. */
  guests: number | null;
  daily: SalesDay[];
};
export type Settlement = { grossCents: number; commissionCents: number; netCents: number };

/** Einnahmen, Provision und was übrig bleibt. Gerundet wird pro Event, damit die Summe zu den einzelnen Events passt. */
export function settle(rows: Pick<EventSales, 'grossCents'>[]): Settlement {
  const grossCents = rows.reduce((sum, row) => sum + row.grossCents, 0);
  const commissionCents = rows.reduce((sum, row) => sum + Math.round((row.grossCents * COMMISSION_PERCENT) / 100), 0);
  return { grossCents, commissionCents, netCents: grossCents - commissionCents };
}

/** Summe mehrerer Events. Das Kontingent gilt nur, wenn es für alle bekannt ist; Gäste zählen, wo es Einlass gab. */
export function sumSales(rows: EventSales[]): Omit<EventSales, 'eventId' | 'daily'> {
  const entered = rows.filter((row) => row.guests !== null);
  return {
    sold: rows.reduce((sum, row) => sum + row.sold, 0),
    capacity: rows.length > 0 && rows.every((row) => row.capacity !== null) ? rows.reduce((sum, row) => sum + (row.capacity ?? 0), 0) : null,
    grossCents: rows.reduce((sum, row) => sum + row.grossCents, 0),
    guests: entered.length > 0 ? entered.reduce((sum, row) => sum + (row.guests ?? 0), 0) : null,
  };
}

const whole = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const exact = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
/** „2.880 €“, mit Cent nur, wenn es welche gibt. */
export const euro = (cents: number) => (cents % 100 === 0 ? whole : exact).format(cents / 100);

/**
 * Verkaufszahlen der Events. `rows: null` = es gibt keine (so ist es in jeder veröffentlichten App). Nur im
 * Entwicklungsmodus kommen Beispielzahlen, und `test` sagt der Seite, dass sie das groß dazuschreiben muss.
 */
export function eventSales(events: OrganizerEvent[], now: number): { rows: EventSales[] | null; test: boolean } {
  const rows = testSales(events, now);
  return rows ? { rows, test: true } : { rows: null, test: false };
}
