# Customizing

Hugo looks for a file in your site first and in the theme second. To replace something, create the file under the same path in your site and leave the theme untouched.

## CSS

`assets/css/custom.css` in your site is added to the theme's stylesheet automatically. All settings are available as variables:

```css
.footer { border-top: 4px solid var(--primary); }
```

`--primary`, `--on-primary`, `--text`, `--heading`, `--bg`, `--surface`, `--font-body`, `--font-heading`, `--font-script`, `--container` and `--radius` are the most useful ones.

## JavaScript

`assets/js/custom.js` in your site is added to every page automatically. It is a module: to make a function available for [`call`](/shortcodes/hero#with-your-own-javascript), attach it to `window`.

## Icons

The theme ships a small selection of [Lucide](https://lucide.dev) icons:

`arrow-right` `arrow-up` `badge-check` `bed-double` `book-open` `calendar-days` `chevron-down` `chevron-left` `chevron-right` `clock` `download` `external-link` `facebook` `github` `google` `info` `instagram` `mail` `map-pin` `menu` `pause` `phone` `play` `search` `star` `users` `utensils` `x` `youtube`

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
