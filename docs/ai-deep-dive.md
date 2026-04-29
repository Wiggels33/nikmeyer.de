# AI Deep Dive — Konzept & Feature Backlog

> Status: Brainstorm complete · Branch: `claude/brainstorm-new-section-mZxKQ`
> Letzte Aktualisierung: 2026-04-28

Eine immersive, scroll-getriebene Sektion auf der Homepage, die den User
durch die Welt der KI führt — von Theorie zu Anwendung — und in einer
Conversion (Email-Capture) endet.

---

## 1. Einstieg & Übergang

- **Tile im Grid** mit Headline `IN AI EINTAUCHEN` und Button `jetzt eintauchen`
- Dezenter Sternen-Preview im Hintergrund deutet die Reise an
- Klick → Tile **expandiert physisch** zu `100vh × 100vw`
- Scroll wird kurz gelocked (~5s)
- Auto-Intro: Hinweis `🔊 Sound on for the full dive` fadet ein, sanfte Beschleunigung in die Tiefe
- Ambient-Sound startet leise (nur wenn User aktiviert)

---

## 2. Die Reise — 7 Wegpunkte (englisch, poetisch)

```
W1 — "No magic. Only mathematics, listening for patterns."
W2 — "Language becomes probability."
W3 — "Knowledge becomes geometry — like drifts to like."
W4 — "Alone, clever. Together, unstoppable."

  ── soft visual break, gravity shifts ──

W5 — "Theory drifts away. Work begins."
W6 — "This is where I enter. I take the tasks that drain you —
       and hand them to the machine."
W7 — "Faster. Quieter. Free for what matters."
```

**Text-Verhalten:** Texte fliegen aus der Tiefe heran, **bremsen kurz im Lesefokus** (~1.2s), drift dann sanft weiter. Kompromiss zwischen Immersion und Lesbarkeit.

---

## 3. Persistente UI

| Element | Verhalten |
|---|---|
| **X-Button** oben rechts | Immer sichtbar, Hard-Exit zur Homepage |
| **Tiefen-Strahl** rechts | Dünner Strahl, wächst mit Reisefortschritt |
| **Reverse-Scroll** ab W1 | Animierter Rückflug, Tile schrumpft cinematic zurück ins Grid |

---

## 4. CTA am Ende

- Sterne formen sich zu einem **Email-Feld**: *"Leave your email — let's talk."*
- Sekundär-Button: **"More options"** → smooth scroll zur bestehenden `ContactSection`

---

## 5. Mobile

Vereinfachte Version: statisches Sternenfeld + Texte als Slides (Swipe statt Scroll-Tiefe). Keine 3D-Engine, kein Sound-Hinweis. Schnell und robust.

---

## 6. Tech Stack

| Zweck | Library |
|---|---|
| 3D-Sternenfeld | `react-three-fiber` + `@react-three/drei` |
| Smooth scroll | `lenis` |
| Scroll-getriggerte Animationen | `framer-motion` (`useScroll`, `useTransform`) |
| Mobile-Slides | `framer-motion` + Touch-Gesten |
| Sound | `howler.js` |
| Lazy Loading | Dynamic import beim Klick auf "jetzt eintauchen" |

---

## 7. Platzierung im Grid

Direkt vor `CustomersSection` oder `ContactSection` — die Reise endet ohnehin in der Contact-Section, räumliche Nähe macht Sinn.

---

# Feature Backlog

Ideen, die das Erlebnis weiter verdichten — eingeplant für **Phase 2 / Polish**, nachdem die Grundreise steht.

## B1 — 90°-Immersive Rotation zwischen W4 und W5

**Idee:** Der "soft visual break" zwischen Theorie- und Praxisteil wird zu einem physischen Erlebnis: die gesamte Welt (Kamera + Sternenfeld) **rotiert um 90°** um eine Achse — der User fühlt, wie die Schwerkraft kippt.

**Verhalten:**
- Trigger: Scroll-Position zwischen W4-Exit und W5-Entry
- Rotation scroll-bonded, läuft synchron zur Scroll-Bewegung (kein Auto-Play)
- Achse: empfohlen **Z-Achse** (Roll), so dass User sich seitlich kippend durchs Universum bewegt
- Dauer: ~1.5–2s bei normaler Scroll-Geschwindigkeit
- Texte W1–W4 stehen aufrecht; nach Rotation steht der "neue Horizont" — Texte W5–W7 sind wieder normal lesbar im neuen Bezugssystem

