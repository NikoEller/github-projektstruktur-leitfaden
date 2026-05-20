# 05 GitHub Pages

GitHub Pages veroeffentlicht statische Webseiten direkt aus einem Repository. Das ist ideal fuer Projektseiten, Dokumentation, Portfolios, Lernprojekte und kleine Tools.

## Was GitHub Pages kann

GitHub Pages kann:

- HTML, CSS und JavaScript ausliefern.
- Markdown ueber Jekyll bauen, wenn gewuenscht.
- Aus einem Branch oder ueber GitHub Actions deployen.
- Eigene Domains nutzen.

GitHub Pages kann nicht:

- Server-Code ausfuehren.
- Datenbanken hosten.
- Private Umgebungsvariablen wie ein Backend verwalten.

## Einfache Variante: Root deployen

Wenn `index.html` im Root liegt:

```text
mein-projekt/
|-- index.html
|-- styles.css
|-- script.js
`-- assets/
```

Dann auf GitHub:

1. Repository oeffnen.
2. **Settings** anklicken.
3. **Pages** auswaehlen.
4. Source: **Deploy from a branch**.
5. Branch: `main`.
6. Folder: `/root`.
7. Speichern.

Die Seite ist danach meistens erreichbar unter:

```text
https://USERNAME.github.io/REPOSITORY/
```

## Variante mit docs-Ordner

Wenn die Website in `docs/` liegt:

```text
mein-projekt/
|-- README.md
`-- docs/
    |-- index.html
    |-- styles.css
    `-- assets/
```

Dann in Pages als Folder `/docs` auswaehlen.

## Variante mit GitHub Actions

Actions sind flexibler und passen gut, wenn spaeter ein Build-Schritt dazukommt.

Workflow-Datei:

```text
.github/workflows/deploy-pages.yml
```

Beispiel:

```yml
name: Deploy GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: .
      - id: deployment
        uses: actions/deploy-pages@v4
```

Danach auf GitHub:

1. **Settings -> Pages**
2. Source: **GitHub Actions**
3. Workflow pushen
4. Unter **Actions** Deployment pruefen

## .nojekyll

Eine leere Datei namens `.nojekyll` verhindert, dass GitHub Pages versucht, die Seite mit Jekyll zu verarbeiten.

Das ist sinnvoll bei statischen Seiten, besonders wenn Ordner mit Unterstrich vorkommen.

## Social Preview

GitHub kann ein Social Preview Image anzeigen:

1. Repository oeffnen.
2. **Settings**.
3. **Social preview**.
4. Bild hochladen.

Empfohlene Groesse:

```text
1280 x 640 px
```

SVG funktioniert im README, fuer GitHub Social Preview ist PNG oft zuverlaessiger.

## Links richtig setzen

Relative Links sind fuer GitHub Pages meistens am robustesten:

```html
<link rel="stylesheet" href="./styles.css">
<script src="./script.js" defer></script>
<img src="./assets/repo-structure.svg" alt="Repository-Struktur">
```

Vermeide absolute lokale Pfade:

```html
<!-- Nicht gut -->
<img src="/Users/name/project/assets/image.png">
```

## Haeufige Fehler

### 404 nach Deployment

Pruefen:

- Gibt es eine `index.html`?
- Liegt sie im richtigen Ordner?
- Ist der richtige Branch ausgewaehlt?
- Ist das Deployment in **Actions** erfolgreich?
- Wurde die URL mit dem Repository-Namen am Ende geoeffnet?

### CSS wird nicht geladen

Pruefen:

- Stimmt der Pfad in `<link>`?
- Heisst die Datei wirklich `styles.css`?
- Wurde die Datei committed und gepusht?

### Seite aktualisiert sich nicht

Pruefen:

- Browser-Cache leeren.
- Actions-Deployment abwarten.
- In GitHub Pages die Deployment-URL neu oeffnen.

### Assets fehlen

Pruefen:

- Dateinamen exakt gleich?
- Gross-/Kleinschreibung korrekt?
- Pfad relativ zur HTML-Datei?

## GitHub Pages fuer Projektpraesentation

Eine gute Pages-Seite enthaelt:

- Kurzen Einstieg
- Screenshot oder Diagramm
- Features
- Startanleitung
- Projektstruktur
- Links zum README und Repository
- Optional Roadmap und Beispiele

Die Pages-Seite muss nicht alles erklaeren. Sie soll neugierig machen und Orientierung geben. Die Tiefe liegt dann in README und `docs/`.

## Pages-Checkliste

- [ ] `index.html` existiert.
- [ ] CSS und JS sind relativ verlinkt.
- [ ] Assets liegen im Repository.
- [ ] `.nojekyll` existiert, wenn kein Jekyll genutzt wird.
- [ ] Pages ist in den Repository Settings aktiviert.
- [ ] Deployment ist erfolgreich.
- [ ] Mobile Ansicht ist lesbar.
- [ ] README verlinkt auf die Live-Seite.
