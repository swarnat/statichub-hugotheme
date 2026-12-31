# Shortcodes

A shortcode is a building block inside a Markdown file. Values are always written in quotes:

```hugo
{{< button text="Contact" link="/contact/" >}}
```

Some blocks contain others and need a closing tag:

```hugo
{{< columns >}}
{{< column >}}Left{{< /column >}}
{{< column >}}Right{{< /column >}}
{{< /columns >}}
```

| Shortcode | Purpose |
| --- | --- |
| [`slider`](/shortcodes/slider), `slide`, `layer` | Large picture slider with animated text |
| [`hero`](/shortcodes/hero) | One large picture with darkening, ornament, title and buttons |
| [`searchbar`](/shortcodes/hero#searchbar), `searchfield` | Narrow bar with fields, for example for a booking system |
| [`edge`](/shortcodes/edge) | Wave, slant or other shape at the end of a section |
| [`columns`](/shortcodes/structure#columns), `column` | Content side by side |
| [`cards`](/shortcodes/structure#cards), `card` | Row of linked cards |
| [`tabs`](/shortcodes/structure#tabs), `tab` | Several contents behind tabs |
| [`heading`](/shortcodes/content#heading) | Centred heading with lines and an anchor |
| [`button`](/shortcodes/content#button) | Link that stands out |
| [`image`](/shortcodes/content#image) | Single picture with a large view |
| [`tiles`](/shortcodes/content#tiles), `tile` | Square tiles with pictures and text |
| [`teasers`](/shortcodes/teasers), `teaser` | Picture, small line, heading and link side by side |
| [`offers`](/shortcodes/teasers#offers), `offer` | Carousel with large pictures, for offers and packages |
| [`reviews`](/shortcodes/reviews) | Reviews from a JSON file, as a carousel or grid |
| [`events`](/shortcodes/events) | Events from a JSON file: list, cards, timeline or month |
| [`team`](/shortcodes/team) | People from a JSON file, in five layouts |
| [`video`](/shortcodes/video) | Your own video, or YouTube after a click |
| [`map`](/shortcodes/map), `marker` | Map with markers from the page or from GeoJSON files |
| [`form`](/shortcodes/forms), `step`, `field` | Forms with steps, columns and conditions |
| [`gallery`](/galleries/) | Pictures in twelve layouts |

## Conventions

- **Links** to your own pages start with a slash: `/contact/`. They keep working when the site is in a subfolder. Links to other websites open in a new tab in `button`.
- **Pictures** are looked up next to the page first, then in `assets/`. See [Pages and images](/pages-and-images#where-pictures-are-looked-up).
- **Switches** are on with `"true"` and otherwise off.
- **Colours** are hexadecimal: `#c2571a`.
- Text inside `column` and `tab` is Markdown.
