# Mathe-Adventskalender – Reihen

Interaktive React-Übungsplattform für Mathematikstudierende zu **geometrischen Reihen (Bereich A, 15 Punkte)** sowie zu den sechs zentralen **Konvergenz- und Divergenzkriterien (Bereich B, 35 Punkte)** — vollständig vorbereitet als **SCORM-1.2-Paket** für **Moodle** (insgesamt exakt **50 Punkte**).

---

## 1. Voraussetzungen & Installation

Benötigt wird **Node.js** (empfohlen ab Version 18).

```bash
npm install
```

---

## 2. Lokale Entwicklung (ohne Moodle)

```bash
npm run dev
```

Die Anwendung startet lokal unter `http://localhost:3000`. Außerhalb von Moodle greift automatisch ein **LocalStorage-Fallback**, sodass alle neun Aufgaben, Teilpunkte, Drag-and-Drop-Sortierungen und die Ergebnisübersicht lokal getestet werden können.

---

## 3. Build & automatische SCORM-1.2-Paketierung

```bash
npm run build
```

Dieser Befehl führt automatisch alle drei Schritte hintereinander aus:

1. **Vite-Build** mit relativen Asset-Pfaden (`base: './'`) in den Ordner `dist/`
2. **Automatische Generierung** von `dist/imsmanifest.xml` (`scripts/generate-imsmanifest.mjs`) mit allen tatsächlich erzeugten gehashten Dateien aus `dist/assets/`
3. **Automatische ZIP-Erstellung** (`scripts/package-scorm.mjs`) für Moodle

Die fertige `dist/`-Struktur enthält genau diese drei Haupteinträge:

```text
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── weitere benötigte Assets
└── imsmanifest.xml
```

Falls das ZIP-Archiv nach einem bereits ausgeführten Build separat neu erzeugt werden soll:

```bash
npm run package:scorm
```

### Speicherort der fertigen Moodle-ZIP-Datei

```text
release/mathe-reihen-advent-scorm12.zip
```

Im Hauptverzeichnis dieser ZIP-Datei liegen direkt `imsmanifest.xml`, `index.html` und `assets/` (ohne zusätzlichen `dist/`-Unterordner).

---

## 4. Hochladen in Moodle (SCORM 1.2)

1. Im gewünschten Moodle-Kurs den **Bearbeitungsmodus** aktivieren.
2. Auf **Aktivität oder Material anlegen** klicken und **Lernpaket (SCORM)** wählen.
3. Einen Titel vergeben (z. B. *Mathe-Adventskalender – Reihen*).
4. Im Abschnitt **Paket** die Datei `release/mathe-reihen-advent-scorm12.zip` hochladen.
5. **Verfügbarkeit (optional):** Falls eine harte Abgabesperre gewünscht ist, das Abgabedatum **13.12.2026** in den Moodle-Aktivitätseinstellungen eintragen (in der App selbst wird das Datum informativ angezeigt; alle neun Türchen sind ab dem ersten Aufruf frei zugänglich).

---

## 5. Empfohlene Moodle-Bewertungseinstellungen (max. 50 Punkte)

Die App überträgt die erreichte Punktzahl per SCORM 1.2 über:

- `cmi.core.score.min = 0`
- `cmi.core.score.max = 50`
- `cmi.core.score.raw = 0..50`
- `cmi.core.lesson_status = incomplete` (solange noch nicht alle 9 Aufgaben abgegeben wurden) bzw. `completed` (sobald alle 9 Aufgaben endgültig abgegeben wurden)

Empfohlene Einstellungen in Moodle:

- **Bewertungsmethode:** `Höchstbewertung` (oder `Lernobjekte` nicht verwenden, sondern Punktebewertung wählen)
- **Maximale Bewertung:** `50`
- **Versuchsverwaltung:** Anzahl der Versuche nach Bedarf festlegen (z. B. `1 Versuch` für eine bewertete Übung; ein neuer Moodle-Versuch wird automatisch sauber vom vorherigen Versuch getrennt).
- **Aktivitätsabschluss:** Status `Abgeschlossen` (`completed`) voraussetzen.

---

## 6. Aufgaben- und Punkteübersicht

| Aufgabe | Bereich | Thema / Kriterium | Punkte |
|---|---|---|---:|
| A1 | Bereich A | Geometrische Reihe – Startglied, Quotient & Konvergenz | 5 |
| A2 | Bereich A | Geometrische Reihe – Grenzfälle & Divergenz | 5 |
| A3 | Bereich A | Geometrische Reihe – Unendliche Summe (`20/3`) | 5 |
| B1 | Bereich B | Notwendige Bedingung (Nullfolgenkriterium) | 5 |
| B2 | Bereich B | Majorantenkriterium | 6 |
| B3 | Bereich B | Minorantenkriterium | 6 |
| B4 | Bereich B | Quotientenkriterium | 6 |
| B5 | Bereich B | Wurzelkriterium | 6 |
| B6 | Bereich B | Leibniz-Kriterium & absolute Konvergenz | 6 |
| **Gesamt** | | | **50** |
