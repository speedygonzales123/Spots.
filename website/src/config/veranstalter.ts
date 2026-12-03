// Der rote Faden des Veranstalter-Bereichs: sechs Stationen in fester Reihenfolge.
// Kopfzeile, Stationen-Leiste, Übersicht und der Block „Weiter“ am Seitenende lesen alle diese Liste.
// „teaser“ steht auf der Übersicht, „handover“ ist der Satz, mit dem die Seite davor an diese Station übergibt.
// Alle Seiten erzählen dasselbe Beispiel-Event: die Clubnacht „Tiefgang“ im „Kellerclub“ (kein echtes Event).
export const stations = [
  {
    label: 'Sichtbar werden',
    href: '/veranstalter/sichtbar-werden/',
    teaser: 'Dein Event als Punkt auf der Karte. Für alle, die heute Nacht in der Nähe sind.',
    handover: 'Fangen wir vorne an. Wie finden Gäste dich überhaupt?',
  },
  {
    label: 'Gäste anlocken',
    href: '/veranstalter/storys-und-shots/', // wird /veranstalter/gaeste-anlocken/, sobald die Seite neu gebaut ist
    teaser: 'Storys von dir, Shots von deinen Gästen. So sieht man, was bei dir los ist.',
    handover: 'Die Leute haben dich gefunden. Jetzt sollen sie Lust bekommen.',
  },
  {
    label: 'Event anlegen',
    href: '/veranstalter/events/', // wird /veranstalter/event-anlegen/
    teaser: 'Titel, Zeit, Flyer, Ticket-Link. In ein paar Minuten steht dein Event.',
    handover: 'Du weißt, was Gäste sehen. Jetzt bringst du dein Event rein.',
  },
  {
    label: 'Tickets',
    href: '/veranstalter/events/#tickets', // wird /veranstalter/tickets/
    teaser: 'Ein Tipp auf „Tickets kaufen“ führt in deinen Shop.',
    handover: 'Dein Event steht. Fehlt noch der Weg zum Ticket.',
  },
  {
    label: 'Auswerten',
    href: '/veranstalter/statistik/', // wird /veranstalter/auswertung/
    teaser: 'Aufrufe, Merkliste, Ticket-Klicks. Du siehst, was funktioniert hat.',
    handover: 'Die Nacht ist vorbei. Was hat sie gebracht?',
  },
  {
    label: 'Partner werden',
    href: '/veranstalter/partner-werden/',
    teaser: 'Schreib uns. Wir melden uns in zwei Werktagen.',
    handover: 'Du kennst jetzt den ganzen Ablauf. Dann leg los.',
  },
] as const;
