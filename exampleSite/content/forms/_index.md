---
title: Forms
---

{{< heading text="Steps" id="steps" >}}

{{< form name="Job application" design="classic" privacy="/contact/" submit="Send application" >}}
{{< step title="Personal details" >}}
{{< field name="firstname" label="First name" required="true" >}}
{{< field name="lastname" label="Last name" required="true" >}}
{{< field name="email" label="E-mail" type="email" required="true" >}}
{{< field name="phone" label="Telephone" type="tel" >}}
{{< /step >}}
{{< step title="Application" >}}
{{< field name="position" label="Vacancy" type="select" options="Developer|Support|Administration|Speculative application" required="true" wide="true" >}}
{{< field name="focus" label="Which area do you want to work in?" showIf="position=Speculative application" required="true" wide="true" >}}
{{< field name="experience" label="Professional experience" type="select" options="None|1–3 years|3–5 years|More than 5 years" >}}
{{< field name="start" label="Earliest start date" type="date" >}}
{{< field name="cv" label="Curriculum vitae" type="file" accept=".pdf" help="One PDF, at most 10 MB." required="true" >}}
{{< /step >}}
{{< step title="Confirm" >}}
Use **Back** to review your entries. We store your application only for this application process.

{{< field name="contact" label="How may we contact you?" type="radio" options="By e-mail|By phone" look="buttons" required="true" >}}
{{< /step >}}
{{< /form >}}

{{< heading text="Columns" id="columns" >}}

{{< form name="Address" >}}
{{< columns ratio="3:1" >}}
  {{< column >}}
    {{< field name="street" label="Street" >}}
  {{< /column >}}
  {{< column >}}
    {{< field name="number" label="Number" >}}
  {{< /column >}}
{{< /columns >}}
{{< columns ratio="1:2:1" >}}
  {{< column >}}
    {{< field name="zip" label="Postcode" >}}
  {{< /column >}}
  {{< column >}}
    {{< field name="city" label="City" >}}
  {{< /column >}}
  {{< column >}}
    {{< field name="country" label="Country" type="select" options="Austria|Germany|Switzerland" >}}
  {{< /column >}}
{{< /columns >}}
{{< /form >}}

{{< heading text="Fields" id="fields" >}}

{{< form name="All fields" >}}
{{< field name="url" label="Website" type="url" placeholder="https://" >}}
{{< field name="time" label="Time" type="time" >}}
{{< field name="guests" label="Guests" type="number" min="1" max="20" value="2" help="Groups up to 20 people" >}}
{{< field name="budget" label="Budget per person" type="range" min="10" max="100" step="5" value="40" >}}
{{< field name="occasion" label="Occasion" type="radio" options="Birthday|Wedding|Company event|Other" look="buttons" >}}
{{< field name="details" label="What are you planning?" showIf="occasion=Other" required="true" wide="true" >}}
{{< field name="extras" label="Extras" type="checkbox" options="Music|Flowers|Overnight stay" look="inline" >}}
{{< field name="callback" label="Please call me back" type="checkbox" >}}
{{< field name="phone" label="Telephone" type="tel" requiredIf="callback" help="Only needed if we should call you" >}}
{{< field name="message" label="Message" type="textarea" maxlength="1000" >}}
{{< /form >}}
