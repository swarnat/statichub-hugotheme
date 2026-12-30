---
title: Elements
banner: images/alps.jpg
---

{{< heading text="Layer animations" id="animations" >}}

{{< slider height="medium" seconds="5" >}}
{{< slide image="images/aurora.jpg" >}}
{{< layer text="top" x="20" y="20" size="5" from="top" >}}
{{< layer text="bottom" x="50" y="20" size="5" from="bottom" >}}
{{< layer text="rise" x="80" y="20" size="5" from="rise" >}}
{{< layer text="zoom" x="20" y="50" size="5" from="zoom" start="0.6" >}}
{{< layer text="spin" x="50" y="50" size="5" from="spin" start="0.6" >}}
{{< layer text="fade" x="80" y="50" size="5" from="fade" start="0.6" >}}
{{< layer text="flip" x="33" y="80" size="5" from="flip" start="1.2" >}}
{{< layer text="tumble" x="67" y="80" size="5" from="tumble" start="1.2" duration="2" >}}
{{< /slide >}}
{{< slide image="images/sunset.jpg" title="Going back|plays it again" align="left" >}}{{< /slide >}}
{{< /slider >}}

{{< edge shape="zigzag" size="small" >}}

The zigzag is an SVG file of this site: `assets/edges/zigzag.svg`.

{{< heading text="Columns and buttons" id="columns" >}}

{{< columns ratio="2:1" middle="true" >}}
{{< column >}}
### Two thirds

Text in columns is regular **Markdown**, including [links](/contact/) and lists:

- side by side on a desktop
- stacked on a phone

{{< button text="Get in touch" link="/contact/" icon="mail" >}}
{{< button text="Outline" link="/elements/" style="outline" >}}
{{< /column >}}
{{< column center="true" >}}
{{< image src="images/sunset.jpg" style="round" width="260" alt="Sunset over the hills" >}}
{{< /column >}}
{{< /columns >}}

{{< heading text="Images" id="images" >}}

{{< columns ratio="1:1:1" >}}
{{< column >}}{{< image src="images/alps.jpg" caption="No style" >}}{{< /column >}}
{{< column >}}{{< image src="images/aurora.jpg" caption="frame" style="frame" >}}{{< /column >}}
{{< column >}}{{< image src="images/sunset.jpg" caption="shadow" style="shadow" >}}{{< /column >}}
{{< /columns >}}

{{< heading text="Tiles" id="tiles" >}}

{{< tiles columns="4" >}}
{{< tile image="images/alps.jpg" caption="Mountains" >}}
{{< tile text="Out and about" >}}
{{< tile image="images/sunset.jpg" caption="Evening" >}}
{{< tile text="Far up north" >}}
{{< /tiles >}}

{{< heading text="Cards" id="cards" >}}

{{< cards >}}
{{< card title="Menu" subtitle="Changes every week" link="/contact/" image="images/sunset.jpg" >}}
{{< card title="Events" link="/contact/" color="#c2571a" >}}
{{< card title="Gallery" subtitle="Twelve layouts" link="/galleries/" image="images/aurora.jpg" color="#7a3b8f" >}}
{{< /cards >}}

{{< heading text="Tabs" id="tabs" >}}

{{< tabs >}}
{{< tab title="Rooms" >}}Content with **Markdown**. Without JavaScript all tabs are shown one below the other.{{< /tab >}}
{{< tab title="Prices" >}}
| Room | Price |
| --- | --- |
| Single | 60 € |
| Double | 90 € |
{{< /tab >}}
{{< tab title="Directions" >}}Take the second exit and follow the signs.{{< /tab >}}
{{< /tabs >}}
