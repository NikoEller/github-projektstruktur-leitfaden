# 02 Git-Befehle

Dieses Kapitel sammelt die wichtigsten Git-Befehle fuer den Alltag. Jeder Befehl ist so beschrieben, dass man ihn spaeter schnell wiederverwenden kann.

## Einmalige Einrichtung

```bash
git config --global user.name "Dein Name"
git config --global user.email "dein.name@example.com"
git config --global init.defaultBranch main
```

Konfiguration ansehen:

```bash
git config --list
git config user.name
git config user.email
```

## Repository erstellen oder klonen

Neues lokales Repository:

```bash
mkdir mein-projekt
cd mein-projekt
git init
```

Bestehendes Repository von GitHub holen:

```bash
git clone https://github.com/USERNAME/REPOSITORY.git
cd REPOSITORY
```

## Zustand ansehen

```bash
git status
```

Zeigt:

- Welche Dateien geaendert wurden.
- Welche Dateien neu sind.
- Welche Aenderungen bereits vorgemerkt sind.
- Auf welchem Branch du bist.

Kurzform:

```bash
git status --short
```

## Aenderungen vergleichen

Noch nicht vorgemerkte Aenderungen:

```bash
git diff
```

Bereits vorgemerkte Aenderungen:

```bash
git diff --staged
```

Eine bestimmte Datei:

```bash
git diff README.md
```

## Dateien vormerken

Eine Datei:

```bash
git add README.md
```

Mehrere Dateien:

```bash
git add README.md docs/01-repository-struktur.md
```

Alles:

```bash
git add .
```

Interaktiv einzelne Teile auswaehlen:

```bash
git add -p
```

## Commits erstellen

Normaler Commit:

```bash
git commit -m "Add project documentation"
```

Commit mit ausfuehrlicher Nachricht:

```bash
git commit
```

Letzten Commit ergaenzen:

```bash
git add README.md
git commit --amend
```

Wichtig: `--amend` veraendert den letzten Commit. Wenn er schon auf GitHub liegt, vorsichtig sein.

## Gute Commit-Nachrichten

Eine gute Commit-Nachricht beschreibt die Absicht, nicht nur die Datei.

Gut:

```text
Add GitHub Pages deployment guide
```

Schwach:

```text
Update files
```

Nuetzliche Muster:

```text
Add README structure checklist
Fix broken Pages workflow path
Refine repository diagram colors
Document branch naming rules
```

## Verlauf ansehen

Kompakt:

```bash
git log --oneline
```

Mit Branch-Grafik:

```bash
git log --oneline --graph --decorate --all
```

Ausfuehrlich:

```bash
git log
```

Bestimmte Datei:

```bash
git log -- README.md
```

Aenderungen eines Commits ansehen:

```bash
git show COMMIT_HASH
```

## Branches

Branches anzeigen:

```bash
git branch
```

Neuen Branch erstellen:

```bash
git branch feature/readme-polish
```

Branch wechseln:

```bash
git switch feature/readme-polish
```

Branch erstellen und direkt wechseln:

```bash
git switch -c feature/readme-polish
```

Zurueck zu `main`:

```bash
git switch main
```

Branch loeschen, wenn gemerged:

```bash
git branch -d feature/readme-polish
```

Branch hart loeschen:

```bash
git branch -D feature/readme-polish
```

## Zusammenfuehren

Feature-Branch in `main` mergen:

```bash
git switch main
git merge feature/readme-polish
```

Merge abbrechen, wenn Konflikte zu gross sind:

```bash
git merge --abort
```

## Rebase

Branch auf aktuellen Stand von `main` setzen:

```bash
git switch feature/readme-polish
git fetch origin
git rebase origin/main
```

Rebase abbrechen:

```bash
git rebase --abort
```

Nach geloesten Konflikten fortsetzen:

```bash
git add .
git rebase --continue
```

Rebase macht die Historie linearer. Bei gemeinsam genutzten Branches vorsichtig verwenden.

## Remote-Repositories

Remotes anzeigen:

```bash
git remote -v
```

Remote hinzufuegen:

```bash
git remote add origin https://github.com/USERNAME/REPOSITORY.git
```

Remote URL aendern:

```bash
git remote set-url origin https://github.com/USERNAME/NEW-REPOSITORY.git
```

Branch zu GitHub pushen:

