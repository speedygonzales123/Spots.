# Fortschritt: Website für den Pitch

Branch: `design/website-pitch` (von `design/website-veranstalter`, `main` vom 30.12.2026 eingemischt)
Bereich: **Noyans Design** (Website). Keine Daten, kein SQL, kein Supabase.

## Ziel

Die Website soll professioneller wirken und die App so zeigen, wie sie wirklich aussieht. Mehr zum Anfassen.
Entscheidungen vom 30.12.2026 (Noyan): App-Ansichten genau nachbauen und antippbar machen; Startseite neu, Veranstalter-Bereich nur angleichen.

## Erledigt (30.12.2026)

- [x] App-Ansichten nach der echten App nachgebaut (Vorlage: laufende App im Browser): dunkle Stadtkarte mit Foto-Pins, „Partys heute“, Entdecken, Eventseite, Gemerkt, Tab-Leiste, Schrift wie in der App. Gilt für alle Seiten, auch den Veranstalter-Bereich.
- [x] Zwei Symbolfotos (Unsplash-Lizenz) statt gezeichneter Flyer, in sechs Ausschnitten.
- [x] Bedienbares Handy im Hero (`DemoApp.astro`): Pin antippen, Event öffnen, merken, Tabs Radar/Entdecken/Gemerkt, Tage filtern. Bis zum ersten Tipp zeigt es reihum die Vorschauen.
- [x] Startseite neu: Hero mit kreisendem Radar und Handy, das sich zur Maus neigt; vier Feature-Karten (auf dem Handy zum Wischen); Block „Für Veranstalter“ mit den sechs Schritten; FAQ dunkel; Abschluss „Heute schon was vor?“.
- [x] Veranstalter-Übersicht: Im Hero steht statt des Radars ein bedienbares Studio-Handy (`StudioApp.astro`, nachgebaut nach `src/features/studio`): Tabs Events, Zahlen, Profil, Eventseite mit Stiften, über das Plus „Neues Event“ ausfüllen und veröffentlichen, im Profil die Beiträge als Raster und groß untereinander.
- [x] `npm run check` (0 Fehler), `npm run build` (11 Seiten), Screenshots in 390 und 1440 px neu erzeugt.

Geprüft im Browser: Bedienung des Handys per Klick, Startseite in 375 und 1024 px ohne seitliches Scrollen (Handy: 7,1 Bildschirme lang), vier Veranstalter-Seiten per Sichtprüfung.

## Offen

- Auf einem echten Handy testen (Wischen der Karten, Scrollen im Beispiel-Handy).
- Nicht geprüft: Screenreader, Safari, Tablet-Breite.
- Store-Links fehlen weiter, deshalb „Bald verfügbar“.
- Gepusht am 30.12.2026. Live geht es erst mit dem Merge nach `main` (Netlify baut dann von selbst).
- Ideen: mehr eigene Fotos (mit Rechten), Abschnitt mit Städten.
