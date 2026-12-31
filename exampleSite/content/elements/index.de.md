---
title: Bausteine
banner: images/alps.jpg
---

{{< heading text="Animierte Ebenen" id="animations" >}}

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
{{< slide image="images/sunset.jpg" title="Beim Zurückgehen|läuft alles noch einmal" align="left" >}}{{< /slide >}}
{{< /slider >}}

{{< edge shape="zigzag" size="small" >}}

Die Zacken sind eine SVG-Datei dieser Site: `assets/edges/zigzag.svg`.

{{< heading text="Spalten und Knöpfe" id="columns" >}}

{{< columns ratio="2:1" middle="true" >}}
{{< column >}}
### Zwei Drittel

Text in Spalten ist normales **Markdown**, auch mit [Links](/contact/) und Listen:

- am Desktop nebeneinander
- auf dem Handy untereinander

{{< button text="Schreiben Sie uns" link="/contact/" icon="mail" >}}
{{< button text="Kontur" link="/elements/" style="outline" >}}
{{< /column >}}
{{< column center="true" >}}
{{< image src="images/sunset.jpg" style="round" width="260" alt="Sonnenuntergang über den Hügeln" >}}
{{< /column >}}
{{< /columns >}}

{{< heading text="Bilder" id="images" >}}

{{< columns ratio="1:1:1" >}}
{{< column >}}{{< image src="images/alps.jpg" caption="Ohne Stil" >}}{{< /column >}}
{{< column >}}{{< image src="images/aurora.jpg" caption="Rahmen" style="frame" >}}{{< /column >}}
{{< column >}}{{< image src="images/sunset.jpg" caption="Schatten" style="shadow" >}}{{< /column >}}
{{< /columns >}}

{{< heading text="Kacheln" id="tiles" >}}

{{< tiles columns="4" >}}
{{< tile image="images/alps.jpg" caption="Berge" >}}
{{< tile text="Draußen unterwegs" >}}
{{< tile image="images/sunset.jpg" caption="Abend" >}}
{{< tile text="Hoch im Norden" >}}
{{< /tiles >}}

{{< heading text="Karten" id="cards" >}}

{{< cards >}}
{{< card title="Speisekarte" subtitle="Jede Woche neu" link="/contact/" image="images/sunset.jpg" >}}
{{< card title="Feiern" link="/contact/" color="#c2571a" >}}
{{< card title="Galerie" subtitle="Zwölf Layouts" link="/galleries/" image="images/aurora.jpg" color="#7a3b8f" >}}
{{< /cards >}}

{{< heading text="Reiter" id="tabs" >}}

{{< tabs >}}
{{< tab title="Zimmer" >}}Inhalt mit **Markdown**. Ohne JavaScript stehen alle Reiter untereinander.{{< /tab >}}
{{< tab title="Preise" >}}
| Zimmer | Preis |
| --- | --- |
| Einzelzimmer | 60 € |
| Doppelzimmer | 90 € |
{{< /tab >}}
{{< tab title="Anfahrt" >}}Zweite Ausfahrt nehmen und den Schildern folgen.{{< /tab >}}
{{< /tabs >}}

{{< heading text="Rezensionen" id="reviews" >}}

{{< reviews >}}

{{< reviews layout="grid" columns="3" limit="3" lines="0" summary="false" >}}

{{< heading text="Landkarte" id="map" >}}

{{< map file="maps/places.geojson" list="true" >}}
{{< marker lat="52.5219" lon="13.4132" title="Unser Haus" description="Frühstück ab 7 Uhr, Parkplätze im Hof" link="/contact/" icon="bed-double" color="#c2571a" >}}
{{< /map >}}

{{< heading text="Teaser" id="teasers" >}}

{{< teasers >}}
{{< teaser image="images/lake.jpg" subtitle="Abkühlung gefällig?" title="Schwimmen vor dem Frühstück, direkt vor der Tür" link="/services/" >}}
{{< teaser image="images/city.jpg" subtitle="Entdecken Sie die Region" title="Lichter der Stadt" link="/services/advice/" >}}
{{< teaser image="images/balloons.jpg" subtitle="Früh auf" title="Bei Sonnenaufgang starten hinter dem Haus die Ballone" link="/services/delivery/" >}}
{{< /teasers >}}

{{< heading text="Angebote" id="offers" >}}

{{< offers full="true" >}}
{{< offer image="images/lake.jpg" title="Woche am See" link="/contact/" images="images/coast.jpg, images/forest.jpg, images/balloons.jpg" >}}
{{< offer image="images/forest.jpg" title="Auszeit im Wald" text="Drei Nächte mit Frühstück" badge="ab 189 €" link="/contact/" images="images/*.jpg" >}}
{{< offer image="images/coast.jpg" title="Küstentour" link="/contact/" button="Jetzt buchen" images="images/sunset.jpg, images/lake.jpg" >}}
{{< offer image="images/balloons.jpg" title="Ballonfahrt" link="/services/" >}}
{{< /offers >}}

{{< heading text="Hero-Bild" id="hero" >}}

{{< hero image="images/forest.jpg" title="Urlaub im Wald" text="Frische Luft, lange Wege und abends ein warmer Ofen" overlay="50" ornament="sun" ornamentColor="#c4523c" >}}
{{< button text="Zu den Angeboten" link="/contact/" style="large" >}}
{{< searchbar action="/contact/" color="#4a7d1f" >}}
{{< searchfield name="arrival" label="Check-in" type="date" value="today" >}}
{{< searchfield name="nights" label="Nächte" type="select" options="1=1 Nacht|2=2 Nächte|3=3 Nächte|7=1 Woche" >}}
{{< searchfield name="guests" label="Gäste" type="select" options="1-1=1 Zimmer / 1 Erwachsener|1-2=1 Zimmer / 2 Erwachsene|2-4=2 Zimmer / 4 Erwachsene" value="1-2" >}}
{{< /searchbar >}}
{{< /hero >}}
