# Map

A map with markers. The places come from GeoJSON files, from the page itself, or from both:

```hugo
{{< map file="maps/places.geojson" >}}
{{< marker lat="52.5219" lon="13.4132" title="Our house" description="Breakfast from 7 a.m." link="/contact/" >}}
{{< /map >}}
```

![Map with markers, an open popup and the list of places](/screenshots/map.webp)

A click on a marker opens a popup with title, description and link. All three are optional. A marker without any of them is only a pin.

Without markers of its own, close the shortcode directly:

```hugo
{{< map file="maps/places.geojson" />}}
```

## Parameters

| `map` | Meaning | Default |
| --- | --- | --- |
| `file` | GeoJSON file next to the page or in `assets/`. Several are separated by commas. | |
| `lat`, `lon` | Centre of the map | all markers are visible |
| `zoom` | 3 continent, 10 region, 15 streets | fits the markers; 13 with `lat` and `lon` |
| `height` | Height in pixels, 150 to 900 | `420` |
| `color`, `icon` | For all markers without their own | main colour, dot |
| `list` | `true` lists the places below the map. A click on a name opens its popup. | `false` |
| `pages` | Address of a section such as `/tour/`: every page below it with [coordinates](#places-from-pages) becomes a marker | |
| `locate` | `true`: button that shows the visitor's position | `false` |
| `scroll` | `true`: the mouse wheel zooms without <kbd>Ctrl</kbd> | `false` |
| `full` | `true`: over the full width of the window. Only directly on the page. | `false` |

| `marker` | Meaning | Default |
| --- | --- | --- |
| `lat`, `lon` | Required, with a point: `52.5163` | |
| `title` | Heading of the popup and name for screen readers | |
| `description` | Text, without formatting | |
| `link` | Page, website, `mailto:` or `tel:` | |
| `button` | Text of the link | More info |
| `color` | Hexadecimal, for example `#c2571a` | |
| `icon` | Name of a file in `assets/icons/`, see [Customizing](/customizing) | |

To find coordinates, right-click a place on [openstreetmap.org](https://www.openstreetmap.org/) and choose "Show address". The first number is `lat`.

A small map in the footer: see [Configuration](/configuration#footer).

## GeoJSON files

Put them into `assets/maps/`. You can draw them on [geojson.io](https://geojson.io/) or export them from other programs.

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": { "type": "Point", "coordinates": [13.3777, 52.5163] },
      "properties": {
        "title": "Brandenburg Gate",
        "description": "City gate from 1791.",
        "link": "https://en.wikipedia.org/wiki/Brandenburg_Gate",
        "color": "#7a3b8f"
      }
    }
  ]
}
```

::: warning Order of the coordinates
GeoJSON puts the longitude first: `[lon, lat]`. In `marker` both have a name, so the order does not matter there.
:::

- The properties are those of `marker`. `name`, `url` and `marker-color` work as well, because many programs write them. Others are ignored.
- `title`, `description`, `link` and `button` can have one version per language: `{ "en": "Gate", "de": "Tor" }`.
- HTML in the texts is turned into plain text.
- Points become markers. Lines (`LineString`, `MultiLineString`) are drawn, for example a hiking trail; their colour is `stroke` or `color`. Areas are left out, with a warning during the build.

The files are read during the build. A mistake stops it with a message that names the file and the entry.

## Places from pages

A page becomes a place with coordinates in its front matter:

```yaml
---
title: The old school
description: Two classes, one stove
geo: { lat: 52.5232, lon: 13.407 }
---
```

`geo` can also have `icon` and `color`. The popup shows title and description and links to the page. Together with a line from a file this is a complete walking tour:

```hugo
{{< map pages="/tour/" file="maps/tour.geojson" locate="true" />}}
```

![Map with a route and three stations](/screenshots/tour.webp)

With [`pager: true`](/pages-and-images#front-matter) the stations link to the previous and next one.

## nearby

A button that lists the closest pages with their distance.

```hugo
{{< nearby pages="/tour/" >}}
```

| Parameter | Meaning | Default |
| --- | --- | --- |
| `pages` | Section whose pages with `geo` are searched | `/`, the whole site |
| `limit` | How many, 1 to 20 | `3` |
| `text` | Label of the button | What is near me? |

The browser asks for permission first. The position is used in the browser only and is not sent anywhere. This needs `https`.

## directions

A button that opens the navigation of the phone, or Google Maps on a computer.

```hugo
{{< directions address="1 Sample Street, Sampletown" >}}
```

| Parameter | Meaning | Default |
| --- | --- | --- |
| `address`, or `lat` and `lon` | Destination | `geo` of the page, otherwise the address in [`params.business`](/search-engines) |
| `text` | Label | Plan route |
| `style` | `outline` or `large` | |

It is a plain link: Google learns something only after a click.

## Tile server

The pictures of the map come from a tile server. The default is OpenStreetMap. Another one is set once for the whole site:

```yaml
params:
  map:
    tiles:
      url: https://tiles.example.org/{z}/{x}/{y}{r}.png
      attribution: "© [OpenStreetMap](https://www.openstreetmap.org/copyright), Example Tiles"
      maxZoom: 18
    privacy: /privacy/
```

| `params.map` | Meaning | Default |
| --- | --- | --- |
| `tiles.url` | Address with `{z}`, `{x}` and `{y}`. Also possible: `{-y}` for TMS, `{s}` for subdomains, `{r}` for `@2x` on sharp screens. Starts with `https://`, or with `/` for tiles in `static/`. | OpenStreetMap |
| `tiles.attribution` | Source in the corner of the map, in Markdown. Required, almost every provider demands it. | OpenStreetMap |
| `tiles.subdomains` | Letters for `{s}`, for example `abc` | |
| `tiles.minZoom`, `tiles.maxZoom` | Zoom levels of the server | `0`, `19` |
| `tiles.size` | Size of a tile in pixels, `256` or `512` | `256` |
| `consent` | `false` loads the map without asking | `true` |
| `privacy` | Link to the privacy policy, shown in the notice | |
| `height` | Default height of all maps | `420` |

- A key belongs into the address: `…{y}.png?key=abc`. Visitors can see it, so restrict it to your domain at the provider.
- The server has to deliver pictures (PNG, JPG or WebP). Vector tiles and complete styles do not work.
- The OpenStreetMap server is run by volunteers and meant for [normal use](https://operations.osmfoundation.org/policies/tiles/), without any guarantee. For websites with many visitors choose a provider or your own server.

## Privacy

Visitors first see a notice with a button. Only a click loads the map, and only then the tile server learns the IP address. The click counts for all maps of the page, until the page is left. Nothing is stored.

Set `consent: false` if the tile server is your own. With an address that starts with `/`, the notice is left out by itself.

## Operation

| | |
| --- | --- |
| Mouse | Drag to move, double click or <kbd>Ctrl</kbd> and wheel to zoom |
| Touch | Two fingers move and zoom, one finger scrolls the page |
| Keyboard | Arrow keys, <kbd>+</kbd> and <kbd>−</kbd>. <kbd>Tab</kbd> goes from marker to marker, <kbd>Esc</kbd> closes the popup. |

Without JavaScript, the list of places is shown instead of the map.
