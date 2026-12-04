# Fortschritt: Website-Bereich für Veranstalter

Branch: `design/website-veranstalter` (abgezweigt von `design/website-startseite-kompakt`, nicht von `main`, damit beide Seiten zusammen in einen Pull Request kommen)
Bereich: **Noyans Design** (Website). Kein SQL, kein Supabase. Das Kontaktformular sendet unverändert (Jacints Backend, `supabase/ops/23_partner_requests.sql`).

**Stand 04.12.2026: Der Neuaufbau ist fertig und lokal committet. Nicht gepusht, kein Pull Request.**

## Zweite Runde: Neuaufbau mit rotem Faden (03. und 04.12.2026)

Die erste Fassung (unten kurz beschrieben) war Noyan und Jacint zu schwach: kein roter Faden, alle Unterseiten gleich gebaut, Bilder passten nicht zum Text, Schrift zu klein, Texte brav. Der Bereich wurde deshalb neu gebaut. Der Plan wurde am 03.12. freigegeben.

**Der rote Faden: sechs Stationen in fester Reihenfolge** (Liste in `website/src/config/veranstalter.ts`)

| Nr. | Station | Adresse |
|---|---|---|
| – | Übersicht | `/veranstalter/` |
| 1 | Sichtbar werden | `/veranstalter/sichtbar-werden/` |
| 2 | Gäste anlocken | `/veranstalter/gaeste-anlocken/` |
| 3 | Event anlegen | `/veranstalter/event-anlegen/` |
| 4 | Tickets (mit „Einblick in die Verkäufe“ als Bereich „Geplant“) | `/veranstalter/tickets/` |
| 5 | Auswerten | `/veranstalter/auswertung/` |
| 6 | Partner werden | `/veranstalter/partner-werden/` |

Jede Station zeigt oben die Stationen-Leiste („Schritt 2 von 6“) und übergibt am Ende mit dem Block „Weiter“ an die nächste. Das Menü in der Kopfzeile listet die Stationen in derselben Reihenfolge. Die Seiten der ersten Fassung (`events`, `storys-und-shots`, `statistik`, `so-gehts`) gibt es nicht mehr. Auf `main` gab es sie nie, Weiterleitungen sind also nicht nötig.

**Festgelegt mit dem Plan**
- Jede Station hat einen eigenen Aufbau. Jedes Bild zeigt genau die Ansicht, über die der Text daneben spricht.
- Ein Beispiel-Event zieht sich durch alle Seiten: die Clubnacht „Tiefgang“ im „Kellerclub“ (erfunden, überall als Beispielansicht gekennzeichnet).
- Was es in der App nicht gibt, steht als „Geplant“ oder „Noch nicht dabei“ da, ohne Termin. Empfehlungen und Benachrichtigungen gibt es nicht und werden nicht versprochen.
- Die Studio-Ansichten heißen wie in der App: Events, Story, Einnahmen, Profil.
- Schrift-Skala Desktop / Handy: Hero 104 / 52 px, Seiten-Überschrift 80 / 46, Abschnitt 56 / 34, Zwischenüberschrift 28 / 23, Einleitung 23 / 19, Fließtext 18 / 17, Labels 15 / 14. Logo 40 px am Desktop, 30 px am Handy (28 px unter 380 px Breite). Abweichung vom Plan: Menü und Knopf in der Kopfzeile bleiben auf dem Handy bei 15 px, sonst passt die Kopfzeile nicht in 375 px.
- Tonfall: ein Gedanke pro Satz, Dinge beim Namen nennen, sagen, was fehlt, keine Ausrufezeichen.

