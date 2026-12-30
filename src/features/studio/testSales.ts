import { dayKey } from '../../utils/events';
import type { OrganizerEvent } from '../organizer/organizerApi';
import type { EventSales, SalesDay } from './sales';

/**
 * TEST: ausgedachte Verkäufe und Gäste, damit sich der Tab „Zahlen“ auf dem Handy ansehen lässt.
 * - Nur im Entwicklungsmodus (Expo Go, Web-Vorschau), nie in einer veröffentlichten App; nie in einer Datenbank.
 * - Die Seite schreibt „TEST“ darüber. Abschalten mit EXPO_PUBLIC_SPOTS_TEST_EVENTS=0.
 */
function enabled() {
  const dev = typeof __DEV__ !== 'undefined' && __DEV__;
  return dev && process.env.EXPO_PUBLIC_SPOTS_TEST_EVENTS !== '0';
}

const DAY = 86_400_000;
const LEAD_DAYS = 21;

export function testSales(events: OrganizerEvent[], now: number, force = false): EventSales[] | null {
  if (!force && !enabled()) return null;
  return events.filter((event) => event.isPublished && event.status !== 'cancelled').map((event) => {
    // Immer dieselben Zahlen für dasselbe Event.
    const seed = [...event.id].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973, 7);
    const price = [1000, 1200, 1500][seed % 3];
    const start = Date.parse(event.startsAt);
    const daily: SalesDay[] = [];
    for (let before = LEAD_DAYS; before >= 0; before -= 1) {
      const at = start - before * DAY;
      if (at > now) break;
      const sold = 2 + ((seed + before * 7) % 6) + Math.round((LEAD_DAYS - before) / 2);
      daily.push({ day: dayKey(new Date(at)), sold, grossCents: sold * price });
    }
    const sold = daily.reduce((sum, day) => sum + day.sold, 0);
    const end = event.endsAt ? Date.parse(event.endsAt) : start + 8 * 3_600_000;
    return { eventId: event.id, sold, capacity: 300, grossCents: sold * price, guests: now < start ? null : Math.round(sold * (now < end ? 0.6 : 0.9)), daily };
  });
}
