---
title: Bausteine
banner: abend.jpg
---

{{< titel text="Animationen" >}}

{{< slider hoehe="mittel" sekunden="5" >}}
{{< slide bild="abend.jpg" >}}
{{< ebene text="oben" x="20" y="20" groesse="5" von="oben" >}}
{{< ebene text="unten" x="50" y="20" groesse="5" von="unten" >}}
{{< ebene text="sanft" x="80" y="20" groesse="5" von="sanft" >}}
{{< ebene text="zoom" x="20" y="50" groesse="5" von="zoom" start="0.6" >}}
{{< ebene text="drehen" x="50" y="50" groesse="5" von="drehen" start="0.6" >}}
{{< ebene text="blende" x="80" y="50" groesse="5" von="blende" start="0.6" >}}
{{< ebene text="wenden" x="33" y="80" groesse="5" von="wenden" start="1.2" >}}
{{< ebene text="eindrehen" x="67" y="80" groesse="5" von="eindrehen" start="1.2" dauer="2" >}}
{{< /slide >}}
{{< slide bild="wald.jpg" titel="Zurückblättern spielt neu ab" >}}{{< /slide >}}
{{< /slider >}}

{{< kante form="zacken" groesse="klein" >}}

Die Zacken sind eine eigene SVG-Datei dieser Site: `assets/kanten/zacken.svg`.

{{< titel text="Galerie" >}}

{{< galerie bilder="*.jpg" hoehe="220" >}}

{{< titel text="Reiter" >}}

{{< tabs >}}
{{< tab titel="Eins" >}}Inhalt mit **Markdown**.{{< /tab >}}
{{< tab titel="Zwei" >}}Noch ein Inhalt.{{< /tab >}}
{{< /tabs >}}
