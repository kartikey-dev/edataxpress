# eDataXpress Improvement Backlog

Priorities reflect sequence and risk. This is a proposed backlog from the audit, not an implementation plan already approved or applied.

## P0 — Correctness and lead capture

### B-01 Confirm and centralize public business facts

- **Current implementation:** `lib/content/business.ts` contains email fallback and confirmed identity/location/hours; `lib/content/seo.ts`, contact/legal pages and `public/llms.txt` publish the values.
- **Problem:** official email and canonical domain are pending in supplied AGENTS instructions. Some social/directory profiles and service claims also need verification.
- **Recommended solution:** collect owner confirmation for official email, canonical origin, official social accounts, public contact channels and service catalogue; model unresolved fields as absent and omit their links/schema output.
- **Priority:** P0.
- **Files:** `lib/content/business.ts`, `lib/content/seo.ts`, `.env.example`, `app/contact/page.tsx`, `components/site-footer.tsx`, `app/privacy-policy/page.tsx`, `app/terms/page.tsx`, `public/llms.txt`, `tests/content.test.ts`, `tests/pages.test.tsx`.
- **Dependencies/owner input:** official email, domain and profile URLs.

### B-02 Make enquiry delivery production-safe

- **Current implementation:** `POST /api/enquiry` validates fields and forwards to an optional webhook; absent configuration returns a 202 staging success.
- **Problem:** users can be told a lead was received when no system received or stored it. Email is mentioned in the staging response but is unconfirmed.
- **Recommended solution:** require an explicit, tested destination in production and report success only after accepted delivery; define safe retry/idempotency/monitoring behavior and align privacy policy with provider retention.
- **Priority:** P0.
- **Files:** `app/api/enquiry/route.ts`, `components/enquiry-form.tsx`, `lib/enquiry.ts`, `.env.example`, `docs/OWNER_INPUT_CHECKLIST.md`, `tests/enquiry.test.ts`.
- **Dependencies/owner input:** chosen destination/provider, credentials in deployment secrets, privacy and retention approval.

## P1 — Service/product trust and release gates

### B-03 Verify service pages against current deliverables

- **Current implementation:** four complete service pages draw detailed copy, process steps and FAQs from a shared service data module.
- **Problem:** category names are confirmed, while detailed scope is not confirmed in the authoritative AGENTS facts.
- **Recommended solution:** owner-review every claim, distinguish optional/configurable work from standard offering, then retain approved scope in typed content.
- **Priority:** P1.
- **Files:** `lib/content/services.ts`, `app/page.tsx`, `app/about/page.tsx`, service route pages, `tests/content.test.ts`, `tests/pages.test.tsx`.
- **Dependencies/owner input:** deliverables, audience, process, installation/training/support and service-area approvals.

### B-04 Complete Interactive Flat Panel product verification

- **Current implementation:** 65-inch page, enquiry CTA, generic highlights/use cases and a note that exact model data is pending; no specifications table rows are shown.
- **Problem:** model/SKU, datasheet, warranty and commercial details are missing; current product image may not represent the offered item.
- **Recommended solution:** use owner-approved model and current datasheet as the sole source for each spec; obtain publishable image rights; add warranty/price only if explicitly approved.
- **Priority:** P1.
- **Files:** `lib/content/products.ts`, `app/products/interactive-flat-panel-65/page.tsx`, `components/product-detail-view.tsx`, `components/product-gallery.tsx`, `public/images/digital-studio-interactive-panel-65.webp`, `tests/content.test.ts`, `tests/pages.test.tsx`.
- **Dependencies/owner input:** brand/model/SKU, datasheet, product photo, warranty, installation/support and price/availability policy.

### B-05 Repair baseline quality gates

- **Current implementation:** CI runs format, lint, typecheck, test coverage and build. Lint/typecheck pass locally; format reports 62 files; coverage has one failing test; build cannot fetch remote fonts in this sandbox.
- **Problem:** CI is expected to fail at formatting and tests; build is network-sensitive.
- **Recommended solution:** separately format repository, standardize line endings for `llms.txt`, rerun tests, then make font build deterministic with an approved local font strategy or verified build network policy.
- **Priority:** P1.
- **Files:** 62-file list from Prettier output, `public/llms.txt`, `lib/content/seo.ts`, `tests/content.test.ts`, `app/layout.tsx`, `.github/workflows/ci.yml`.
- **Dependencies/owner input:** font license decision/build environment policy; no owner input for newline and formatting work.

### B-06 Improve studio concept interaction semantics

