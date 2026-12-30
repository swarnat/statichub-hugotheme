# Forms

```hugo
{{< form name="Room enquiry" privacy="/privacy/" >}}
{{< field name="firstname" label="First name" >}}
{{< field name="lastname" label="Last name" required="true" >}}
{{< field name="email" label="E-mail" type="email" required="true" >}}
{{< field name="room" label="Room" type="select" options="Single|Double|Family" >}}
{{< field name="message" label="Message" type="textarea" >}}
{{< /form >}}
```

![Contact form](/screenshots/form.webp)

| `form` | Meaning |
| --- | --- |
| `name` | Subject, required |
| `privacy` | Link to the privacy policy. Adds a checkbox that has to be ticked. |

| `field` | Meaning |
| --- | --- |
| `name` | Technical name, required, unique within the form |
| `label` | Label, required |
| `type` | `text` (default), `email`, `tel`, `date`, `number`, `textarea`, `select` |
| `options` | Choices for `select`, separated by a vertical bar |
| `required` | `"true"` makes the field mandatory |
| `wide` | `"true"` uses the full width. `textarea` always does. |

Browsers fill in fields named `firstname`, `lastname`, `name`, `phone`, `email` and `street`. The German names `vorname`, `nachname`, `telefon` and `strasse` work too.

## Where the data goes

A static site cannot send e-mail. Set an address that accepts a form POST:

```yaml
params:
  forms: { action: "https://forms.example.org/submit" }
```

Until then, the button is locked and a note is visible.

The receiver gets all fields plus:

| Field | Content |
| --- | --- |
| `_form` | The `name` of the form |
| `privacy` | `yes`, if the checkbox is used |
| `_website` | Spam trap. Visitors do not see this field. **Discard every submission in which it is filled in.** |
