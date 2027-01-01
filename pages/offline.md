# Reading offline

On request, a website can be put on the home screen of a phone like an app, and pages can be read without a network. This is useful for a walking tour, a campsite or a trail with poor reception.

```yaml
params:
  offline:
    icon: images/app-icon.png
    pages: ["/", "/tour/", "/contact/"]
```

| `params.offline` | Meaning | Default |
| --- | --- | --- |
| `icon` | Square PNG in `assets/`, at least 512 pixels. Required. | |
| `pages` | Pages that are loaded in advance, or `all` | `["/"]` |
| `name` | Name below the icon | title of the site |
| `color` | Colour of the browser bar | main colour |
| `remove` | `true` switches it off again, see below | |

Pages are always loaded from the network first, so visitors see changes at once. The stored copy only appears without a connection. Every page that was visited is available later as well. Maps need a connection for their pictures.

Use `all` only for small sites: every visitor loads all pages.

::: warning Switching it off
Browsers keep the offline function even when the setting is gone. Set `remove: true` instead of deleting the block, and leave it there for a few months. Every visitor's browser then cleans up on the next visit.
:::

This needs `https`.
