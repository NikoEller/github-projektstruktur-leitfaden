# 03 GitHub-Workflow

Ein sauberer Workflow sorgt dafuer, dass ein Projekt nachvollziehbar bleibt. Auch wenn du alleine arbeitest, lohnt sich eine einfache Routine.

## Standardablauf

```text
Issue oder Idee
  -> Branch
  -> Commits
  -> Pull Request
  -> Review
  -> Merge
  -> Release oder Pages-Update
```

## 1. Idee festhalten

Nicht jede Idee braucht sofort Code. Gute Startpunkte sind:

- GitHub Issue
- Notiz in `docs/roadmap.md`
- TODO-Liste im README
- Projektboard auf GitHub

Eine gute Aufgabe beschreibt:

- Ziel
- Warum es wichtig ist
- Betroffene Dateien
- Akzeptanzkriterien

Beispiel:

```md
## Ziel
Die GitHub-Pages-Anleitung soll erklaeren, wie man eine statische Seite deployed.

## Fertig, wenn
- Workflow-Datei existiert
- README verlinkt auf die Anleitung
- Troubleshooting enthaelt die haeufigsten Fehler
```

## 2. Branch erstellen

Ein Branch kapselt eine Aufgabe.

```bash
git switch main
git pull
git switch -c docs/github-pages-guide
```

Gute Branch-Namen:

```text
docs/readme-guide
feature/search-page
fix/pages-deploy-path
chore/update-gitignore
refactor/project-layout
```

Schlechte Branch-Namen:

```text
new
test
final
niko
stuff
```

## 3. Kleine Commits schreiben

Ein Commit sollte eine zusammenhaengende Aenderung enthalten.

Gut:

```text
Add repository structure diagram
Document GitHub Pages deployment
Fix broken README links
```

Zu gross:

```text
Update everything
```

Praktische Regel:

- Wenn du den Commit nicht in einem Satz beschreiben kannst, ist er wahrscheinlich zu gross.
- Wenn ein Commit Code und Dokumentation fuer dieselbe Funktion enthaelt, ist das oft sinnvoll.
- Wenn ein Commit mehrere unverbundene Themen enthaelt, besser aufteilen.

## 4. Push zu GitHub

Beim ersten Push eines neuen Branches:

```bash
git push -u origin docs/github-pages-guide
```

Danach reicht:

```bash
git push
```

## 5. Pull Request

Ein Pull Request ist nicht nur fuer Teams nuetzlich. Auch alleine hilft er als Kontrollpunkt.

Ein guter PR enthaelt:

- Kurze Zusammenfassung
- Warum die Aenderung gemacht wurde
- Screenshots bei UI-Aenderungen
- Testhinweise
- Offene Punkte

Beispiel:

```md
## Summary
- Add GitHub Pages documentation
- Add deployment workflow
- Link guide from README

## Test
- Opened index.html locally
- Checked README links
```

## 6. Review

Beim Review pruefst du:

- Ist das Ziel erreicht?
- Sind Dateinamen und Struktur sauber?
- Funktionieren Links?
- Sind neue Befehle korrekt?
- Ist das README noch verstaendlich?
- Gibt es versehentlich geheime Dateien?

## 7. Merge

Typische Merge-Optionen auf GitHub:

| Option | Wirkung | Wann nutzen |
| --- | --- | --- |
| Merge commit | Erhaelt Branch-Verlauf | Wenn Historie sichtbar bleiben soll |
| Squash and merge | Macht einen Commit aus dem PR | Fuer kleine Feature-Branches |
| Rebase and merge | Linearer Verlauf | Wenn man lineare Historie bevorzugt |

Fuer Einzelprojekte ist **Squash and merge** oft angenehm, weil `main` uebersichtlich bleibt.

## 8. Branch loeschen

Nach dem Merge:

```bash
git branch -d docs/github-pages-guide
git push origin --delete docs/github-pages-guide
```

## Releases

Releases markieren wichtige Staende. Sinnvoll bei:

- Erster stabiler Version
- Groesserem Feature
- Abgabe oder Praesentation
- Dokumentationsstand, der spaeter referenziert werden soll

Tag erstellen:

```bash
git tag -a v1.0.0 -m "First complete guide"
git push origin v1.0.0
```

Danach kann auf GitHub aus dem Tag ein Release erstellt werden.

## Changelog

Bei Projekten mit mehreren Versionen ist `CHANGELOG.md` hilfreich.

Beispiel:

```md
# Changelog

## 1.1.0
- Add GitHub Pages workflow
- Improve README examples

## 1.0.0
- Initial public version
```

## GitHub Issues

Issues eignen sich fuer:

- Bugs
- Ideen
- Dokumentationsluecken
- Aufgabenlisten
- Fragen

Labels helfen beim Sortieren:

```text
bug
documentation
enhancement
good first issue
question
```

## GitHub Actions

Actions automatisieren Aufgaben:

- Tests ausfuehren
- Linting pruefen
- GitHub Pages deployen
- Releases bauen

Workflow-Dateien liegen in:

```text
.github/workflows/
```

## Saubere Einzelperson-Routine

Auch ohne Team kann dieser Ablauf reichen:

```bash
git status
git switch -c docs/new-topic
# arbeiten
git add .
git commit -m "Add new documentation topic"
git switch main
git merge docs/new-topic
git branch -d docs/new-topic
git push
```

## Wann direkt auf main arbeiten?

Direkt auf `main` ist okay bei:

- Kleinen Tippfehlern
- Privaten Experimenten
- Sehr kleinen Projekten

Branches sind besser bei:

- Mehreren Dateien
- Groesseren Features
- Unklaren Experimenten
- Aenderungen, die man vielleicht verwerfen will

## Workflow-Checkliste

- [ ] Ist die Aufgabe klar?
- [ ] Hat der Branch einen sprechenden Namen?
- [ ] Sind die Commits klein genug?
- [ ] Wurde vor dem Push `git status` geprueft?
- [ ] Funktionieren README-Links und Pages?
- [ ] Wurde der Branch nach dem Merge geloescht?

