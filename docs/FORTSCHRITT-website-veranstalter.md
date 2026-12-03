# Fortschritt: Website-Bereich für Veranstalter

Branch: `design/website-veranstalter` (abgezweigt von `design/website-startseite-kompakt`, nicht von `main`, damit beide Seiten zusammen in einen Pull Request kommen)
Bereich: **Noyans Design** (Website). Kein SQL, kein Supabase. Das Kontaktformular sendet unverändert (Jacints Backend, `supabase/ops/23_partner_requests.sql`).

## Entscheidungen von Noyan und Jacint (03.12.2026)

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
