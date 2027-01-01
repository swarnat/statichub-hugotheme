# AGENTS.md

Anweisungen für alle, die an diesem Repository arbeiten, ob Mensch oder KI-Agent.

## Worum es geht

Hugo-Theme für Firmenseiten, die sonst mit WordPress und einem Theme-Baukasten liefen. Mehrere Kundenseiten binden es als
Git-Submodul ein. Das Repository ist öffentlich: **keine Kundennamen, Kundentexte, Kundenbilder oder Zugangsdaten.**
Demo-Bilder sind generiert.

## Aufbau

| Ort | Inhalt |
| --- | --- |
| `hugo.yaml` | Alle Standardwerte. Eine Site überschreibt nur, was abweicht. |
| `layouts/shortcodes/` | Bausteine für Redakteure, jeweils mit `@editor`-Beschreibung |
| `layouts/partials/` | Header, Menü, Footer, Bilder, Galerie (`gallery.html` und `gallery/`) |
| `assets/css/` | `base`, `header`, `components` lädt jede Seite als eine Datei. Alle anderen gehören zu je einem Baustein und werden nur auf Seiten geladen, die ihn verwenden. |
| `assets/js/` | `main.js` lädt jede Seite. Die Module der Bausteine starten sich selbst und laden nur bei Bedarf. |
| `layouts/partials/use.html`, `assets.html` | Bausteine melden mit `use.html` ihre Stile an, `assets.html` gibt sie am Ende im Kopf aus und sucht zusätzlich nach Klassen im Inhalt |
| `assets/edges/`, `assets/ornaments/`, `assets/icons/` | SVG-Kanten, Schmuckformen und Icons |
| `data/` (in der Site) | Angaben, die Laien pflegen, als JSON: `opening-hours.json`, `reviews.json`, `events.json`, `team.json`, `notices.json`, `prices.json`. Texte über `translate.html`, Daten über `datetime.html` lesen. Nicht in `hugo.yaml`, jede falsche Angabe mit Datei und Stelle melden. |
| `exampleSite/` | Demo und Quelle aller Screenshots |
| `pages/` | Dokumentation (VitePress, Englisch) |
| `skills/hugo-theme-statichub/` | Skill für KI-Agenten, die Sites mit dem Theme bauen (Englisch) |
| `scripts/migrate-shortcodes.py` | Stellt alte Inhalte auf die englischen Namen um |

## Regeln

- **Keine Abhängigkeiten im Theme.** Kein npm, kein Framework, keine Bibliothek, keine externen Server. Ausnahmen sind der Kachelserver der Karte und YouTube, beide erst nach Klick. npm gibt es nur in `pages/`.
- **Hugo extended ab 0.144**, altes Layout-Verzeichnis (`_default`, `partials`, `shortcodes`).
- **Sprache:** Shortcodes, Parameter, Werte, CSS-Klassen und die Dokumentation sind Englisch. Kommentare, Fehlermeldungen
  und `@editor`-Beschriftungen sind Deutsch. Sichtbare Texte stehen in `i18n/de.yaml` **und** `i18n/en.yaml`.
- **Erst CSS, dann Hugo, dann JavaScript.** Was sich beim Bauen berechnen lässt, gehört ins Template. Inhalte müssen ohne
  JavaScript lesbar bleiben, und nachgeladenes Verhalten darf das Layout nicht verschieben.
- **Barrierefreiheit:** Alles ist mit der Tastatur bedienbar und zeigt den Fokus. Links ohne Text brauchen ein `aria-label`.
  `prefers-reduced-motion` wird beachtet.
- **Falsche Angaben melden**, nicht verschlucken: `errorf` bei ungültigen Werten, `warnf` bei fehlenden Bildern, jeweils mit `.Position`.
- **Umbenennungen brechen Kundenseiten.** Namen von Shortcodes, Parametern, Klassen und `params` nur mit Grund ändern, dann
  `pages/migration.md` und das Migrationsskript anpassen.
- Kommentare erklären das Warum, nicht das Was.

## Stolperfallen

- Bausteine in Bausteinen geben fertiges HTML an Markdown. Ohne `markup.goldmark.renderer.unsafe: true` in der **Site** fehlen sie.
- Ein Shortcode, der `.Inner` verwendet, verlangt überall ein schließendes Tag. `gallery` verwendet es deshalb nicht.
- `return` in Partials: genau ein Ausdruck, bei Pipelines in Klammern.
- Attribute, die im Template zusammengesetzt werden, brauchen `safeHTMLAttr`, `style`-Werte `safeCSS`. Sonst steht `ZgotmplZ`
  im HTML oder Links zeigen auf `/%22/…`.
