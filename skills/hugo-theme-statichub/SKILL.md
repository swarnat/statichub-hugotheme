---
name: hugo-theme-statichub
description: Set up, build and edit websites that use the Hugo theme "StaticHub" (hugo-statichub, statichub-hugotheme). Use when hugo.yaml of a site names hugo-statichub as its theme, or when asked to add or change its pages, sliders, heroes, galleries, teasers, offers, reviews, events, team, videos, notices, news, FAQ, price lists, menus of restaurants, timelines, downloads, maps, walking tours, forms, booking bars, menus, header, footer, opening hours, structured data for search engines or translations, or to move a WordPress site to this theme.
---

# Hugo Theme StaticHub

Theme for company websites, built from shortcodes in Markdown. No npm, no framework, no external servers except the tile server of maps and YouTube, both only after a click. Needs Hugo **extended** 0.144 or newer.

## Where to look things up

This file names every component. Read the reference page **before using a component for the first time**: it has all parameters, defaults and limits. Unknown parameters are not always reported, so do not guess them.

Take the first source that exists:

1. `themes/hugo-statichub/pages/<page>.md` in the site. It matches the installed version.
2. `https://raw.githubusercontent.com/swarnat/statichub-hugotheme/main/pages/<page>.md`
3. For people, with screenshots: `https://swarnat.github.io/statichub-hugotheme/<page>.html`

If the site has the theme but `pages/<page>.md` or the shortcode is missing there, the installed version is older than this file. Do not rebuild the component in the site. Say so and offer to update the theme, see `getting-started`.

Working examples of everything: `themes/hugo-statichub/exampleSite/`. The parameters a shortcode really has: the `@editor` comment at the top of `themes/hugo-statichub/layouts/shortcodes/<name>.html` (labels are in German).

## Setting up a new site

Skip this if `hugo.yaml` already contains `theme: hugo-statichub`.

1. Check `hugo version`: it must say `extended` and be 0.144 or newer.
2. Create the site. The theme folder must be called `hugo-statichub`:

```bash
hugo new site my-site && cd my-site
git init -b main
git submodule add https://github.com/swarnat/statichub-hugotheme.git themes/hugo-statichub
rm hugo.toml   # only the fresh one: next to hugo.yaml it would win
printf '/public/\n/resources/\n.hugo_build.lock\n' > .gitignore
```

3. Write `hugo.yaml`. Ask for the address, name, language and main colour if you do not know them:

```yaml
baseURL: https://www.example.org/
title: Sample House
languageCode: en
defaultContentLanguage: en      # also the language of labels such as "Close": en or de
theme: hugo-statichub
disableKinds: [taxonomy, term, rss]
markup: { goldmark: { renderer: { unsafe: true } } }   # required, Hugo does not take it from the theme

params:
  colors: { primary: "#2d5f8b" }
  footer:
    copyright: Sample House
    columns:
      - { title: Sample House, text: "1 Sample Street\\\n12345 Sampletown" }
      - { title: Pages, menu: footer }

menus:
  main:
    - { name: Rooms, pageRef: /rooms, weight: 10 }
    - { name: Contact, pageRef: /contact, weight: 20, params: { button: true } }
  footer:
    - { name: Imprint, pageRef: /imprint }
```

4. Create `content/_index.md` (see the example below) and one folder per page: `content/rooms/index.md` with its pictures next to it. Every `pageRef` needs its page.
5. Build and look at it, see the workflow below.

For an existing Hugo site, add the submodule, set `theme` and `markup`, and check whether files in the site's own `layouts/` override the theme. All settings: `configuration`. Cloning a finished site needs `git clone --recurse-submodules`.

To publish with StaticHub, use `themes/hugo-statichub/.github/workflows/demo.yml` as a template. The notes are in the README of the theme (German).

## Workflow

