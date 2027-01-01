# Text and images

## heading

A centred heading with a line on both sides. It is an anchor you can link to.

```hugo
{{< heading text="Our menus" id="menus" >}}
```

| Parameter | Meaning | Default |
| --- | --- | --- |
| `text` | Heading, required | |
| `id` | Anchor, for links such as `/#menus` | made from the text |

## button

```hugo
{{< button text="Get in touch" link="/contact/" icon="mail" >}}
{{< button text="Read more" link="https://example.org" style="outline" >}}
```

| Parameter | Meaning |
| --- | --- |
| `text`, `link` | Required |
| `style` | `outline` or `large` |
| `icon` | Name of an [icon](/customizing#icons) |
| `open` | `tab` for a new tab (default for other websites), `overlay` for a [window on top of the page](/shortcodes/hero#opening-a-booking-system-on-top-of-the-page) |
| `call` | Name of [your own JavaScript function](/shortcodes/hero#with-your-own-javascript) |

## image

```hugo
{{< image src="sunset.jpg" caption="Evening" style="shadow" width="600" >}}
```

![Pictures without style, with frame and with shadow](/screenshots/images.webp)

| Parameter | Meaning | Default |
| --- | --- | --- |
| `src` | File, required | |
| `alt` | Alternative text | caption |
| `caption` | Text below the picture | |
| `style` | `frame`, `shadow`, `round` | |
| `width` | Maximum width in pixels | `1200` |
| `height` | Height in pixels, instead of `width` | |
| `align` | `left` or `right`: the text flows around the picture. On a phone the picture is above the text. | |
| `link` | Opens this address instead of the large view | |

A click opens the [lightbox](/galleries/lightbox). All single pictures of a page can be browsed there together.

## tiles

Square tiles without gaps, with pictures and short texts.

```hugo
{{< tiles columns="4" >}}
{{< tile image="alps.jpg" caption="Mountains" >}}
{{< tile text="Out and about" >}}
{{< /tiles >}}
```

![Two pictures and two texts as tiles](/screenshots/tiles.webp)

`tiles` has `columns` (default `4`), below 800 pixels there are two. A `tile` has either `image` with an optional `caption`, or `text`, which uses the decorative font `fonts.script`.
