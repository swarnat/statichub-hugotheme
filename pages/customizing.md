# Customizing

Hugo looks for a file in your site first and in the theme second. To replace something, create the file under the same path in your site and leave the theme untouched.

## CSS

`assets/css/custom.css` in your site is loaded after the stylesheets of the theme automatically. All settings are available as variables:

```css
.footer { border-top: 4px solid var(--primary); }
```

`--primary`, `--on-primary`, `--text`, `--heading`, `--bg`, `--surface`, `--font-body`, `--font-heading`, `--font-script`, `--container` and `--radius` are the most useful ones.

### Only what a page needs

Every page loads the common styles and only the stylesheets and scripts of the shortcodes it uses. The theme finds them by the shortcodes and by the class names in the content of the page, so that content from other pages and handwritten HTML work as well.

Only if your own templates use classes of a component outside the content, name it, for the whole site or in the front matter of a page:

```yaml
params:
  styles: [gallery, teasers]   # or: all
```

In your own shortcodes and partials, this line does the same:

```go-html-template
{{ partial "use.html" (dict "page" .Page "name" "teasers") }}
```

## HTML in the head and at the end

`layouts/partials/custom/head.html` in your site is inserted at the end of `<head>`, `layouts/partials/custom/end.html` before `</body>`, for example for statistics. Both receive the page.

## JavaScript

`assets/js/custom.js` in your site is added to every page automatically. It is a module: to make a function available for [`call`](/shortcodes/hero#with-your-own-javascript), attach it to `window`.

## Icons

The theme ships a selection of [Lucide](https://lucide.dev) icons:

`LIC` `accessibility` `arrow-right` `arrow-up` `award` `baby` `badge-check` `bed-double` `beer` `bike` `book-open` `building-2` `bus` `cake` `calendar-check` `calendar-days` `camera` `car` `check` `chevron-down` `chevron-left` `chevron-right` `circle-check` `circle-help` `clock` `coffee` `credit-card` `dog` `download` `euro` `external-link` `facebook` `file-text` `fish` `flame` `gift` `github` `google` `graduation-cap` `hammer` `handshake` `heart` `house` `info` `instagram` `key-round` `landmark` `leaf` `lightbulb` `linkedin` `locate-fixed` `mail` `map-pin` `menu` `message-circle` `minus` `mountain` `move-horizontal` `music` `navigation` `news` `paintbrush` `pause` `phone` `play` `plug-zap` `plus` `route` `scissors` `search` `shield-check` `shower-head` `snowflake` `sparkles` `square-parking` `star` `stethoscope` `sun` `train-front` `trees` `triangle-alert` `truck` `tv` `users` `utensils` `vegan` `waves` `wheat-off` `wifi` `wine` `wrench` `x` `youtube`

Add your own as `assets/icons/<name>.svg`. Use `currentColor` in the file so that it takes the colour of the text.

## Edges

Save an SVG file as `assets/edges/<name>.svg` and use it with [`edge`](/shortcodes/edge#your-own-shape).

## Animations

[Layers](/shortcodes/slider#your-own-animation) can use your own animation.

## Galleries in your own templates

The gallery is a partial. The keys of `options` are the parameters of the shortcode:

```go-html-template
{{ partial "gallery.html" (dict
  "page" .
  "id" "product-gallery"
  "options" (dict "images" "product-*" "layout" "focus")
) }}
```

`id` has to be unique on the page.

## Editor descriptions

Each file in `layouts/shortcodes/` starts with an `@editor` comment. The hugo-editor reads it to offer the shortcode with labels and fields. Add the same comment to your own shortcodes.
