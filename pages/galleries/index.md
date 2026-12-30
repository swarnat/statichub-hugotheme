# Using galleries

```hugo
{{< gallery images="room-*" layout="masonry" columns="3" >}}
```

![Justified gallery](/screenshots/gallery-justified.webp)

A click on a picture opens the [lightbox](/galleries/lightbox). [The twelve layouts](/galleries/layouts) are shown on their own page.

## Choosing pictures

`images` contains file names or patterns, separated by commas:

| Example | Result |
| --- | --- |
| `*.jpg` | All JPG files next to the page (default) |
| `img/*.jpg` | All JPG files in the folder `img` next to the page |
| `room-*` | Files beginning with `room-` |
| `house.jpg, garden.jpg, room-*` | Exactly in this order, every picture once |
| `galleries/summer/*` | If the page has no match: files in `assets/galleries/summer/` |

Within a pattern, pictures are sorted by file name. A pattern without a match produces a warning. An unknown parameter or value stops the build with a message.

## Common parameters

| Parameter | Meaning | Default |
| --- | --- | --- |
| `layout` | One of the [layouts](/galleries/layouts) | `grid` |
| `columns` | For grid, masonry, honeycomb, jigsaw and scattered, see below | `3`, honeycomb and jigsaw `4` |
| `full` | `true`: over the full width of the browser window, see below | `false` |
| `gap` | Space in pixels, 0 to 64 | `8`, jigsaw `0` |
| `radius` | Corner radius in pixels | `0` |
| `captions` | See below | `none` |
| `variation` | A whole number. Another number gives another arrangement in jigsaw, scattered, mosaic, bubbles, shattered and magazine. | `0` |

The defaults of `layout`, `gap`, `radius` and `captions` can be changed for the whole site with [`params.gallery`](/configuration#galleries).

### Columns

`columns="4"` means four columns on a wide screen, at most three on a tablet and at most two on a phone. Set all three yourself with `columns="1,3,5"`.

The decisive width is that of the gallery, not of the screen: up to 600 pixels, up to 900 pixels, and above. A gallery inside a column therefore adapts on its own.

### Full width

```hugo
{{< gallery images="*.jpg" layout="justified" full="true" height="300" gap="4" lastRow="fill" >}}
```

![Gallery over the full width of the window](/screenshots/gallery-full.webp)

`full="true"` works with every layout. The gallery has to be placed directly on the page. Inside columns, tabs or another shortcode the build stops with a message.

- With `justified`, `lastRow="fill"` lets the last row reach the right edge too.
- `mosaic`, `bubbles` and `shattered` become flatter, so that they fit on the screen. Set `ratio` to choose the shape yourself.
- `gap="0"` puts the pictures edge to edge.

### Captions

Titles and texts come from the [front matter](/pages-and-images#titles-and-options) of the page.

| `captions` | Result |
| --- | --- |
| `none` | Only in the lightbox |
| `below` | Below the picture, in grid, justified, carousel and focus. The other layouts use `fade`. |
| `slide-up`, `slide-down` | Slides in from the bottom or top |
| `cover` | Covers the whole picture |
| `fade` | Fades in |

The last four appear on hover and on keyboard focus. Touch screens show them all the time.

![Caption of the second picture on hover](/screenshots/gallery-grid-square.webp)

## Options per picture

```yaml
resources:
  - { src: aurora.jpg, title: Aurora, params: { caption: Northern lights in March, emphasis: 3 } }
  - { src: sailing.jpg, title: Sailing, params: { focus: "72% 60%" } }
```

- `focus` keeps a part of the picture visible when a layout crops it.
- `emphasis` (`1`, `2`, `3`) makes a picture larger in mosaic, bubbles and shattered.

## Without JavaScript

Nine of the twelve layouts are complete without JavaScript. The carousel and the focus gallery can still be scrolled, only their buttons are missing. Mosaic, bubbles and shattered fall back to a simple grid of exactly the same size, so the page does not jump while they are being arranged.

These three calculate the arrangement in the browser. That takes a few milliseconds up to about 50 pictures. For more pictures, use another layout.
