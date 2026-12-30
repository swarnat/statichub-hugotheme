# Structure

## columns

```hugo
{{< columns ratio="2:1" middle="true" >}}
{{< column >}}
### Two thirds
Regular **Markdown**.
{{< /column >}}
{{< column center="true" >}}
{{< image src="sunset.jpg" style="round" width="260" >}}
{{< /column >}}
{{< /columns >}}
```

![Two columns with text, buttons and a round picture](/screenshots/columns.webp)

| `columns` | Meaning | Default |
| --- | --- | --- |
| `ratio` | Widths, for example `1:1`, `2:1`, `1:2`, `1:1:1`, `1:1:1:1` | `1:1` |
| `middle` | `"true"` centres the columns vertically | off |

| `column` | Meaning |
| --- | --- |
| `center` | `"true"` centres the text |

Rows with different ratios line up: the last column of `3:1` is exactly as wide as the last one of `1:2:1`, and `1:1` ends in the middle of both.

Below 800 pixels, the columns are placed one below the other.

## cards

Linked cards, for example for menus, downloads or departments.

```hugo
{{< cards >}}
{{< card title="Menu" subtitle="Changes every week" link="/menu.pdf" image="dish.jpg" >}}
{{< card title="Events" link="/events/" color="#c2571a" >}}
{{< /cards >}}
```

![Cards below tiles](/screenshots/tiles.webp)

| `card` | Meaning |
| --- | --- |
| `title`, `link` | Required |
| `subtitle` | Small line below the title |
| `image` | Square picture on the right |
| `color` | Stripe on the left |

PDF files open in a new tab. Put them into `static/`: `static/menu.pdf` becomes `/menu.pdf`.

## tabs

```hugo
{{< tabs >}}
{{< tab title="Rooms" >}}Content with **Markdown**.{{< /tab >}}
{{< tab title="Prices" >}}
| Room | Price |
| --- | --- |
| Single | 60 € |
{{< /tab >}}
{{< /tabs >}}
```

![Tabs](/screenshots/tabs.webp)

`title` is required. It is also the anchor: `/rooms/#prices` opens the page with the tab "Prices". Arrow keys switch between tabs. Without JavaScript, all contents are shown one below the other with their titles.