**Schritte**
- [x] Grundlage: Schrift-Skala, Stationen-Leiste unter der Kopfzeile (Handy: wischbar mit „Schritt 2 von 6“, Desktop: Linie mit sechs Punkten), Block „Weiter“ am Seitenende mit Übergabe-Satz, Menü mit den Stationen in Reihenfolge, größeres Logo (auch auf der Gäste-Seite), neue Bausteine in `organizer.css`, Mini-Ansichten (`Vignette`)
- [x] Übersicht: Hero mit Radar, „Eine Nacht mit Spots“ (sechs Stationen, auf dem Handy zum Wischen), drei Produkt-Zahlen (0 €, 10 km, 24 h), „Für wen“, 5 Fragen
- [x] Station 1 Sichtbar werden: drei Bild-Text-Reihen (Radar, Entdecken, Merkliste), Vergleich „Post im Feed / Punkt auf dem Radar“, Kosten und „Noch nicht dabei“, 5 Fragen. Neuer Screen `SavedScreen` (Merkliste), nach `src/screens/SavedEventsScreen.tsx` gezeichnet.
- [x] Station 2 Gäste anlocken: Gegenüberstellung Storys / Live Shots als Tabelle, Zeitleiste des Abends zum Antippen (18:00, 20:30, 01:12, Sonntag), Kontrolle im Studio, Kosten und „Noch nicht dabei“, 5 Fragen. Neuer Screen `StudioShots` (Shots ausblenden), nach `src/features/studio/EventShotsCard.tsx` gezeichnet. Dabei behoben: In ausgeblendeten Reitern schien Inhalt durch, auf der Startseite die Radar-Vorschau über den anderen Ansichten (`visibility: inherit` statt `visible`).
- [x] Station 3 Event anlegen: Hero mit der fertigen Eventseite, fünf Schritte zum Antippen (im Studio-Screen leuchtet das passende Feld, `data-focus` in `mock.css`), Verwalten mit der Event-Liste, Team auf dunklem Grund, Kosten und „Noch nicht dabei“, 5 Fragen. Neuer Screen `StudioTeam`, nach `src/features/studio/TeamCard.tsx` gezeichnet (Adressen mit der Endung `.example`).
- [x] Station 4 Tickets: Hero mit den Ticketarten auf der Eventseite, Weg in drei Bildern (sehen, tippen, kaufen), Einrichten im Studio, eine große Beispielzahl für Ticket-Klicks, abgesetzter Bereich „Geplant“ (Verkauf in Spots, Verkäufe und Einnahmen im Studio, Konditionen offen), Kosten, 5 Fragen. Neue Screens: `EventTicketsScreen` (nach `src/screens/EventDetailScreen.tsx`), `StudioTickets` (nach `TicketsCard.tsx`), `StudioRevenue` (nach `RevenueScreen.tsx`, zeigt wie in der App einen Strich statt eines Betrags).
- [x] Station 5 Auswerten: Hero mit dem Reiter „Einnahmen“ samt Liste „Pro Event“, Trichter aus Aufrufen, Gemerkt und Ticket-Klicks (Balken maßstabsgetreu), Shots als eigene Zahl, zwei Events im Vergleich als Tabelle, vier Zählregeln auf dunklem Grund, Kosten und „Noch nicht dabei“, 5 Fragen. Alle Zahlen sind Beispielwerte und so beschriftet.
- [x] Station 6 Partner werden: links Überschrift und der Ablauf nach der Anfrage (vier Schritte an einer Linie), rechts das Formular (`ContactForm` unverändert, in einer dunklen Karte), darunter Kosten (0 €, was drin ist, was offen ist) und die Vorteile für erste Partner, 4 Fragen. Kein Block „Weiter“, die Reise endet hier.
- [x] Aufgeräumt und geprüft (04.12.): alte Seiten, `_inhalt.ts` und unbenutzte Styles entfernt, Links geprüft, `check` und `build`, Screenshots, Doku. Einzelheiten in den nächsten beiden Abschnitten.

**Beim Aufräumen gefunden und behoben (04.12.)**
- **Reiter „Statistik“ gab es nicht.** In den Studio-Bildern von Station 2 und 3 stand ein Reiter „Statistik“. In der App heißt er „Einnahmen“. Die Leiste heißt jetzt wie in der App. Das Bild „Sonntag“ in Station 2 zeigt jetzt den echten Reiter „Einnahmen“ (Liste „Pro Event“, die Zahl der Shots ist hervorgehoben) statt einer Ansicht, die es so in der App nicht gibt.
- **Zahl und Wort getrennt.** In der Liste „Pro Event“ brach auf dem Handy „6“ in der einen und „Shots“ in der nächsten Zeile um. Zahl und Wort bleiben jetzt zusammen.
- **Schmale Handys (320 px).** In Station 1 und 2 ragten Handys und Text im Kopf über den Rand und waren abgeschnitten, in Station 3 machte die Team-Karte die Seite 34 px zu breit. Die Handy-Gruppen richten sich jetzt nach der Breite ihrer Spalte, lange Mail-Adressen brechen um.
- **Tablet quer und kleine Laptop-Fenster (etwa 900 bis 1100 px).** In Station 1 und 2 war das rechte Handy im Kopf angeschnitten. Gleiche Ursache, behoben.
- **Außerhalb des Veranstalter-Bereichs** (beim Prüfen aufgefallen, kleine Korrekturen): Im Impressum machte die Überschrift „Verbraucherstreitbeilegung“ die Seite bei 320 px 17 px zu breit. Auf der Startseite ragte der vierte Umschalter bei 320 px 5 px über den Rand. Im Kopf der Startseite saß das Handy auf dem Handy rund 2 px neben der Mitte.
- **Fenster unter 320 px** (kein übliches Handy, aber so schmal kann das Vorschaufenster in der Claude-App sein): Knopf in der Kopfzeile, Studio-Karte, Fußzeile und der Kopf der Startseite ragten über den Rand. Dafür gibt es jetzt je eine kleine Regel.
- **`npm run shots` fotografierte falsch.** Der Modus „ganze Seite“ von Chrome skaliert auf Seiten mit mehreren Handys die App-Ansichten falsch (Fehler der Aufnahme, nicht der Seite). Das Skript macht das Fenster jetzt so hoch wie die Seite, nimmt alle acht Seiten auf und speichert die Bilder verkleinert (16 Bilder brauchen 3,6 MB, vorher brauchten 4 Bilder 4,8 MB).
- **Unbenutztes entfernt:** der Umschalt-Modus und die Reiter „Statistik“ und „Profil“ in `StudioPanel` (wurden nicht mehr gezeigt), zwei Klassen in `mock.css`, die Bausteine der ersten Fassung in `organizer.css`, die Angaben `sub` und `next` in `OrganizerLayout`.

