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
