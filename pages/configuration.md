# Configuration

All settings live below `params` in the `hugo.yaml` of your site. Set only what should differ from the default.

## Colours

| `params.colors` | Default | Used for |
| --- | --- | --- |
| `primary` | `#00923f` | Header bar, buttons, links, accents |
| `onPrimary` | `#ffffff` | Text on `primary` |
| `text` | `#55565c` | Body text |
| `heading` | `#2b2b2e` | Headings |
| `background` | `#ffffff` | Page |
| `surface` | `#f3f4f3` | Cards, tabs, title area |
| `topbar` | `#2d1600` | Contact strip above the header |
| `footer`, `footerText` | `#1a1c20`, `#b4b5ba` | Footer |

### Dark mode

Other colours for visitors whose device is set to dark. Without this setting the site always looks the same.

```yaml
params:
  darkColors:
    background: "#15171c"
    surface: "#22252d"
    text: "#c9ccd4"
    heading: "#ffffff"
    primary: "#7db4e6"
    onPrimary: "#10202e"
```

The names are those of `colors`. Check logos and pictures with a transparent background: dark ones disappear.

## Fonts

```yaml
params:
  fonts:
    body: Roboto, sans-serif
    heading: '"Playfair Display", serif'
    script: Whisper, cursive      # decorative font of tiles and cards
    size: 16px
    faces:
      - { family: Roboto, file: fonts/roboto.woff2, weight: 100 900, preload: true }
      - { family: Playfair Display, file: fonts/playfair.woff2, weight: 400 900, preload: true }
```

The files are in `assets/fonts/` of your site and are served from your own domain. A face can also have a `style`, for example `italic`.

Set `preload: true` for every font that is visible early, also for headings and `script`. Leave it out for rarely used faces such as italics: each preloaded file is fetched on every page.

### Keeping text from jumping

Until a font has arrived, the browser shows a system font, often with a very different width. To keep the text from jumping, define a fallback with matching metrics in `assets/css/custom.css` and name it second in the list, for example `script: "Whisper, 'Whisper Fallback', cursive"`:

```css
@font-face{
  font-family:"Whisper Fallback";
  src:local("Times New Roman Italic"),local("TimesNewRomanPS-ItalicMT");
  size-adjust:78%;
  ascent-override:112.8%;
  descent-override:51.3%;
  line-gap-override:0%;
}
```

`size-adjust` is the text width of the web font divided by that of the system font. The two overrides are the ascent and descent of the web font divided by `size-adjust`. Use a separate `@font-face` for bold. Devices without the system font, such as most Android phones, skip the fallback; there only `preload` helps.

Keep font files small: a Latin subset without hinting is often enough (`pyftsubset` with `--no-hinting`).

## Layout

| Setting | Default | Meaning |
| --- | --- | --- |
| `layout.container` | `1200px` | Maximum width of the content |
| `layout.radius` | `3px` | Corners of buttons, tabs and fields |
| `banner.height` | `300px` | Height of a title area with a picture |
| `banner.overlay` | `0.35` | Darkening of that picture, 0 to 1 |
| `banner.breadcrumbs` | `true` | Path below the page title |
| `banner.edge` | – | [Edge](/shortcodes/edge) below the title area |
| `backToTop` | `true` | Button that scrolls to the top |
| `favicon` | – | File in `assets/` |
| `timeZone` | `Europe/Berlin` | Time zone of [events](/shortcodes/events) and [notices](/notices) |
| `business` | – | Your business for [search engines](/search-engines) |
| `video.privacy` | – | Privacy policy, linked in the note on [YouTube videos](/shortcodes/video) |
| `description` | – | Description for search engines on pages without their own |

The header has [its own page](/header-and-menu).

## Footer

`footer.columns` is a list. A column can combine `title`, `image`, `text` (Markdown), `map`, `hours`, `menu` and `width`.

```yaml
params:
  footer:
    edge: mountains
    copyright: Sample House        # the year is added
    columns:
      - { title: Sample House, image: images/logo.svg, text: "1 Sample Street\\\n12345 Sampletown", width: 2 }
      - title: Opening hours
        hours: grouped               # times are in data/opening-hours.json
      - { title: Pages, menu: footer }
menus:
  footer:
    - { name: Imprint, pageRef: /imprint }
```

![Footer with three columns and a mountain edge](/screenshots/footer.webp)

`hours` shows the [opening hours](/opening-hours). `grouped` combines equal days ("Monday – Friday"), `daily` gives every day its own line.

`map` shows a small [map](/shortcodes/map) below the text, on every page:

```yaml
      - title: Sample House
        text: "1 Sample Street\\\n12345 Sampletown"
        map:
          zoom: 14
          markers:
            - { lat: 52.5219, lon: 13.4132, title: Our house, link: /contact/ }
```

It has the parameters of the shortcode except `full`, and is `180` pixels high unless you set `height`. The values of a marker are those of [`marker`](/shortcodes/map#parameters).

## Galleries

Defaults for every [gallery](/galleries/) of the site:

```yaml
params:
  gallery: { layout: grid, gap: 8, radius: 0, captions: none }
```

## Floating button

A button at the right edge of the screen, for example for enquiries. It is hidden on the page it links to.

```yaml
params:
  floatingButton: { text: Enquire, url: /contact/, icon: mail }
```

## Forms

| `params.forms` | Default | Meaning |
| --- | --- | --- |
| `action` | – | Address that receives [forms](/shortcodes/forms#where-the-data-goes) |
| `design` | `classic` | Default [design](/shortcodes/forms#designs) of all forms |

## Maps

`params.map` sets the tile server, the privacy notice and the height of all [maps](/shortcodes/map#tile-server).

## Offline

`params.offline` makes pages readable without a network, see [Reading offline](/offline).

## Languages

Labels such as "Close" or "Next" exist in German and English. Hugo picks them by `defaultContentLanguage`. For another language, copy `i18n/en.yaml` to `i18n/<code>.yaml` in your site and translate it.

A website in more than one language: see [Several languages](/languages).
