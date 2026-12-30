# Migrating to English names

The first version of the theme had German shortcodes. They were replaced, there are no aliases. A build with an old name stops with `template for shortcode "…" not found`.

Sites pin the theme as a submodule, so nothing changes until you update it.

## Shortcodes

| Old | New | Parameters |
| --- | --- | --- |
| `slider` | `slider` | `hoehe` → `height`, `effekt` → `effect`, `sekunden` → `seconds` |
| `slide` | `slide` | `bild` → `image`, `titel` → `title`, `stil` → `align` |
| `ebene` | `layer` | `groesse` → `size`, `von` → `from`, `dauer` → `duration`, `schrift` → `font`, `farbe` → `color` |
| `kante` | `edge` | `form` → `shape`, `groesse` → `size`, `spiegeln` → `flip`, `farbe` → `color` |
| `spalten` | `columns` | `aufteilung` → `ratio`, `mittig` → `middle` |
| `spalte` | `column` | `zentriert` → `center` |
| `galerie` | `gallery` | `bilder` → `images`, `hoehe` → `height`, `stil` → `layout` |
| `bild` | `image` | `titel` → `caption`, `stil` → `style`, `breite` → `width` |
| `kacheln` | `tiles` | `spalten` → `columns` |
| `kachel` | `tile` | `bild` → `image`, `titel` → `caption` |
| `karten` | `cards` | |
| `karte` | `card` | `titel` → `title`, `untertitel` → `subtitle`, `bild` → `image`, `farbe` → `color` |
| `tabs`, `tab` | `tabs`, `tab` | `titel` → `title` |
| `formular` | `form` | `datenschutz` → `privacy` |
| `feld` | `field` | `typ` → `type`, `optionen` → `options`, `pflicht` → `required`, `breit` → `wide` |
| `titel` | `heading` | |
| `button` | `button` | `stil` → `style` |

`galerie` had rows as its default, `gallery` has a grid. To keep the look of the old rows, use `layout="justified" gap="4" lastRow="fill"` and 80 % of the old height. The script below does this for you.

## Values

| Parameter | Old | New |
| --- | --- | --- |
| `slider height` | `voll`, `mittel`, `klein` | `full`, `medium`, `small` |
| `slider effect` | `blende`, `schieben` | `fade`, `slide` |
| `slide align` | `mitte`, `links` | `center`, `left` |
| `layer from` | `links`, `rechts`, `oben`, `unten`, `sanft`, `wenden`, `eindrehen`, `drehen`, `blende`, `keine` | `left`, `right`, `top`, `bottom`, `rise`, `flip`, `tumble`, `spin`, `fade`, `none` |
| `layer font` | `titel`, `schmuck` | `heading`, `script` |
| `edge shape` | `welle`, `schraege`, `bogen`, `berge` | `wave`, `slant`, `arc`, `mountains` |
| `edge size` | `klein`, `mittel`, `gross` | `small`, `medium`, `large` |
| `image style` | `rahmen`, `schatten`, `rund` | `frame`, `shadow`, `round` |
| `gallery layout` | `reihen`, `raster` | `justified`, `grid` |
| `button style` | `kontur`, `gross` | `outline`, `large` |

## Convert a site

The theme contains a script that applies both tables to all Markdown files:

```bash
python3 themes/hugo-statichub/scripts/migrate-shortcodes.py content
git diff
```

It does not touch these places, change them by hand:

- `assets/kanten/` is now `assets/edges/`. A file that replaces a theme shape needs the new name as well, for example `wave.svg`.
- `banner.edge` and `footer.edge` in `hugo.yaml` use the new shape names.
- CSS classes in `custom.css`, for example `.btn--kontur` → `.btn--outline`.
- Forms send the hidden subject as `_form` instead of `_formular`, and the consent as `privacy=yes` instead of `datenschutz=ja`.

## Opening hours

`hours` in `footer.columns` used to contain the list of days. The times now live in [`data/opening-hours.json`](/opening-hours), and `hours` is only `daily` or `grouped`. The script does not convert them.
