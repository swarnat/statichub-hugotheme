# Prices and tables

## pricelist

A menu or price list from `data/prices.json`, so that prices are maintained in one place.

```hugo
{{< pricelist nav="true" columns="2" >}}
```

![Menu in two columns with symbols and allergens](/screenshots/pricelist.webp)

| Parameter | Meaning | Default |
| --- | --- | --- |
| `file` | Another file in `data/`, without `.json` | `prices` |
| `group` | Only these groups: their `id`, separated by commas | all |
| `columns` | `1` or `2` | `1` |
| `nav` | `true`: links to the groups above the list | `false` |

### The file

```json
{
  "currency": "€",
  "allergens": { "A": "Gluten", "G": "Milk" },
  "note": "All prices include VAT.",
  "groups": [
    {
      "id": "mains",
      "title": "Main courses",
      "text": "All with a small salad.",
      "items": [
        { "title": "Cheese noodles", "text": "With fried onions", "price": 12.8, "tags": ["vegetarian"], "allergens": "A, G" },
        { "title": "Apple juice", "prices": [{ "label": "0.2 l", "price": 2.6 }, { "label": "0.4 l", "price": 4.2 }] }
      ]
    }
  ]
}
```

| Group | Meaning |
| --- | --- |
| `title`, `items` | Required |
| `id` | Name for `group` and for links. Default: from the title. |
| `text` | Text below the title |
| `from`, `until` | First and last day on which the group is shown, for example for a seasonal menu |

| Item | Meaning |
| --- | --- |
| `title` | Required |
| `price` or `prices` | A number such as `12.8`, or a text such as `"on request"`. `prices` lists several sizes with `label` and `price`. |
| `text` | Description |
| `tags` | `vegetarian`, `vegan`, `spicy`, `glutenfree`, `fish`: shown as symbols |
| `allergens` | Letters from the list at the top of the file |
| `badge` | Short free text, for example `new` |

Texts can have one version per language: `{ "en": "Soups", "de": "Suppen" }`. A mistake stops the build with a message that names the group and the item.

## pricing

Packages or rooms side by side.

```hugo
{{< pricing >}}
{{< plan title="One night" price="from €89" unit="per room" button="Ask" link="/contact/" >}}
- Breakfast
- ~~Dinner~~
{{< /plan >}}
{{< plan title="Weekend" price="€249" badge="Popular" highlight="true" button="Ask" link="/contact/" >}}
- Breakfast
- Dinner
{{< /plan >}}
{{< /pricing >}}
```

![Three packages, the middle one is highlighted](/screenshots/pricing.webp)

The content of a `plan` is Markdown. Items that are struck through (`~~Dinner~~`) are shown as not included.

| `plan` | Meaning |
| --- | --- |
| `title` | Required |
| `price`, `unit` | Any text: `from €89`, `per night` |
| `text` | Short text below the title |
| `badge` | Label at the upper edge |
| `highlight` | `true`: stands out |
| `button`, `link` | Button at the end |

## table

Gives a Markdown table a design for comparisons. On a phone the table scrolls on its own and the first column stays visible. Cells that contain only `yes` or `no` (also `ja`, `nein`) become a tick or a dash.

```hugo
{{< table highlight="3" label="Halls compared" >}}
| | Garden room | Big hall |
| --- | --- | --- |
| Seats | 24 | 120 |
| Stage | no | yes |
{{< /table >}}
```

![Comparison of three halls](/screenshots/table.webp)

| Parameter | Meaning |
| --- | --- |
| `highlight` | Number of the column that stands out, 2 to 8. Column 1 holds the labels. |
| `label` | Description for screen readers |

A table written in HTML works as well. Wide tables outside this shortcode can make the whole page scroll sideways on a phone.
