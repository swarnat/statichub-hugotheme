# StaticHub-Theme für Hugo

Konfigurierbares Theme mit den Funktionen, für die sonst Wordpress herhalten muss: Header-Varianten, Mega-Menü,
Hero-Slider, zwölf Galerie-Layouts mit Lightbox, Formulare mit Schritten, Footer-Spalten. Kein npm, kein jQuery, keine externen Server.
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

## Dokumentation

Alle Einstellungen, Shortcodes und die zwölf Galerie-Layouts mit Screenshots:
**https://swarnat.github.io/statichub-hugotheme/** (Englisch, Quelltext in [pages/](pages/))

Sites mit den alten deutschen Shortcode-Namen: [Umstellung](pages/migration.md).

Regeln für die Arbeit am Theme stehen in [AGENTS.md](AGENTS.md).
