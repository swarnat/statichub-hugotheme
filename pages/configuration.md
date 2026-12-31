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
      - { family: Playfair Display, file: fonts/playfair.woff2, weight: 400 900 }
```

The files are in `assets/fonts/` of your site and are served from your own domain. `preload` makes sense for the font of the body text only. A face can also have a `style`, for example `italic`.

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

## Languages

Labels such as "Close" or "Next" exist in German and English. Hugo picks them by `defaultContentLanguage`. For another language, copy `i18n/en.yaml` to `i18n/<code>.yaml` in your site and translate it.

A website in more than one language: see [Several languages](/languages).
