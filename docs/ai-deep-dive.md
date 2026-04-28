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
