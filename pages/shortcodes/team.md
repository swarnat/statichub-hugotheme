# Team

People from `data/team.json`. Everyone is listed once, and each page chooses whom to show.

```hugo
{{< team >}}
{{< team layout="round" group="kitchen" >}}
{{< team layout="list" only="Robin Placeholder" >}}
```

![Team as cards](/screenshots/team-cards.webp)

| Parameter | Meaning | Default |
| --- | --- | --- |
| `layout` | See [below](#layouts) | `cards` |
| `columns` | 1 to 5 side by side, fewer on small screens | `round` 4, `list` 1, otherwise 3 |
| `group` | Only people of this group | all |
| `only` | Names separated by commas, in this order | all |
| `file` | Another file in `data/`, without `.json` | `team` |

## The file

```json
{
  "team": [
    {
      "name": "Alex Sample",
      "role": "Management",
      "photo": "images/team/alex.jpg",
      "text": "Has run the house since 2009.",
      "phone": "+49 1234 5678-10",
      "email": "alex@example.org",
      "link": "/about/",
      "group": "office"
    }
  ]
}
```

Only `name` is required. Without a photo, the initials are shown. `role` and `text` can differ by language: `{ "en": "Management", "de": "Geschäftsführung" }`.

Photos are in `assets/` and are cropped to the middle. Portraits of at least 800 pixels work for all layouts. Publish photos and contact details only with the consent of the person.

## Layouts

`round`: round photos, text centred.

![Round](/screenshots/team-round.webp)

`overlay`: the name on the photo. Text and contact appear under the mouse; on a phone they are always visible.

![Overlay](/screenshots/team-overlay.webp)

`list`: photo on the left, text on the right. Good for the contact person of a page.

![List](/screenshots/team-list.webp)

`compact`: small rows without the text.

![Compact](/screenshots/team-compact.webp)