**Audio-Cue:** Tiefes, langes Whoosh / Sub-Bass-Wummern verstärkt den Bruch.

**Symbolik:** Wechsel von "abstrakter Welt der Modelle" zu "konkreter Welt deiner Arbeit" — der Kipp-Moment macht den Themenwechsel körperlich spürbar.

**Risiken:**
- Motion Sickness (besonders bei längerer Rotation) → Speed-Limit + `prefers-reduced-motion`-Fallback (snap statt smooth)
- Lesbarkeit während Rotation → Texte in der Rotationsphase ausblenden, vor und nach klar lesbar

**Umsetzung:** `useScroll` + `useTransform` mappt Scroll-Range auf `rotation.z` der Three.js-Szene.

---

## B2 — Scroll-bonded Mikropartikel mit XYZ-Transformation

**Idee:** Zusätzlich zum großen Sternenfeld ein Layer aus **kleinen Staub- und Lichtpartikeln** (200–500 Stück), deren Position **direkt an die Scroll-Position gekoppelt** ist. Sie floaten nicht autonom — sie bewegen sich nur, wenn der User scrollt. Das verstärkt das Gefühl, die Welt physisch durch den Scroll zu bewegen.

**Verhalten pro Achse:**
- **Z-Achse (Tiefe):** Hauptbewegung — Partikel rauschen auf den User zu, Speed-Lines-Effekt
- **X-Achse:** leichtes Drift links/rechts, je nach Wegpunkt mit unterschiedlicher Amplitude (z.B. ruhig bei W1, turbulenter bei W4)
- **Y-Achse:** sanftes Auf-/Ab-Pulsieren, scroll-frequenz-abhängig

**Wechselwirkung mit B1 (Rotation):**
Während der 90°-Rotation werden die Partikel-Vektoren mit-rotiert — der Drift-Effekt orientiert sich am neuen "Oben". Das macht den Kipp-Moment noch körperlicher.

**Bei Scroll-Stop:** Partikel halten exakt an, kein Nachfedern. Verstärkt das Gefühl von Kontrolle über die Welt.

**Performance:**
- `THREE.InstancedMesh` für GPU-Batching (1 Draw-Call für alle Partikel)
- Partikel-Anzahl auf Mid-Range-Devices auto-skaliert (500 → 200)
- Auf Mobile: komplett deaktiviert (siehe Mobile-Strategie)

**Visuelles Detail:** Partikel könnten je nach Wegpunkt die **Farbe/Form** ändern:
- W1–W2: kühles Weiß-Blau (mathematisch, klar)
- W3: kleine Cluster bilden sich (Geometrie der Embeddings)
- W4: vernetzte Linien zwischen Partikeln (Multi-Agent)
- W5–W7: warme Töne (menschlicher, anwendungsnah)

---

# Implementierungsphasen

**Leitprinzip:** Jede Phase hinterlässt die Sektion in einem **shippable** Zustand. Brechen wir nach Phase N ab, ist alles bis dahin produktiv und gibt User-Feedback. Jeder Meilenstein hat ein **Test-Kriterium** — eindeutig und manuell prüfbar.

---

## Phase 0 — Foundation (Scaffold)

> Ziel: Skelett steht. Tile öffnet eine leere Fullscreen-Sektion. Kein Inhalt, keine Animation.

| # | Meilenstein | Test-Kriterium |
|---|---|---|
| 0.1 | `AIDeepDiveSection` Component im Grid platziert (statische Tile mit Headline + Button) | Tile sichtbar in der Homepage-Sektionsliste, Klick auf Button feuert Handler (Console-Log) |
| 0.2 | Fullscreen-Overlay-Komponente: leerer dunkler `100vh × 100vw` Container mit X-Button | Klick auf Button → Overlay öffnet, Klick auf X → schließt sauber, Body-Scroll wird gelocked/restored |
| 0.3 | Routing/State: Tile-Klick mountet Overlay, X-Button und ESC-Taste unmounten | Round-Trip (Klick → ESC → Klick → X) funktioniert mehrfach ohne Memory-Leak (DevTools React-Profiler) |

**Abnahme Phase 0:** Tile vorhanden, Overlay öffnet/schließt zuverlässig — Sektion ist live, aber leer.

---

## Phase 1 — Statische Story (Lesbarkeitstest)

> Ziel: Inhaltlicher Flow steht ohne 3D. Texte und CTA sind validierbar, bevor Engineering-Aufwand für die Engine geht.

