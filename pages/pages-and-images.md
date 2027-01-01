# Pages and images

## Front matter

| Field | Meaning |
| --- | --- |
| `title` | Page title, also used in the browser tab |
| `headline` | Different heading in the title area |
| `subtitle` | Line below the heading |
| `description` | For search engines and for the cards on overview pages |
| `banner` | Picture behind the title. `false` shows a plain heading instead of the title area. `none` shows neither, for pages that begin with a [hero](/shortcodes/hero). |
| `header` | Overrides the [header](/header-and-menu) on this page |
| `pager` | `true`: buttons to the previous and next page of the section that also has `pager: true`, in the order of `weight` |
| `geo` | Coordinates, `{ lat: 52.5232, lon: 13.407 }`, for [maps](/shortcodes/map#places-from-pages), `nearby` and `directions` |
| `styles` | Extra [stylesheets](/customizing#only-what-a-page-needs) for handwritten HTML |
| `noindex` | `true` keeps the page out of search engines |
| `resources` | Titles and options of [pictures](#titles-and-options) |

The start page (`content/_index.md`) has no title area, so that a slider can begin at the very top. A section (`_index.md`) lists its subpages as cards below its content.

## Where pictures are looked up

Every shortcode that takes a picture searches in this order:

1. next to the page, for example `content/rooms/double.jpg` for `content/rooms/index.md`
2. in `assets/`, for example `images/house.jpg` for `assets/images/house.jpg`

A missing picture stops the build and names the page.

Always store the original. If the build warns about `Exif metadata` of old photos, add `imaging: { exif: { disableLatLong: true, disableDate: true } }` to `hugo.yaml`. The theme creates WebP files in several sizes, turns phone photos upright and limits the large view to 1920 pixels. SVG and GIF files stay as they are.

## Titles and options

Galleries read titles and options from the front matter of the page:

```yaml
---
title: Rooms
resources:
  - { src: double.jpg, title: Double room, params: { caption: With a view of the forest } }
  - { src: "single-*", title: Single room }
  - { src: house.jpg, title: The house, params: { alt: The house seen from the street, emphasis: 3, focus: "50% 20%" } }
---
```

`src` can be a pattern. If several entries match a file, the first one wins, so put exact names above patterns.

| Field | Meaning |
| --- | --- |
| `title` | Title, shown in captions and in the lightbox |
| `params.caption` | Text below the title. The lightbox shows it instead of the title. |
| `params.alt` | Alternative text for screen readers. Default: caption or title. |
| `params.focus` | Part that stays visible when the picture is cropped, as `left% top%`. Default: `50% 50%`. |
| `params.emphasis` | `1`, `2` or `3`: size in the layouts mosaic, bubbles and shattered |

Pictures in `assets/` cannot have front matter. Use pictures next to the page if you need titles.
