# Fortschritt: Website-Bereich für Veranstalter

Branch: `design/website-veranstalter` (abgezweigt von `design/website-startseite-kompakt`, nicht von `main`, damit beide Seiten zusammen in einen Pull Request kommen)
Bereich: **Noyans Design** (Website). Kein SQL, kein Supabase. Das Kontaktformular sendet unverändert (Jacints Backend, `supabase/ops/23_partner_requests.sql`).

## Zweite Runde: Neuaufbau mit rotem Faden (ab 03.12.2026, abends)

Die erste Fassung (weiter unten beschrieben) war Noyan und Jacint zu schwach: kein roter Faden, alle Unterseiten gleich gebaut, Bilder passten nicht zum Text, Schrift zu klein, Texte brav. Der Bereich wird deshalb neu gebaut. Der Plan wurde am 03.12. freigegeben.

**Der rote Faden: sechs Stationen in fester Reihenfolge** (Liste in `website/src/config/veranstalter.ts`)

| Nr. | Station | Adresse | Stand |
|---|---|---|---|
| – | Übersicht | `/veranstalter/` | neu gebaut |
| 1 | Sichtbar werden | `/veranstalter/sichtbar-werden/` | neu gebaut |
| 2 | Gäste anlocken | `/veranstalter/gaeste-anlocken/` | neu gebaut (alte Seite `storys-und-shots` gelöscht) |
| 3 | Event anlegen | `/veranstalter/event-anlegen/` | neu gebaut (alte Seite `events` gelöscht) |
| 4 | Tickets | `/veranstalter/tickets/` | neu gebaut; enthält auch „Einblick in die Verkäufe“ als Bereich „Geplant“ |
| 5 | Auswerten | `/veranstalter/auswertung/` | neu gebaut (alte Seite `statistik` gelöscht) |
| 6 | Partner werden | `/veranstalter/partner-werden/` | neu gebaut, mit Ablauf und Kosten aus `so-gehts` |

`so-gehts` entfällt am Ende, der Inhalt wandert in Station 3 (Team) und 6 (Ablauf, Kosten).

**Festgelegt mit dem Plan**
- Jede Station hat einen eigenen Aufbau. Jedes Bild zeigt genau die Ansicht, über die der Text daneben spricht.
- Ein Beispiel-Event zieht sich durch alle Seiten: die Clubnacht „Tiefgang“ im „Kellerclub“ (erfunden, überall als Beispielansicht gekennzeichnet).
- Was es in der App nicht gibt, steht als „Geplant“ oder „Noch nicht dabei“ da, ohne Termin. Empfehlungen und Benachrichtigungen gibt es nicht und werden nicht versprochen.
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
- [x] Station 6 Partner werden: links Überschrift und der Ablauf nach der Anfrage (vier Schritte an einer Linie), rechts das Formular (`ContactForm` unverändert, in einer dunklen Karte), darunter Kosten (0 €, was drin ist, was offen ist) und die Vorteile für erste Partner, 4 Fragen. Kein Block „Weiter“, die Reise endet hier. Die vier Vorteile stammen von der alten Seite: bitte bestätigen, dass sie so gelten.
- [ ] Alte Seiten und unbenutzte Styles entfernen, Links prüfen, `check` und `build`, Screenshots, Doku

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

**Daten nötig von Jacint**
- Club-Registrierung in der veröffentlichten App („Konten für alle“), sonst stimmt der Ablauf in Station 6 nicht.
- Verkaufszahlen und Einnahmen gibt es erst mit eigenem Ticketverkauf. Bis dahin stehen sie als „Geplant“ auf der Website.
- Der Verlauf der Zahlen über Zeit liegt im Backend, im Studio fehlt die Oberfläche dafür (Noyan).

**Hinweis zu Screenshots:** Der Modus „ganze Seite“ von `npm run shots` skaliert auf Seiten mit mehreren Handys die App-Ansichten falsch (Fehler der Aufnahme, nicht der Seite). Für diese Runde wurden die Seiten deshalb in einem Fenster fotografiert, das so hoch ist wie die Seite.

---

## Erste Fassung (ersetzt durch die zweite Runde)

