---
title: Hero with booking bar
description: One large picture below a transparent header
banner: none
header: { mode: transparent }
---

{{< hero image="images/forest.jpg" height="full" title="Days in the forest" text="Fresh air, long walks and a warm stove in the evening" overlay="50" ornament="sun" ornamentColor="#c4523c" >}}
{{< button text="See our offers" link="/elements/#offers" style="large" >}}
{{< searchbar action="/contact/" color="#4a7d1f" open="overlay" >}}
{{< searchfield name="arrival" label="Check-in" type="date" value="today" >}}
{{< searchfield name="nights" label="Nights" type="select" options="1=1 night|2=2 nights|3=3 nights|7=1 week" >}}
{{< searchfield name="guests" label="Guests" type="select" options="1-1=1 room / 1 adult|1-2=1 room / 2 adults|2-4=2 rooms / 4 adults" value="1-2" >}}
{{< /searchbar >}}
{{< /hero >}}

{{< edge shape="wave" >}}

`banner: none` in the front matter removes the title area, so that the picture begins at the very top. `header: { mode: transparent }` places the header on it.
