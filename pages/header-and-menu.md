# Header and menu

## Header

```yaml
params:
  header:
    layout: inline
    mode: solid
    logo: images/logo.svg       # in assets/
    logoHeight: 80px
    topbar:
      left:
        - { icon: phone, text: 01234 567890, url: "tel:+491234567890" }
      right:
        - { icon: mail, label: E-mail, url: "mailto:info@example.org" }
```

| `params.header` | Values | Default |
| --- | --- | --- |
| `layout` | `inline` logo on the left, `split` logo between two halves of the menu, `center` logo on top | `inline` |
| `splitAfter` | With `split`: number of menu entries on the left | half |
| `mode` | `solid`, or `transparent`: lies on top of the slider and turns solid when scrolling | `solid` |
| `sticky` | Stays visible when scrolling | `true` |
| `shrink` | Gets lower while scrolling | `true` |
| `height`, `heightSmall` | Height at the top and after scrolling | `100px`, `76px` |
| `logo`, `logoHeight` | File in `assets/` and its maximum height. Without a logo the site title is shown. | –, `80px` |
| `hover` | `underline`, `fill`, `none` | `underline` |
| `mobile.breakpoint` | Up to this width the menu is a button: `768`, `1024`, `1280` | `1024` |
| `mobile.side` | Side the menu slides in from: `right`, `left` | `right` |
| `languages` | Place of the [language switcher](/languages#language-switcher): `menu`, `topbar`, `none`. Empty: in the menu, with `split` in the top bar if there is one. | empty |
| `topbar.left`, `topbar.right` | Entries with `icon`, `text`, `url`, `label` | empty |

A topbar entry without `text` becomes a round icon button. Give it a `label` for screen readers.

![Header with the logo in the middle](/screenshots/header-split.webp)

![Header with the logo on top](/screenshots/header-center.webp)

### Different header on one page

Any of these values can be set in the front matter of a page:

```yaml
---
title: Welcome
header: { mode: transparent, layout: center }
---
```

`transparent` needs a picture below it, so use it with a slider or a `banner`.

## Menu

The menu is a regular Hugo menu. The desktop and the mobile version are built from `menus.main`. Add `menus.mobile` only if the phone should show other entries.

```yaml
menus:
  main:
    - { identifier: region, name: Region, pageRef: /region, weight: 50 }
    - { parent: region, name: Hiking, pageRef: /region/hiking, weight: 1 }
    - { parent: region, name: Museum, url: /region/#museum, weight: 2 }
    - { name: Book now, pageRef: /contact, weight: 60, params: { button: true } }
```

- `parent` contains the `identifier` of the entry above. Any depth is possible.
- Use `pageRef` for pages. Only then is the current entry highlighted.
- Use `url` to jump to a place on a page: `/region/#museum`. The target is the `id` of a [heading](/shortcodes/content#heading).
- `weight` sets the order.

![Nested submenus](/screenshots/menu-nested.webp)

| `params` of an entry | Meaning |
| --- | --- |
| `button` | Shows the entry as a button |
| `icon` | Name of an [icon](/customizing#icons) |
| `badge` | Small label behind the name, for example `new` |
| `description` | Second line, in submenus only |
| `mega` | Shows the submenu over the full width |
| `columns` | Number of columns of the mega menu |

### Mega menu

```yaml
- { identifier: galleries, name: Galleries, pageRef: /galleries, weight: 20, params: { mega: true, columns: 4 } }
- { parent: galleries, name: Grid, url: /galleries/#grid, weight: 1, params: { description: Regular columns } }
```

![Mega menu with four columns](/screenshots/menu-mega.webp)

### On the phone

<img src="/screenshots/menu-mobile.webp" alt="Mobile menu" style="max-width:300px">

Submenus open in place. The contact entries of the topbar appear below the menu. Both menus work with the keyboard, and <kbd>Esc</kbd> closes them.