1. Read `hugo.yaml` and one or two existing pages. Keep their style, language and order of blocks.
2. Edit only the site. **Never change files in `themes/hugo-statichub/`**, it is a Git submodule. Override by creating the same path in the site.
3. Build: `hugo --panicOnWarning --renderToMemory`. Messages are in German and name the file and line. Fix the cause, never drop the flag.
4. Look at visible changes in a browser with `hugo server`, at about 390, 800 and 1400 px. A successful build says nothing about the look.
5. Ask before pushing to `main`: in many sites this publishes at once.

Never invent facts of the business, such as prices, opening hours, events, people, reviews or legal texts. Ask, or mark the gap clearly.

## Rules for shortcodes

- Always `{{< name >}}`, all values in quotes: `full="true"`, `columns="3"`.
- **Need a closing tag**, even when empty: `slider` `slide` `hero` `columns` `column` `cards` `tabs` `tab` `tiles` `teasers` `offers` `form` `step` `searchbar` `map` `features` `faq` `question` `stats` `callout` `logos` `timeline` `milestone` `pricing` `plan` `table`. A map without own markers may end with `/>}}`.
- **Must not have one**: `layer` `card` `tile` `teaser` `offer` `field` `searchfield` `button` `image` `gallery` `reviews` `events` `team` `video` `heading` `edge` `marker` `feature` `stat` `cta` `logo` `downloads` `compare` `pricelist` `news` `directions` `nearby`.
- Shortcodes inside others vanish unless the site sets `markup: { goldmark: { renderer: { unsafe: true } } }`.
- Full-width blocks (`slider`, `hero`, `edge`, everything with `full="true"`) go directly on the page, not into columns or tabs.
- Internal links start with `/` and carry no language: `/contact/`, never `/de/contact/`.
- Pictures are looked up next to the page, then in `assets/`. Store originals; the theme makes WebP and all sizes. Do not put them into `static/`.
- Give pictures an `alt` text when they carry information.

## Components

