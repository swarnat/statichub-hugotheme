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

{{< heading text="Reviews" id="reviews" >}}

{{< reviews >}}

{{< reviews layout="grid" columns="3" limit="3" lines="0" summary="false" >}}

{{< reviews columns="5"  lines="0" full="true" summary="false" >}}

{{< heading text="Map" id="map" >}}

{{< map file="maps/places.geojson" list="true" >}}
{{< marker lat="52.5219" lon="13.4132" title="Our house" description="Breakfast from 7 a.m., Parking in the courtyard" link="/contact/" icon="bed-double" color="#c2571a" >}}
{{< /map >}}

{{< heading text="Teasers" id="teasers" >}}

{{< teasers >}}
{{< teaser image="images/lake.jpg" subtitle="Need to cool down?" title="A swim before breakfast, right outside the door" link="/services/" >}}
{{< teaser image="images/city.jpg" subtitle="Discover the area" title="City lights" link="/services/advice/" >}}
{{< teaser image="images/balloons.jpg" subtitle="Up early" title="Balloons take off behind the house at sunrise" link="/services/delivery/" >}}
{{< /teasers >}}

{{< heading text="Offers" id="offers" >}}

{{< offers full="true" >}}
{{< offer image="images/lake.jpg" title="Week at the lake" link="/contact/" images="images/coast.jpg, images/forest.jpg, images/balloons.jpg" >}}
{{< offer image="images/forest.jpg" title="Forest retreat" text="Three nights with breakfast" badge="from 189 €" link="/contact/" images="images/*.jpg" >}}
{{< offer image="images/coast.jpg" title="Coast tour" link="/contact/" button="Book now" images="images/sunset.jpg, images/lake.jpg" >}}
{{< offer image="images/balloons.jpg" title="Balloon ride" link="/services/" >}}
{{< /offers >}}

{{< heading text="Hero" id="hero" >}}

{{< hero image="images/forest.jpg" title="Days in the forest" text="Fresh air, long walks and a warm stove in the evening" overlay="50" ornament="sun" ornamentColor="#c4523c" >}}
{{< button text="See our offers" link="/contact/" style="large" >}}
{{< searchbar action="/contact/" color="#4a7d1f" >}}
{{< searchfield name="arrival" label="Check-in" type="date" value="today" >}}
{{< searchfield name="nights" label="Nights" type="select" options="1=1 night|2=2 nights|3=3 nights|7=1 week" >}}
{{< searchfield name="guests" label="Guests" type="select" options="1-1=1 room / 1 adult|1-2=1 room / 2 adults|2-4=2 rooms / 4 adults" value="1-2" >}}
{{< /searchbar >}}
{{< /hero >}}