**Gemessen (lokal, Fenster 390 × 844 und 1440 × 900)**

| Seite | Handy | Desktop |
|---|---|---|
| Übersicht | 6,4 Bildschirme | 4,9 |
| Station 1 | 10,2 | 6,8 |
| Station 2 | 7,9 | 5,9 |
| Station 3 | 8,4 | 6,1 |
| Station 4 | 9,1 | 6,3 |
| Station 5 | 7,9 | 5,9 |
| Station 6 | 6,3 | 3,5 |

**Geprüft (04.12., lokal in Chrome, nach dem Aufräumen)**
- `npm --prefix website run check`: 0 Fehler. `npm --prefix website run build`: 11 Seiten.
- 283 interne Links samt Sprungmarken in der gebauten Seite: keiner kaputt.
- Alle zehn Seiten (Startseite, Übersicht, sechs Stationen, Impressum, Datenschutz) in 19 Fensterbreiten von 280 bis 1920 px: keine Seite zu breit, kein Text und kein Bild am Rand abgeschnitten. Einzige Ausnahme: Bei 280 px ragt die Überschrift der Datenschutzerklärung 3 px über den Rand. Die frühere Messung „keine Überbreite“ hat abgeschnittene Inhalte nicht erfasst, deshalb wurden die Fehler bei 320 und rund 1000 px erst jetzt gefunden.
- 30 Klick-Prüfungen in Handy- und Desktop-Breite, alle bestanden: Jede Station zeigt den richtigen Schritt und das richtige „Weiter“. Der Weg von der Übersicht bis zum Formular lässt sich durchklicken. Menü (öffnen, Escape), Radar-Punkte, Zeitleiste (Klick und Pfeiltaste), Story blättern, fünf Schritte in Station 3, Fragen (immer nur eine offen), Formularfelder vorhanden, Umschalter auf der Startseite. Keine Fehler in der Konsole.
- Bildvergleich vor und nach dem Aufräumen: Unterschiede nur an den Stellen, die absichtlich geändert wurden.

**Nicht geprüft**
- Absenden des Formulars. Felder und Versand sind unverändert, das Formular steht nur an anderer Stelle. Jacint: bitte einmal echt gegen Spots-Test absenden.
- Wischen auf einem echten Handy (Stationen-Leiste, „Eine Nacht mit Spots“, Zeitleiste).
- Safari auf dem iPhone, Firefox, ältere Browser, Screenreader.

**Offen für Noyan und Jacint**
- **Vorteile für erste Partner bestätigen.** Die vier Punkte in Station 6 (von Tag eins sichtbar, feste Ansprechperson, mitreden, Vorstellung auf unseren Kanälen) stammen von der alten Seite. Bitte bestätigen oder streichen.
- **Platzhalter in Station 6:** Ansprechpartner (Foto, Name, Rolle) und Partner-Logos. Nur in der Entwicklung sichtbar.
- **Pushen und Pull Request:** erst, wenn ihr es sagt. Der Pull Request enthält dann auch die neue Startseite.
- In `global.css` stehen allgemeine Bausteine, die zurzeit keine Seite nutzt (`.card--row`, `.on-magenta`, `.btn--ink`, `.btn--paper`, `.head--center`, `.num`). Nicht gelöscht, weil sie zum allgemeinen Baukasten gehören (Noyan entscheidet).

**Daten nötig von Jacint**
- Club-Registrierung in der veröffentlichten App („Konten für alle“), sonst stimmt der Ablauf in Station 6 nicht.
- Verkaufszahlen und Einnahmen gibt es erst mit eigenem Ticketverkauf. Bis dahin stehen sie als „Geplant“ auf der Website.
- Der Verlauf der Zahlen über Zeit liegt im Backend, im Studio fehlt die Oberfläche dafür (Noyan).

**Screenshots:** Alle acht Seiten in Handy- und Desktop-Breite liegen in `website/docs/screenshots/` (16 Bilder). Neu erzeugen, während die Website lokal läuft (PowerShell, im Ordner `website`): `$env:WIDTHS='390,1440'; npm run shots`.

