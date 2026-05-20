# 01 Repository-Struktur

Eine gute Repository-Struktur hilft drei Gruppen gleichzeitig:

- Dir selbst, weil du schnell findest, was du suchst.
- Besuchern, weil sie das Projekt ohne Erklaerung verstehen.
- Zukuenftigen Mitwirkenden, weil Regeln und Orte klar sind.

## Grundidee

Der Root des Repositories sollte nur die wichtigsten Einstiegsdateien enthalten. Alles, was viele Dateien erzeugt, gehoert in eigene Ordner.

```text
mein-projekt/
|-- README.md              # Erste Anlaufstelle
|-- LICENSE                # Rechtliche Nutzungsbedingungen
|-- .gitignore             # Dateien, die Git ignorieren soll
|-- src/                   # Quellcode
|-- tests/                 # Tests
|-- docs/                  # Ausfuehrliche Dokumentation
|-- assets/                # Bilder, Grafiken, Screenshots
|-- examples/              # Beispielprojekte oder Beispielnutzung
|-- scripts/               # Hilfsskripte
`-- .github/               # GitHub-spezifische Konfiguration
```

## Root-Dateien

### README.md

Das README ist die Startseite deines Repositories. Es sollte in wenigen Sekunden beantworten:

- Was ist das Projekt?
- Wofuer ist es gut?
- Wie installiert oder startet man es?
- Wie sieht die Projektstruktur aus?
- Wo findet man weitere Dokumentation?

### LICENSE

Eine Lizenz klaert, was andere mit deinem Code tun duerfen. Ohne Lizenz ist die Nutzung fuer andere oft unklar. Haeufige Optionen:

- MIT: kurz, offen, unkompliziert.
- Apache-2.0: offen, mit explizitem Patentteil.
- GPL: frei, aber mit Copyleft-Bedingungen.

Wenn das Projekt nur privat ist, kann die Datei fehlen. Sobald es oeffentlich und nutzbar sein soll, ist eine Lizenz sinnvoll.

### .gitignore

Diese Datei verhindert, dass Build-Ergebnisse, lokale Einstellungen, Abhaengigkeiten oder Geheimnisse im Repository landen.

Typische Eintraege:

```gitignore
node_modules/
dist/
build/
.env
*.log
.DS_Store
```

### index.html, styles.css, script.js

Bei einer einfachen GitHub-Pages-Seite koennen diese Dateien direkt im Root liegen. Bei groesseren Webseiten ist ein eigener Ordner wie `site/` oder `docs/` sinnvoll.

## Wichtige Ordner

### src/

Hier liegt der eigentliche Quellcode. Der Ordner sollte keine Screenshots, Notizen oder Build-Dateien enthalten.

Beispiele:

```text
src/
|-- app.js
|-- components/
|-- services/
`-- utils/
```

### tests/

Tests sollten nah an der Struktur des Codes liegen. Dadurch sieht man schnell, welcher Test zu welchem Modul gehoert.

```text
tests/
|-- app.test.js
|-- services/
`-- utils/
```

### docs/

Das README bleibt kompakt. Lange Erklaerungen gehoeren in `docs/`.

Gute Dateien fuer `docs/`:

- `architecture.md`
- `setup.md`
- `deployment.md`
- `api.md`
- `troubleshooting.md`

### assets/

Hier liegen Bilder, Diagramme, Icons, Videos oder Screenshots.

```text
assets/
|-- screenshots/
|-- diagrams/
`-- social-preview.svg
```

### examples/

Beispiele zeigen, wie das Projekt benutzt wird. Sie sind besonders hilfreich bei Libraries, CLIs, APIs und Lernprojekten.

### scripts/

Hilfsskripte gehoeren hierhin, zum Beispiel:

- Build-Skripte
- Release-Skripte
- Datenmigrationen
- Generatoren

### .github/

GitHub-spezifische Dateien sollten in `.github/` liegen:

```text
.github/
|-- workflows/
|   `-- deploy-pages.yml
|-- ISSUE_TEMPLATE/
|   |-- bug_report.md
|   `-- feature_request.md
`-- PULL_REQUEST_TEMPLATE.md
```

## Meine Standardstruktur fuer kleine Projekte

Wenn ich unsicher bin, starte ich lieber mit dieser kleinen Struktur und erweitere erst spaeter:

```text
.
|-- README.md
|-- .gitignore
|-- src/
|-- docs/
`-- assets/
```

Das reicht fuer viele Lernprojekte, kleine Webseiten und erste Prototypen. `tests/`, `.github/` und `examples/` kommen dazu, sobald das Projekt wirklich davon profitiert.

## Struktur nach Projekttyp

### Statische Website

```text
website/
|-- README.md
|-- index.html
|-- styles.css
|-- script.js
|-- assets/
`-- .github/workflows/
```

### Web-App

```text
web-app/
|-- README.md
|-- package.json
|-- src/
|   |-- components/
|   |-- pages/
|   |-- hooks/
|   `-- styles/
|-- public/
|-- tests/
`-- docs/
```

### Library

```text
library/
|-- README.md
|-- LICENSE
|-- src/
|-- tests/
|-- examples/
|-- docs/
`-- CHANGELOG.md
```

### Lernprojekt

```text
learning-project/
|-- README.md
|-- 01-grundlagen/
|-- 02-beispiele/
|-- 03-uebungen/
|-- loesungen/
|-- assets/
`-- docs/
```

## Namensregeln

Gute Namen sind kurz, sprechend und konsistent.

Empfehlungen:

- Ordner klein schreiben: `src`, `docs`, `assets`
- Mehrere Woerter mit Bindestrich: `project-structure.md`
- Keine Leerzeichen in Dateinamen
- Keine unklaren Namen wie `stuff`, `misc`, `new`, `final`
- Keine Versionsnamen in Dateien wie `app-final-final.js`

## Wann ist eine Struktur zu gross?

Eine Struktur ist zu gross, wenn viele Ordner leer bleiben oder niemand versteht, wofuer sie gedacht sind. Starte lieber einfach und erweitere dann.

Gute Regel:

- Kleines Projekt: `README.md`, `.gitignore`, `src/`, `docs/`, `assets/`
- Mittleres Projekt: zusaetzlich `tests/`, `.github/`, `examples/`
- Grosses Projekt: zusaetzlich `scripts/`, `packages/`, `config/`, `tools/`

## Gute Repository-Praesentation

Ein professionelles Repository hat meistens:

- Aussagekraeftigen Namen
- Kurze Beschreibung auf GitHub
- Topics auf GitHub, zum Beispiel `javascript`, `learning`, `github-pages`
- README mit Screenshot oder Grafik
- Installations- und Startanleitung
- Projektstruktur
- Lizenz
- Aktive oder nachvollziehbare Commit-Historie
- Optional GitHub Pages

## Haeufige Fehler

- Zu viele Dateien im Root.
- Kein README oder nur ein Satz.
- Screenshots ohne Ordner.
- Build-Dateien im Repository.
- `.env` oder Zugangsdaten committed.
- Keine klare Startanleitung.
- Keine Erklaerung, welche Datei wichtig ist.

## Checkliste

- [ ] Ist das README die klare Startseite?
- [ ] Sind Code, Docs, Tests und Assets getrennt?
- [ ] Gibt es eine `.gitignore`?
- [ ] Sind Dateinamen einheitlich?
- [ ] Gibt es keine geheimen Dateien im Repo?
- [ ] Gibt es eine Grafik oder einen Screenshot?
- [ ] Ist erklaert, wie man das Projekt startet?
