// Gemeinsame Inhalte der Veranstalter-Seiten. Nur Funktionen, die es in der App wirklich gibt
// (Faktencheck vom 03.12.2026, siehe docs/FORTSCHRITT-website-veranstalter.md).

/** Funktions-Kacheln der Übersicht. Jede führt auf eine Unterseite. */
export const tiles = [
  { icon: 'edit', title: 'Events', text: 'In ein paar Minuten angelegt. Nach der Freischaltung sofort live auf dem Radar.', href: '/veranstalter/events/' },
  { icon: 'megaphone', title: 'Storys', text: 'Zeig mit eigenen Bildern, was bei dir läuft. In Entdecken und am Event.', href: '/veranstalter/storys-und-shots/' },
  { icon: 'camera', title: 'Live Shots', text: 'Gäste zeigen die Stimmung auf deinem Floor. Nach 24 Stunden sind sie weg.', href: '/veranstalter/storys-und-shots/#shots' },
  { icon: 'chart', title: 'Statistik', text: 'Aufrufe, Gemerkt und Ticket-Klicks für jedes Event.', href: '/veranstalter/statistik/' },
  { icon: 'ticket', title: 'Tickets', text: 'Verlinke deinen Ticketshop und zeig Ticketarten mit Preis.', href: '/veranstalter/events/#tickets' },
  { icon: 'users', title: 'Team', text: 'Lade dein Team per Code ein. Niemand teilt ein Passwort.', href: '/veranstalter/so-gehts/#team' },
] as const;

/** Der Weg zum ersten Event. Kurzfassung für die Übersicht, „more“ zusätzlich auf der Seite „So geht’s“. */
export const steps = [
  { title: 'Anfrage senden', text: 'Ein kurzes Formular reicht. Wir melden uns innerhalb von zwei Werktagen.', more: 'Erzähl uns, wer du bist und was du veranstaltest. Die Anfrage ist unverbindlich und kostenlos.' },
  { title: 'In der App registrieren', text: 'Sobald wir uns gemeldet haben, legst du in der Spots-App ein Konto für deinen Club an.', more: 'Du trägst Name, Adresse und eine Ansprechperson ein. Die Ansprechperson sieht nur das Spots-Team.' },
  { title: 'Freigeschaltet werden', text: 'Wir prüfen kurz, dass du wirklich du bist. So kann sich niemand als dein Club ausgeben.', more: 'Im Studio siehst du jederzeit, wie weit die Freischaltung ist. Events kannst du schon vorher als Entwurf anlegen.' },
  { title: 'Event anlegen', text: 'Titel, Zeit, Genre, Flyer, Ticket-Link. Mit dem Schalter „Live in Spots“ steht es sofort auf dem Radar.', more: 'Jedes weitere Event veröffentlichst du selbst. Eine zweite Freigabe gibt es nicht.' },
] as const;
