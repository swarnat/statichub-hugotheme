# Slider and layers

```hugo
{{< slider height="full" seconds="7" >}}
{{< slide image="house.jpg" title="Welcome|to our house" text="Good to see you" >}}
{{< button text="Contact" link="/contact/" style="large" >}}
{{< /slide >}}
{{< slide image="garden.jpg" title="Our garden" >}}{{< /slide >}}
{{< /slider >}}
```

![Slide with title, text and button](/screenshots/slider-simple.webp)

## slider

| Parameter | Values | Default |
| --- | --- | --- |
| `height` | `full` whole screen, `medium` 70 %, `small` 42 % | `medium` |
| `effect` | `fade`, `slide` | `fade` |
| `seconds` | Time per slide, `0` turns the automatic change off | `7` |

The slider pauses while the mouse is over it or the keyboard focus is inside. It has a pause button, can be swiped on phones and does not start by itself for visitors who prefer reduced motion. With a single slide, arrows and dots are left out.

Placed first on the start page together with `header: { mode: transparent }`, the slider extends below the header.

## slide

| Parameter | Meaning |
| --- | --- |
| `image` | Background picture, required |
| `alt` | Alternative text |
| `title` | Title. A vertical bar starts a new line. |
| `text` | Text below the title |
| `align` | `center` (default) or `left` |
| `zoom` | `"true"` slowly zooms into the picture |

A slide contains either title, text and buttons, or layers. As soon as there is a layer, `title` and `text` are not shown.

## layer

Layers are texts and buttons that you place and animate freely.

```hugo
{{< slide image="house.jpg" >}}
{{< layer text="Forest inn" x="31" y="11" size="6.7" from="left" start="0.2" duration="1.5" >}}
{{< layer text="Hotel" x="69" y="32" size="6.7" from="right" start="0.2" >}}
{{< layer text="See the menu" link="/menu/" x="50" y="87" from="bottom" start="1" >}}
{{< /slide >}}
```

![Layers with all animations](/screenshots/layers.webp)

| Parameter | Meaning | Default |
| --- | --- | --- |
| `text` | Text, required | |
| `link` | Turns the layer into a button | |
| `x`, `y` | Centre of the layer in percent of the stage | `50` |
| `size` | Font size in percent of the stage width. Titles are about 7. | by kind |
| `from` | Animation, see below | `rise` |
| `start` | Seconds until it starts | `0` |
| `duration` | Seconds it takes | `1.2` |
| `font` | `heading`, `text`, `script` | `heading` |
| `color` | Text colour | white |

The stage always has the proportions 2:1. Positions and sizes are percentages of it, which keeps the arrangement the same on every screen. Below 700 pixels, the layers are placed one below the other in the order in which you wrote them.

| `from` | Movement |
| --- | --- |
| `left`, `right`, `top`, `bottom` | Flies in from that side |
| `rise` | Rises a little while fading in |
| `fade` | Fades in |
| `zoom` | Grows |
| `flip` | Turns around its vertical axis |
| `tumble` | Turns around two axes |
| `spin` | Rotates while growing |
| `none` | No animation |

Animations play again whenever a slide comes back. Visitors who prefer reduced motion see the final state immediately.

### Your own animation

An animation only describes the starting state. Add it to `assets/css/custom.css`:

```css
[data-anim=swing] { --from: translateY(-40px) rotate(20deg); }
```

and use it with `from="swing"`.
