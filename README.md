# StaticHub-Theme für Hugo

Konfigurierbares Theme mit den Funktionen, für die sonst Wordpress herhalten muss: Header-Varianten, Mega-Menü,
Hero-Slider, Galerien mit Lightbox, Footer-Spalten. Kein npm, kein jQuery, keine externen Server.
Benötigt Hugo **extended** ab 0.144.

## Ausprobieren

```bash
cd exampleSite && hugo server
```

`exampleSite` ist eine neutrale Demo mit generierten Bildern. Der Theme-Ordner muss dafür `hugo-statichub` heißen.
Der erste Build rechnet alle Bilder um und dauert länger, danach greift `resources/`.

## Neue Site

Theme als Submodul einbinden, dann ist jede Site auf einen festen Stand gepinnt:

```bash
git submodule add https://github.com/swarnat/statichub-hugotheme.git themes/hugo-statichub
git submodule update --remote themes/hugo-statichub   # später: Theme aktualisieren
```

`theme: hugo-statichub` setzen und in `hugo.yaml` nur überschreiben, was anders sein soll. Alle Standardwerte stehen in
[hugo.yaml](hugo.yaml). Pflicht in der Site-Konfiguration, weil Hugo es nicht aus Themes übernimmt:

```yaml
markup: { goldmark: { renderer: { unsafe: true } } }   # sonst fehlen Bausteine innerhalb von Bausteinen
```

### Header

| Einstellung (`params.header`) | Werte |
| --- | --- |
| `layout` | `inline` (Logo links), `split` (Logo mittig zwischen zwei Menühälften), `center` (Logo oben) |
| `splitAfter` | bei `split`: Anzahl der Menüpunkte links, Standard ist die Hälfte |
| `mode` | `solid` oder `transparent` (liegt über dem Slider, wird beim Scrollen farbig) |
| `sticky`, `shrink` | mitlaufen, dabei schrumpfen |
| `hover` | `underline`, `fill`, `none` |
| `mobile.breakpoint`, `mobile.side` | `768`/`1024`/`1280`, `right`/`left` |
| `topbar.left`, `topbar.right` | Einträge mit `icon`, `text`, `url`, `label` |

Jede Seite kann das im Front Matter überschreiben: `header: { mode: transparent }`.

### Menü

Ein normales Hugo-Menü, beliebig tief über `parent`. Desktop und Handy entstehen aus `menus.main`; wer mobil andere
Punkte will, legt zusätzlich `menus.mobile` an.

```yaml
menus:
  main:
    - { identifier: tour, name: Tourismus, pageRef: /tourismus, weight: 50, params: { mega: true, columns: 3 } }
    - { parent: tour, name: Miniwelt, url: /tourismus/#miniwelt, params: { icon: star, description: Kleine Welt } }
    - { name: Buchen, pageRef: /anfragen, weight: 60, params: { button: true } }
```

`params` je Eintrag: `mega`, `columns`, `icon`, `badge`, `description` (nur in Untermenüs), `button`.
Zu einer Stelle scrollen statt eine Seite öffnen: `url: /#speisekarten`. Die Sprungmarke liefert `titel` (`id` oder Text).
Für interne Seiten `pageRef` statt `url` verwenden, sonst wird der aktive Punkt nicht markiert.

### Footer

`params.footer.columns` ist eine Liste. Jede Spalte kann `title`, `image`, `text` (Markdown), `hours`, `menu` und `width`
enthalten.

### Farben, Schriften, eigenes CSS

`params.colors`, `params.fonts`, `params.layout`. Schriften liegen als woff2 in `assets/` und werden unter `fonts.faces`
eingetragen. Eigenes CSS: `assets/css/custom.css` in der Site, wird automatisch angehängt. Weitere Icons: SVG nach
`assets/icons/`.

### Seitenkopf

Front Matter `banner: bild.jpg`, `banner: false`, `headline`, `subtitle`.

## Slider mit Ebenen

Ein Slide hat entweder `titel`, `text` und Knöpfe, oder frei platzierte Ebenen:

```go-html-template
{{< slider hoehe="voll" >}}
{{< slide bild="haus.jpg" >}}
{{< ebene text="Waldgasthof" x="31" y="11" groesse="6.7" von="links" start="0.2" dauer="1.5" >}}
{{< ebene text="Zur Karte" link="/#karte" x="14" y="87" von="unten" start="1" >}}
{{< /slide >}}
{{< /slider >}}
{{< kante form="welle" >}}
```

- `x`, `y`: Mitte der Ebene in Prozent einer Bühne im Format 2:1. `groesse`: Schriftgröße in Prozent der Bühnenbreite.
  Die Anordnung bleibt dadurch auf jedem Bildschirm gleich. Unter 700 px stehen die Ebenen in ihrer Reihenfolge untereinander.
- `von`: `links`, `rechts`, `oben`, `unten`, `sanft`, `zoom`, `wenden`, `eindrehen`, `drehen`, `blende`, `keine`
- `start`, `dauer` in Sekunden. Mit `link` wird die Ebene ein Knopf. `schrift`: `titel`, `text`, `schmuck`.
- Eigene Animation in `assets/css/custom.css`, danach `von="meine"`:
  `[data-anim=meine]{--from:translateY(-40px) rotate(20deg)}`

Wer im Betriebssystem Bewegung reduziert hat, sieht sofort den Endzustand.

## Kanten

`{{< kante form="welle" >}}` steht direkt unter einem randlosen Block und deckt dessen unteren Rand ab, egal ob Slider oder
etwas anderes. Formen: `welle`, `schraege`, `bogen`, `berge`. Eigene Form: SVG als `assets/kanten/<name>.svg` in die Site
legen und `form="<name>"` angeben. Die Datei braucht nur eine `viewBox`; Farben im SVG weglassen, gefüllt wird mit `farbe`
oder dem Seitenhintergrund. Weitere Parameter: `groesse` (`klein`, `mittel`, `gross`), `spiegeln`.

Für alle Seiten auf einmal: `params.banner.edge` (unter dem Seitenkopf) und `params.footer.edge` (über dem Footer).

## Bausteine

`slider`/`slide`/`ebene`, `kante`, `spalten`/`spalte`, `galerie`, `bild`, `kacheln`/`kachel`, `karten`/`karte`, `tabs`/`tab`,
`formular`/`feld`, `titel`, `button`. Felder und Hinweise stehen als `@editor`-Beschreibung oben in jeder Datei unter
`layouts/shortcodes/`; der hugo-editor bietet sie damit ohne weitere Einrichtung an.

Bildtitel für Galerien kommen aus `resources` im Front Matter der Seite, zum Beispiel `resources: [{ src: "zimmer-*", title: Zimmer }]`.

## Formulare

Eine statische Site kann keine Mails senden. `params.forms.action` braucht eine Adresse, die den POST annimmt. Solange sie
fehlt, ist der Knopf gesperrt und ein Hinweis sichtbar. Das unsichtbare Feld `_website` ist eine Spamfalle: Der Empfänger
muss Einsendungen verwerfen, in denen es ausgefüllt ist. `_formular` enthält den Betreff.