```bash
git push -u origin main
```

Spaetere Pushes:

```bash
git push
```

Aenderungen holen und integrieren:

```bash
git pull
```

Nur Informationen holen:

```bash
git fetch
```

## Stash

Aktuelle Arbeit parken:

```bash
git stash
```

Mit Beschreibung:

```bash
git stash push -m "WIP readme layout"
```

Stashes anzeigen:

```bash
git stash list
```

Letzten Stash anwenden und entfernen:

```bash
git stash pop
```

Stash anwenden, aber behalten:

```bash
git stash apply
```

## Rueckgaengig machen

Datei im Working Tree zuruecksetzen:

```bash
git restore README.md
```

Vorgemerkte Datei aus dem Stage entfernen:

```bash
git restore --staged README.md
```

Neuen Commit erzeugen, der einen alten Commit rueckgaengig macht:

```bash
git revert COMMIT_HASH
```

Letzten lokalen Commit entfernen, Aenderungen behalten:

```bash
git reset --soft HEAD~1
```

Letzten lokalen Commit entfernen, Aenderungen unstaged behalten:

```bash
git reset HEAD~1
```

Vorsicht bei harten Resets:

```bash
git reset --hard HEAD~1
```

`--hard` loescht lokale Aenderungen. Nur verwenden, wenn du sicher bist.

## Tags und Releases

Tag erstellen:

```bash
git tag v1.0.0
```

Tag mit Nachricht:

```bash
git tag -a v1.0.0 -m "First stable release"
```

Tags anzeigen:

```bash
git tag
```

Tag pushen:

```bash
git push origin v1.0.0
```

Alle Tags pushen:

```bash
git push --tags
```

## GitHub CLI optional

Die GitHub CLI heisst `gh`. Sie gehoert nicht direkt zu Git, ist aber im GitHub-Alltag sehr praktisch.

Repository erstellen:

```bash
gh repo create USERNAME/REPOSITORY --public --source=. --remote=origin --push
```

Pull Request erstellen:

```bash
gh pr create --title "Add project guide" --body "Adds documentation and Pages setup."
```

Pull Requests ansehen:

```bash
gh pr list
gh pr status
```

Release erstellen:

```bash
gh release create v1.0.0 --title "v1.0.0" --notes "First complete version"
```

## Dateien entfernen und verschieben

Datei aus Git und lokal entfernen:

```bash
git rm old-file.md
```

Datei aus Git entfernen, lokal behalten:

```bash
git rm --cached .env
```

Datei verschieben:

```bash
git mv old-name.md new-name.md
```

## Arbeitsverzeichnis aufraeumen

Unversionierte Dateien anzeigen, die Git entfernen wuerde:

```bash
git clean -n
```

Unversionierte Dateien wirklich entfernen:

```bash
git clean -f
```

Vorsicht: `git clean -f` loescht Dateien, die noch nicht von Git verfolgt werden. Deshalb zuerst immer `git clean -n` ausfuehren.

## Konflikte loesen

Konflikte entstehen, wenn Git Aenderungen nicht automatisch zusammenfuehren kann.

Typischer Ablauf:

```bash
git status
# Datei oeffnen und Konfliktmarker loesen
git add conflicted-file.md
git commit
```

Konfliktmarker sehen so aus:

```text
<<<<<<< HEAD
deine Version
=======
andere Version
>>>>>>> feature/name
```

Entscheide, welcher Inhalt bleiben soll, entferne die Marker und committe danach.

## Nuetzliche Aliase

```bash
git config --global alias.st status
git config --global alias.co switch
git config --global alias.br branch
git config --global alias.lg "log --oneline --graph --decorate --all"
```

Danach:

```bash
git st
git lg
```

## Sicherheitsregeln

- Niemals `.env`, Tokens, Passwoerter oder private Keys committen.
- Vor jedem Push `git status` und `git diff --staged` ansehen.
- Fuer grosse Dateien Git LFS pruefen.
- Bei fremden Repositories lieber ueber Pull Requests arbeiten.
- Vor riskanten Befehlen einen Backup-Branch erstellen.

Backup-Branch:

```bash
git branch backup-before-cleanup
```

## Mini-Spickzettel

```bash
git status
git add .
git commit -m "Explain the change"
git pull
git push
git switch -c feature/name
git merge feature/name
git log --oneline --graph --decorate --all
```
