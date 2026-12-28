# Task 04 — Implementation Log

## Scope and pre-style file plan

The existing Services listing route is `app/services/page.tsx`. The implementation preserves that URL and keeps the existing four detail pages. The user approved creating new `/services/dtp` and `/services/lms-testing-platform` routes because neither route currently exists.

Before editing `app/globals.css`, the intended files are:

- `app/globals.css` — central tokens, service library layout, books, open pages, transitions, responsive rules and reduced motion.
- `app/layout.tsx` — replace remote Google font imports with local font assets.
- `app/fonts/*` — local Latin DM Sans and Playfair Display font files already present in the local Next font cache.
- `app/services/page.tsx` — preserve route metadata and replace the current listing body with the library, retaining the IFP feature section.
- `lib/content/services.ts` — add six typed library entries and explicit pending-approval content for DTP and LMS; preserve current detailed service records/routes.
- `lib/content/navigation.ts`, `lib/content/seo.ts`, `public/llms.txt`, and `components/site-header.tsx` — expose the six routes consistently in navigation, sitemap generation and site discovery.
- `lib/enquiry.ts` and `components/enquiry-form.tsx` — allow the two new service intents in enquiry validation and selection.
- `components/services-library.tsx` — accessible client-side selection and book interaction.
- `components/service-library-detail.tsx` — minimal owner-pending detail page template for the two new routes.
- `app/services/dtp/page.tsx`, `app/services/lms-testing-platform/page.tsx` — new detail routes with metadata and clear content placeholders.
- `tests/components.test.tsx`, `tests/content.test.ts`, `tests/pages.test.tsx` — interaction, route and typed content coverage.
- This log — record implementation and command outcomes.

## Progress

- [x] Confirmed Services route and existing route coverage.
- [x] Documented intended file changes before global style edits.
- [x] Add failing interaction/content/route tests.
- [x] Add typed library content and reusable components/routes.
- [x] Integrate local typography and approved design tokens.
- [x] Run quality checks and record results.

## Findings and decisions

- The logo’s sampled red pixels cluster around `#ED1C22`; use this sampled value for the brand accent rather than the initial approximate token.
- Existing generated local font files are available in `.next-dev/static/media`: DM Sans Latin normal, Playfair Display Latin normal and Playfair Display Latin italic. Copy these into tracked app font assets and use `next/font/local`; do not depend on build-time Google Fonts access.
- Existing four detailed service descriptions are reused as currently stored. DTP and LMS content remains explicitly marked as pending owner approval.
- No animation dependency will be added; CSS transitions/keyframes will provide book motion.

## Changed files

- `app/globals.css` — replaced prior palette values with centralized warm paper, ink, sampled logo red, muted text and border tokens; added desktop/tablet/mobile bookshelf and open-book styling, perspective, micro-interactions, transitions and reduced-motion rules.
- `app/layout.tsx` — switched font loading from `next/font/google` to `next/font/local`, updated theme color.
- `app/fonts/dm-sans-latin.woff2`, `app/fonts/playfair-display-latin.woff2`, `app/fonts/playfair-display-latin-italic.woff2` — local Latin font files.
- `app/services/page.tsx` — preserved `/services`, metadata, breadcrumbs and existing IFP feature; replaced only the listing section with the interactive library.
- `app/services/dtp/page.tsx`, `app/services/lms-testing-platform/page.tsx` — new metadata-enabled pages with explicit pending-approval copy.
- `components/services-library.tsx` — accessible book selector, selected-book removal/restoration, close action, focus management, open-book content and route/enquiry links.
- `components/service-library-detail.tsx` — reusable placeholder detail layout for the two new services.
- `components/site-header.tsx` — lists all six service chapters and preserves existing navigation labels for Printing Solutions and Digital Studio Setup.
- `components/enquiry-form.tsx` — exposes DTP and LMS & Testing Platform as enquiry choices.
- `components/chapter-graphic.tsx`, `components/studio-room-diagram.tsx` — use shared accent/palette tokens instead of old red and ink literals.
- `lib/content/services.ts` — six typed library entries; new DTP/LMS copy explicitly pending approval; existing four service detail records remain in place.
- `lib/content/navigation.ts`, `lib/content/seo.ts` — include all six service routes in footer/nav, sitemap and generated llms content.
- `lib/enquiry.ts` — accepts the six service enquiry identifiers.
- `public/llms.txt` — synchronized generated links and normalized to LF.
- `tests/components.test.tsx`, `tests/content.test.ts`, `tests/enquiry.test.ts`, `tests/pages.test.tsx` — selection/restoration/switching, CTA destinations, content status, route rendering, enquiry options, responsive breakpoints and reduced-motion assertions.
- `docs/IMPLEMENTATION_LOG.md` — this log.

## Verification results

