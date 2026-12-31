# Events

Events from `data/events.json`. Past ones disappear by themselves, repeating ones are written down only once.

```hugo
{{< events layout="cards" limit="3" >}}
```

![Events as cards](/screenshots/events-cards.webp)

| Parameter | Meaning | Default |
| --- | --- | --- |
| `layout` | See [below](#layouts) | `list` |
| `limit` | Highest number shown | all |
| `category` | Only events of this category, in the language of the page | all |
| `columns` | 1 to 4 side by side, fewer on small screens | `cards` 3, otherwise 1 |
| `group` | `true` or `false`: headings with the month | on for `image` and `timeline` |
| `months` | Number of months in `month`, 1 to 12 | `6` |
| `empty` | Text if there are no events | There are no events planned at the moment. |
| `file` | Another file in `data/`, without `.json` | `events` |

## The file

```json
{
  "events": [
    {
      "title": "Live music in the garden",
      "start": "2027-05-07 19:00",
      "end": "23:00",
      "location": "Garden",
      "text": "If it rains, we move into the **big hall**.",
      "image": "images/garden.jpg",
      "category": "Music",
      "color": "#7a3b8f",
      "badge": "free entry"
    },
    { "title": "Balloon weekend", "start": "2027-06-18", "end": "2027-06-20" }
  ]
}
```

| Entry | Meaning |
| --- | --- |
| `title`, `start` | Required |
| `end` | Time on the same day (`"23:00"`), a last day, or both. A time before `start` means the next morning. |
| `location`, `text` | `text` may contain Markdown |
| `image` | Picture in `assets/`; not shown in `list`, `badge` and `month`, but in the details |
| `link`, `linkText` | Button in the details, for example for booking |
| `category`, `color` | For filtering, and to tell events apart |
| `badge` | Short label, for example `sold out` |
| `cancelled` | `true` marks the event as cancelled instead of silently removing it |

Dates are written `2027-05-07` or `07.05.2027`. Without a time, the event lasts all day. An event without an end counts as over at midnight. Times follow `params.timeZone`, by default `Europe/Berlin`.

Texts can differ by language: `"title": { "en": "Live music", "de": "Livemusik" }`.

## Repeating events

```json
{ "title": "Breakfast buffet", "start": "2027-01-03 09:00", "repeat": "biweekly", "repeatUntil": "2027-12-31", "except": ["2027-04-04"] }
```

| `repeat` | Happens |
| --- | --- |
| `daily`, `weekly`, `biweekly` | Every day, every week, every other week |
| `monthly` | On the same date. Months without a 31st are skipped. |
| `monthly-weekday` | On the same weekday of the month: the first Friday if `start` is a first Friday. A fifth one counts as the last. |
| `yearly` | Once a year |

`repeatUntil` is the last possible day, `except` lists days without the event.

::: tip Build once in a while
Events are calculated about a year ahead. Without any change to the site for a whole year, repeating events would run out. The browser hides past events on its own and moves the next ones up, so there is no need to build every day.
:::

## Layouts

`list`: compact, for many events.

![List](/screenshots/events-list.webp)

`badge`: the date as a tile.

![Date badge](/screenshots/events-badge.webp)

`image`: grouped by month, with a picture on the right.

![Picture on the right](/screenshots/events-image.webp)

`timeline`: along a line, in the colour of each event.

![Timeline](/screenshots/events-timeline.webp)

`month`: a calendar to browse. On a phone it becomes a list of days.

![Month](/screenshots/events-month.webp)

## Details

A click on an event shows everything about it, with a button that saves it to the visitor's calendar.

![Details of an event](/screenshots/events-detail.webp)

With [`params.business`](/search-engines), search engines get the events too.
