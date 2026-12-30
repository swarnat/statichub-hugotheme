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

| `form` | Meaning | Default |
| --- | --- | --- |
| `name` | Subject, required | |
| `design` | One of the [designs](#designs) | `classic`, or `params.forms.design` |
| `columns` | Fields side by side, `1` to `3` | `2` |
| `progress` | Progress display of [steps](#steps) | `numbers`, guided card `bar` |
| `submit` | Label of the button | Send |
| `privacy` | Link to the privacy policy. Adds a checkbox that has to be ticked. | |

Between the fields you can write regular Markdown. Leave an empty line above and below it.

## Steps

```hugo
{{< form name="Job application" privacy="/privacy/" >}}
{{< step title="Personal details" >}}
{{< field name="email" label="E-mail" type="email" required="true" >}}
{{< /step >}}
{{< step title="Application" >}}
{{< field name="cv" label="Curriculum vitae" type="file" accept=".pdf" >}}
{{< /step >}}
{{< /form >}}
```

![Second of three steps with messages at two fields](/screenshots/form-steps.webp)

`step` has one parameter, the required `title`. It stands directly inside `form`.

- "Next" checks the current step first. The first field with a problem gets the focus.
- "Back" and a click on a finished step go back without a check. Nothing that was entered gets lost.
- The privacy checkbox appears in the last step.
- Without JavaScript, all steps are shown one below the other as one long form.

| `progress` | Display |
| --- | --- |
| `numbers` | Numbered circles |
| `dots` | Small dots |
| `bar` | One bar per step |
| `text` | "Step 2 of 3: Application" |

## Columns

Fields are arranged in two columns by default. `wide="true"` gives a field the full width.

For other proportions, use [`columns`](/shortcodes/structure#columns) inside the form or a step:

```hugo
{{< columns ratio="3:1" >}}
  {{< column >}}
    {{< field name="street" label="Street" >}}
  {{< /column >}}
  {{< column >}}
    {{< field name="number" label="Number" >}}
  {{< /column >}}
{{< /columns >}}
```

![Address with columns of different width](/screenshots/form-columns.webp)

The width of the form decides, not the width of the screen: below 480 pixels, everything is placed one below the other.

## Fields

![All kinds of fields](/screenshots/form-fields.webp)

| `field` | Meaning |
| --- | --- |
| `name` | Technical name, required, unique within the form. Letters, digits, `-` and `_`. |
| `label` | Label, required except for `hidden` |
| `type` | See below, default `text` |
| `required` | `"true"` makes the field mandatory |
| `help` | Hint below the field |
| `placeholder` | Example in the empty field |
| `value` | Preset value. For `checkbox` without `options`: the value that is sent, `yes` by default. |
| `wide` | `"true"` uses the full width |
| `options` | Choices, separated by a vertical bar |
| `look` | For `radio` and `checkbox` with `options`: `inline` or `buttons`. Default is a list. |
| `min`, `max`, `step` | Limits for `number`, `range`, `date` (`2027-01-31`) and `time` (`18:30`). The `min` of `number` is `1` unless you set it. |
| `maxlength` | Maximum number of characters |
| `accept`, `multiple` | For `file`: allowed types such as `.pdf,.jpg`, and `"true"` for several files |
| `showIf`, `requiredIf` | See [Conditions](#conditions) |

| `type` | Field |
| --- | --- |
| `text`, `email`, `tel`, `url`, `number`, `date`, `time` | One line. The browser checks the format. |
| `textarea` | Several lines |
| `select` | Drop-down list, needs `options` |
| `radio` | One of several `options` |
| `checkbox` | With `options` several answers, without them a single checkbox. The label may contain Markdown, for example a link. |
| `range` | Slider that shows its value |
| `file` | File upload. The receiver has to support it. |
| `hidden` | Invisible, sends `value` |

Browsers fill in fields named `firstname`, `lastname`, `name`, `company`, `phone`, `email`, `street`, `zip`, `city` and `country`. The German names `vorname`, `nachname`, `firma`, `telefon`, `strasse`, `plz`, `ort` and `land` work too.

## Conditions

```hugo
{{< field name="occasion" label="Occasion" type="radio" options="Birthday|Wedding|Other" >}}
{{< field name="details" label="What are you planning?" showIf="occasion=Other" required="true" >}}
```

| Condition | True if |
| --- | --- |
| `occasion=Other` | the field has this value |
| `occasion=Birthday\|Wedding` | it has one of these values |
| `occasion!=Other` | it does not have this value |
| `callback` | it is filled in or ticked |

`showIf` shows the field only then. A hidden field is neither checked nor sent. `requiredIf` keeps the field visible and makes it mandatory only then. The build stops if a condition names a field that does not exist.

Without JavaScript, such fields are always visible and never mandatory.

## Designs

`design` changes the look, not the fields. The colours are those of your site.

### classic

![Classic](/screenshots/form-classic.webp)

### floating

The label is inside the field and moves up.

![Floating labels](/screenshots/form-floating.webp)

### minimal

![Minimal lines](/screenshots/form-minimal.webp)

### dark-focus

![Dark focus](/screenshots/form-dark-focus.webp)

### guided-card

![Guided card](/screenshots/form-guided-card.webp)

### animated-float

The label settles into the border.

![Animated float](/screenshots/form-animated-float.webp)

### surprise-motion

A line grows below the field, and a tick confirms mandatory fields.

![Surprise motion](/screenshots/form-surprise-motion.webp)

## Where the data goes

A static site cannot send e-mail. Set an address that accepts a form POST:

```yaml
params:
  forms: { action: "https://forms.example.org/submit" }
```

Until then, the button is locked and a note is visible. Steps, conditions and checks can be tried out anyway.

The receiver gets all fields plus:

| Field | Content |
| --- | --- |
| `_form` | The `name` of the form |
| `privacy` | `yes`, if the checkbox is used |
| `_website` | Spam trap, see below |
| `_seconds` | Seconds between opening the page and sending, empty without JavaScript |

Several ticked options arrive as several values with the same name. The checks in the browser are a convenience. **The receiver has to check everything again.**

## Protection against spam

Every form contains the field `_website`. Visitors do not see it, and screen readers and the Tab key skip it. Programs that fill in everything fall for it.

If the field is filled in, the page does not send the form. Many programs send their data without opening the page, though. That is why the receiver has to do this:

- **Discard every submission in which `_website` is filled in.**
- Treat submissions with very few `_seconds` with suspicion, for example less than 3.
