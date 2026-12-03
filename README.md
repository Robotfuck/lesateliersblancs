# Les Ateliers Blancs

Static French website for the B1 office floor at 19 rue de la Gare, 94230 Cachan.
Domain: https://lesateliersblancs.com/

## Preview locally

Requires Node.js 22+ and Python 3. No npm packages are required.

```sh
node scripts/build.mjs
python3 -m http.server 4173 --directory dist
```

Open http://localhost:4173. The local preview intentionally asks search engines not to index it.

## Deploy through GitHub and Cloudflare Pages

Upload the **contents** of this folder to the root of your GitHub repository. Include `src/`, `public/`, `assets/b1/`, `scripts/`, `package.json` and `.node-version`. Do not upload the original financing PDFs, internal records or the old Git history from the original archive.

In Cloudflare: Workers & Pages → Create application → **Pages** → Connect to Git / Import an existing Git repository. Choose your repository.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Root directory | Leave empty (repository root) |
| Build command | `node scripts/build.mjs --production` |
| Build output directory | `dist` |
| Node.js | 22 (`.node-version` is included) |

Use Pages rather than the Worker deployment form: Pages does not need a Wrangler deploy command. The website is fully static, with no paid services, backend, form API or package dependencies. The Free plan is suitable for this site's static files; domain renewal is separate.

The production build generates `robots.txt` and `sitemap.xml` and enables indexing. Cloudflare branch previews remain noindex when `CF_PAGES_BRANCH` differs from `main`.

Full domain instructions: [DEPLOYMENT.md](DEPLOYMENT.md).

## Content

- `src/index.html`: French copy, layout, direct owner email links, site plan, and location map.
- `src/property.js`: exact source area 281.3 m², rounded public label 281 m², availability, technical/financial terms and photo gallery.
- `src/styles.css`: responsive styles.
- `src/main.js`: gallery/lightbox, mobile navigation, availability state and automatic lazy-loaded Google Maps embed.
- `assets/b1/`: the only photo source: all nine supplied sunny B1 photographs, copied without re-encoding.
- `public/images/`: the visitor-facing site-plan excerpt and actual floor plan.
- The build copies every image from `assets/b1/` to `dist/images/b1/` and fails if the gallery omits any source photograph or lists an obsolete image.

Current owner copy takes priority over older notes: charges are 31 € HT/m²/year excluding private electricity; private PMR sanitary facilities, reversible air conditioning and ERP category 5 are stated in the supplied new copy. Previously supplied technical terms retained: VAT, annual ILAT indexation and separate office tax at 5.95 € HT/m²/year according to use. Property tax remains unconfirmed. Parking count remains unspecified.

Contact addresses are reproduced exactly as supplied, including `constance.diderot@me.com` (Diderot in the address, Disderot in the name). No message is sent by the website: mail links open the visitor's email app. The Google Maps iframe loads automatically as the map section approaches the viewport; Google may receive connection data when it loads. No analytics or enquiry storage is installed.

All previous website photos have been discarded from the site and release. Only the five interior and four exterior photographs in `assets/b1/` are used, including the hero, page sections and gallery. The source PDFs and internal financing notes are not included in this release. The site plan is a rendered excerpt of the supplied plan, not an invented diagram. The floor-plan section uses the two supplied original PNGs: overview and stair/sanitary detail. Both open in a full-screen viewer with original-size zoom.

The live site is at https://lesateliersblancs.com/. Confirm the parking count, property-tax treatment and required publisher/legal information with the owners before updating those items.


Two-plan preview update: the former single floor-plan asset is replaced by the two new original PNGs (overview and stair/sanitary detail), copied without modification. They are adjacent on desktop, stacked on narrow screens, and open in a viewport-filling accessible dialog with previous/next, Escape/close and original-pixel-size scrolling. The two-plan preview was accepted and is included in this release.