| # | Meilenstein | Test-Kriterium |
|---|---|---|
| 1.1 | 7 Wegpunkte als großformatige Texte auf dunklem Hintergrund, vertikal scrollbar | Alle 7 Texte erscheinen einzeln sichtbar im Viewport beim Scrollen |
| 1.2 | Tiefen-Strahl (rechte Kante) gekoppelt an Scroll-Progress | Strahl beginnt bei 0%, erreicht 100% am Ende der Sektion |
| 1.3 | End-CTA: Email-Input + Validation + Submit-Handler (Mock) + "More options"-Button → smooth scroll zur `ContactSection` | Email mit ungültigem Format wird abgelehnt; gültige Email triggert Erfolgs-Feedback; "More options" scrollt korrekt |
| 1.4 | Reverse-Scroll am Anfang exitet die Sektion (vorerst Hard-Cut, animiert später) | Scroll nach oben am Sektions-Anfang schließt das Overlay |

**Abnahme Phase 1:** Komplette Story ist statisch durchspielbar. Copy & CTA stehen final fest.

---

## Phase 2 — 3D Cosmos (die Reise wird real)

> Ziel: Visuelle Tiefe. Sterne, Kamera, Tile-Expansion. Texte aus Phase 1 bleiben — fliegen nur noch nicht.

| # | Meilenstein | Test-Kriterium |
|---|---|---|
| 2.1 | `react-three-fiber` Scene mountet, statisches Sternenfeld als Hintergrund | Sterne sichtbar, 60fps auf Referenz-Hardware (M2 / mid-range) |
| 2.2 | Kamera fliegt scroll-gekoppelt durch das Sternenfeld (nur Z-Achse) | Scroll = Tiefenbewegung, kein Stutter, kein Jitter |
| 2.3 | Tile-Expansion-Animation: physisches Vergrößern beim Klick | Tile wächst sichtbar von Grid-Position auf Vollbild über ~600ms, ohne Layout-Shift |
| 2.4 | Cinematischer Reverse-Flight beim Exit am Anfang: Tile schrumpft zurück ins Grid | Reverse-Scroll triggert Schrumpfen, nicht Hard-Cut; landet auf korrekter Tile-Position |
| 2.5 | `lenis` smooth scroll integriert | Scroll fühlt sich gedämpft an, kein hartes Snapping |

**Abnahme Phase 2:** Reise wirkt räumlich. Performance gemessen und bestätigt.

---

## Phase 3 — Text-Choreographie (Texte fliegen)

> Ziel: Texte sind Teil der 3D-Welt, nicht statische Overlays.

| # | Meilenstein | Test-Kriterium |
|---|---|---|
| 3.1 | Texte werden im 3D-Raum positioniert, fliegen aus Tiefe heran | Bei Scroll erscheint jeder Text aus der Distanz, kommt näher |
| 3.2 | Hover-Pause im Lesefokus (~1.2s Bremsphase) | Text bremst sichtbar im Fokus-Bereich, drift dann weiter — Stop-Watch-Test bestätigt ~1.2s |
| 3.3 | Sanfter visueller Bruch zwischen W4 und W5 (vorerst nur Fade/Color-Shift, noch keine Rotation) | Übergang sichtbar markiert: Hintergrund wechselt Stimmung |
| 3.4 | Texte werden während des Bruchs ausgeblendet, danach wieder eingeblendet | Bei Scroll durch den Bruch sind keine Texte sichtbar |

**Abnahme Phase 3:** Texte sind immersiv und lesbar. Akzeptiertes A/B mit native Speakers (Lesbarkeit englisch).

---

## Phase 4 — Mobile Fallback

> Ziel: Mobile User bekommen eine native, schnelle Variante. Kein 3D, kein Sound.

| # | Meilenstein | Test-Kriterium |
|---|---|---|
| 4.1 | Mobile-Detection (Breakpoint + Touch-Capability) routet auf Slide-Variante | iPhone Safari öffnet Slides, Desktop Chrome öffnet 3D — verifiziert in beiden Browsern |
| 4.2 | 7 Swipe-bare Slides mit den 7 Wegpunkt-Texten auf statischem Sternen-Hintergrundbild | Swipe links/rechts wechselt Slides, Pagination-Indikator zeigt Position |
| 4.3 | Slide 8 = End-CTA mit Email-Feld + "More options" | Email-Submit funktioniert, Button scrollt zur ContactSection |
| 4.4 | Lighthouse Mobile-Score ≥ 90 (Performance) | Lighthouse-Report im Repo-CI |

