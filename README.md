# Demokratiløftet – nettside

Statisk nettside bygget med [Eleventy](https://www.11ty.dev/). Meny, bunntekst og alle lister ligger på ett sted hver, og sidene bygges fra dem.

## Kom i gang

```
npm install
npm start        # forhåndsvisning med automatisk oppdatering
npm run build    # bygger ferdige sider til dist/
```

Innholdet i `dist/` er vanlige HTML-filer. De kan åpnes direkte i nettleseren eller legges ut på hvilken som helst webhotell (for eksempel Vercel eller Netlify, med `npm run build` som byggekommando og `dist` som mappe).

## Hvor ting ligger

| Vil du endre … | Rediger |
|---|---|
| Menyen, knappen «Meld interesse», lenkene i bunnteksten | `src/_data/site.json` |
| Byggeklossene på Verktøykassen-siden | `src/_data/blocks.json` |
| Utviklersiden (arkitektur, kom i gang) | `src/utviklere.njk`. Pakketabellen hentes fra `tech` og `license` i `blocks.json` |
| Deltakere, logoer og teksten som vises når man holder over en logo | `src/_data/partners.json` (logofiler i `src/assets/logos/`) |
| Saker under «I media» | `src/_data/media.json` |
| Ofte stilte spørsmål | `src/_data/faq.json` |
| Felles oppsett for alle sider (hode, meny, bunntekst) | `src/_includes/base.njk` |
| De to app-kortene (sosialt nettverk og grupper) | `src/_includes/apps.njk` |
| Tidslinjen (vises både på forsiden og på Verktøykassen-siden) | `src/_includes/tidslinje.njk` |
| Farger, skrift og utseende | `src/assets/style.css` |
| Teksten på en side | `src/index.njk`, `verktoykassen.njk`, `utviklere.njk`, `bli-med.njk` (med «Støtt arbeidet» nederst), `om.njk` |

## Vanlige endringer

**Ny byggekloss:** legg til en linje i riktig gruppe i `blocks.json`:

```json
{ "name": "Navn", "desc": "Én setning om hva den gjør.", "repo": "navn-pa-github-repo" }
```

Bruk `"soon": true` for det som kommer i hovedprosjektet, og `"url"` i stedet for `"repo"` for lenker utenfor GitHub.

**Ny side:** lag en ny `.njk`-fil i `src/` med samme toppfelt (`layout`, `title`, `permalink`, `description`) som de andre sidene, og legg den til i `nav` i `site.json` hvis den skal i menyen.

## Gjenstår

Gule merker (`<mark class="gap">`) viser innhold som mangler, mest i delen «Støtt arbeidet» nederst på Bli med-siden: tall med kilder, effektmål, driftsmodell, teamet og et sitat. E-postadressen og MU-profilen i bunnteksten ligger under `contact` i `src/_data/site.json`.

## Universell utforming

Siden er testet mot WCAG 2.1 og 2.2 nivå AA med axe-core, på 1200, 375 og 320 piksler bredde, i lys og mørk modus. Slik tester du på nytt:

1. Kjør `npm start` og åpne http://localhost:8080.
2. Kopier `node_modules/axe-core/axe.min.js` til `dist/`, last den inn på siden og kjør `axe.run()` i nettleserkonsollen.
3. Slett `dist/axe.min.js` etterpå.

Husk også å teste med tastatur (Tab, Enter, Esc) og en skjermleser. Det kan ikke et verktøy gjøre for deg.

## Delingsforhåndsvisning

Når noen deler en lenke til siden, viser sosiale medier bildet `src/assets/og.png` (1200 × 630 piksler), tittelen og beskrivelsen (`description` øverst i hver side). Nettadressen står som `url` i `src/_data/site.json`, og er nå GitHub Pages-adressen. Bytt den til demokratiloftet.no når siden flyttes dit. Den må stemme med adressen siden faktisk ligger på, ellers vises ikke bildet.

## Publisering

Siden publiseres automatisk med GitHub Pages hver gang noe legges på `main` (se `.github/workflows/pages.yml`). Adressen er https://devottaenzo.github.io/demokratiloftet-nettside/
