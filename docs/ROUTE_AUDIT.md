# eDataXpress Route Audit

This inventory is based on local App Router source. A route existing in source does not prove that the deployed live version matches it; no deployed-site browser session was used for this source audit.

## Implemented public pages

| Route | Source | Current purpose/content | Metadata and linking | Audit finding |
| --- | --- | --- | --- | --- |
| `/` | `app/page.tsx` | Editorial hero, four service cards, studio feature, process and contact CTA | Page-specific title, description, canonical `/`, OG title/description/url; links to all service pages, product and contact | Presents `Est. 2017`, daily hours, and broad delivery claims. Confirmed facts in supplied AGENTS allow 2017/hours, but scope copy still requires owner review. |
| `/about` | `app/about/page.tsx` | Approach, principles, co-founder profile/photo | Title/description/canonical/OG and breadcrumbs | Co-founder is owner-confirmed. Claims about business history and operational scope need review. |
| `/services` | `app/services/page.tsx` | Overview of all service pillars | Page metadata and internal service links | Present and linked from primary nav. |
| `/services/publication` | `app/services/publication/page.tsx` | Shared service template with publication scope/process/audience/FAQ | Unique service title/description/canonical/OG, Service and BreadcrumbList JSON-LD | Deliverables and claims are not all owner-confirmed in supplied facts. |
| `/services/printing-solutions` | `app/services/printing-solutions/page.tsx` | Shared printing page | Unique metadata and JSON-LD | Confirm deliverables/formats/process before publication. |
| `/services/digital-studio-setup` | `app/services/digital-studio-setup/page.tsx` | Shared service template plus interactive room concept diagram and product link | Unique metadata and JSON-LD | Product existence is requested/confirmed as a category; specific offered components, install/training claims and room concepts need owner confirmation. |
| `/services/digital-marketing` | `app/services/digital-marketing/page.tsx` | Shared marketing page | Unique metadata and JSON-LD | Specific services/process/claims need owner approval. |
| `/products/interactive-flat-panel-65` | `app/products/interactive-flat-panel-65/page.tsx` | Product detail, highlights, use cases, specification placeholder, enquiry CTAs | Unique metadata and canonical; breadcrumbs | Exact make/model/SKU/datasheet/specs/pricing/warranty are pending. Page avoids exact technical specs, but imagery is not confirmed model imagery. |
| `/contact` | `app/contact/page.tsx` | Public address/hours/email, map, enquiry form | Page metadata, canonical, OG and breadcrumbs | Address and hours are confirmed in current AGENTS. Email is pending, yet exposed and used by mailto. Form can report staging success without delivery. |
| `/privacy-policy` | `app/privacy-policy/page.tsx` | Enquiry data and handling statement | Metadata, canonical, OG and breadcrumbs | Policy claims need review against actual endpoint, webhook retention, providers and legal owner requirements. |
| `/terms` | `app/terms/page.tsx` | Website use terms and general quote disclaimer | Metadata, canonical, OG and breadcrumbs | Exists and is linked in footer; legal text should receive owner/legal review before production reliance. |
| 404 | `app/not-found.tsx` | Custom not-found content | No route-specific metadata export observed | Exists; verify link and visual behavior in deployed app. |

## Non-page routes

| Route | Source | Behavior | Finding |
| --- | --- | --- | --- |
| `POST /api/enquiry` | `app/api/enquiry/route.ts` | Validates, rate-limits, then forwards to `CONTACT_API_URL` if set; otherwise returns HTTP 202 staging response | No durable local storage. Configured upstream has no explicit timeout. In-memory rate limit is per process/instance. |
| `/sitemap.xml` | `app/sitemap.ts`, `lib/content/navigation.ts` | Generated route list | Includes all pages including legal pages and product page. Uses default domain unless `NEXT_PUBLIC_SITE_URL` is set. |
| `/robots.txt` | `app/robots.ts` | Allows all, disallows `/api/`, references sitemap | Domain also inherits canonical default. No explicit staging noindex policy observed. |
| `/llms.txt` | `public/llms.txt`, generator `lib/content/seo.ts` | Static file | Test fails because newline encoding differs from generated text; current content includes business facts and contact values. |

## Planned but absent routes

- `/insights` and `/insights/[slug]` are explicitly optional in `docs/INFORMATION_ARCHITECTURE.md`; no content system or routes exist.
- `/projects/[slug]` is optional and depends on approved case studies; no route exists.
- No standalone privacy preferences/consent management route is present. The form has a consent checkbox, but analytics/cookie tooling is not present in inspected dependencies/source.

## Navigation and link review

- Primary navigation is generated from `lib/content/navigation.ts`: Home, About, Services and Contact.
- Services dropdown dynamically links to overview, four service pages and the IFP page.
- Footer dynamically links to service/product/legal routes plus external email/social links.
- Service and product CTAs route to `/contact` with service/product query parameters. `EnquiryForm` reads these parameters to preselect options.
- Legacy redirects cover `/index.html`, old `.html` paths, and older service slugs. No route-level redirect was observed for the supplied Vercel host to a canonical custom domain.
- Source-level links to internal routes correspond to implemented route files in the reviewed set; no definite missing local route target was found. External social and directory URLs are not confirmed by the current AGENTS facts and should be owner-verified.

## Metadata/SEO findings

- Page-level titles/descriptions, canonical paths and OG title/description/url are set for the main pages reviewed. Root layout sets site-wide title template, description, OG site name/locale and icons.
- Root layout does not define an OG image or Twitter card metadata.
- `lib/content/business.ts` defaults site origin to `https://www.edataxpress.com`; `.env.example` includes an override, but the canonical production domain is pending confirmation and supplied live host is Vercel.
- Sitemap, robots and generated llms file derive from the default domain at generation/runtime; inconsistent env configuration can make these disagree with the live host.
- Home emits LocalBusiness JSON-LD; service pages emit Service and BreadcrumbList; about/contact/legal/product emit BreadcrumbList. Product schema is not emitted, which avoids claims while model/offer details are unverified.
- LocalBusiness JSON-LD currently includes email, founding date, address and hours. Given the provided AGENTS facts, address, hours, founded year are confirmed; email is not. External `sameAs` entries should also be verified as official.
- No deployed HTTP status, canonical header, OG preview, mobile layout or navigation behavior was independently validated in this local-only audit.
