# Notices

A strip above the header for short messages: holidays, changed opening hours, a full house. It appears and disappears by itself.

![Notice above the header](/screenshots/notice.webp)

The notices are in `data/notices.json`. Without this file there are none.

```json
{
  "notices": [
    {
      "text": "**Holidays:** We are closed from 3 to 17 August.",
      "from": "2027-07-20",
      "until": "2027-08-17",
      "link": "/contact/",
      "linkText": "Contact",
      "icon": "calendar-days",
      "style": "warning",
      "closable": true
    }
  ]
}
```

| Entry | Meaning | Default |
| --- | --- | --- |
| `text` | Required. Bold and links as in Markdown. | |
| `from` | First day | at once |
| `until` | Last day, included | stays |
| `link`, `linkText` | Link behind the text | –, More info |
| `style` | `info` blue, `warning` yellow, `accent` main colour | `info` |
| `icon` | Name of an [icon](/customizing#icons) | `info` |
| `closable` | `true`: visitors can close it, and it stays closed in their browser until something in the notice changes | `false` |
| `pages` | Only on these pages: `["/", "/restaurant/"]` | all |

Dates are written `2027-08-17` or `17.08.2027`, with a time if needed: `2027-08-17 18:00`. They follow `params.timeZone`, by default `Europe/Berlin`.

The browser checks the dates on every visit. A notice therefore starts and ends on time even if the site is not built again.

For several languages, write `"text": { "en": "…", "de": "…" }`. `linkText` works the same way.

A mistake stops the build with a message that names the file and the notice (messages are in German).