| Check                                        | Result                                                                                                                                                                       |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Focused red baseline before implementation   | Expected failures: new component and routes did not yet exist; existing `llms.txt` newline mismatch also reproduced.                                                         |
| `pnpm.cmd lint`                              | Passed.                                                                                                                                                                      |
| `pnpm.cmd typecheck`                         | Passed.                                                                                                                                                                      |
| `pnpm.cmd test:coverage`                     | Passed: 42 tests across 4 files; 98.53% line coverage. Vitest emitted its existing jsdom navigation notice during a test.                                                    |
| `pnpm.cmd build`                             | Passed. Local font assets removed the previous Google Fonts network failure; build listed `/services/dtp` and `/services/lms-testing-platform` as static routes.             |
| Prettier check for changed text/source files | Passed. `public/llms.txt` was normalized directly because Prettier has no `.txt` parser configured.                                                                          |
| Production route smoke                       | `/services`, `/services/dtp`, and `/services/lms-testing-platform` each returned HTTP 200 on the local production server at port 3100.                                       |
| Responsive/reduced-motion checks             | Tests confirm 760px/520px responsive rules and reduced-motion animation disabling. A visual browser/device check could not run because the CUA browser host was unavailable. |

The first preview attempt passed `--` in a way that made Next treat `-p` as a project directory; the corrected `pnpm.cmd start -p 3100` worked. Port 3000 was already occupied. The first PowerShell HTTP probe required `-UseBasicParsing`; the corrected route probe passed.

## Task 05 — Physical 3D bookshelf correction

### Pre-change inspection and planned files

The existing `components/services-library.tsx` is the only service-selection component. The matching `app/globals.css` section defines a three-column grid and portrait cards, which conflicts with the physical stack requirement. No Tiny Library source code is present in this repository.

Planned changes before editing library styles:

- `components/services-library.tsx` — preserve selection/context, replace card rendering, add close/switch return timing.
- `components/physical-book.tsx` — reusable closed hardcover geometry, spine and accessible selection button.
- `components/physical-open-book.tsx` — reusable hinged-cover spread, closing/opening states, service content and CTAs.
- `app/globals.css` — replace the grid/card block with one vertical book pile, table, physical cover/page geometry, 3D lift/return and hinge motion, responsive rules and reduced-motion support.
- `lib/content/services.ts` — add typed appearance values for the six books; preserve their service content and links.
- `tests/components.test.tsx`, `tests/pages.test.tsx` — assert vertical stack anatomy, all selection/restoration paths, and that the main stack has no grid layout.
- `docs/IMPLEMENTATION_LOG.md` — record this correction and verification results.

### Progress

- [x] Inspected incorrect grid implementation and confirmed no in-repo Tiny Library reference files.
- [x] Add/update failing physical-stack and transition tests before implementation.
- [x] Replace portrait cards with reusable hardcover/spread components.
- [ ] Capture initial/selected-state screenshots (blocked by unavailable CUA browser host; no installed Playwright runtime).
- [x] Run lint, type-check, tests and production build.

### Task 05 implementation record

- `components/physical-book.tsx` now renders each service as a physical hardcover object with a coloured spine and title, front cover, back cover, page block, top/bottom page edges, varied width/thickness/offset, and an accessible button.
- `components/physical-open-book.tsx` renders a two-page spread with a rotating cover hinged at the spine, service-specific content, capabilities, close action, and existing explore/enquiry routes.
- `components/services-library.tsx` keeps the initial state as a single vertical stack. Selection animates the chosen volume out, removes it from the accessible stack, and shows the spread. Switching waits for the previous spread to close before restoring its book and opening the next. Closing restores the selected book and returns keyboard focus.
- `lib/content/services.ts` contains per-book appearance tokens, with distinct widths, thicknesses, offsets and spine colours. Existing copy/status values remain the source of service text.
- `app/globals.css` replaces the grid/card section with the vertical stack, tabletop, perspective geometry, lift/return motion, hinged-cover motion, responsive layouts and reduced-motion overrides.
- `tests/components.test.tsx` and `tests/pages.test.tsx` cover the six-book initial state, book anatomy, all six service selections, CTA targets, switching/restoration, focus return, vertical layout and reduced-motion CSS.

### Task 05 verification

- Targeted tests: passed (24 tests across `tests/components.test.tsx` and `tests/pages.test.tsx`).
- Full suite with coverage: passed (42 tests across 4 files; 97.41% statements, 98.36% lines overall).
- Lint: passed. Type-check: passed. Prettier check on changed source/test/log files: passed. Production build: passed; `/services` and all six detail routes were generated.
- The browser inventory returned `Browsers: The browser access host is unavailable`; no Playwright package/runtime is installed. Therefore initial and selected-state screenshots could not be captured, and no screenshots are claimed as deliverables.
