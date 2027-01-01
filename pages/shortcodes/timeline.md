# Timeline and steps

```hugo
{{< timeline >}}
{{< milestone date="1890" title="The first guests" >}}An inn with **four beds** opens.{{< /milestone >}}
{{< milestone date="May 1931" title="The big hall" image="hall.jpg" caption="A postcard" >}}The village celebrates.{{< /milestone >}}
{{< /timeline >}}
```

![Timeline with years on the left](/screenshots/timeline.webp)

`timeline` has one parameter, `layout`:

| `layout` | |
| --- | --- |
| `line` | Years on the left of the line. Default. |
| `alternate` | Alternating left and right, below one another on a phone |
| `steps` | Numbered steps side by side, for example how an order works |

![Four numbered steps](/screenshots/steps.webp)

| `milestone` | Meaning |
| --- | --- |
| `date` | Any text, `1890` or `May 1931`. Required except in `steps`, where the theme counts. |
| `title` | Heading |
| `image`, `caption` | Picture with a caption |

The content is Markdown and may contain other shortcodes, such as [`image`](/shortcodes/content#image) or [`gallery`](/galleries/).

For dates in the future, use [events](/shortcodes/events).
