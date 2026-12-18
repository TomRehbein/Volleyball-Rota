# Volleyball Rota

Animierte Laufwege für Volleyball-Spielsysteme (6-0, 4-2, 5-1, 6-2). Spieler:innen wählen ihr System und sehen Szene für Szene, wo sie bei Aufschlag und Annahme stehen und wohin sie laufen. Jede Szene hat eine eigene URL, z. B. `/5-1-libero/s-auf-3-receive`, und lässt sich direkt teilen.

Bedienung:

- **Feedback** öffnet ein kleines Formular. Die Nachricht landet mit System, Szene und Link als öffentliches GitHub-Issue im Repo. Ein GitHub-Konto ist nicht nötig.

- Varianten: Systeme mit mehreren Spielweisen zeigen Chips für **Annahme** (z. B. W-Form, 4er, 3er) und **Abwehr** (lange / kurze 6). Die Auswahl steht in der URL (`?annahme=4er&abwehr=kurze-6`, nur Abweichungen vom Standard).
- Tastatur: `←` / `→` vorherige / nächste Szene, `Leertaste` Play/Pause, `,` / `.` 100 ms zurück / vor.
- Touch: Wischen auf dem Feld wechselt die Szene.
- Über dem Feld steht, was gerade passiert (z. B. „Annahme“, „S auf 6 - Aufschlag · Zuspiel“). Striche auf der Zeitleiste markieren die Ballkontakte.
- Ansicht (Chips unter der Steuerleiste, pro Gerät gespeichert):
  - **Laufwege**: Jeder Weg erscheint kurz bevor er gelaufen wird (blass) und verschwindet hinter dem Spieler, sobald er gelaufen ist. Linienart = Zweck: durchgezogen = Laufweg, dick = Anlauf, gestrichelt = Sicherung, gepunktet = Rückweg.
  - **Zonen**: Raster der Positionen 1–6.
  - **Verantwortungsbereiche** zeigen in Abwehrszenen, wer welche Fläche hinter dem Block verteidigt. Beim Einschalten hält die Animation am gegnerischen Angriff an. Die Flächen sind bis zum Abwehrkontakt sichtbar. Die Grenzen dienen als Orientierung und berücksichtigen die Angriffsseite sowie die kurze oder lange 6. Bei langer 6 deckt die 6 die gesamte Grundlinie einschließlich beider Ecken ab. Bei kurzer 6 teilen sich die 5 und die 1 die Grundlinie.
  - **Überlappung**: Rund um jeden Aufschlag Linien zwischen den Nachbarn, die in Reihenfolge stehen müssen (grün = ok, rot = Überlappung). Gilt nur für die annehmende Mannschaft.
  - **Lernmodus**: Hält an jedem Ballkontakt an, davor Zeitlupe. „Abspielen“ läuft bis zum nächsten Kontakt.
- Spieler: Buchstabe = Rolle, kleine Zahl = Position (in der vollen Rotation live), gestrichelter Innenring = Hinterfeld. Auf der Bank (Wechselzone links) blass.
- Rolle hervorheben: Rolle in der Legende antippen. Andere Spieler werden abgeblendet, ihre Laufwege bleiben als dünne Andeutung. Die Auswahl steht in der URL (`?rolle=OH`) und lässt sich teilen.
- Farben: Okabe-Ito (farbenblind-tauglich), Hell-/Dunkel-Modus folgt dem System.
- Offline: Die App ist eine PWA („Zum Home-Bildschirm“) und funktioniert nach dem ersten Aufruf ohne Netz.

## Entwicklung

```sh
npm install
npm run dev     # Dev-Server auf http://localhost:5173
npm test        # Vitest
npm run build   # Typecheck + Produktions-Build nach dist/
```

### Feedback-API

`api/` ist eine Azure Function (Managed Functions der Static Web App). `POST /api/feedback` legt aus dem Formular ein Issue an. Sie braucht die App-Einstellung `FEEDBACK_GITHUB_TOKEN`: ein Fine-grained Token, das nur für dieses Repo gilt und nur "Issues: Read and write" hat. Eintragen im Azure-Portal unter Static Web App → Einstellungen → Umgebungsvariablen, für jede Static Web App (main und dev). Ohne Token antwortet die API mit 503.

Unter `npm run dev` gibt es die API nicht. Das Formular zeigt dann einen Fehler.


Stack: React 19, Vite, TypeScript (strict), react-router, Vitest, vite-plugin-pwa. Deployment als Azure Static Web App (SPA-Fallback in `public/staticwebapp.config.json`).

App-Icons werden aus `public/icon.svg` erzeugt (überschreibt `public/favicon.ico` – ggf. danach per `git checkout` zurückholen):

```sh
npx @vite-pwa/assets-generator --preset minimal-2023 public/icon.svg
```

## Projektstruktur

```
src/
├── model/        Typen (Scene, Move, Contact …), Rollen, Phasen/Aktionen, Regeln (Überlappung, Zonen)
├── systems/      Spielsysteme als Daten (defineScene), SPOT/BEAT, volle Rotation, Registry (index.ts)
├── engine/       Pfade (Spline), Tempo/Easing, positionAt, Ballflug, useTimeline (Play/Seek/Lernmodus)
├── components/   Court (Feld, Laufwege, Tokens, Ball, Overlays), PlaybackControls, SceneCaption, ViewToggles, …
├── pages/        SystemPage: Layout, Tastatur/Swipe, Rollen-Fokus, URL → System/Szene
└── app/          Router, Root-Layout, URL-Helfer
```

