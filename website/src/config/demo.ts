// Beispiel-Events für die App-Ansichten der Website. Frei erfunden: keine echten Events, Orte oder Preise.
// Überall, wo sie zu sehen sind, steht „Beispielansicht“ dabei.

export interface DemoEvent {
  id: string;
  title: string;
  genre: string;
  venue: string;
  /** Kürzel des Veranstalters für das runde Profilbild. */
  initials: string;
  distance: string;
  /** Läuft gerade (pinker Pin) oder startet später (heller Pin). */
  live: boolean;
  /** Zeile über dem Titel in Listen, z. B. „Live · bis 05:00“. */
  kick: string;
  /** Datum und Uhrzeit auf der Eventseite. */
  when: string;
  day: 'heute' | 'fr' | 'sa';
  /** Bildvariante 1–6 (siehe .fly--1 bis .fly--6 in mock.css). */
  img: number;
  text: string;
  /** Günstigstes Ticket als Beispiel; ohne Angabe gibt es nur die Abendkasse. */
  ticket?: string;
  /** Position des Pins auf der Karte in Prozent (nur Events von heute). */
  pin?: { x: number; y: number };
}

export const demoEvents: DemoEvent[] = [
  { id: 'tiefgang', title: 'Tiefgang', genre: 'Techno', venue: 'Kellerclub', initials: 'KC', distance: '0,4 km', live: true, kick: 'Live · bis 05:00', when: 'Heute · 23:00–05:00 Uhr', day: 'heute', img: 1, text: 'Zwei Floors, Techno bis zum Morgen. Einlass ab 23 Uhr.', ticket: 'Vorverkauf · 10,00 €', pin: { x: 38, y: 51 } },
  { id: 'sundowner', title: 'Sundowner Sessions', genre: 'House', venue: 'Dachterrasse', initials: 'DT', distance: '1,1 km', live: true, kick: 'Live · bis 03:00', when: 'Heute · 20:00–03:00 Uhr', day: 'heute', img: 2, text: 'House über den Dächern. Bei Regen geht es drinnen weiter.', pin: { x: 67, y: 47 } },
  { id: 'gelbphase', title: 'Gelbphase', genre: 'Drum & Bass', venue: 'Kollektiv Nord', initials: 'KN', distance: '2,3 km', live: true, kick: 'Live · bis 04:00', when: 'Heute · 22:00–04:00 Uhr', day: 'heute', img: 3, text: 'Drum & Bass auf einem Floor. Kleine Halle, große Anlage.', ticket: 'Abendkasse · 8,00 €', pin: { x: 26, y: 71 } },
  { id: 'neonlicht', title: 'Neonlicht', genre: 'House', venue: 'Halle 3', initials: 'H3', distance: '1,8 km', live: false, kick: 'Startet 23:00', when: 'Heute · 23:00–06:00 Uhr', day: 'heute', img: 4, text: 'House und Disco in der großen Halle. Start um 23 Uhr.', ticket: 'Vorverkauf · 12,00 €', pin: { x: 77, y: 67 } },
  { id: 'nachtschicht', title: 'Nachtschicht', genre: 'Techno', venue: 'Kellerclub', initials: 'KC', distance: '0,4 km', live: false, kick: 'Fr. · 23:00 Uhr', when: 'Freitag · 23:00–06:00 Uhr', day: 'fr', img: 6, text: 'Der Freitag im Keller. Techno, ein Floor, keine Pause.', ticket: 'Vorverkauf · 10,00 €' },
  { id: 'hofflimmern', title: 'Hofflimmern', genre: 'Hip-Hop', venue: 'Hinterhof', initials: 'HH', distance: '0,9 km', live: false, kick: 'Sa. · 22:00 Uhr', when: 'Samstag · 22:00–04:00 Uhr', day: 'sa', img: 5, text: 'Hip-Hop im Hof, später drinnen. Einlass ab 22 Uhr.' },
  { id: 'bassgarten', title: 'Bassgarten', genre: 'Drum & Bass', venue: 'Kollektiv Nord', initials: 'KN', distance: '2,3 km', live: false, kick: 'Sa. · 23:00 Uhr', when: 'Samstag · 23:00–05:00 Uhr', day: 'sa', img: 3, text: 'Die lange Nacht vom Kollektiv. Drum & Bass bis fünf.', ticket: 'Abendkasse · 8,00 €' },
];

/** Events von heute: Pins im Radar und die Liste „Partys heute“. */
export const tonight = demoEvents.filter((e) => e.pin);
/** Reihe „Gehypt in Karlsruhe“ in Entdecken. */
export const hyped = ['sundowner', 'nachtschicht', 'hofflimmern', 'tiefgang'].map((id) => demoEvents.find((e) => e.id === id)!);
/** Veranstalter-Kacheln in Entdecken. */
export const demoOrganizers = [
  { name: 'Kellerclub', img: 1, next: 'Heute · 23:00', story: true },
  { name: 'Halle 3', img: 4, next: 'Heute · 23:00', story: true },
  { name: 'Kollektiv Nord', img: 3, next: 'Veranstalter', story: false },
];
