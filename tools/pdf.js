// Erzeugt download/Natures-Secrets-A5.pdf aus dem Buch (DIN A5, mit Cover und Rückseite).
// Aufruf: node tools/pdf.js   (braucht Playwright mit Chromium)
const path = require("path");
const { chromium } = require("playwright");
(async () => {
  const wurzel = path.resolve(__dirname, "..");
  const browser = await chromium.launch();
  const seite = await browser.newPage({ viewport: { width: 560, height: 794 } });
  seite.on("pageerror", (e) => console.error("Fehler:", e.message));
  await seite.goto("file://" + path.join(wurzel, "index.html") + "?druck");
  await seite.waitForFunction(() => document.body.dataset.fertig, null, { timeout: 180000 });
  const anzahl = await seite.evaluate(() => document.body.dataset.fertig);
  await seite.emulateMedia({ media: "print" });
  const ziel = path.join(wurzel, "download", "Natures-Secrets-A5.pdf");
  await seite.pdf({ path: ziel, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
  console.log("PDF mit", Number(anzahl) + 2, "Seiten:", ziel);
  await browser.close();
})();
