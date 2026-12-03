# Fortschritt: Website-Startseite kompakt und interaktiv

Branch: `design/website-startseite-kompakt` (von `main`, Stand 26.11.2026)
Bereich: **Noyans Design** (Website). Keine Daten, kein SQL, kein Supabase.
Umfang: nur die Startseite für Gäste (`website/src/pages/index.astro`). Die Veranstalter-Seite bleibt unverändert.

## Ziel (Variante B, am 03.12.2026 von Noyan und Jacint gewählt)

1. Hero: Überschrift, ein Satz, Store-Knöpfe nebeneinander, Handy früh sichtbar und antippbar.
2. Laufband mit Genres (bleibt).
3. Gruppenchat in Kurzform.
4. Ein interaktives Handy mit vier Umschaltern (Radar, Live Shots, Entdecken, Event). Ersetzt „Drei Schritte“ und die vier Feature-Blöcke.
5. FAQ mit 6 Fragen, immer nur eine Antwort offen.

## Ausgangslage (gemessen vor dem Umbau)

| | Handy (375 px) | Desktop (1280 px) |
|---|---|---|
| Gesamtlänge | 11,1 Bildschirme | 9,4 Bildschirme |
| davon Feature-Blöcke | 5,3 | 4,5 |

## Schritte

- [x] 1. Hero kompakter: Store-Knöpfe auf dem Handy nebeneinander, App-Bild im ersten Bildschirm sichtbar, „Start in Karlsruhe“ ergänzt, Veranstalter-Link im Hero entfernt (steht in Kopf- und Fußzeile)
- [x] 2. Gruppenchat gekürzt (Absatz entfernt, Abschnitt enger), „Drei Schritte“ entfernt (stand inhaltlich schon in den Features)
- [x] 3. Ein Handy mit vier Umschaltern (Radar, Live Shots, Entdecken, Event) statt vier Feature-Blöcken. Bedienung: Tippen, Pfeiltasten, auf dem Handy auch Wischen. Details unter „Mehr dazu“. Ohne JavaScript stehen die Ansichten untereinander.
- [x] 4. Radar antippbar (Hero und Umschalter „Radar“): Punkte sind echte Knöpfe, ein Tipp öffnet die Vorschau der Beispiel-Party. `Phone` und `RadarScreen` haben dafür den neuen Schalter `interactive` (Standard aus, Veranstalter-Seite unverändert). Unter den Handys steht sichtbar „Beispielansicht“.
- [ ] 5. FAQ kürzen
- [ ] 6. `check` und `build`, neu messen, Doku nachziehen

## Offene Punkte

- **Store-Links fehlen** (`website/src/config/site.ts`). Die Download-Knöpfe springen bis dahin nur an den Seitenanfang. Entscheidung von Noyan und Jacint nötig: Ist die App schon in den Stores, oder braucht es einen Hinweis wie „Bald verfügbar“?