### Entscheidungen von Noyan und Jacint (03.12.2026)

- **Seitenplan A (schlank):** kompakte Übersicht `/veranstalter/` und fünf Unterseiten.
- **Design „B mit Studio-Ansicht“:** heller, sachlicher Bereich; die App-Ansichten bleiben dunkel; im Hero steht Spots Studio zum Umschalten.
- Vorbild für die Darstellung war crowdnio.de/veranstalter (nur das Prinzip „kompakt, Details auf Unterseiten“, nichts übernommen).

## Ausgangslage (gemessen vor dem Umbau)

Eine Seite mit 11 Abschnitten, rund 1000 Wörtern, 16 Bildschirmen auf dem Handy (375 px) und 12 am Desktop (1280 px).

## Faktencheck: Website-Versprechen gegen die App (03.12.2026)

Geprüft gegen `PROJECT_STATUS.md`, `docs/ORGANIZER_ARCHITECTURE.md`, `src/features/studio/` und `src/services/eventStats.ts`.

**Gibt es nicht – von der Website entfernt:**
- Ticketverkauf über Spots, digitale Tickets, QR-Einlass, Kontingente, Rabattcodes, Servicegebühr (steht jetzt nur als Hinweis „Geplant“)
- Hervorgehobene Events
- Öffentlicher Web-Link zur Veranstalterseite („Ein Link für deine Bio“)
- Events aus öffentlichen Quellen „mit einem Klick übernehmen“
- Private Adressen mit ungefährem Ort

**Stimmte nur halb – Text angepasst:**
- Statistik zählt Aufrufe, Gemerkt, Ticket-Klicks und Shots. Routen werden nicht gezählt, einen Verlauf gibt es im Studio noch nicht.
- Team: Besitzer und Mitglieder per Einladungscode, keine Rollen.
- Events anlegen geht heute nur in der App (keine Browser-Version online).
- Beiträge kann man im Studio noch nicht anlegen.
- Der Schalter heißt „Live in Spots“, nicht „Veröffentlichen“.

**Wichtig für den Livegang:** In der veröffentlichten App können sich Clubs noch nicht registrieren („Konten für alle“ ist aus). Der Ablauf auf der Website stimmt erst, wenn das an ist. Formular und Konto sind nicht verbunden: Der Club registriert sich nach der Anfrage selbst in der App.

## Schritte

- [x] Phase 1: Analyse und Seitenplan
- [x] Phase 2: zwei Design-Entwürfe (Probeseiten `/entwurf/a/` und `/entwurf/b/`, werden am Ende gelöscht)
- [x] 1. Grundlage: heller Bereich (`theme="light"` in `Base`, `.theme-light` und `.on-ink` in `global.css`), gemeinsame Styles `organizer.css`, Rahmen `OrganizerLayout`, Menü in der Kopfzeile, Umschalter-Baustein `scripts/tabs.ts` (die Startseite nutzt ihn jetzt auch), Beispielansicht `StudioPanel`
- [x] 2. Übersicht `/veranstalter/` neu: Hero mit Spots Studio zum Umschalten, Radar zum Antippen, sechs Funktions-Kacheln, vier Schritte zum Aufklappen, 5 Fragen, Karte „Partner werden“
- [x] 3. Unterseite `/veranstalter/events/`: Event anlegen, sofort live, ändern und absagen, Tickets (Verkauf über Spots nur als „Geplant“). Die Beispielansicht „Event anlegen“ zeigt jetzt die echten Felder und den Schalter „Live in Spots“.
- [x] 4. Unterseite `/veranstalter/storys-und-shots/`: Story in Entdecken, Story zum Event, Live Shots, Ausblenden und Melden. Im Hero eine Story zum Durchtippen (`StoryScreen`).
- [x] 5. Unterseite `/veranstalter/statistik/`: die vier Zahlen zum Umschalten, wer sie sieht, keine Daten über einzelne Gäste.
- [x] 6. Unterseite `/veranstalter/so-gehts/`: vier Schritte (Anfrage, in der App registrieren, Freischaltung, Event anlegen), Team, Kosten.
- [x] 7. Unterseite `/veranstalter/partner-werden/`: das Formular (`ContactForm` unverändert) in einer dunklen Karte, daneben die Vorteile für erste Partner.
- [x] 8. Aufgeräumt: Probeseiten `/entwurf/` und der unbenutzte Baustein `Dashboard` (zeigte „Routen“ und einen Wochenverlauf, die es nicht gibt) gelöscht. `npm --prefix website run check` (0 Fehler) und `npm --prefix website run build` (10 Seiten) laufen durch. 209 interne Links samt Sprungmarken in der gebauten Seite geprüft, keiner kaputt. Screenshots in `website/docs/screenshots/` erneuert.