## Neue Szene / neues System hinzufügen

1. Neues System: Datei in `src/systems/` anlegen (`GameSystem` mit `id`, `name`, `description`, `scenes`) und in `src/systems/index.ts` zu `FAMILIES` hinzufügen.
   - Mit Varianten: `withVariants({ …, variants: { annahme: [...], abwehr: [...] }, build })` (`src/systems/variants.ts`, Beispiel `6-0.ts`). `build` bekommt die gewählte Option je Achse und liefert die Szenen; die erste Option ist der Standard. Jede Kombination wird vorab erzeugt und getestet.
2. Neue Szene: `defineScene({ … })` in `scenes` ergänzen. `id` ist URL-sicher (`s-auf-2-serve`), `group` bündelt Szenen im Navigator (z. B. `"S auf 2"`), `phase` ist `serve`, `receive` oder `defense`.
3. „Volle Rotation“: Mit `withFullRotation({ … })` (`src/systems/fullRotation.ts`) wird sie automatisch aus den Aufschlag-/Annahme-Szenen erzeugt (Reihenfolge der Gruppen = Rotationsreihenfolge). Beim Rotieren gehen alle erst in ihre Zone und rücken dann gemeinsam eine Zone im Uhrzeigersinn weiter; Libero-Wechsel laufen über die Bank in der Wechselzone.
4. `npm test` prüft u. a.:
   - eindeutige IDs, sechs Spieler auf Position 1–6
   - kein Move überlappt den nächsten, niemand läuft schneller als ein Sprint (6,5 m/s)
   - keine Zusammenstöße in gespielten Szenen
   - Passer, Zuspieler und Abwehrspieler stehen beim Ballkontakt
   - Rotationsordnung der annehmenden Mannschaft beim gegnerischen Aufschlag

### Aufschlag-Szenen (neue Rotationsregel)

Die aufschlagende Mannschaft ist beim Aufschlag nicht an die Rotationsordnung gebunden. In `serve`-Szenen stehen die Spieler:innen daher direkt auf ihren Zielpositionen; nur die Aufschläger:in (Position 1) läuft nach dem Aufschlag ins Feld. Die annehmende Mannschaft (`receive`) steht weiterhin in Rotationsordnung.

### Koordinaten

Prozent der eigenen Feldhälfte (100 Einheiten = 9 m), gesehen von hinter der eigenen Grundlinie:

- `x`: 0 = linke Seitenlinie, 100 = rechte Seitenlinie
- `y`: 0 = Netz, 100 = eigene Grundlinie
- `y < 0` = gegnerische Seite, `y > 100` = hinter der Grundlinie (z. B. Aufschlag)

Wiederkehrende Punkte stehen als `SPOT` in `src/systems/spots.ts` (z. B. `SPOT.setterTarget`, `SPOT.attackLeft`, `SPOT.coverLeftInside`), die Zeitpunkte eines Ballwechsels als `BEAT` (`serve`, `pass`, `set`, `attack`, `land`) bzw. `DEFENSE_BEAT`.

### Bewegungen (`moves`)

```ts
{ to: SPOT.attackLeft, arrive: BEAT.attack, pace: "run", kind: "approach" }
{ to: SPOT.setterTarget, via: [{ x: 100, y: 50 }], at: 800, pace: "sprint" }
```

- Jeder Spieler hat eine `start`-Position und Moves in zeitlicher Reihenfolge; ein Move startet am Ziel des vorherigen.
- Timing: entweder `at` (Start) oder `arrive` (Ankunft). Die Dauer ergibt sich aus Weglänge und `pace` (`walk` 1,5 · `jog` 3 · `run` 4,5 · `sprint` 6 m/s Spitze, Standard `run`); `duration` nur als Ausnahme.
- `via`: Wegpunkte, durch die eine glatte Kurve läuft (Catmull-Rom). Mehrere Etappen einer Aktion also als ein Move mit `via` schreiben – dann gibt es kein Stop-and-go.
- `ease`: `smooth` (Standard: beschleunigen, laufen, bremsen), `in` (endet in voller Fahrt, z. B. Absprung), `out`, `linear`.
- `kind`: `move` (Standard), `approach` (Anlauf), `cover` (Sicherung), `return` (Rückweg) – bestimmt die Linienart.

### Ball (`ball`)

Der Ball wird als Folge von Kontakten beschrieben und fliegt geradlinig mit Höhenbogen von Kontakt zu Kontakt:

```ts
ball: [
  { action: "serve", at: BEAT.serve, point: SPOT.opponentServe },
  { action: "pass", at: BEAT.pass, by: 6 },
  { action: "set", at: BEAT.set, by: 1 },
  { action: "attack", at: BEAT.attack, by: 4 },
  { action: "land", at: BEAT.land, point: LANDING.attack },
]
```

- `by`: Position des Spielers, der den Ball spielt – der Ball ist dann genau bei ihm. `point`: fester Punkt (Gegner, Boden).
- Aktionen: `serve`, `pass`, `set`, `attack`, `dig`, `block`, `land`. Der letzte Kontakt ist `land`.

### Farben und Labels

Farben, Kürzel und Namen der Rollen (`S`, `OH`, `MB`, `OPP`, `L`) kommen zentral aus `src/model/roles.ts`, die Namen der Ballaktionen aus `src/model/actions.ts`. Die Szenendaten enthalten nur Rolle und Aktion.
