# Several languages

The theme uses Hugo's *translation by file name*: the translation lies next to the original and has the language in its name.

```text
content/
├── _index.md                 English (default language)
├── _index.de.md              German
└── services/
    └── advice/
        ├── index.md
        ├── index.de.md
        └── team.jpg          used by both
```

Pictures in the folder belong to all languages. A picture with text in it can have a version of its own: `price-list.jpg` and `price-list.de.jpg`.

A page that exists only in the second language does not see pictures without a language in their name. Name them `team.de.jpg`, or put them in `assets/`.

## Setting it up

```yaml
defaultContentLanguage: en

languages:
  en:
    languageName: English
    languageCode: en
    weight: 1
  de:
    languageName: Deutsch
    languageCode: de
    weight: 2
    title: Musterhaus
    params:
      footer:
        copyright: Musterhaus
    menus:
      main:
        - { name: Leistungen, pageRef: /services, weight: 10 }
        - { name: Kontakt, pageRef: /contact, weight: 20 }
```

The default language keeps its addresses (`/services/`), the other one gets a folder (`/de/services/`). Existing links therefore stay valid when you add a language.

Under a language you only write what differs: `title`, `params` and `menus`. Everything else applies to all languages. Lists such as `footer.columns` are replaced as a whole. A language with its own `menus` needs all entries of its menus.

If German is the default, set `defaultContentLanguage: de` and use `index.md` for German and `index.en.md` for English.

## Links

Write internal links without the language, everywhere: in shortcodes, in Markdown, in menus and in the configuration.

```hugo
{{</* button text="Kontakt" link="/contact/" */>}}
```

On a German page this leads to `/de/contact/`. If the page is not translated yet, the link leads to the version that exists.

## Language switcher

![Page with the language switcher in the menu](/screenshots/languages.webp)

It appears by itself as soon as there are two languages, and also in the mobile menu. It leads to the same page in the other language. If there is no translation, it leads to the home page of that language.

```yaml
params:
  header:
    languages: topbar      # menu | topbar | none
```

## Texts outside of pages

- Labels of the theme such as "Next" or "Close" exist in German and English.
- Notes in the [opening hours](/opening-hours) can have one text per language. Days are translated automatically.
- The name of a form and its `privacy` link are part of the page, so they are translated with it.

Search engines find the translations through `hreflang` entries. The theme adds them to every page that exists in more than one language.