| Shortcode | Use it for | Main parameters | Reference `<page>` |
| --- | --- | --- | --- |
| `slider` > `slide` > `layer` | Changing large pictures; `layer` for freely placed, animated text | `height` `effect` `seconds`; `image` `title` `text` | `shortcodes/slider` |
| `hero` | One large picture with title, buttons, search bar | `image` `title` `text` `height` `overlay` `ornament` | `shortcodes/hero` |
| `searchbar` > `searchfield` | Handing dates and guests to a booking system | `action` `open` `call`; `name` `label` `type` | `shortcodes/hero` |
| `edge` | Wave, slant, arc or mountains directly below a full-width block | `shape` `size` `flip` | `shortcodes/edge` |
| `columns` > `column` | Content side by side | `ratio` `middle`; `center` | `shortcodes/structure` |
| `cards` > `card` | Compact links: menus, downloads, departments | `title` `link` `subtitle` `image` `color` | `shortcodes/structure` |
| `tabs` > `tab` | Several contents in one place | `title` | `shortcodes/structure` |
| `heading` | Centred heading with an anchor | `text` `id` | `shortcodes/content` |
| `button` | Link that stands out | `text` `link` `style` `icon` `open` `call` | `shortcodes/content` |
| `image` | Single picture with large view; `align` lets text flow around it | `src` `alt` `caption` `style` `width` `height` `align` | `shortcodes/content` |
| `tiles` > `tile` | Square tiles with pictures and short text | `columns`; `image` `caption` or `text` | `shortcodes/content` |
| `teasers` > `teaser` | Picture, small line, heading, link: the way into subpages | `columns` `ratio`; `image` `title` `subtitle` `link` | `shortcodes/teasers` |
| `offers` > `offer` | Large pictures to browse: offers, packages, rooms | `full` `height`; `image` `title` `link` `badge` `images` | `shortcodes/teasers` |
| `reviews` | Customer reviews from `data/reviews.json` | `layout` `columns` `limit` `full` | `shortcodes/reviews` |
| `events` | Dates from `data/events.json`, also repeating ones; past ones disappear | `layout` (`list` `badge` `cards` `image` `timeline` `month`) `limit` `category` | `shortcodes/events` |
| `team` | People from `data/team.json` | `layout` (`cards` `round` `overlay` `list` `compact`) `columns` `group` `only` | `shortcodes/team` |
| `video` | Own MP4 or YouTube | `src` or `youtube`; `title` `poster` `ratio` `loop` | `shortcodes/video` |
| `map` > `marker` | Map with popups; places and routes from `assets/maps/*.geojson`, from `marker`, or from pages with `geo` in the front matter | `file` `pages` `locate` `lat` `lon` `zoom` `height` `list`; `lat` `lon` `title` `description` `link` `icon` | `shortcodes/map` |
| `nearby`, `directions` | Closest pages with distance; button that starts navigation | `pages` `limit`; `address` or `lat` `lon` | `shortcodes/map` |
| `features` > `feature` | Icons with title and text: Wi-Fi, parking, dogs | `columns` `layout`; `icon` `title` `text` `link` | `shortcodes/blocks` |
| `faq` > `question` | Questions with answers that open | `single` `open`; `title` | `shortcodes/blocks` |
| `stats` > `stat` | Large numbers | `full`; `value` `label` `icon` | `shortcodes/blocks` |
| `callout` | Box that stands out in the text | `type` (`info` `tip` `success` `warning`) `title` | `shortcodes/blocks` |
| `cta` | Band with one sentence and one or two buttons | `title` `text` `button` `link` `image` `full` | `shortcodes/blocks` |
| `compare` | Before and after, with a handle | `before` `after` `labelBefore` `labelAfter` | `shortcodes/blocks` |
| `logos` > `logo` | Partners, awards | `height` `gray`; `image` `name` `link` | `shortcodes/blocks` |
| `downloads` | Files with type and size | `files` `titles` | `shortcodes/blocks` |
| `timeline` > `milestone` | History, or numbered steps | `layout` (`line` `alternate` `steps`); `date` `title` `image` | `shortcodes/timeline` |
| `pricelist` | Menu or price list from `data/prices.json` | `group` `columns` `nav` | `shortcodes/prices` |
| `pricing` > `plan` | Packages with price and contents | `title` `price` `unit` `badge` `highlight` `button` `link` | `shortcodes/prices` |
| `table` | Markdown table for comparisons | `highlight` `label` | `shortcodes/prices` |
| `news` | Latest articles from `content/news/` | `limit` `layout` `more` | `news` |
| `form` > `step` > `field` | Enquiries, with steps, conditions and seven designs | `name` `design` `privacy`; `title`; `name` `label` `type` `required` `showIf` | `shortcodes/forms` |
| `gallery` | Several pictures, opens a lightbox | `images` `layout` `columns` `full` `captions` | `galleries/index` |

Gallery layouts: `grid` `justified` `masonry` `carousel` `focus` `honeycomb` `jigsaw` `scattered` `mosaic` `bubbles` `shattered` `magazine`. Each has parameters of its own, see `galleries/layouts`.

`step` is optional, and `columns` may be used inside `form` and `step`.

## Everything that is not a shortcode

| Task | Where | Reference `<page>` |
| --- | --- | --- |
| New site, updating the theme | Submodule, `hugo.yaml` | `getting-started` |
| Colours, fonts, footer, floating button | `params` in `hugo.yaml` | `configuration` |
| Logo, contact strip, header variants | `params.header` | `header-and-menu` |
| Menu, mega menu (also with pictures that change on hover), button in the menu | `menus.main` | `header-and-menu` |
| Title area, front matter, picture titles and focus | Front matter of the page | `pages-and-images` |
| Small map in the footer | `map` in a column of `params.footer.columns` | `configuration` |
| Tile server of maps | `params.map` | `shortcodes/map` |
| Link to the privacy policy on maps and YouTube videos | `params.map.privacy`, `params.video.privacy` | `shortcodes/map`, `shortcodes/video` |
| Opening hours | `data/opening-hours.json` | `opening-hours` |
| Notice above the header, with start and end | `data/notices.json` | `notices` |
| News articles and their overview | Pages in `content/news/` with `date` and `image` | `news` |
| Previous and next page, coordinates of a page | `pager: true`, `geo` in the front matter | `pages-and-images` |
| Dark mode | `params.darkColors` | `configuration` |
| Pages readable without a network, icon on the home screen | `params.offline` | `offline` |
| Address, phone and type of business for Google | `params.business` | `search-engines` |
| Translations | `index.de.md` next to `index.md` | `languages` |
| Own CSS, JavaScript, HTML in the head, icons, edges | `assets/css/custom.css`, `assets/js/custom.js`, `layouts/partials/custom/head.html`, `assets/icons/`, `assets/edges/` | `customizing` |
| Old sites with German shortcode names | Migration script | `migration` |

