---
title: Galleries
subtitle: Twelve layouts for the same pictures
banner: images/aurora.jpg
resources:
  - { src: alps.jpg, title: Alps, params: { caption: Fresh snow above the tree line } }
  - { src: aurora.jpg, title: Aurora, params: { caption: Northern lights in March, emphasis: 3 } }
  - { src: autumn.jpg, title: Autumn }
  - { src: balloons.jpg, title: Balloons, params: { caption: Morning start in the valley, emphasis: 2 } }
  - { src: canyon.jpg, title: Canyon }
  - { src: city.jpg, title: City, params: { caption: Seen from the harbour, focus: "50% 70%" } }
  - { src: coast.jpg, title: Coast }
  - { src: dunes.jpg, title: Dunes }
  - { src: forest.jpg, title: Forest, params: { caption: Fog between the ridges } }
  - { src: lake.jpg, title: Lake }
  - { src: lavender.jpg, title: Lavender }
  - { src: moon.jpg, title: Full moon, params: { focus: "50% 25%" } }
  - { src: sailing.jpg, title: Sailing, params: { caption: Steady wind from the west, focus: "72% 60%" } }
  - { src: sunset.jpg, title: Sunset }
---

{{< heading text="Grid" id="grid" >}}

{{< gallery layout="grid" columns="4" captions="below" images="alps.jpg, aurora.jpg, lake.jpg, coast.jpg" >}}

{{< heading text="Grid, cropped" id="grid-square" >}}

{{< gallery layout="grid" columns="5" ratio="1:1" captions="slide-up" images="*.jpg" >}}

{{< heading text="Justified" id="justified" >}}

{{< gallery layout="justified" height="230" captions="slide-up" images="*.jpg" >}}

{{< heading text="Masonry" id="masonry" >}}

{{< gallery layout="masonry" columns="4" captions="fade" images="*.jpg" >}}

{{< heading text="Carousel" id="carousel" >}}

{{< gallery layout="carousel" height="380" captions="slide-up" images="*.jpg" >}}

{{< heading text="Focus" id="focus" >}}

{{< gallery layout="focus" ratio="16:9" images="*.jpg" >}}

{{< heading text="Focus, thumbnails beside" id="focus-side" >}}

{{< gallery layout="focus" ratio="3:2" thumbs="side" thumbSize="90" images="*.jpg" >}}

{{< heading text="Honeycomb" id="honeycomb" >}}

{{< gallery layout="honeycomb" columns="5" captions="fade" images="*.jpg" >}}

{{< heading text="Honeycomb, diamonds" id="diamond" >}}

{{< gallery layout="honeycomb" columns="5" shape="diamond" captions="fade" images="*.jpg" >}}

{{< heading text="Jigsaw" id="jigsaw" >}}

{{< gallery layout="jigsaw" columns="5" captions="fade" images="*.jpg" >}}

{{< heading text="Scattered" id="scattered" >}}

{{< gallery layout="scattered" columns="4" images="*.jpg" >}}

{{< heading text="Mosaic" id="mosaic" >}}

{{< gallery layout="mosaic" captions="slide-up" images="*.jpg" >}}

{{< heading text="Bubbles" id="bubbles" >}}

{{< gallery layout="bubbles" float="true" captions="fade" images="*.jpg" >}}

{{< heading text="Shattered" id="shattered" >}}

{{< gallery layout="shattered" captions="fade" images="*.jpg" >}}

{{< heading text="Magazine" id="magazine" >}}

{{< gallery layout="magazine" captions="slide-up" images="*.jpg" >}}
