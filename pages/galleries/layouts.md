# The twelve layouts

All screenshots show the same 14 pictures of the demo site. Parameters that every gallery has are described in [Using galleries](/galleries/#common-parameters).

| Layout | Crops | Good for |
| --- | --- | --- |
| [grid](#grid) | only with `ratio` | Order and comparison |
| [justified](#justified) | no | Mixed landscape and portrait pictures |
| [masonry](#masonry) | no | Many portrait pictures |
| [carousel](#carousel) | no | Little vertical space |
| [focus](#focus) | no | Few pictures, shown large |
| [honeycomb](#honeycomb) | yes | Decorative overview |
| [jigsaw](#jigsaw) | yes | Playful overview |
| [scattered](#scattered) | yes | Snapshots |
| [mosaic](#mosaic) | a little | A closed area with highlights |
| [bubbles](#bubbles) | yes | Portraits, decorative overview |
| [shattered](#shattered) | yes | Eye-catcher |
| [magazine](#magazine) | a little | Stories with many pictures |

## grid

Regular columns. Pictures keep their proportions unless you set `ratio`.

```hugo
{{< gallery layout="grid" columns="4" captions="below" images="alps.jpg, aurora.jpg, lake.jpg, coast.jpg" >}}
{{< gallery layout="grid" columns="5" ratio="1:1" captions="slide-up" >}}
```

![Grid with captions below](/screenshots/gallery-grid.webp)

![Grid with square pictures](/screenshots/gallery-grid-square.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `columns` | 1 to 12 | `3` |
| `ratio` | `1:1`, `4:3`, `3:2`, `16:9`, `2:3` | natural |

## justified

Rows of equal height that fill the full width. Nothing is cropped.

```hugo
{{< gallery layout="justified" height="230" captions="slide-up" >}}
```

![Justified rows](/screenshots/gallery-justified.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `height` | Approximate row height in pixels. Rows are lower on small screens. | `220` |
| `lastRow` | `natural`, or `fill` to stretch the last row to the full width | `natural` |

## masonry

Columns with pictures in their natural height. Each picture goes into the column that is shortest at that point, so the order stays recognisable.

```hugo
{{< gallery layout="masonry" columns="4" captions="fade" >}}
```

![Masonry](/screenshots/gallery-masonry.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `columns` | 1 to 12 | `3` |

## carousel

A strip that scrolls sideways, by swiping, with the buttons or with the arrow keys.

```hugo
{{< gallery layout="carousel" height="380" captions="slide-up" >}}
```

![Carousel](/screenshots/gallery-carousel.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `height` | Height in pixels, 70 % of it on small screens | `320` |
| `snap` | `start` or `center`: where a picture stops | `start` |
| `buttons` | `"false"` hides the arrows | `true` |

## focus

One picture on a stage with thumbnails. The stage never crops.

```hugo
{{< gallery layout="focus" ratio="16:9" >}}
{{< gallery layout="focus" ratio="3:2" thumbs="side" thumbSize="90" >}}
```

![Focus with thumbnails below](/screenshots/gallery-focus.webp)

![Focus with thumbnails on the side](/screenshots/gallery-focus-side.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `ratio` | Proportions of the stage, values as for grid | `3:2` |
| `thumbs` | `bottom`, or `side` in wide galleries | `bottom` |
| `thumbSize` | 40 to 200 pixels | `80` |
| `buttons` | `"false"` hides the arrows | `true` |

## honeycomb

Hexagons or diamonds that interlock.

```hugo
{{< gallery layout="honeycomb" columns="5" captions="fade" >}}
{{< gallery layout="honeycomb" columns="5" shape="diamond" >}}
```

![Honeycomb, the seventh picture is hovered](/screenshots/gallery-honeycomb.webp)

![Diamonds](/screenshots/gallery-diamond.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `columns` | Cells per row | `4` |
| `shape` | `hexagon`, `diamond` | `hexagon` |

## jigsaw

Puzzle pieces. Every tab fits into its neighbour.

```hugo
{{< gallery layout="jigsaw" columns="5" captions="fade" >}}
```

![Jigsaw, the eighth piece is lifted](/screenshots/gallery-jigsaw.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `columns` | Pieces per row | `4` |
| `ratio` | Shape of a piece, values as for grid | `1:1` |
| `tab` | Size of the tabs in percent, 8 to 30 | `18` |
| `gap` | Space between the pieces | `0` |

## scattered

Prints on a table, slightly tilted and overlapping. A print straightens and comes to the front on hover.

```hugo
{{< gallery layout="scattered" columns="4" tilt="5" overlap="12" >}}
```

![Scattered prints](/screenshots/gallery-scattered.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `columns` | Prints per row | `3` |
| `ratio` | Shape of a print, values as for grid | `3:2` |
| `tilt` | Strongest tilt in degrees, 0 to 12 | `5` |
| `overlap` | Overlap in percent, 0 to 20 | `12` |
| `border` | White border in pixels, 0 to 40 | `10` |

`gap` has no effect here. Tilt and border are smaller on phones.

## mosaic

Rectangles that fill one area completely. The planner looks for the arrangement that crops the least.

```hugo
{{< gallery layout="mosaic" captions="slide-up" >}}
```

![Mosaic, the aurora has emphasis 3](/screenshots/gallery-mosaic.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `ratio` | Proportions of the whole area, values as for grid | 16:10 |

Use [`emphasis`](/galleries/#options-per-picture) to make pictures larger. Narrow galleries use a taller area, and below 480 pixels two columns of squares. The same applies to bubbles and shattered.

## bubbles

Circles, packed as tightly as possible.

```hugo
{{< gallery layout="bubbles" float="true" captions="fade" >}}
```

![Bubbles](/screenshots/gallery-bubbles.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `ratio` | Proportions of the whole area | 16:10 |
| `float` | `"true"` lets the bubbles float gently, unless visitors prefer reduced motion | off |

## shattered

Shards of glass. All shards have the same area, or more with `emphasis`.

```hugo
{{< gallery layout="shattered" gap="8" >}}
```

![Shattered](/screenshots/gallery-shattered.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `ratio` | Proportions of the whole area | 16:10 |
| `gap` | Width of the cracks | `8` |

Try a few values for `variation` until the shards suit your pictures.

## magazine

Rows like in a photo book. The theme picks the row patterns that fit the proportions of the pictures and avoids repeating them. The order stays the same.

```hugo
{{< gallery layout="magazine" captions="slide-up" >}}
```

![Magazine](/screenshots/gallery-magazine.webp)

| Parameter | Values | Default |
| --- | --- | --- |
| `height` | Height of a simple row at a width of 1200 pixels | `320` |
| `rhythm` | `balanced`, `calm` prefers even rows, `bold` prefers one large picture per row | `balanced` |
