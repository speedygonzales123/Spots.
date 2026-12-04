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
- [x] 5. FAQ: 6 statt 8 Fragen (Shots und Storys zusammengelegt, „iPhone und Android“ entfernt), immer nur eine Antwort offen (`Faq` hat dafür die optionale Angabe `group`; die Veranstalter-Seite nutzt sie nicht)
- [x] 6. `npm --prefix website run check` (0 Fehler) und `npm --prefix website run build` (5 Seiten) laufen durch. Neu gemessen, siehe unten.

**Stand 03.12.2026: alle Schritte fertig, committet und zu GitHub gepusht. Noch nicht in `main`, noch kein Pull Request.**

## Ergebnis (gemessen nach dem Umbau, lokal im Browser)

| | Handy (375 px) | Desktop (1280 px) |
|---|---|---|
| Gesamtlänge vorher | 11,1 Bildschirme | 9,4 Bildschirme |
| Gesamtlänge jetzt | 5,6 Bildschirme | 4,7 Bildschirme |
| Wörter auf der Seite | 588 → 295 | |

Geprüft im Browser: Umschalter per Klick und Pfeiltasten, Radar-Punkte per Klick (Hero, Handy und Desktop), „Mehr dazu“, FAQ, keine Fehler in der Konsole. Veranstalter-Seite: Handys weiterhin reine Bilder, FAQ unverändert.

**Korrektur vom 03.12.2026 (Branch `design/website-veranstalter`):** Die Aussage „kein seitliches Scrollen“ war falsch. Der Ring hinter dem Handy im Abschnitt „Das kann Spots“ machte die Seite auf dem Handy 22 px zu breit (das war schon vor dem Umbau so). Das ist behoben. Die Handy-Werte oben wurden mit dieser Überbreite gemessen, der Browser zeigte die Seite dabei leicht verkleinert. Neu gemessen bei echten 375 px: **5,7 Bildschirme, 263 Wörter** (inzwischen mit „Bald verfügbar“ statt der Download-Knöpfe).

**Nachtrag vom 04.12.2026 (Branch `design/website-veranstalter`):** Beim Abschluss des Veranstalter-Bereichs wurde die Startseite in 19 Fensterbreiten von 280 bis 1920 px geprüft. Zwei Kleinigkeiten sind behoben: Bei 320 px ragte der vierte Umschalter 5 px über den Rand, und im Kopf saß das Handy auf dem Handy rund 2 px neben der Mitte. Unter 320 px schrumpfen Überschrift und Handy jetzt mit.

Nicht geprüft: Wischen auf einem echten Handy (im Browser-Fenster nicht testbar), Screenreader, ältere Browser.

## Offene Punkte

- **Wischen auf echtem Handy testen** (Umschalter im Abschnitt „Das kann Spots“).
- Auf dem Handy ist die Seite 5,6 Bildschirme lang, geschätzt waren 4,9. Der Hero (1,4) und die Fußzeile (0,8) sind die größten Reste; die Fußzeile gehört auch zur Veranstalter-Seite und blieb deshalb unverändert.

- **Store-Links** (`website/src/config/site.ts`): Solange sie fehlen, steht statt der Download-Knöpfe „Bald verfügbar“ (kein Link). Entscheidung vom 03.12.: Die App kommt in die Stores, bevor die neue Website online geht. Sobald die Links eingetragen sind, werden daraus von selbst wieder Download-Knöpfe. Der Knopf „App laden“ in der Kopfzeile ist unverändert und springt zum Hero.