## Data files

`opening-hours.json`, `reviews.json`, `events.json`, `team.json`, `notices.json` and `prices.json` in `data/` hold what people without technical knowledge maintain. Change entries there, not in the pages. The formats are on the reference pages. In common:

- Dates are `2027-08-17` or `17.08.2027`, in events and notices also with a time: `2027-08-17 19:00`.
- In sites with several languages, texts are `"title": { "en": "…", "de": "…" }`. In events, notices, team and prices, every language of the site must be there. A plain text counts for all languages.
- Pictures are file names in `assets/`, never addresses on the internet.
- Unknown entries and wrong values stop the build with a message that names the file and the entry.
- Past events and expired notices disappear on their own. Write a repeating event once, with `repeat`. Mark a cancelled one with `"cancelled": true` instead of deleting it.

```json
{
  "events": [
    { "title": "Live music", "start": "2027-05-07 19:00", "end": "23:00", "repeat": "monthly-weekday", "location": "Garden" }
  ]
}
```

## Example: start page

`content/_index.md`, with the pictures next to it:

```markdown
---
title: Sample House
header: { mode: transparent }
---

{{< hero image="house.jpg" title="Days in the forest" text="Fresh air and long walks" height="full" >}}
{{< button text="Our rooms" link="/rooms/" style="large" >}}
{{< /hero >}}

{{< edge shape="wave" >}}

## Welcome

Regular **Markdown** text.

{{< teasers columns="2" >}}
{{< teaser image="room.jpg" subtitle="Sleep well" title="Our rooms" link="/rooms/" >}}
{{< teaser image="garden.jpg" subtitle="Good company" title="The garden" link="/garden/" >}}
{{< /teasers >}}

{{< gallery images="gallery-*" layout="justified" full="true" lastRow="fill" >}}
```

On any page other than the start page, a `hero` at the top also needs `banner: none` in the front matter.

## Common mistakes

| Symptom | Cause |
| --- | --- |
| Shortcode inside another one is missing | `unsafe: true` is not set in the **site** |
| Build says a shortcode is not closed | Closing tag missing, see the two lists above |
| Header lies unreadable on a white page | `mode: transparent` without a slider, hero or banner picture at the top |
| Text jumps or changes width while the page loads | A web font arrives late. Set `preload: true` for every font visible early, including `script`, and add a fallback with matching metrics, see `configuration` |
| Menu entry is not highlighted | `url` instead of `pageRef` |
| Form shows a note and cannot be sent | `params.forms.action` is empty. A static site needs a receiver; ask which one. |
| Booking window (`open="overlay"`) stays empty | The booking system forbids iframes. Use `open="tab"` or `call`. |
| Shortcode is unknown, or a setting has no effect | The installed theme is older, see above |
| Event is missing | It is over, more than a year away, or `category` is not written in the language of the page |
| Events are not in the structured data | `params.business` is missing: Google requires an address |
| Markers are in the wrong country | GeoJSON wants `[lon, lat]`, longitude first |
| News article is missing | Its `date` is in the future. It appears with the first build after that date. |
| Classes of the theme in own templates have no design | Styles are loaded per page. Name the component in `styles`, see `customizing` |
| Offline function stays after deleting `params.offline` | Set `remove: true` and leave it there, see `offline` |
| Parameter or shortcode is unknown | The submodule is older than the documentation. Read the local `pages/` or offer an update. |
