# eDataXpress Local Codebase Audit

**Audit scope:** read-only review of the existing application source and repository configuration. The only files created for this task are the four audit documents. No application code was changed.

**Evidence labels:** “Verified” means observed directly in repository source/configuration or command output. Recommendations are proposals and do not imply that they have been implemented. The supplied `AGENTS.md` owner-confirmed facts are treated as authoritative; conflicting older documentation and source values are called out.

## Overall health

The repository is a compact Next.js App Router portfolio with a clear typed content layer, reusable service/product templates, useful accessibility foundations, a server-side enquiry validator, route metadata, sitemap/robots, a test suite, and CI. All four service categories and the requested 65-inch product route exist.

The most important launch risks are content/data integrity and enquiry delivery. `lib/content/business.ts` publishes an email address that `AGENTS.md` says is still awaiting confirmation; the enquiry endpoint returns a successful staging response without storing or delivering a lead when no webhook is configured. Owner-pending service scope and product facts are presented as established capabilities. SEO defaults to `https://www.edataxpress.com` even though the supplied live URL is `https://edataxpress.vercel.app/` and production canonical verification remains pending. The process-local rate limiter is not reliable across serverless instances.

### Quality command baseline

Commands were run against the already-present dependencies; no install was performed.

| Command | Result | Evidence |
| --- | --- | --- |
| `pnpm.cmd lint` | Pass | ESLint exited 0. Plain `pnpm` could not launch because the PowerShell execution policy blocks `pnpm.ps1`; `.cmd` shim worked. |
| `pnpm.cmd typecheck` | Pass | `tsc --noEmit` exited 0. |
| `pnpm.cmd format:check` | Fail | Prettier reports 62 files with style differences. No formatting changes were made. |
| `pnpm.cmd test:coverage` | Fail | 3 of 4 files pass; 26 of 27 tests pass. `tests/content.test.ts` compares generated LF text with checked-in CRLF `public/llms.txt`. |
| `pnpm.cmd build` | Fail in environment | Next 15.5.29 cannot fetch DM Sans and Playfair Display via `next/font/google`; network attempts fail with `EACCES`. This does not establish whether a network-enabled build succeeds. |
| Sonar | Not run | No scanner command/dependency is configured in `package.json`; CI scans only if both secrets are configured. No credentials were inspected. |

## Architecture and dependency inventory

- **Framework:** Next.js `^15.3.3` in `package.json`; lockfile resolves Next.js 15.5.29. The lockfile resolves React/React DOM 19.3.1 and TypeScript 5.9.3 from the declared compatible ranges.
- **Runtime:** React and React DOM `^19.1.0`; lockfile is authoritative for exact resolved transitive versions.
- **Language:** TypeScript `^5.8.3`, strict mode enabled, no emit, bundler module resolution, `@/*` alias.
- **Package manager:** pnpm, single-package workspace; `pnpm-lock.yaml` is present. The declared engine floor in README is Node.js 20+, while GitHub Actions uses Node 22.
- **UI/testing:** CSS in `app/globals.css`; Vitest 5, Testing Library, jsdom, V8 coverage. No E2E or automated accessibility tool is configured.
- **Dependency alignment:** `eslint-config-next` is declared/resolved at 16.4.6 while Next.js resolves to 15.5.29. Lint currently passes, but the major-version mismatch should be aligned deliberately and verified rather than assumed compatible.
- **Scripts:** dev, build, start, lint, typecheck, test, test:coverage, format, format:check. There is no `typecheck` CI issue; script exists and passed locally.
- **Environment:** `.env.example` has site URL, provider, webhook URL/key and Sonar settings. Runtime code reads `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, and `NEXT_PUBLIC_WHATSAPP_URL` although the latter three are absent from `.env.example`. `CONTACT_PROVIDER` is documented but unused in the inspected enquiry path. No `.env.local` content was read.
- **Next config:** disables `X-Powered-By`, enables compression, uses `.next-dev` for development, installs legacy redirects and basic security headers. No CSP or cache policy is present.
- **CI:** `.github/workflows/ci.yml` runs frozen install, format, lint, typecheck, tests with coverage, build, then optional Sonar scan. Formatting currently fails in its baseline and would block CI.

### Directory structure

```text
app/                         App Router routes, global layout/styles, API route, sitemap/robots
  about/                     About page
  api/enquiry/               Enquiry POST handler
  contact/                   Contact and form page
  privacy-policy/            Privacy page
  products/interactive-flat-panel-65/
  services/                   Overview and four service pages
  terms/                     Terms page
components/                  Shared shell, service/product templates, form, diagrams
docs/                        Project/design/content/engineering guidance and owner checklist
lib/                         Enquiry validation and typed content/SEO modules
  content/                   Business, navigation, services, products and metadata helpers
