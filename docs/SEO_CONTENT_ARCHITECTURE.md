# SEO Content Architecture

Status: introduced by the "SEO Foundation: Operational Amplifier" PR, then
extended by the MOSFET and MLCC category hubs. This document explains the
reusable content architecture so each new category and future
manufacturer/component pages extend it without a rebuild. Hubs built so far:
operational amplifiers, MOSFETs, MLCC ceramic capacitors.

## Page families

| Family | Route | Source of truth | Slug |
|---|---|---|---|
| Category hub (editorial) | `/[lang]/categories/<slug>` | `src/lib/category-hubs.ts` | **localized** per locale |
| Catalog category (browse) | `/[lang]/categories/<slug>` | `src/lib/catalog.ts` (`categories()`) | shared |
| Technical guide | `/[lang]/guides/<slug>` | `src/lib/guides.ts` | shared, or **localized** via `esSlug` |
| Manufacturer profile | `/[lang]/manufacturers/<slug>` | `src/lib/manufacturers.ts` | shared |
| Component detail | `/[lang]/components/<slug>` | `src/lib/catalog.ts` | shared |

The category route resolves an **editorial hub first** (by the locale's slug),
and falls back to the **catalog category listing**. Both are useful and
cross-linked: the hub teaches and routes to discovery; the catalog listing
browses parts. The thin catalog listing links up to its hub when one exists.

## Localized slugs + hreflang

Editorial hubs and the op-amp guide use **per-locale slugs** so the Spanish URL
is a real Spanish slug (e.g. `/es/categories/amplificadores-operacionales`).
`buildMetadata({ …, localizedPaths })` (in `src/lib/seo.ts`) then emits the
correct **canonical** (the current locale's URL) and **hreflang** alternates
(each locale → its own localized URL, plus `x-default` → English). Shared-slug
pages omit `localizedPaths` and behave as before. The sitemap (`app/sitemap.ts`)
emits per-locale URLs with matching `alternates.languages` for every page.

Rule enforced by tests: a Spanish canonical never points at an English URL, and
the English hub slug does not resolve under `/es`.

## Structured data

- Category hub: `BreadcrumbList` (matches the visible breadcrumb).
- Guide: `TechArticle` (headline, description, `inLanguage`, dates, author =
  editorial org, publisher) + `BreadcrumbList`.
- No invented offers, prices, ratings, reviews, or availability — see honesty.

## Adding the next hub (e.g. MOSFETs)

1. Add an entry to `categoryHubs` in `src/lib/category-hubs.ts` with a localized
   `slug`, bilingual content (overview, selection params, applications),
   `catalogCategorySlug` (e.g. `"mosfets"`, which already exists in the catalog),
   `relatedComponents` (catalog slugs that exist), `relatedGuides`, real
   `sources`, and `lastReviewedAt`.
2. Optionally add a matching guide to `src/lib/guides.ts` (set `esSlug`,
   `relatedComponents`, `relatedHubKey`).
3. Nothing else: routing, metadata, sitemap, breadcrumbs, JSON-LD, internal
   links, and the `category_view` event are already wired. Tests in
   `src/lib/seo-content.test.ts` show the invariants to keep (bilingual
   completeness, links resolve, hreflang correctness).

Two hub/category relationships are supported:

- **Hub beside a catalog category** (op-amps, MLCC): the hub slug differs from
  the catalog slug (`operational-amplifiers` vs `amplifiers`; `mlcc` vs
  `capacitors`). Both pages exist and cross-link; the hub's "browse all parts"
  points to the catalog listing, and the catalog listing links up to the hub.
- **Hub replaces a catalog category** (MOSFETs): the hub slug equals the catalog
  slug (`mosfets`). The hub takes precedence at `/categories/mosfets`,
  `generateStaticParams` and the sitemap dedupe the shared slug, and the
  self-referential "browse all" link is suppressed automatically. The hub lists
  the category's parts directly via `relatedComponents`.

## Analytics (decision)

The site uses **GA4-direct** (gtag.js + Consent Mode v2 + a versioned
`track()` taxonomy in `src/lib/analytics.ts`). The GTM container
`GTM-TKZCRS6B` is **intentionally not installed** here: adding it alongside
GA4-direct would create a duplicate/competing analytics path, and GTM was
already deferred to the later Portfolio-Intelligence phase. This PR adds a
`category_view` event (privacy-safe: category key + business unit only, no
query strings, PII, BOM contents, or sourcing details) and reuses the existing
`guide_view`. If/when GTM is adopted, it replaces GA4-direct rather than
duplicating it.

## Commercial honesty

"Verified suppliers / verified distributors" active claims were removed from
the hero, two homepage cards, and the sourcing intro (replaced with "supplier
discovery" / "distributor discovery" / "suppliers"). The four-tier trust-label
*definitions* (`tlA`–`tlD`) remain as unused vocabulary for a future,
evidence-backed labeling system — they are not displayed as active statuses.
Component records are labeled as curated demonstration data with provenance,
not live inventory, pricing, or supplier offers. A regression test asserts the
"verified" phrases stay out of the i18n.

## Sources used (operational amplifiers)

- Texas Instruments — *Op Amps for Everyone* (SLOD006) — https://www.ti.com/lit/pdf/slod006
- Texas Instruments — *Analog Engineer's Circuit Cookbook: Op Amps* (SLYY137) — https://www.ti.com/lit/pdf/slyy137
- Texas Instruments — *AN-20: An Applications Guide for Op Amps* (SNOA621) — https://www.ti.com/lit/pdf/snoa621
- Analog Devices — *Op Amp Applications Handbook* (Walt Jung, ed.) — https://www.analog.com/en/resources/technical-books/op-amp-applications-handbook.html
- Texas Instruments — *LM358 datasheet* — https://www.ti.com/lit/ds/symlink/lm358.pdf
- Horowitz & Hill — *The Art of Electronics*, 3rd ed., Ch. 4 — https://artofelectronics.net/

## Sources used (MOSFETs)

- Texas Instruments — *AN-558: Introduction to Power MOSFETs and Their Applications* (SNVA008) — https://www.ti.com/lit/pdf/snva008
- onsemi — *AN-9010: MOSFET Basics* — https://www.onsemi.com/pub/Collateral/AN-9010.pdf
- Vishay Siliconix — *AN605: Power MOSFET Basics* — https://www.vishay.com/docs/71933/71933.pdf
- Infineon — *IRLZ44N datasheet* — https://www.infineon.com/assets/row/public/documents/24/49/infineon-irlz44npbf-datasheet-en.pdf
- Horowitz & Hill — *The Art of Electronics*, 3rd ed., Ch. 3 — https://artofelectronics.net/

## Sources used (MLCC ceramic capacitors)

- Murata — *DC Bias Characteristic of Ceramic Capacitors* (MLCC FAQ) — https://www.murata.com/en-us/support/faqs/products/capacitor/mlcc/char/0005
- KEMET — *Here's What Makes MLCC Dielectrics Different* — https://www.kemet.com/en/us/technical-resources/heres-what-makes-mlcc-dielectrics-different.html
- TDK — *What is MLCC aging?* (Capacitor aging characteristics FAQ) — https://product.tdk.com/en/contact/faq/capacitors-0043.html
- TDK — *Flex Crack Countermeasures in MLCCs* — https://product.tdk.com/en/products/solutionguide/mlcc_flex-crack.html
- Horowitz & Hill — *The Art of Electronics*, 3rd ed., Ch. 1 — https://artofelectronics.net/

The MLCC hub sits **beside** the catalog `capacitors` listing (hub slug `mlcc`,
catalog slug `capacitors`), the same relationship as op-amps. The hub's key
caveat, enforced by a test, is the **DC bias characteristic**: Class II (X7R,
X5R) ceramics lose a large fraction of their nominal capacitance under applied
DC voltage — the analogue of the MOSFET gate-threshold caveat — so the
selection note and guide direct readers to the manufacturer's DC-bias curves
rather than the nameplate value.
