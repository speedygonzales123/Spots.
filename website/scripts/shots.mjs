// Screenshots der Website in Handy-, Tablet- und Desktop-Breite (für Review und Pull Request).
// Nutzt den lokal installierten Chrome oder Edge über puppeteer-core, lädt nichts herunter.
// Aufruf: npm run shots -- [Basis-URL] [Ausgabeordner]   (Standard: http://localhost:4321, docs/screenshots)
// Auswahl über Umgebungsvariablen: PAGES=/,/veranstalter/   WIDTHS=390,1440   SLICES=1
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const base = process.argv[2] || 'http://localhost:4321';
const out = process.argv[3] || 'docs/screenshots';
// Alle Seiten mit eigenem Aufbau. Neue Seiten hier ergänzen.
const allPages = [
  '/',
  '/veranstalter/',
  '/veranstalter/sichtbar-werden/',
  '/veranstalter/gaeste-anlocken/',
  '/veranstalter/event-anlegen/',
  '/veranstalter/tickets/',
  '/veranstalter/auswertung/',
  '/veranstalter/partner-werden/',
];
const pages = process.env.PAGES ? process.env.PAGES.split(',') : allPages;
const widths = (process.env.WIDTHS || '390,834,1440').split(',').map(Number);
const slices = process.env.SLICES === '1'; // zusätzlich bildschirmhohe Ausschnitte für die Detailprüfung

const browsers = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
];
const executablePath = process.env.CHROME || browsers.find((p) => existsSync(p));
if (!executablePath) throw new Error('Kein Chrome/Edge gefunden. Pfad über CHROME=… angeben.');

// Bilder verkleinern (PNG mit Farbpalette, etwa ein Drittel der Größe), wenn „sharp“ da ist. Astro bringt es mit.
const sharp = await import('sharp').then((m) => m.default, () => null);
const save = async (buffer, file) => {
  if (sharp) await sharp(buffer).png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 }).toFile(file);
  else await writeFile(file, buffer);
};
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

await mkdir(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--hide-scrollbars'] });
try {
  for (const path of pages) {
    for (const width of widths) {
      const page = await browser.newPage();
      const mobile = width < 600;
      const screen = mobile ? 844 : width < 1000 ? 1112 : 900;
      const viewport = (height) => page.setViewport({ width, height, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
      await viewport(screen);
      // Reduzierte Bewegung: alle Einblend-Animationen sofort fertig, damit der Screenshot vollständig ist.
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      await page.goto(new URL(path, base).href, { waitUntil: 'networkidle0' });
      await page.evaluate(() => document.fonts.ready);

      // Nicht den Modus „ganze Seite“ von Chrome nutzen: Er skaliert die App-Ansichten auf Seiten mit mehreren Handys
      // falsch. Stattdessen wird das Fenster so hoch gemacht wie die Seite und dann ganz normal fotografiert.
      // Nebenwirkung: Höhen in „vh“ richten sich nach dem hohen Fenster (betrifft nur den Kopf der Startseite am
      // Desktop, er wird im Bild wenige Pixel höher als im echten Fenster).
      const pageHeight = () => page.evaluate(() => document.documentElement.scrollHeight);
      let height = await pageHeight();
      for (let i = 0; i < 3; i++) {
        await viewport(height);
        await wait(250);
        const next = await pageHeight();
        if (next === height) break;
        height = next;
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

      const name = (path.replace(/\//g, '-').replace(/^-|-$/g, '') || 'start') + `-${width}`;
      await save(await page.screenshot(), `${out}/${name}.png`);
      if (slices) {
        for (let y = 0, i = 1; y < height; y += screen, i++) {
          await save(await page.screenshot({ clip: { x: 0, y, width, height: Math.min(screen, height - y) } }), `${out}/${name}-${String(i).padStart(2, '0')}.png`);
        }
      }
      console.log(`${name}.png  ${width} × ${height}  (${(height / screen).toFixed(1)} Bildschirme)${overflow > 0 ? `  ACHTUNG: ${overflow} px zu breit` : ''}`);
      await page.close();
    }
  }
} finally {
  await browser.close();
}
