# GitHub → Cloudflare Pages → lesateliersblancs.com

Checked against official documentation on 30 November 2026.

## 1. Upload to GitHub

Create a repository named `lesateliersblancs` (private is supported). Upload the contents of this release to its root and commit to `main`. The root must contain `src`, `public`, `assets/b1`, `scripts` and `package.json` directly; avoid a second nested project folder. Keep `.node-version` when uploading through Git or GitHub Desktop. If the web uploader skips it, set `NODE_VERSION=22` in Cloudflare's build environment.

No secrets or account tokens are required in the repository. This release excludes the original `.git` history, financing PDFs, internal notes and older photographs outside `assets/b1`.

## 2. Import in Cloudflare Pages

Cloudflare dashboard → Workers & Pages → Create application → Pages → Connect to Git (also labelled Import an existing Git repository).

Authorize the selected GitHub repository and select it. Framework: None. Production branch: `main`. Root directory: blank. Build command: `node scripts/build.mjs --production`. Output directory: `dist`.

Select Save and Deploy. Cloudflare gives the project a `pages.dev` hostname. Check photos, contact links, navigation and mobile layout there before connecting the domain. Updates pushed to `main` then trigger a new build. Do not enter a Wrangler deploy command into this Pages workflow.

Cloudflare now recommends Workers for new applications, but its documented Pages Git integration continues to support this static website. This handover uses Pages consistently; no Worker configuration is needed.

## 3. Keep registration at Infomaniak; move DNS management to Cloudflare

For the apex domain `lesateliersblancs.com` (without www), Cloudflare Pages requires a Cloudflare DNS zone and Cloudflare nameservers. No registrar transfer or new domain purchase is required.

1. In Cloudflare, add `lesateliersblancs.com` as a domain/zone and choose the Free plan.
2. Review/import the existing DNS records before switching. Preserve any mail MX records, SPF/DKIM/DMARC TXT records and verification records if present. If DNSSEC is enabled at the registrar, follow Cloudflare's migration instructions for the old DS record before switching, then enable DNSSEC on the new zone after activation.
3. Cloudflare assigns two specific nameservers. Copy exactly those values from your account; they cannot be predetermined in this document.
4. In Infomaniak Manager, open Domains → `lesateliersblancs.com` → DNS Servers → Edit DNS servers → Custom nameservers. Replace the existing nameservers with the two Cloudflare-assigned nameservers and save.
5. Wait for Cloudflare to mark the zone Active. Infomaniak notes propagation may take up to 48 hours.
6. In the Pages project → Custom domains → Set up a domain, add `lesateliersblancs.com`. Let Cloudflare create the appropriate DNS record and provision HTTPS.
7. Add `www.lesateliersblancs.com` through the same Custom domains flow. If desired, create a Cloudflare redirect rule from www to `https://lesateliersblancs.com`, preserving path and query. The site's canonical URL uses the non-www domain.
8. Verify both hostnames over HTTPS and all existing mail services.

Do not guess Cloudflare nameservers or an IP address. Add the custom domain in Pages before manually pointing a DNS record at the Pages hostname. Do not transfer the domain out of Infomaniak.

If you keep Infomaniak nameservers instead, Cloudflare documents a CNAME option for a **subdomain** such as `www`; that alone does not connect the apex `lesateliersblancs.com` through the standard Pages custom-domain workflow.

## 4. Checks

- Production title and canonical use `lesateliersblancs.com`.
- Rent 180 € HT HC/m²/year, parking 1,080 € HT/place/year, charges 41 € HT/m²/year, quarterly advance payment, 3-month HT HC deposit.
- Parking count is still unspecified; property tax is qualified.
- Email links match the owner's supplied addresses.
- Photos open and navigate in the lightbox.
- Map loads only on request.
- Production `robots.txt` permits indexing; sitemap contains the intended apex URL.
- Final publisher/legal information and any photo/plan approval are provided by the owners before launch.

## Official references

- Static HTML: https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
- Git integration: https://developers.cloudflare.com/pages/get-started/git-integration/
- Domain setup: https://developers.cloudflare.com/pages/configuration/custom-domains/
- Free-plan limits: https://developers.cloudflare.com/pages/platform/limits/
- Infomaniak nameservers: https://www.infomaniak.com/en/support/faq/1798/edit-domain-name-dns-records

No GitHub upload, Cloudflare deployment or DNS change has been performed here.
