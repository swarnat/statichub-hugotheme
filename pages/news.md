# News

Every article is a page in `content/news/`, newest first. The overview at `/news/` appears by itself, twelve articles per page.

![Overview with four articles](/screenshots/news.webp)

`content/news/new-bicycles/index.md`:

```yaml
---
title: Ten new bicycles
date: 2026-06-12
description: They are in front of the house and free for guests.
image: bicycles.jpg
---
```

| Field | Meaning |
| --- | --- |
| `title`, `date` | Required |
| `description` | Text in the overview. Default: the beginning of the article. |
| `image` | Picture in the overview. Default: `banner`. |

The overview itself is `content/news/_index.md`. With `newsLayout: list` it shows rows instead of cards.

An article with a date in the future appears with the first build after that date. A static site does not build itself, so publish it again on that day or set up a daily build.

## On other pages

```hugo
{{< news limit="3" >}}
```

| Parameter | Meaning | Default |
| --- | --- | --- |
| `section` | Folder with the articles | `news` |
| `limit` | How many | `3` |
| `layout` | `cards` or `list` | `cards` |
| `more` | Text of the link to all articles, `none` leaves it out | All news |

For another folder, such as `content/press/`, set `type: news` for its pages in its `_index.md`:

```yaml
cascade: { type: news }
```
