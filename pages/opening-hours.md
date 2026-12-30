# Opening hours

The opening hours are in a file of their own: `data/opening-hours.json` in your site. Whoever changes them never has to touch `hugo.yaml`.

```json
{
  "monday":    { "note": "closed, hotel open" },
  "tuesday":   { "times": ["09:00-17:00"] },
  "wednesday": { "times": ["09:00-17:00"] },
  "thursday":  { "times": ["09:00-17:00"] },
  "friday":    { "times": ["09:00-17:00"] },
  "saturday":  { "times": ["10:00-12:00", "14:00-16:00"], "note": "kitchen until 15:30" },
  "sunday":    { "times": [] },
  "holiday":   { "times": [] }
}
```

## Changing the times

Change only what is between the quotation marks.

| You want | Write |
| --- | --- |
| Open once | `"times": ["09:00-17:00"]` |
| Open twice, with a break | `"times": ["09:00-12:00", "13:00-17:00"]` |
| Closed | `"times": []` |
| Your own text | `"note": "by appointment"` |
| A text per language | `"note": { "en": "by appointment", "de": "nach Vereinbarung" }` |
| Times and a text | `"times": ["09:00-17:00"], "note": "kitchen until 16:00"` |

- Times use the 24-hour clock: `17:00`, not `5 pm`.
- The days can be written in English or German: `monday` or `Montag`, `holiday` or `Feiertag`. The website always shows them in its own language.
- A day that is not in the file is not shown.
- `holiday` stands for public holidays. With the same times as Sunday, both share one line.

## If something is wrong

A mistake does not reach visitors: the build stops, and as long as nothing new is published, the old version stays online. The message names the file and the day (messages are in German):

```text
data/opening-hours.json, friday: "17 Uhr" ist keine gültige Zeit. Richtig ist zum Beispiel "09:00-17:00".
```

A missing comma or quotation mark stops the build too. Hugo then names the line.

## Showing them

Add `hours` to a column of the [footer](/configuration#footer):

```yaml
params:
  footer:
    columns:
      - { title: Opening hours, hours: grouped }
```

| `hours` | Result |
| --- | --- |
| `daily` | One line per day |
| `grouped` | Neighbouring days with the same times share a line: "Monday – Friday" |

![Footer with grouped opening hours](/screenshots/footer.webp)

In your own templates, use `{{ partial "opening-hours.html" "daily" }}`{v-pre}.
