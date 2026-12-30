# Getting started

You need Hugo **extended**, version 0.144 or newer. Nothing else has to be installed.

## Look at the demo

```bash
git clone https://github.com/swarnat/statichub-hugotheme.git hugo-statichub
cd hugo-statichub/exampleSite
hugo server
```

The folder has to be called `hugo-statichub`, because the demo looks for the theme under that name. The first build converts all pictures and takes a while. After that they come from Hugo's cache.

![Start page of the demo](/screenshots/home.webp)

## Create a site

Add the theme as a Git submodule. Each site then stays on a fixed version until you update it.

```bash
hugo new site my-site && cd my-site
git init
git submodule add https://github.com/swarnat/statichub-hugotheme.git themes/hugo-statichub
```

Replace `hugo.toml` with a `hugo.yaml`:

```yaml
baseURL: https://www.example.org/
title: My site
languageCode: en
defaultContentLanguage: en
theme: hugo-statichub

# Required. Hugo does not take this setting from a theme.
# Without it, shortcodes inside other shortcodes disappear.
markup: { goldmark: { renderer: { unsafe: true } } }

menus:
  main:
    - { name: Rooms, pageRef: /rooms, weight: 10 }
    - { name: Contact, pageRef: /contact, weight: 20, params: { button: true } }
```

Then write the start page in `content/_index.md`:

```hugo
---
title: My site
header: { mode: transparent }
---

{{< slider height="full" >}}
{{< slide image="house.jpg" title="Welcome" text="Good to see you" >}}
{{< /slide >}}
{{< /slider >}}

{{< edge shape="wave" >}}

# About us

Regular **Markdown** goes here.
```

Put `house.jpg` next to `_index.md` and run `hugo server`.

## Update the theme

```bash
git submodule update --remote themes/hugo-statichub
hugo --panicOnWarning
git add themes/hugo-statichub && git commit -m "Update theme"
```

`--panicOnWarning` stops the build when a shortcode or icon is missing, so problems show up before you publish. If your site still uses the German shortcode names, see [Migrating to English names](/migration).

::: tip Cloning a site
Submodules are not cloned by default. Use `git clone --recurse-submodules`, or run `git submodule update --init` afterwards.
:::
