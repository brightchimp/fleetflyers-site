# Fleet Flyers website

The club website for Fleet Flyers Basketball Club. It's a plain static site with no dependencies: one Node script turns the files in `src/` into HTML in `_site/`.

## Run it locally

```bash
node build.mjs
```

```bash
cd _site && python3 -m http.server 8000
```

Then open http://localhost:8000.

## Update it each season

Most changes are edits to the data files. You shouldn't need to touch the page code.

| To change | Edit |
| --- | --- |
| Training times | `src/data/timetable.json` |
| Venues and addresses | `src/data/venues.json` |
| Teams and age groups | `src/data/teams.json` |
| Coaches and bios | `src/data/coaches.json` |
| Season, email, phone, social links, Spond link, partners | `src/data/site.json` |

### Quotes and coach photos

- **Quotes** on the home page come from `src/data/quotes.json`. Entries marked `"draft": true` are placeholders and never appear on the live site. Replace them with real quotes (with permission) and remove `"draft": true`. To preview the drafts locally, run `DRAFTS=1 node build.mjs`. If there are no non-draft quotes, the section doesn't appear.
- **Coach photos:** put a portrait in `src/img/` and add `"photo": "coach-dan.jpg"` to that coach in `coaches.json`. Coaches without a photo get their initial in varsity lettering.

The shot list for a club photo session is in [docs/photo-brief.md](docs/photo-brief.md).

Page wording lives in `src/pages/`, one file per page. Styles are in `src/css/site.css`, and the header and footer are in `src/layout.mjs`.

## Preview on GitHub Pages

`.github/workflows/pages.yml` builds and publishes the site on every push to `main`. Turn it on once in the repo's **Settings > Pages > Source: GitHub Actions**.

Without a custom domain, Pages serves the site under `/fleetflyers-site/`. The workflow passes that path to the build as `BASE`, so links still work. The taster form doesn't send anything on Pages, because form handling only works on Netlify.

## Hosting (Netlify)

`netlify.toml` tells Netlify to run `node build.mjs` and publish `_site`. Connect the GitHub repo in Netlify and every push to the main branch redeploys the site.

The taster booking form uses Netlify Forms. Once the site is deployed, go to **Forms** in Netlify and add an email notification so that bookings reach the club inbox.

## To check before going live

- **Spond link:** `site.json` points to spond.com, not the club's group.
- **Robert May's School address** in `venues.json`: not taken from the current site.
- **Partners:** Courtmoor School and SSAFA have no links, and the list needs confirming.
- **Membership fees:** the site doesn't give them yet.
- **3x3:** event details, once they're known.
- **Safeguarding:** wording on the About page, plus a named welfare officer if the club has one.
- **Domain:** move fleetflyers.co.uk from Wix to Netlify only once Dan approves.
