# Validation history

## Previous snapshot — 30 November 2026

- Static production build and local preview build pass.
- Node syntax checks pass for main.js, property.js and build.mjs.
- All internal anchor targets exist and IDs are unique.
- All referenced local assets and gallery photos exist.
- New brand, copy, charges, contact addresses, domain metadata and site plan are present.
- No original PDFs or private notes in deployment output.
- Production indexing/robots/sitemap validated; local preview remains noindex.
- Desktop browser inspected: hero and contact layouts, no horizontal overflow, both mailto addresses, gallery open/next/close and opt-in map activation.
- Map source activates correctly; external Google Maps rendering is subject to network availability and was not verified as fully rendered in the remote browser.
- Mobile responsive CSS retained and extended for new sections; an actual mobile-device/browser QA pass has not been performed.
- No GitHub push, Cloudflare deployment or DNS change was performed as of this previous snapshot.

Open content items: parking count, property-tax amount, final publisher/legal details. Owner email spelling retained exactly as supplied.

## Photo correction

The site now uses exactly the nine photographs in assets/b1 (five interiors, four exteriors). All old exported photos were removed from public and deployment output. Source bytes are copied unchanged and checked by SHA-256. The gallery includes all nine files. Hero and inline sections use this same source set. The site-plan document is retained separately.

## Actual floor-plan replacement

The prior simplified SVG diagram was replaced with the supplied actual plan. plan-etage.svg embeds the original PNG bytes and overlays only x=580–775, y=425–475 with the original cyan background (#c6ffff), covering BUREAUX FOGG II / R+3. No geometry, linework or other annotations were redrawn. Stale simplified-plan wording and date were removed.


Two-plan preview update: the former single floor-plan asset is replaced by the two new original PNGs (overview and stair/sanitary detail), copied without modification. They are adjacent on desktop, stacked on narrow screens, and open in a viewport-filling accessible dialog with previous/next, Escape/close and original-pixel-size scrolling. The two-plan preview was accepted and is included in this release.

Final viewer checks: both plan cards open their corresponding original PNGs; detail viewer fills the browser viewport; original-size zoom renders 1600 source pixels at 1600 CSS pixels; close controls work. Build and JavaScript syntax checks pass.


## Live-site annotation update — 30 November 2026

- Updated the hero status label, removed the repeated “lumineux” from the intro strip, and changed the highlights title to “POINTS FORTS”.
- The footer Google Maps iframe now loads automatically as it approaches the viewport; its third-party data disclosure reflects the automatic load.
- The user requested a direct commit to GitHub `main` for these changes. No DNS or hosting settings are changed.
- No additional build or browser verification was run for this update.


## Live-site annotation update — 1 December 2026

- Simplified the presentation, photo, floor-plan, site, conditions and contact headings and copy per the owner’s annotations.
- Removed the standalone Situation section and navigation link; folded the site-plan description and image into Le Site, while retaining the embedded footer map.
- Removed duplicate contact labeling and the financial footnote. Charges remain listed as a standard row in the financial-terms table.
- No build or browser verification was run for this update.


## Heading style revision — 1 December 2026

- Applied the hero title’s serif family and responsive size to section headings, aligned them left, and restored a short rust separator line before each.
- Changed numbered headings to sentence case, standardized the floor-plan heading as “03 / Plan du plateau,” and numbered Contact “06 / Contact.”
- No build or browser verification was run for this update.


## Presentation section refinement — 1 December 2026

- Moved the divisibility copy under the presentation subtitle and removed its redundant contact link.
- Left-aligned the ERP and parking notes and removed number/slash prefixes from section headings while keeping the divider rules.
- No build or browser verification was run for this update.


## Heading alignment correction — 1 December 2026

- Removed the extra centered max-width inset from the Le site and Conditions heading wrappers so both align to the common page content edge.
- No build or browser verification was run for this update.


## Points forts and plan CTA update — 1 December 2026

- Replaced decorative arrows in the Points forts list with round bullets.
- Removed the redundant plan-section contact button.
- No build or browser verification was run for this update.


## Hero copy and section simplification — 1 December 2026

- Replaced the hero description with the final property copy supplied by the owner and split the short headline across two lines.
- Removed repeated presentation details and the plan section’s explanatory sentence.
- Removed the separate site section and its navigation link. The exterior photograph was already included in the Photos gallery.
- No build or browser verification was run for this update.


## Section order adjustment — 1 December 2026

- Moved Conditions directly after Caractéristiques and before Photos, and reordered the matching navigation links.
- No build or browser verification was run for this update.


## Hero copy update — 1 December 2026

- Replaced the hero body copy and changed its descriptor to “Local professionnel à louer.”
- Used 281 m² after the user corrected the supplied 181 m² typo; standardized the station name as Arcueil-Cachan.
- No build or browser verification was run for this update.
