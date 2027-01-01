# StaticHub-Theme für Hugo

Konfigurierbares Theme mit den Funktionen, für die sonst Wordpress herhalten muss: Header-Varianten, Mega-Menü,
Hero-Slider, zwölf Galerie-Layouts mit Lightbox, Formulare mit Schritten, Termine, Team, Videos, Karten mit Wegen, Speise- und Preislisten, Zeitstrahl, Fragen und Antworten, Meldungen, Hinweisleisten, strukturierte Daten für Suchmaschinen, Footer-Spalten. Kein npm, kein jQuery, keine externen Server (außer Kachelserver und YouTube, beide erst nach Klick).
Benötigt Hugo **extended** ab 0.144.

**Demo: https://hugo-demo.stefanwarnat.de** · **Dokumentation: https://swarnat.github.io/statichub-hugotheme/**

## Ausprobieren

```bash
cd exampleSite && hugo server
```

`exampleSite` ist eine neutrale Demo mit generierten Bildern. Der Theme-Ordner muss dafür `hugo-statichub` heißen.
Der erste Build rechnet alle Bilder um und dauert länger, danach greift `resources/`.

## Neue Site

Theme als Submodul einbinden, dann ist jede Site auf einen festen Stand gepinnt:

```bash
git submodule add https://github.com/swarnat/statichub-hugotheme.git themes/hugo-statichub
git submodule update --remote themes/hugo-statichub   # später: Theme aktualisieren
```

`theme: hugo-statichub` setzen und in `hugo.yaml` nur überschreiben, was anders sein soll. Alle Standardwerte stehen in
[hugo.yaml](hugo.yaml). Pflicht in der Site-Konfiguration, weil Hugo es nicht aus Themes übernimmt:

```yaml
markup: { goldmark: { renderer: { unsafe: true } } }   # sonst fehlen Bausteine innerhalb von Bausteinen
```

## Veröffentlichen mit StaticHub

Die Demo läuft auf [StaticHub](https://swarnat.github.io/statichub2/): Jeder Push auf `main`, der das Theme oder
`exampleSite` ändert, baut sie mit [demo.yml](.github/workflows/demo.yml) neu und lädt sie über `api.statichub.de` hoch.

Der Workflow taugt auch als Vorlage für eigene Sites:

1. Im StaticHub-Portal ein Deploy-Token für die Domain erzeugen.
2. In GitHub unter *Settings → Environments* die Umgebung `production` anlegen, auf den Branch `main` beschränken und dort
   das Secret `STATICHUB_TOKEN` hinterlegen.
3. Workflow kopieren und `--baseURL`, die Adresse der Umgebung und die Pfade anpassen. Liegt das Theme als Submodul in der
   Site, braucht `actions/checkout` `submodules: true` statt `path`, und `--source` entfällt.

Alle Einstellungen und andere CI-Systeme: [CI/CD mit StaticHub](https://swarnat.github.io/statichub2/ci/#github-actions).

## Dokumentation

Alle Einstellungen, Shortcodes und die zwölf Galerie-Layouts mit Screenshots:
**https://swarnat.github.io/statichub-hugotheme/** (Englisch, Quelltext in [pages/](pages/))

Sites mit den alten deutschen Shortcode-Namen: [Umstellung](pages/migration.md).

## Skill für KI-Agenten

[skills/hugo-theme-statichub](skills/hugo-theme-statichub/SKILL.md) erklärt KI-Agenten alle Bausteine und verweist für
Einzelheiten auf die Dokumentation. In Claude Code genügt es, den Ordner in die Site zu kopieren:

```bash
mkdir -p .claude/skills && cp -r themes/hugo-statichub/skills/hugo-theme-statichub .claude/skills/
```

Der Skill richtet auch neue Sites ein. Dann gibt es das Submodul noch nicht, er muss also vorher für alle Projekte
bereitliegen: denselben Ordner aus einem Klon des Themes nach `~/.claude/skills/` kopieren.

Regeln für die Arbeit am Theme stehen in [AGENTS.md](AGENTS.md).
