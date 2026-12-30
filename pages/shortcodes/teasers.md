# Teasers and offers

## teasers

Pictures with a small line, a heading and a link. Headings and links are aligned with each other, even if the texts have different lengths.

```hugo
{{< teasers >}}
{{< teaser image="pool.jpg" subtitle="Need to cool down?" title="Relax in our pool" link="/wellness/" >}}
{{< teaser image="mine.jpg" subtitle="Discover the area" title="Mining and legends" link="/region/" >}}
{{< teaser image="garden.jpg" subtitle="Good company" title="A cold drink in the beer garden" link="/restaurant/" >}}
{{< /teasers >}}
```

![Three teasers side by side](/screenshots/teasers.webp)

| `teasers` | Meaning | Default |
| --- | --- | --- |
| `columns` | `2`, `3` or `4` side by side, fewer on small screens | `3` |
| `ratio` | Shape of all pictures: `3:2`, `4:3`, `16:9`, `1:1` | `3:2` |
| `center` | `true` centres the text | `false` |

| `teaser` | Meaning | Default |
| --- | --- | --- |
| `image`, `title` | Required | |
| `subtitle` | Small line above the heading | |
| `text` | Text below the heading | |
| `link` | The whole teaser is clickable. Without it, no link is shown. | |
| `button` | Text of the link | More info |
| `alt` | Describes the picture for screen readers, if it shows more than the heading says | |

## offers

Large pictures to browse, for offers, packages or rooms.

```hugo
{{< offers full="true" >}}
{{< offer image="lake.jpg" title="Week at the lake" link="/lake/" images="coast.jpg, forest.jpg, balloons.jpg" >}}
{{< offer image="forest.jpg" title="Forest retreat" text="Three nights with breakfast" badge="from 189 €" link="/forest/" images="forest-*" >}}
{{< /offers >}}
```

![Offers over the full width of the window](/screenshots/offers.webp)

| `offers` | Meaning | Default |
| --- | --- | --- |
| `full` | `true`: over the full width of the window. Only directly on the page. | `false` |
| `height` | Height in pixels, 200 to 900. Lower on a phone. | `500` |

| `offer` | Meaning | Default |
| --- | --- | --- |
| `image`, `title` | Required | |
| `link` | A click anywhere on the picture opens it | |
| `button` | Text on the button | More info |
| `text` | Short text below the title | |
| `badge` | Label at the top right, for example a price | |
| `images` | Small round pictures, as file names or patterns separated by commas. A click opens them in the [lightbox](/galleries/lightbox). Three are shown, a number tells how many more there are. | |
| `alt` | Describes the large picture for screen readers | |

Browse with the arrows, the dots, the arrow keys or by swiping. There are only as many dots as there are positions, because several offers are visible at the same time. The carousel does not move by itself.