**Geänderte gemeinsame Dateien** (alles mit Standard „wie bisher“): `Base` (Angabe `theme`), `Header` (Menü mit den Stationen, größeres Logo), `Footer` (drei Links im Block „Veranstalter“), `Phone` (Angabe `interactive`), `Faq` (Angabe `group`), `StoreButtons` („Bald verfügbar“), `global.css` (`.theme-light`, `.on-ink`, Umbruch in Überschriften der Rechtstexte), `mock.css` (Radar zum Antippen, Felder für „Event anlegen“, Studio-Karten `.stc`), `scripts/tabs.ts` (Umschalter, auch für die Startseite), `scripts/shots.mjs`.

---

## Faktencheck: Website-Versprechen gegen die App (03.12.2026)

Geprüft gegen `PROJECT_STATUS.md`, `docs/ORGANIZER_ARCHITECTURE.md`, `src/features/studio/`, `src/screens/`, `src/services/eventStats.ts` und (nur gelesen) `supabase/ops/`. Die Seiten der zweiten Runde halten sich daran.

**Gibt es nicht – steht nur als „Geplant“ oder „Noch nicht dabei“ auf der Website, oder gar nicht:**
- Ticketverkauf über Spots, digitale Tickets, QR-Einlass, Kontingente, Rabattcodes, Servicegebühr
- Verkaufszahlen und Einnahmen (im Studio steht dafür ein Strich)
- Hervorgehobene Events, persönliche Empfehlungen, Erinnerungen und Benachrichtigungen
- Öffentlicher Web-Link zur Veranstalterseite, Events aus öffentlichen Quellen übernehmen, private Adressen mit ungefährem Ort
- Videos in Storys und Shots, Shots für ein einzelnes Event abschalten
- Events am Laptop anlegen, Events kopieren oder wiederholen, mehrere Clubs in einem Konto
- Verlauf der Zahlen über Zeit, Download der Zahlen

**So ist es in der App – so steht es auf der Website:**
- Radar: laufende Events zuerst, dann die, die später am Abend starten. Umkreis 10 km, verstellbar.
- Entdecken: Filter für Heute, Freitag, Samstag, Nächste Woche und Umkreis bis 100 km. Merkliste „Gemerkt“ mit „Anstehend“ und „Vergangen“.
- Freigabe einmal pro Club. Danach stellt der Club jedes Event selbst mit dem Schalter „Live in Spots“ live.
- Tickets: ein Ticket-Link und bis zu 10 Ticketarten (Name, Preis, eigener Link, „Ausverkauft“). Gekauft wird beim Anbieter des Clubs.
- Zahlen: Aufrufe, Gemerkt (nur mit Konto), Ticket-Klicks, Shots. Aufrufe und Ticket-Klicks zählen pro Gerät höchstens einmal am Tag.
- Storys: in Entdecken, bis der Club sie löscht (bis zu 30 Bilder, Text bis 200 Zeichen). Am Event bleibt jedes Bild 24 Stunden.
- Shots: von einer Stunde vor Beginn bis zwei Stunden nach Ende, 24 Stunden sichtbar, posten und ansehen nur mit Konto, höchstens 20 pro Stunde und Person. Das Team blendet aus, nach drei Meldungen ist ein Shot ausgeblendet.
- Team: Einladungscode (sieben Tage gültig, einmal nutzbar), Besitzer und Mitglieder.

**Wichtig für den Livegang:** In der veröffentlichten App können sich Clubs noch nicht registrieren („Konten für alle“ ist aus). Der Ablauf auf der Website stimmt erst, wenn das an ist. Formular und Konto sind nicht verbunden: Der Club registriert sich nach der Anfrage selbst in der App.

---

## Erste Fassung (ersetzt durch die zweite Runde)

Am 03.12.2026 gebaut nach Seitenplan A („schlank“: kompakte Übersicht und fünf Unterseiten) und Design „B mit Studio-Ansicht“ (heller Bereich, Spots Studio zum Umschalten im Hero). Vorbild für die Darstellung war crowdnio.de/veranstalter (nur das Prinzip „kompakt, Details auf Unterseiten“, nichts übernommen). Davor war der Bereich eine einzige Seite mit 11 Abschnitten, rund 1000 Wörtern und 16 Bildschirmen auf dem Handy.

Aus der ersten Fassung geblieben sind der helle Stil, das Menü in der Kopfzeile, der Umschalter-Baustein `scripts/tabs.ts`, die Studio-Karte `StudioPanel` (vereinfacht) und die Story zum Durchtippen (`StoryScreen`). Alles andere wurde in der zweiten Runde neu gebaut. Der letzte Stand der ersten Fassung steht in der Git-Geschichte (Commit `bcfa8ea`).
