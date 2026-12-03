# Les Ateliers Blancs website

- French public copy; preserve the current visual direction.
- B1 only: building 1, 19 rue de la Gare, 94230 Cachan, 3rd and last floor. B2 is rented and is not part of the offer.
- User-supplied marketing copy dated 30 November 2026 supersedes prior placeholders: use public area 281 m² (exact source figure 281.3 m²), reversible air conditioning, private accessible sanitary facilities, ERP category 5, secured new building, station proximity and future line 15.
- Financial and technical data live in src/property.js. Charges: 31 € HT/m²/year, excluding private electricity. Rent: 220 € HT HC/m²/year; rent-free period negotiable according to tenant's project. Parking: 1,080 € HT/place/year; count unknown. Deposit: 3 months HT HC. Quarterly advance payments, VAT, annual ILAT and separate use-dependent office tax retained from earlier supplied facts. Property-tax amount remains unconfirmed.
- Brand Les Ateliers Blancs; domain lesateliersblancs.com. Owner names and two direct contact email addresses are supplied by the user. Preserve email spelling exactly.
- Never expose original financing PDFs or internal notes. public/images/plan-du-site.webp is the approved-scope visitor-facing rendered layout excerpt.
- The footer Google Maps iframe loads automatically as it approaches the viewport; keep its third-party data disclosure accurate. Direct mail links only; no form backend or analytics.
- Build local preview: node scripts/build.mjs. Production for GitHub/Cloudflare Pages: node scripts/build.mjs --production; output dist.
- Do not modify DNS or hosting settings unless explicitly authorized. The user has explicitly requested direct GitHub commits for annotation changes; a push to the production branch may trigger the repository’s existing deployment automation.

- Photos: use every photo from assets/b1 and no others. Copy source bytes unchanged at build time. The hero, inline photos and gallery must all use /images/b1/. Preserve the site-plan document separately.

- Floor plans: use public/images/plan-plateau-complet.png and public/images/plan-escalier-sanitaires.png unchanged. Show both adjacent on desktop with the full-screen viewer and original-size zoom. Do not regenerate or simplify the technical linework.