public/                      Logo, founder photo, favicon, WebP imagery, llms.txt
tests/                       Vitest content, page, component and enquiry tests
.github/workflows/           CI workflow
```

## Architecture and UX findings

### Strengths verified

- App Router pages are mostly server-rendered; `SiteHeader`, `EnquiryForm`, `ProductGallery`, and `StudioRoomDiagram` are client components for interaction.
- Service pages share `ServicePage`; the product page shares `ProductDetailView`; typed service/product/navigation data is centralized under `lib/content/`.
- Editorial visual system is consistent in warm paper/charcoal/red colors, serif display headings, sans-serif body, chapter labels, cards and rules.
- CSS includes responsive layouts, mobile navigation styling, visible focus outline, 44px-ish control sizing, skip link, and reduced-motion overrides.
- Images use `next/image` on key page areas; editorial/product images are WebP and the logo remains transparent PNG. Static founder image is JPEG.
- Header supports Escape, click-outside close, and pointer hover; mobile toggle exposes `aria-expanded`/`aria-controls`. Enquiry fields have labels, field-specific errors and live status.
- Product detail has quote/datasheet enquiry links and a mobile sticky CTA. The product source does not include guessed model-specific technical specs.

### Issues and limits

- Business profile mixes owner-confirmed facts with email and external social listing URLs that are not confirmed in `AGENTS.md`; the homepage, contact page, footer, JSON-LD, policy, and `llms.txt` make these public.
- Service descriptions, deliverables, process steps, FAQs, and solution component claims exceed the confirmed service-category facts. They need owner approval before being treated as factual commitments.
- Product image is Wikimedia Commons stock/reference imagery per `docs/ASSET_GUIDELINES.md`, not confirmed product photography for an identified eDataXpress SKU. Page copy has a model-pending note, but imagery can still imply a specific product.
- Some page imagery alt text asserts actual eDataXpress studio/production context without proof in the asset inventory; confirm whether imagery is illustrative and label it accordingly.
- Header and room-concept diagram are client components; no E2E/manual keyboard or mobile browser pass was available in this local source audit. Studio diagram uses tab roles but lacks arrow-key tab movement and explicit tabpanel linkage/labeling expected by the ARIA tabs pattern.
- Header does not move focus into/restore focus from the mobile menu, and route changes do not explicitly close via pathname effect (links do close on click). These are review items, not a confirmed blocker from source inspection.
- No dedicated insights/blog or projects routes exist. Both are optional in repository IA and should not be treated as required missing pages.
- No dedicated `error.tsx` route boundary was found; Next.js default error handling remains. Not-found route exists.

## Route and content summary

Implemented routes: `/`, `/about`, `/services`, `/services/publication`, `/services/printing-solutions`, `/services/digital-studio-setup`, `/services/digital-marketing`, `/products/interactive-flat-panel-65`, `/contact`, `/privacy-policy`, `/terms`, plus `/not-found`, `/api/enquiry`, `/robots.txt`, and `/sitemap.xml`.

Detailed route findings and metadata notes are in [ROUTE_AUDIT.md](./ROUTE_AUDIT.md). No required service or product page is absent. Optional `/insights` and case-study routes are not implemented.

## Prioritized roadmap

1. **P0 — Confirm public business data and production origin.** Confirm official email, public canonical domain, official social profiles, and owner-approved service content. Remove or gate unconfirmed claims and ensure JSON-LD, contact links, sitemap, robots, and `llms.txt` all use verified values.
2. **P0 — Make enquiry success truthful and delivery dependable.** Configure and stage-test the real destination, make “not configured” visible as an error or disable submission, and choose shared durable rate limiting plus trusted proxy/IP handling. Confirm privacy language against actual retention/processing.
3. **P1 — Confirm IFP model and approved product assets.** Obtain exact make/model/SKU, current datasheet, warranty/support scope and publishable product imagery; update spec content and enquiry details only from that source.
4. **P1 — Restore quality gates.** Normalize the `llms.txt` newline/generator contract, format the repository, and re-run CI checks. Build should be rerun in an environment with allowed font access or after an approved self-hosted font strategy.
5. **P1 — Align Next.js ESLint package major.** `eslint-config-next` resolves to 16.4.6 while Next.js resolves to 15.5.29; pin compatible versions and rerun lint/CI.
6. **P1 — Add interaction/accessibility validation.** Add keyboard/ARIA tab semantics for the studio concepts, and run manual keyboard, mobile, zoom/reflow, screen-reader and responsive checks. Add E2E coverage for primary navigation and successful/failed enquiry states.
7. **P2 — Improve SEO and production observability.** Verify canonical host/redirect behavior, OG preview image, structured data against confirmed facts, image descriptions/licensing, error reporting and analytics only after privacy decisions.
8. **P2 — Review security and operations.** Add request-size and upstream timeout bounds, assess webhook destination policy, use distributed rate limiting, and decide whether CSP/caching headers are compatible with the app.

## Exact files likely to change in future implementation

These are proposed targets, not changed in this audit:

- `lib/content/business.ts`, `lib/content/seo.ts`, `lib/content/navigation.ts`, `lib/content/services.ts`, `lib/content/products.ts`
- `app/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`, `app/privacy-policy/page.tsx`, `app/terms/page.tsx`, service and product route files
- `app/api/enquiry/route.ts`, `lib/enquiry.ts`, `components/enquiry-form.tsx`
- `components/site-header.tsx`, `components/studio-room-diagram.tsx`, `app/globals.css`
- `.env.example`, `public/llms.txt`, `next.config.ts`, `package.json`, `.github/workflows/ci.yml`
- Relevant regression suites under `tests/`

## Recommended next implementation task

Begin with **owner-data and enquiry-readiness remediation**: confirm the official email/domain and service/product wording, then make form delivery status truthful and stage-verify a real destination. These decisions gate accurate contact details, SEO output, legal copy, and conversion claims. Do not publish specific IFP specifications until the exact model datasheet is approved.
