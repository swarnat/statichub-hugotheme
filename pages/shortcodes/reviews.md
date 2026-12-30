# Reviews

Shows what guests or customers say. The texts are in `data/reviews.json` of your site, the page only contains:

```hugo
{{< reviews >}}
```

![Reviews as a carousel and as a grid](/screenshots/reviews.webp)

## The file

```json
{
  "source": "Google",
  "link": "https://maps.app.goo.gl/…",
  "rating": 4.7,
  "count": 128,
  "note": "The reviews come from Google. We do not check whether the authors were our guests.",
  "reviews": [
    { "name": "Alex S.", "stars": 5, "date": "12.10.2026", "text": "Friendly from the first call to the last day." },
    { "name": "Kim Sample", "stars": 4, "text": "Quick, tidy, reliable." }
  ]
}
```

Only `reviews` is required. The order in the file is the order on the page.

| At the top | Meaning |
| --- | --- |
| `source` | Where the reviews come from, for all of them. `Google` shows its logo, other names appear as text. |
| `link` | Address of all reviews, shown next to the overall rating |
| `rating`, `count` | Overall rating and number of reviews. They are not calculated, because the file usually contains only a selection. |
| `note` | Small text below the reviews |

| In a review | Meaning |
| --- | --- |
| `name`, `stars` | Required. Stars from 1 to 5, also `4.5` |
| `text` | `\n` starts a new line |
| `date` | `12.10.2026`, `2026-10-12`, or only the month: `2026-10` |
| `photo` | Picture in `assets/`. Without one, a coloured circle shows the first letter. |
| `source` | Only if it differs from the one at the top |
| `link` | Address of this review, opens with a click on the source |
| `verified` | `true` shows a blue badge |

`text` and `note` can have one version per language: `{ "en": "Quick.", "de": "Schnell." }`. If a language is missing, the existing text is shown.

A mistake stops the build with a message that names the file and the review, so it never reaches visitors.

## Parameters

| Parameter | Meaning | Default |
| --- | --- | --- |
| `layout` | `carousel` to browse, `grid` shows all below each other | `carousel` |
| `columns` | Cards side by side on a large screen, 1 to 5. Fewer on smaller ones. | `4` |
| `limit` | Shows only the first ones | all |
| `lines` | Lines before "Read more". `0` always shows the whole text. | `4` |
| `summary` | `false` hides the overall rating | `true` |
| `full` | `true`: over the full width of the window, with cards of equal width. Only directly on the page. | `false` |
| `file` | Another file in `data/`, without `.json` | `reviews` |

Without JavaScript, the whole text is visible and the carousel can be scrolled.

## Good to know

- Nothing is loaded from Google or another service. That is why `photo` does not accept internet addresses.
- The file does not update itself. Add new reviews by hand.
- Names, photos and texts belong to their authors. Check whether you may use them.
- In the EU, businesses that show consumer reviews have to say whether and how they make sure that these are genuine. Use `note` for that, and `verified` only if you really checked.

## Another logo

Put `assets/icons/<name>.svg` into your site, in lower case. It is used for every `source` with this name.
