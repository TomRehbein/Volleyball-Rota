# Volleyball Rota

Animierte Laufwege für Volleyball-Spielsysteme (4-2, 5-1, …). Spieler:innen wählen ihr System und sehen Szene für Szene, wo sie bei Aufschlag und Annahme stehen und wohin sie laufen. Jede Szene hat eine eigene URL, z. B. `/5-1-libero/s-auf-3-receive`, und lässt sich direkt teilen.

Tastatur: `←` / `→` vorherige / nächste Szene, `Leertaste` Play/Pause.

## Entwicklung

```sh
npm install
npm run dev     # Dev-Server auf http://localhost:5173
npm test        # Vitest
npm run build   # Typecheck + Produktions-Build nach dist/
```

Stack: React 19, Vite, TypeScript (strict), react-router, Vitest. Deployment als Azure Static Web App (SPA-Fallback in `public/staticwebapp.config.json`).

## Projektstruktur

```
src/
├── model/        Typen (Scene, Track, Move …), Rollen-Farben/-Labels, Phasen-Labels
├── systems/      Spielsysteme als Daten, eine Datei pro System + Registry (index.ts)
├── engine/       positionAt (Position zum Zeitpunkt t), useTimeline (Play/Pause/Seek)
├── components/   Court (SVG-Feld), PlaybackControls, SceneNavigator, ScenePager, …
├── pages/        SystemPage: Layout, Tastatursteuerung, URL → System/Szene
└── app/          Router, Root-Layout, URL-Helfer
```

## Neue Szene / neues System hinzufügen

1. Neues System: Datei in `src/systems/` anlegen (`GameSystem` mit `id`, `name`, `description`, `scenes`) und in `src/systems/index.ts` zu `SYSTEMS` hinzufügen.
2. Neue Szene: Objekt in `scenes` ergänzen. `id` ist URL-sicher (`s-auf-2-serve`), `group` bündelt Szenen im Navigator (z. B. `"S auf 2"`), `phase` ist `serve`, `receive` oder `rotation`.
3. `npm test` prüft u. a. eindeutige IDs, sechs Spieler auf Position 1–6 und gültige Timings.

### Koordinaten

Prozent der eigenen Feldhälfte, gesehen von hinter der eigenen Grundlinie:

- `x`: 0 = linke Seitenlinie, 100 = rechte Seitenlinie
- `y`: 0 = Netz, 100 = eigene Grundlinie
- `y < 0` = gegnerische Seite, `y > 100` = hinter der Grundlinie (z. B. Aufschlag)

### Bewegungen (`moves`)

- Jeder Track hat eine `start`-Position und eine Liste von Moves `{ to, at, duration, via? }` (Zeiten in ms ab Szenenbeginn).
- Ein Move startet dort, wo der Token zum Zeitpunkt `at` gerade ist – nicht zwingend am Ziel des vorherigen Moves.
- Startet ein Move, während ein früherer noch läuft, unterbricht er ihn.
- `via` ist ein Kontrollpunkt für eine Kurve (quadratische Bézierkurve); ohne `via` läuft der Token gerade mit Ease-in-out.
- Der Ball ist ein optionaler Track `ball` mit denselben Regeln.

### Farben und Labels

Farben, Kürzel und Namen der Rollen (`S`, `OH`, `MB`, `OPP`, `L`) kommen zentral aus `src/model/roles.ts`. Die Szenendaten enthalten nur die Rolle.
