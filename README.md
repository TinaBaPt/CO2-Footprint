# CO2-Fußabdruck

Statische Webseite mit fiktiven CO2-Emissionsdaten nach Land und Unternehmen.
Entstanden als Fallstudie im Kurs IPWA01-01 an der IU Internationalen Hochschule.

**Alle Daten, Unternehmen und Personen auf dieser Seite sind frei erfunden.**

## Seite ansehen

Live-Version: [LINK ZU GITHUB PAGES]

Lokal starten: Die Tabelle lädt ihre Daten mit `fetch`. Das funktioniert nur
über einen Webserver, nicht per Doppelklick auf die `index.html`.

1. Repository herunterladen oder klonen.
2. Ordner in Visual Studio Code öffnen.
3. Erweiterung „Live Server“ installieren.
4. Rechtsklick auf `index.html`, dann „Open with Live Server“.

## Funktionen

- Titel und Logo im Header
- Globale Navigation im Header, lokales Menü neben dem Inhalt,
  rechtliche Hinweise im Footer
- Das lokale Menü steht links. Bei Browsersprachen mit Leserichtung von rechts
  nach links (Arabisch, Hebräisch, Persisch, Urdu) steht es rechts.
- Responsives Layout für Desktop, Tablet und Smartphone
- Tabelle mit fiktiven Einträgen, filterbar und sortierbar nach Land und Unternehmen
- Daten werden nur als Text in die Seite geschrieben (`textContent`),
  nicht als HTML

## Technik

- HTML, CSS und JavaScript ohne Build-Schritt
- Bootstrap 5.3 (nur CSS), eingebunden über das CDN jsDelivr

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite mit Einleitung und Tabelle |
| `imprint.html` | Impressum (fiktiv) |
| `privacy.html` | Datenschutzerklärung (fiktiv) |
| `js/datei.js` | Daten laden, Tabelle aufbauen, filtern, sortieren, Leserichtung erkennen |
| `CSS/styles.css` | Logo-Größe und Anpassung für kleine Bildschirme |
| `data/emissions.json` | Fiktive Emissionsdaten |
| `logo.svg` | Logo |

