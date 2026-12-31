---
title: Termine
banner: images/sunset.jpg
---

Alle Termine kommen aus einer Datei, `data/events.json`. Vergangene verschwinden von selbst, ein Klick zeigt die Einzelheiten.

{{< heading text="Liste" id="list" >}}

{{< events limit="5" >}}

{{< heading text="Datumskachel" id="badge" >}}

{{< events layout="badge" limit="4" >}}

{{< heading text="Karten" id="cards" >}}

{{< events layout="cards" limit="3" >}}

{{< heading text="Bild rechts" id="image" >}}

{{< events layout="image" limit="6" >}}

{{< heading text="Zeitstrahl" id="timeline" >}}

{{< events layout="timeline" limit="5" category="Draußen" >}}

{{< heading text="Monat" id="month" >}}

{{< events layout="month" >}}
