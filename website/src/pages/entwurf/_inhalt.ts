// ENTWURF (Phase 2) – gemeinsamer Inhalt der beiden Design-Entwürfe für den Veranstalter-Bereich.
// Beide Entwürfe zeigen dieselben Texte, damit sich nur das Design unterscheidet.
// Diese Dateien werden vor dem Abschluss wieder gelöscht.
export const hero = {
  lead: 'Spots zeigt deine Party den Leuten, die heute Abend noch nicht wissen, wohin.',
  primary: 'Partner werden',
  secondary: 'So funktioniert’s',
};

// Nur Funktionen, die es in der App wirklich gibt (Faktencheck vom 03.12.2026).
export const tiles = [
  { id: 'events', icon: 'edit', title: 'Events', text: 'In ein paar Minuten angelegt. Nach der Freischaltung sofort live auf dem Radar.' },
  { id: 'storys', icon: 'megaphone', title: 'Storys', text: 'Zeig mit eigenen Bildern, was bei dir läuft. In Entdecken und am Event.' },
  { id: 'shots', icon: 'camera', title: 'Live Shots', text: 'Gäste zeigen die Stimmung auf deinem Floor. Nach 24 Stunden sind sie weg.' },
  { id: 'statistik', icon: 'chart', title: 'Statistik', text: 'Aufrufe, Gemerkt und Ticket-Klicks für jedes Event.' },
  { id: 'tickets', icon: 'ticket', title: 'Tickets', text: 'Verlinke deinen Ticketshop und zeig Ticketarten mit Preis.' },
  { id: 'team', icon: 'users', title: 'Team', text: 'Lade dein Team per Code ein. Niemand teilt ein Passwort.' },
] as const;
