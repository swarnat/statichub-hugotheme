# Hero and search bar

## hero

One large picture over the full width. Above it lie a darkening, an ornament, and then title, text, buttons and a search bar.

```hugo
{{< hero image="forest.jpg" title="Days in the forest" text="Fresh air and long walks" overlay="50" ornament="sun" ornamentColor="#c4523c" >}}
{{< button text="See our offers" link="/offers/" style="large" >}}
{{< /hero >}}
```

![Picture with a sun, title, button and search bar](/screenshots/hero.webp)

| Parameter | Meaning | Default |
| --- | --- | --- |
| `image` | Background picture, required | |
| `title` | Title. A vertical bar starts a new line. | |
| `text` | Text below the title | |
| `height` | `full` whole screen, `medium` 70 %, `small` 42 %. Grows if the content needs more. | `medium` |
| `overlay` | Darkening in percent, 0 to 90 | `45` |
| `focus` | Part of the picture that stays visible when it is cropped, for example `50% 20%` | middle |
| `ornament` | `sun`, or your own, see below | |
| `ornamentColor` | Colour of the ornament | main colour |
| `ornamentSize` | Size in percent of the height, 20 to 150 | `100` |
| `alt` | Describes the picture for screen readers | |

The content between the tags consists of [buttons](/shortcodes/content#button) and a search bar. Both are optional, but the closing tag is always needed.

Use it directly on the page. Placed first on the start page together with `header: { mode: transparent }`, it extends below the header, and its title becomes the main heading of the page. On any other page, also switch off the title area:

```yaml
---
title: Holidays in the forest
banner: none
header: { mode: transparent }
---
```
For several pictures that change, use the [slider](/shortcodes/slider).

### Your own ornament

- **SVG:** save it as `assets/ornaments/<name>.svg` and write `ornament="<name>"`. Shapes with `fill="currentColor"` take on `ornamentColor`.
- **Picture:** write the file name, for example `ornament="images/logo.png"`. It keeps its own colours.

## searchbar

A narrow bar with fields. The button opens the page of a booking system and passes the entries on.

```hugo
{{< searchbar action="https://booking.example.org/search?hotel=123" color="#4a7d1f" >}}
{{< searchfield name="arrival" label="Check-in" type="date" value="today" >}}
{{< searchfield name="nights" label="Nights" type="select" options="1=1 night|2=2 nights|7=1 week" >}}
{{< searchfield name="adults" label="Guests" type="number" value="2" max="6" >}}
{{< /searchbar >}}
```

This opens `https://booking.example.org/search?hotel=123&arrival=2026-03-14&nights=2&adults=2`. Which address and which names are needed is in the documentation of the booking system.

| `searchbar` | Meaning | Default |
| --- | --- | --- |
| `action` | Address, required. Values after the `?` are kept. | |
| `button` | Text on the button | magnifying glass only |
| `color` | Colour of the button. The label has the colour `onPrimary`. | main colour |
| `open` | `tab` opens a new tab, `overlay` a window on top of the page, see below | same tab |
| `call` | Name of your own JavaScript function, see below | |

| `searchfield` | Meaning |
| --- | --- |
| `name`, `label` | Required. `hidden` needs no label. |
| `type` | `text` (default), `date`, `number`, `select`, `hidden` |
| `value` | Initial value. For `date` also `today` or `today+1`; days in the past are then locked. |
| `options` | For `select`, separated by vertical bars. `2=2 nights` shows "2 nights" and sends `2`. |
| `min`, `max` | For `number`. `min` is `1` unless set. |

Dates are sent as `2026-03-14`. For a booking system that expects another notation, use your own function. The entries only travel in the address, nothing is stored or sent before the click.

The bar also works outside of a hero.

## Opening a booking system on top of the page

Many booking systems can be shown in an iframe. There are two ways, for `searchbar` and for [`button`](/shortcodes/content#button).

### Without programming

```hugo
{{< searchbar action="https://booking.example.org/search?hotel=123" open="overlay" >}}
```

![Booking window on top of the page](/screenshots/overlay.webp)

The result opens in a window above the page, on a phone over the full screen. It closes with the button or the Esc key, and an unfinished booking is still there when it is opened again with the same entries. Nothing is loaded from the other server before the click.

Some systems forbid being shown in an iframe. The window then stays empty. Try it once, and use `open="tab"` or the system's own script in that case.

### With your own JavaScript

```hugo
{{< searchbar action="https://booking.example.org/search?hotel=123" call="openBooking" >}}
```

Write the function into `assets/js/custom.js` of your site. The theme adds this file automatically:

```js
window.openBooking = (data, { url, element }) => {
  // data    = { hotel: '123', arrival: '2026-03-14', nights: '2' }
  // url     = complete address including all entries
  // element = the form or the button
  BookingWidget.open({ hotel: data.hotel, from: data.arrival, nights: Number(data.nights) });
};
```

Functions of a provider can be named directly, for example `call="BookingWidget.open"`, if they accept the data in this form.

If the function does not exist, for example because the provider's script was blocked, `action` or `link` opens as usual. So always enter an address that works.

To load the provider's script only on the first click, let the function do it:

```js
let script;
window.openBooking = async (data, { url }) => {
  script ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://booking.example.org/widget.js';
    s.onload = resolve;
    s.onerror = reject;
    document.head.append(s);
  });
  try {
    await script;
    BookingWidget.open({ from: data.arrival });
  } catch {
    location.href = url;
  }
};
```

Mention the booking system in your privacy policy in any case.
