# 04 README und Dokumentation

Das README ist die Eingangstuer eines GitHub-Projekts. Besucher entscheiden oft innerhalb weniger Sekunden, ob sie bleiben.

## Aufgabe des README

Ein gutes README beantwortet:

- Was ist das?
- Warum gibt es das?
- Wie starte ich es?
- Wie ist es aufgebaut?
- Wo finde ich Details?
- Wie kann ich mitarbeiten?

## Empfohlener Aufbau

```md
# Projektname

Kurzer Satz, der das Projekt erklaert.

![Screenshot oder Preview](./assets/screenshot.png)

## Features

## Installation

## Nutzung

## Projektstruktur

## Dokumentation

## Entwicklung

## Roadmap

## Lizenz
```

## Titel

Der Titel sollte exakt und suchbar sein.

Gut:

```md
# Habit Tracker Web App
```

Schwach:

```md
# Mein Projekt
```

## Kurzbeschreibung

Der erste Absatz sollte ohne Vorwissen funktionieren.

Gut:

```md
Eine kleine Web-App, mit der taegliche Gewohnheiten erfasst, visualisiert und als lokale JSON-Datei exportiert werden koennen.
```

## Screenshot oder Grafik

Ein Bild macht ein Projekt sofort greifbarer. Bei Tools kann das ein Terminal-Screenshot sein, bei Webseiten ein UI-Screenshot, bei Lernprojekten eine Struktur-Grafik.

Praktische Regel fuer spaeter: Wenn sich die Oberflaeche sichtbar aendert, sollte der Screenshot im selben Commit oder spaetestens im naechsten kleinen Commit aktualisiert werden.

Empfohlene Orte:

```text
assets/screenshot.png
assets/social-preview.svg
assets/repo-structure.svg
```

## Badges

Badges koennen Status zeigen:

```md
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-ready-2ea44f)
![License](https://img.shields.io/badge/license-MIT-blue)
```

Nicht uebertreiben. Zwei bis vier sinnvolle Badges reichen.

## Features

Features sollten konkret sein.

Gut:

```md
- Speichert Aufgaben lokal im Browser.
- Exportiert Daten als JSON.
- Enthalt eine responsive GitHub-Pages-Oberflaeche.
```

Schwach:

```md
- Cool
- Schnell
- Modern
```

## Installation

Installationsschritte sollten kopierbar sein.

```bash
git clone https://github.com/USERNAME/REPOSITORY.git
cd REPOSITORY
npm install
npm run dev
```

Wenn keine Installation noetig ist:

```md
Dieses Projekt ist eine statische Website. Oeffne `index.html` im Browser oder aktiviere GitHub Pages.
```

## Nutzung

Zeige ein echtes Beispiel:

```bash
npm run build
npm test
```

Bei Libraries:

```js
import { formatDate } from "./src/formatDate.js";

console.log(formatDate(new Date()));
```

## Projektstruktur im README

Ein kurzer Strukturbaum hilft sofort.

```text
src/       Quellcode
tests/     Tests
docs/      Ausfuehrliche Dokumentation
assets/    Bilder und Diagramme
```

Der Baum muss nicht jede Datei zeigen. Er soll Orientierung geben.

## Dokumentation aufteilen

Das README sollte nicht endlos lang werden. Nutze `docs/` fuer Details:

```md
Weitere Informationen:

- [Setup](./docs/setup.md)
- [Architektur](./docs/architecture.md)
- [Deployment](./docs/deployment.md)
```

## Roadmap

Eine Roadmap zeigt, ob das Projekt aktiv gedacht ist.

```md
## Roadmap

- [x] Grundstruktur
- [x] GitHub Pages
- [ ] Suchfunktion
- [ ] Mehr Beispiele
```

## Lizenz

Kurz erklaeren:

```md
## Lizenz

Dieses Projekt steht unter der MIT-Lizenz. Details stehen in [LICENSE](./LICENSE).
```

## Schreibstil

Gute Dokumentation ist:

- Konkret
- Kurz, aber nicht knapp
- In aktiver Sprache
- Mit Befehlen, die direkt funktionieren
- Mit Links zu Details

Vermeide:

- Lange Textwaende ohne Zwischenueberschriften
- Unklare Begriffe ohne Beispiel
- Veraltete Befehle
- Screenshots, die nicht mehr stimmen

## README-Checkliste

- [ ] Ist im ersten Absatz klar, was das Projekt macht?
- [ ] Gibt es Screenshot, Grafik oder Preview?
- [ ] Sind Installation und Start erklaert?
- [ ] Gibt es eine Projektstruktur?
- [ ] Sind wichtige Docs verlinkt?
- [ ] Gibt es Hinweise zu Tests oder Entwicklung?
- [ ] Ist die Lizenz genannt?
- [ ] Funktionieren alle Links?
