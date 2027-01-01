# Text blocks

Small blocks for the things most company websites need. Icons are names of files in `assets/icons/`, see [Customizing](/customizing#icons).

## features

Icons with a title and a short text.

```hugo
{{< features columns="4" >}}
{{< feature icon="wifi" title="Free Wi-Fi" text="In the whole house" >}}
{{< feature icon="square-parking" title="Parking" text="Right outside the door" link="/directions/" >}}
{{< /features >}}
```

![Features in three layouts](/screenshots/features.webp)

| `features` | Meaning | Default |
| --- | --- | --- |
| `columns` | 2 to 6 side by side, fewer on small screens | `3` |
| `layout` | `plain`: icon above the text, `boxes`: with a background, `inline`: icon on the left | `plain` |

| `feature` | Meaning |
| --- | --- |
| `icon`, `title` | Required |
| `text` | Short text |
| `link` | Makes the whole block clickable |

## faq

Questions whose answers open with a click. They work without JavaScript.

```hugo
{{< faq single="true" open="true" >}}
{{< question title="When can I check in?" >}}
From 3 p.m. Please **call us** if you arrive earlier.
{{< /question >}}
{{< /faq >}}
```

![Questions, the first one is open](/screenshots/faq.webp)

| Shortcode | Parameter | Meaning | Default |
| --- | --- | --- | --- |
| `faq` | `single` | `true`: opening one question closes the others | `false` |
| | `open` | `true`: the first question is open | `false` |
| `question` | `title` | The question, required | |
| | `open` | `true`: this question is open | `false` |

Each question has an address: `/page/#when-can-i-check-in` opens it.

## stats

Large numbers with a label.

```hugo
{{< stats full="true" >}}
{{< stat value="120" label="Beds" icon="bed-double" >}}
{{< stat value="98 %" label="Would come back" >}}
{{< /stats >}}
```

![Four numbers on a coloured band](/screenshots/stats.webp)

`stats` has `full`: `true` gives a coloured band over the full width of the window, only directly on the page. A `stat` needs `value` and `label`; `icon` is optional.

## callout

A box that stands out. The text is Markdown.

```hugo
{{< callout type="warning" title="Road works" >}}Please use the northern entrance.{{< /callout >}}
```

![Callouts of all four types](/screenshots/callouts.webp)

| Parameter | Meaning | Default |
| --- | --- | --- |
| `type` | `info`, `tip`, `success` or `warning` | `info` |
| `title` | Heading | |
| `icon` | Another icon | depends on the type |

A message for the whole site, with start and end, is a [notice](/notices).

## cta

A band with one sentence and one or two buttons. It has no closing tag.

```hugo
{{< cta title="Hungry already?" text="We keep the best table for you." button="Reserve a table" link="/contact/" >}}
```

![Two calls to action, one with a picture](/screenshots/cta.webp)

| Parameter | Meaning | Default |
| --- | --- | --- |
| `title` | Required | |
| `text` | Short text | |
| `button`, `link` | Required | |
| `button2`, `link2` | Second button | |
| `icon` | Icon in the first button | |
| `open`, `call` | As in [`button`](/shortcodes/content#button) | |
| `color` | Background, dark enough for white text | main colour |
| `image` | Background picture, darkened | |
| `center` | `true`: centred | `false` |
| `full` | `true`: over the full width of the window. Only directly on the page. | `false` |

## compare

Two pictures on top of each other. A handle shows more of one or the other, with mouse, finger or arrow keys. Without JavaScript, both pictures are side by side.

```hugo
{{< compare before="1931.jpg" after="today.jpg" labelBefore="1931" labelAfter="Today" >}}
```

![An old and a new picture with a handle in the middle](/screenshots/compare.webp)

| Parameter | Meaning | Default |
| --- | --- | --- |
| `before`, `after` | Pictures, required | |
| `labelBefore`, `labelAfter` | Labels in the corners | Before, After |
| `caption` | Text below | |
| `ratio` | `3:2`, `4:3`, `16:9`, `1:1`, `2:3`. Both pictures are cropped to it. | `3:2` |
| `start` | Position of the handle in percent, 0 to 100 | `50` |
| `width` | Maximum width in pixels | full width |

## logos

Partners, awards or certificates in a row.

```hugo
{{< logos height="56" gray="true" >}}
{{< logo image="images/logos/hikers.svg" name="Hiking club" link="https://example.org/" >}}
{{< /logos >}}
```

![Four grey logos in a row](/screenshots/logos.webp)

`logos` has `height` in pixels, 30 to 200 (default `64`), and `gray`: `true` shows the logos in grey until the mouse is over them. A `logo` needs `image` and `name`; `link` is optional.

## downloads

Files with type and size. It has no closing tag.

```hugo
{{< downloads files="menu.pdf, forms/*" titles="Our menu" >}}
```

![Two files with type and size](/screenshots/downloads.webp)

| Parameter | Meaning |
| --- | --- |
| `files` | Names or patterns, separated by commas, next to the page or in `assets/`. Required. |
| `titles` | Labels in the same order, separated by <code>&#124;</code>. Default: the title from [`resources`](/pages-and-images#titles-and-options), otherwise the file name. |