**Stand 03.12.2026: alle Schritte fertig und lokal committet. Nicht gepusht, kein Pull Request.**

## Ergebnis (gemessen nach dem Umbau, lokal im Browser)

| Seite | Handy (375 × 812) | Desktop (1280 × 800) | Wörter |
|---|---|---|---|
| Übersicht vorher | 16,2 Bildschirme | 11,8 | 997 |
| Übersicht `/veranstalter/` | 6,6 | 5,2 | 386 |
| `/veranstalter/events/` | 4,7 | – | 237 |
| `/veranstalter/storys-und-shots/` | 4,4 | – | 193 |
| `/veranstalter/statistik/` | 4,0 | – | 159 |
| `/veranstalter/so-gehts/` | 5,1 | 3,7 | 269 |
| `/veranstalter/partner-werden/` | 4,0 | – | 167 |

Die Übersicht liegt im Richtwert (6–7). Die Unterseiten liegen mit 4,0 bis 5,1 über dem Richtwert von 3–4: Fußzeile, Karte „Partner werden“ und „Weiter“ brauchen zusammen etwa 1,7 Bildschirme, der eigentliche Inhalt 2,3 bis 3,4.

Geprüft im Browser (Handy- und Desktop-Breite): Studio-Reiter per Klick, Radar-Punkte, Menü (öffnen, Escape, Klick daneben), Story zum Durchtippen (weiter, nach dem letzten von vorn, zurück), Zahlen-Umschalter, keine Überbreite auf allen sieben Seiten, keine Fehler in der Konsole. Die Startseite funktioniert mit dem gemeinsamen Umschalter-Baustein weiter.

Nicht geprüft: Absenden des Formulars (unverändert, nur verschoben), Wischen auf einem echten Handy, Screenreader, ältere Browser.

## Was Noyan und Jacint noch wissen sollten

- **Reiter „Statistik“ statt „Einnahmen“:** In der App heißt der dritte Studio-Reiter „Einnahmen“. In der Beispielansicht steht „Statistik“, weil es noch keine Einnahmen-Daten gibt.
- **Gemeinsame Bausteine geändert** (alles mit Standard „wie bisher“): `Base` (Angabe `theme`), `Header` (Menü nur im Veranstalter-Bereich), `Footer` (drei Links im Block „Veranstalter“), `global.css` (`.theme-light`, `.on-ink`), `mock.css` (Felder für „Event anlegen“, Dashboard-Styles entfernt), `OrganizerScreen` (echte Felder).
- **Neue Dateien:** `layouts/OrganizerLayout.astro`, `styles/organizer.css`, `components/StudioPanel.astro`, `components/screens/StoryScreen.astro`, `scripts/tabs.ts`, `pages/veranstalter/` mit sechs Seiten und `_inhalt.ts`.

## Offene Punkte

- **Entscheidungen bestätigen:** Die nicht gebauten Funktionen sind so umgesetzt wie vorgeschlagen (Ticketverkauf als „Geplant“, der Rest entfernt). Noyan und Jacint haben das noch nicht ausdrücklich bestätigt.
- **Registrierung für Clubs:** Der Ablauf (Anfrage, in der App registrieren, Freischaltung) stimmt erst, wenn „Konten für alle“ in der veröffentlichten App an ist.
- **Platzhalter auf „Partner werden“:** Ansprechpartner und Partner-Logos (nur in der Entwicklung sichtbar).
- Formular nach dem Umzug einmal echt absenden (Jacint, gegen Spots-Test).
