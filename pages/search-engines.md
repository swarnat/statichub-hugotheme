# Search engines

The theme describes your business in a form that search engines read (JSON-LD, [schema.org](https://schema.org)). Visitors do not see it. It helps Google show the address, opening hours and events correctly; whether and how it does so is up to Google.

## Your business

```yaml
params:
  business:
    type: [Hotel, Restaurant]
    street: 1 Sample Street
    postalCode: "12345"
    city: Sampletown
    phone: "+49 1234 567890"
```

| `params.business` | Meaning | Default |
| --- | --- | --- |
| `street`, `postalCode`, `city` | Required | |
| `region`, `country` | Country as two letters | –, `DE` |
| `type` | One or several [types of schema.org](https://schema.org/LocalBusiness#subtypes), such as `Hotel`, `Restaurant`, `Bakery`, `Dentist` | `LocalBusiness` |
| `name` | Name of the business | title of the site |
| `phone` | With the country code | |
| `email` | | |
| `lat`, `lon` | Position | |
| `image` | Picture in `assets/` | |
| `priceRange` | For example `€€` | |
| `menu` | Page or PDF with the menu of a restaurant | |
| `links` | Your profiles elsewhere, as a list of addresses | |
| `hours` | `false` leaves out the [opening hours](/opening-hours) | `true` |

The data is on the start page of every language. Without `params.business` there is none.

## What else is included

| Data | Where | Condition |
| --- | --- | --- |
| Opening hours | Start page | `data/opening-hours.json` exists |
| [Events](/shortcodes/events), up to 30 | Page with the shortcode | `params.business` is set, because Google requires an address |
| Path of the page | All other pages | none |

Reviews are left out on purpose: Google does not show stars that a business publishes about itself.

## Checking

Enter the address of your page into the [Rich Results Test](https://search.google.com/test/rich-results) by Google. Title and description of a page are set in its [front matter](/pages-and-images).