**Abnahme Phase 4:** Mobile End-to-End-Flow ist produktiv.

---

## Phase 5 — Sound

> Ziel: Audio-Layer als optionale Verstärkung. Niemals invasiv.

| # | Meilenstein | Test-Kriterium |
|---|---|---|
| 5.1 | "🔊 Sound on for the full dive"-Hinweis erscheint im Auto-Intro | Hinweis sichtbar für ~3s, fadet dann sauber raus |
| 5.2 | `howler.js` Ambient-Loop startet nach User-Opt-In, loopt während der Sektion | Klick aktiviert Sound, Sound spielt durchgehend bis Exit, dann fade-out |
| 5.3 | Sound stoppt bei Tab-Wechsel (`visibilitychange` Event) | Tab-Wechsel pausiert Audio, Rückkehr resumed |

**Abnahme Phase 5:** Sound funktioniert, blockt nie und wird nie ungewollt laut.

---

## Phase 6 — Polish (Backlog B1 + B2)

> Ziel: Die "Wow"-Effekte aus dem Backlog. Alle bisherigen Phasen müssen stabil sein, sonst wackelt diese Phase.

| # | Meilenstein | Test-Kriterium |
|---|---|---|
| 6.1 | **B1** — 90° Z-Rotation zwischen W4 und W5, scroll-bonded | Scroll durch den Bruch rotiert die Welt sichtbar 90°; Rotation läuft synchron, kein Auto-Play |
| 6.2 | Sub-Bass-Whoosh exakt während der Rotation (wenn Sound an) | Audio-Cue overlapped mit Rotations-Phase, klingt nach Rotation aus |
| 6.3 | **B2** — `InstancedMesh` Mikropartikel-Layer (200–500), Position scroll-bonded | Scroll-Stop = Partikel-Stop (visuell verifiziert mit Pause-Test) |
| 6.4 | Partikel bewegen sich auf X-, Y-, Z-Achse mit wegpunkt-abhängiger Amplitude | Bei W1 ruhig, bei W4 turbulent — visueller Vergleich screenshots |
| 6.5 | Partikel rotieren mit B1 mit (Vektoren rotieren, nicht nur Welt) | Rotation kippt Partikel-Drift sichtbar in neuen Bezugsrahmen |
| 6.6 | Partikel-Farb-/Form-Wandel pro Wegpunkt (kalt → cluster → vernetzt → warm) | Screenshot-Vergleich pro Wegpunkt zeigt distinct visuals |
| 6.7 | `prefers-reduced-motion`-Fallback: Rotation = Snap, Partikel statisch | DevTools-Toggle "reduced motion" → kein Rotation-Effekt, keine Partikel-Bewegung |

**Abnahme Phase 6:** Alle Polish-Effekte fire, keine Performance-Drops (60fps target).

---

## Phase 7 — Launch Readiness

> Ziel: Production-tauglich. A11y, Performance, Cross-Browser.

| # | Meilenstein | Test-Kriterium |
|---|---|---|
| 7.1 | Komplettes 3D-Bundle wird erst beim Tile-Klick lazy-geladen | Network-Tab zeigt: 3D-Chunk wird nicht im Initial-Bundle geladen |
| 7.2 | Focus-Trap im Overlay, ESC schließt, Tab-Reihenfolge logisch | Keyboard-only Test: vom Tile rein, durch CTA, mit ESC raus — funktioniert ohne Maus |
| 7.3 | A11y-Audit (axe / Lighthouse Accessibility) ≥ 95 | Report im Repo |
| 7.4 | Cross-Browser: Chrome, Safari, Firefox (Desktop) + iOS Safari, Chrome Android (Mobile) | Visueller QA-Pass auf allen 5 Targets, keine Render-Bugs |
| 7.5 | `prefers-reduced-motion` und `prefers-color-scheme` respektiert | Beide Toggles in DevTools liefern erwartete Variants |

**Abnahme Phase 7:** Produktiv schaltbar.

---

## Phasen-Abhängigkeiten

```
Phase 0 ──► Phase 1 ──► Phase 2 ──► Phase 3 ──► Phase 5 ──► Phase 6 ──► Phase 7
                  └─────► Phase 4 (parallel ab Phase 1)
```

**Phase 4 (Mobile)** kann ab Phase 1 parallel laufen — sie braucht nur die Texte und den CTA, kein 3D.

**Phase 5 (Sound)** kann technisch nach Phase 2 starten, aber Phase 6.2 braucht Phase 5 → Reihenfolge wie oben empfohlen.
