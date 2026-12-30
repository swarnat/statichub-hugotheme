---
title: Kontakt
---

{{< form name="Kontakt" privacy="/contact/" >}}
{{< field name="firstname" label="Vorname" >}}
{{< field name="lastname" label="Nachname" required="true" >}}
{{< field name="email" label="E-Mail" type="email" required="true" >}}
{{< field name="topic" label="Thema" type="select" options="Frage|Buchung|Rückmeldung" >}}
{{< field name="message" label="Nachricht" type="textarea" required="true" >}}
{{< /form >}}
