# Edge

A shaped transition. Place it directly below a full-width block such as a slider. It covers the lower border of that block.

```hugo
{{< slider height="full" >}} … {{< /slider >}}
{{< edge shape="wave" >}}
```

![Slider ending in a wave](/screenshots/home.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `shape` | `wave`, `slant`, `arc`, `mountains` or your own | `wave` |
| `size` | `small`, `medium`, `large` | `medium` |
| `flip` | `"true"` mirrors the shape | off |
| `color` | Colour of what follows | page background |

## On every page

`params.banner.edge` sets an edge below all title areas, `params.footer.edge` one above the footer.

## Your own shape

Save an SVG file as `assets/edges/zigzag.svg` in your site and use `shape="zigzag"`. The file needs a `viewBox` and shapes without colours. Draw the area that should cover the block, that is the lower part:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 10">
  <path d="M0 10 10 0 20 10 30 0 40 10 50 0 60 10 70 0 80 10 90 0 100 10z"/>
</svg>
```

The shape is stretched to the full width. A file named like one of the theme's shapes replaces it.
