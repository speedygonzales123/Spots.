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
- [ ] 8. Entwürfe löschen, `check` und `build`, messen, Doku

## Offene Punkte

- Die Kacheln und das Menü verlinken auf Unterseiten, die erst in den nächsten Schritten entstehen.