- `default` ersetzt auch `0` und `false`. Bei Zahlen zuerst mit `isset` prüfen.
- Schlüssel aus `site.Params` sind immer kleingeschrieben (`heightSmall` → `.heightsmall`), Parameter von Shortcodes nicht.
- `.content>*` gibt jedem Block seine Breite. Ein eigenes `width` auf dem äußersten Element hebt das auf.
- Verschachtelte Bausteine, die Markdown und HTML mischen, laufen über `form/inner.html`: Einrückung und Leerzeilen zerlegen sonst das HTML.
- Feldnamen verdecken Eigenschaften des Formulars (`name="action"`). In `form.js` nur `getAttribute` und Selektoren verwenden.
- Container-Queries wirken nur auf Nachkommen des Containers. `cqw` auf dem Container selbst meint den nächsthöheren.
- Interne Adressen immer durch `url.html` (im Menü `menu/url.html`) schicken, sonst springen Links in die Standardsprache.
- Was mit der Zeit abläuft (Termine, Hinweise), darf den Bau nie stoppen: Er läuft auch ohne Änderung an der Seite. `data-from` und `data-until` blendet `until.html` im Browser nach.
- `time.AsTime` immer mit `site.Params.timezone`, der Server rechnet in UTC. Zahlen für `AddDate` mit `int` umwandeln.
- `site.Home.AllTranslations` liefert alle Sprachen, `.AllTranslations` nur die, in denen es die Seite gibt.
- Bindet eine Seite `.Content` einer anderen ein, landen deren `use.html`-Meldungen dort. Deshalb steht jeder Baustein auch in `$marks` in `assets.html`.
- Ein neues Icon ändert Rezensionen und andere Stellen, die ein Icon mit dem Namen einer Quelle suchen (`newspaper`).
- Zufällige Anordnungen brauchen einen festen Startwert (`gallery/random.html`, `random.js`), sonst ändert sich die Seite bei jedem Build.

## Neuer oder geänderter Shortcode

1. Datei in `layouts/shortcodes/` mit `@editor`-Beschreibung oben. Alle Parameter mit `label` aufführen.
2. Eigene CSS- oder JS-Datei? Mit `use.html` anmelden und in `assets.html` in `$parts`, `$marks` und bei JavaScript in `$scripts` eintragen.
3. Beispiel in `exampleSite/content/`.
4. Eintrag in `pages/`: Beispiel, Tabelle aller Parameter mit Standardwert, Screenshot.
5. Screenshot in `pages/scripts/screenshots.mjs` ergänzen und neu erzeugen.
6. Tabelle und Tag-Listen in `skills/hugo-theme-statichub/SKILL.md` ergänzen.

Für ein neues Galerie-Layout zusätzlich: Liste in `layouts/partials/gallery.html`, Auswahl in `gallery.html` (Shortcode),
Bildgröße in `gallery/item.html`, Abschnitt in `assets/css/gallery.css`.

## Prüfen

```bash
cd exampleSite && hugo --panicOnWarning --renderToMemory   # Theme und Demo
cd pages && npm ci && npm run build                        # Doku, prüft auch interne Links
cd pages && npm run screenshots                            # nach sichtbaren Änderungen
```

Der Theme-Ordner muss dafür `hugo-statichub` heißen. Liegt der hugo-editor daneben, zusätzlich darin
`npm run -s bausteine -- ../hugo-statichub --streng`.

Ein erfolgreicher Build sagt nichts über das Aussehen. Sichtbare Änderungen im Browser ansehen, bei etwa 390, 800 und
1400 px: kein waagerechtes Scrollen, keine Fehler in der Konsole, Links **anklicken**, Galerien auch mit 1, 2 und 3 Bildern.

## Git

- `main` ist der Stand, den Kundenseiten übernehmen. Dort muss alles bauen.
- Änderungen an `pages/` auf `main` veröffentlichen die Doku auf GitHub Pages.
- Änderungen am Theme oder an `exampleSite` auf `main` veröffentlichen die Demo auf https://hugo-demo.stefanwarnat.de (`demo.yml`).
- Commit-Texte auf Deutsch, eine Änderung pro Commit. Nur committen und pushen, wenn es beauftragt ist.
- Nicht einchecken: `exampleSite/public/`, `resources/`, `node_modules/`, `jsconfig.json`.