- **Current implementation:** a client-side room concept selector uses tab roles and click handlers.
- **Problem:** keyboard arrow navigation and tab/tabpanel associations are incomplete.
- **Recommended solution:** implement complete ARIA tabs behavior or switch to native buttons with selected-state semantics; verify keyboard focus/activation and reduced motion.
- **Priority:** P1.
- **Files:** `components/studio-room-diagram.tsx`, `app/globals.css`, `tests/components.test.tsx`.
- **Dependencies/owner input:** none.

### B-07 Align the Next.js ESLint configuration major

- **Current implementation:** Next.js resolves to 15.5.29 while `eslint-config-next` resolves to 16.4.6; lint currently exits successfully.
- **Problem:** major-version drift can leave lint rules/configuration out of sync with the framework.
- **Recommended solution:** align the config package with Next.js 15, or plan a deliberate Next.js 16 upgrade, then rerun lint/type/build and review lockfile changes.
- **Priority:** P1.
- **Files:** `package.json`, `pnpm-lock.yaml`, `eslint.config.mjs`, `.github/workflows/ci.yml`.
- **Dependencies/owner input:** normal dependency review; no business owner input.

## P2 — Reliability, performance and discoverability

### B-08 Use distributed rate limiting and request bounds

- **Current implementation:** process-local Map rate limit and unbounded request JSON parsing; webhook fetch has no timeout.
- **Problem:** limits do not hold across instances and requests can be large or hang against a slow destination.
- **Recommended solution:** trusted platform client IP plus shared atomic limiter, maximum body size, timeout/abort behavior and tests for each boundary.
- **Priority:** P2.
- **Files:** `app/api/enquiry/route.ts`, `lib/enquiry.ts`, `tests/enquiry.test.ts`.
- **Dependencies/owner input:** hosting proxy behavior and shared store selection.

### B-09 Verify metadata, structured data and crawl host

- **Current implementation:** canonical, sitemap, robots, OG title/description, LocalBusiness/Service/Breadcrumb JSON-LD and static llms file exist.
- **Problem:** default origin is unverified; root OG image/Twitter card is absent; LocalBusiness includes pending email and external profiles that may not be authoritative.
- **Recommended solution:** confirm host, add approved share image, validate all schema fields against visible owner-approved content, and verify deployed redirects/statuses.
- **Priority:** P2.
- **Files:** `lib/content/business.ts`, `lib/content/seo.ts`, `app/layout.tsx`, `lib/content/navigation.ts`, `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt`, tests.
- **Dependencies/owner input:** canonical domain, official profiles, approved image.

### B-10 Add real-device and end-to-end validation

- **Current implementation:** Vitest component/page/API/content tests; no E2E, axe, visual suite, or measured CWV baseline.
- **Problem:** browser navigation, form delivery, mobile interactions, focus, layout and assistive behavior are not covered end-to-end.
- **Recommended solution:** add a small E2E smoke path for routes/mobile nav/form, automated a11y checks for core pages, and measured mobile/desktop performance review.
- **Priority:** P2.
- **Files:** `tests/`, `package.json`, `.github/workflows/ci.yml`, `docs/QA_AND_TDD.md`.
- **Dependencies/owner input:** CI time/browser availability; consent decision if analytics is added.

### B-11 Review media provenance and responsive behavior

- **Current implementation:** WebP editorial/product assets via `next/image`; transparent logo PNG; founder JPEG. Sizes and CSS are responsive.
- **Problem:** provenance and whether stock images depict actual company work/product are not uniformly surfaced; asset dimensions and delivery sizes have not been measured in this audit.
- **Recommended solution:** approve licenses, distinguish illustrative imagery from real installations, review alt text and verify LCP/CLS/sizes with browser measurement.
- **Priority:** P2.
- **Files:** `public/images/*`, `public/assets/*`, page and component image usage, `docs/ASSET_GUIDELINES.md`.
- **Dependencies/owner input:** owner-provided photos and publication rights.

## P3 — Maintainability and polish

### B-12 Verify text encoding and add route error UI

- **Current implementation:** shared not-found page; no custom route error boundary found. Terminal source output displays several suspicious mojibake sequences.
- **Problem:** encoding may render incorrect punctuation; unexpected errors use default Next.js UI.
- **Recommended solution:** verify browser-rendered strings and source bytes, correct only confirmed corruption; add accessible error boundary with retry and contact fallback.
- **Priority:** P3.
- **Files:** `app/error.tsx`, `app/*`, `components/*`, `lib/content/*`, relevant tests.
- **Dependencies/owner input:** none.

## Suggested order

1. B-01 facts and canonical origin.
2. B-02 tested enquiry delivery and privacy alignment.
3. B-03 and B-04 owner-approved service/product content.
4. B-05 restore quality gates.
5. B-06 accessibility interaction and B-07 endpoint reliability.
6. B-08 through B-11 production verification and quality improvements.

No implementation has been started as part of this audit.
