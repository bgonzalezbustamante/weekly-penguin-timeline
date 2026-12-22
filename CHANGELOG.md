# CHANGELOG

## v0.1.0-beta.6 "Swift Atlas" — 22 December 2026

### Summary

- Update Next.js past eight advisories and clear every `npm audit` finding.
- Check the live timeline every day, so an outage no longer goes unnoticed.
- Correct what assistive technology hears, cut the image weight by about 60% and send security headers.

### Security

- Updated `next` and `eslint-config-next` from `16.4.6` to `16.5.3`. Next.js 16.5.2 fixed eight advisories affecting `>=16.0.0 <=16.5.1`: GHSA-4f2j-f7g9-g3gf, GHSA-rq6j-fh97-5944, GHSA-88fg-wmqf-r2vf, GHSA-8887-pcm3-cj28 and GHSA-7v27-pfr2-q832 (High), and GHSA-v7pf-f7p7-pj9g, GHSA-v3w4-h9c5-whmh and GHSA-ccxq-p9j9-rxm5 (Moderate). `npm audit` did not report them on 22 December 2026, so the vendor's release notes are worth checking as well.
- Practical exposure looks low: the application has no Server Actions, Route Handlers, middleware or custom `distDir`.
- Updated the packages `npm audit` did report: `vite` 8.4.5 and `cross-spawn` 7.1.2 (critical, development only), `semver` 6.3.2 and 7.8.6 (moderate, reaching production through `sharp`) and `minimatch` 11.0.21 (low, development only).
- Every route now sends `X-Frame-Options: DENY`, `Content-Security-Policy: frame-ancestors 'none'`, `Referrer-Policy: strict-origin-when-cross-origin` and a restrictive `Permissions-Policy`, as Catholic Calendar does, with a regression test. The `X-Powered-By` header is no longer sent.

### Live check

- Added `scripts/live-check.mjs` and a daily GitHub Actions workflow, `.github/workflows/live-check.yml`. It fails when the live page does not answer with HTTP 200, when the timeline has failed closed, or when it does not show seven day cards. Three attempts, 15 seconds apart, absorb brief network errors.

### Accessibility

- Future days without a special state are now described as "Upcoming" instead of "0h, 0 coffees", through a tested `describeDay()` helper.
- The day indicators now say "Work" and "Coffee" to screen readers; both symbols are hidden from them.
- The 6 × 6 state matrix now has table rows. Its cells previously had no row, which is invalid for `role="table"`.
- The three horizontally scrolling areas are named regions, and the remaining labelled groups have a role that supports a label. None of this changes the visual layout.

### Performance

- The generated sprites are now 640 px wide instead of 1254 px; they are shown at up to 188 px, or 350 px in the tester. All 47 runtime images now total 4.98 MiB, down from 12.36 MiB. The PNG masters are unchanged and the not-found illustration stays at 1024 px.
- `scripts/penguin-assets.mjs` also regenerates an existing WebP whose width is out of date, and can overwrite files it has just inspected on Windows.

### Fixed

- In the first hour of a new year, today's work and coffee were shown as zero. The Academic API has followed the Europe/Amsterdam year since 24 November 2026, and the Timeline now does too.

### Dependencies and maintenance

- Updated `@bgonzalezbustamante/catholic-calendar` from `0.1.0-beta.1` to `0.1.0-beta.2`. All 1,414 dates the Timeline can use (14 observances, 2000–2100) are identical in both versions.
- Updated `@supabase/supabase-js` to `2.121.0`, `sharp` to `0.35.6` and the Node.js and React type packages.
- The work and coffee band labels are defined once, in `lib/timeline.ts`, instead of in three files.

### Verification

- Linting, TypeScript checks, 119 tests and asset validation passed on Node 24, and the tests and asset validation also passed on Node 22. The production build succeeded, `npm audit` reported 0 vulnerabilities in total, and all registry signatures verified.
- Headless Chrome QA at 1440, 1024, 760, 390 and 360px: all 31 tab stops showed the focus ring, the longest indicator labels fitted, no page scrolled horizontally, all 52 images loaded and the console was clean. The 404 page passed at the same widths.
- The accessibility tree showed 7 matrix rows, 36 cells and the named regions at every width.
- Old and new sprites were compared at 700 px, the largest size used on a high-density screen, with no visible difference.
- The live check passed against the live site and against a healthy test page, and failed as intended for a failed-closed timeline, an HTTP 503 and missing day cards.
- GitHub Actions CI passed on Node 24 for the release branch (run 51047574680).

## v0.1.0-beta.5 "Ember Fjord" — 23 November 2026

### Summary

- Patch Next.js against seven medium-severity advisories and clear the remaining development-only audit findings.
- Add a penguin "Page not found" page.
- Replace the third-party favicon with the timeline's own penguin.

### Security

- Upgraded `next` and `eslint-config-next` from `16.4.4` to `16.4.6`. That closes seven medium-severity Next.js advisories (14 Dependabot alerts) affecting `<= 16.4.4`:
  - information disclosure across root params when a `'use cache'` function is called through `unstable_cache()` (GHSA-mfr8-8qww-v76h);
  - cache leak across root param values in nested `'use cache'` functions (GHSA-vc7v-qv4w-wrv8);
  - cross-user cache disclosure and poisoning in `use cache` with binary arguments (GHSA-rhh4-g77r-r9qj);
  - cache poisoning of shared fallback shells in Cache Components (GHSA-vvgp-ww4w-46vf);
  - HttpOnly cookie exposure on Edge runtime routes (GHSA-f3mh-rxg3-f5g2);
  - cross-client response injection in self-hosted applications forwarding fetched responses (GHSA-pc58-hwjq-p385);
  - an SVG rejection bypass in image optimisation (GHSA-7qx7-33qx-rqx2).
- Practical exposure was low. The site uses no `'use cache'`, Cache Components or Edge routes, serves its images with `unoptimized`, and is not self-hosted. The patch still ships as a production deployment.
- Updated the transitive `typescript-eslint` / `@typescript-eslint/*` packages from `8.72.1` to `8.73.0`, which moves their `minimatch` from `10.2.6` to `11.0.9` (GHSA-g3hv-75wg-m249). The development-only `minimatch` findings recorded in beta.3 and beta.4 are now resolved, and `npm audit` reports 0 vulnerabilities in total, not only for production dependencies.
- The Dependabot security PR for `next` 16.4.5 is superseded by this release.

### Error page

- Added `app/not-found.tsx`, a "Page not found" page with a link back to the timeline. It follows the layout of the Academic Website's and Teaching Hub's 404 pages, and the 404 response keeps Next.js's built-in `noindex` robots tag.
- Its illustration, a penguin with a magnifying glass beside a stack of books, comes from the Academic Website's 4096 px source. It is stored as a 1024 px PNG master, `public/penguins/not-found.png`, and `scripts/penguin-assets.mjs` validates it and generates the ignored WebP derivative like the other masters (now 47).

### Site icon and licensing

- Replaced `app/icon.png`, previously Leiden University branding, with a 512 px crop of the canonical penguin's head and glasses. It is a 256-colour PNG with transparency (36 KB) and stays legible at 16–48 px.
- Removed the Leiden University section from `THIRD_PARTY_NOTICES.md`. The site icon is now covered by the CC BY-NC 4.0 artwork licence (`LICENSE-ARTWORK.md`, `LICENSING.md`, `README.md`).

### Verification

- Locally, `npm run check` passed on Node 24 and on Node 22, covering 116 tests and asset validation of 47 masters, and `npm run build` succeeded. `npm audit` and `npm audit --omit=dev` both reported 0 vulnerabilities, and the full-history Gitleaks scan (463 commits) found no leaks.
- Headless Chrome QA of the 404 page at 1440, 1024, 760, 390 and 360px:
  - unknown paths returned HTTP 404 with the "Page not found" title and heading and a single `noindex` robots tag;
  - the illustration loaded at 480 px on desktop and 281–340 px on phones, and the layout went to one column at 760px and below;
  - the page never scrolled horizontally, and the footer was present;
  - the "Back to the timeline" link showed the 3px `#b8322c` focus ring and returned to a working timeline;
  - the console showed no errors.
- Home page regression at 1440, 1180, 1024, 760, 390 and 360px:
  - all 28 tab stops showed the focus ring, and coral text was at least 4.79:1;
  - the longest metric-chip labels still fit (minimum slack −0.06 px, no overflow);
  - the page never scrolled horizontally, and the console showed no errors or hydration warnings.
- GitHub Actions CI on Node 24 and CodeQL passed on the release branch head.

## v0.1.0-beta.4 "Crystal Passage" — 4 November 2026

### Summary

- Make keyboard focus clearly visible on every control and raise coral text to WCAG AA contrast.
- Build production on Node 24, and run CI on the same version.
- Harden CI, Dependabot and the repository security settings.
- Update React, React DOM and the Supabase client.

### Accessibility

- Added a site-wide keyboard focus outline (3px, offset 2px) in a `--focus-ring` colour, the text-safe coral `#b8322c` (5.95:1 on white, 5.24:1 on the off-white page). Until now the week navigation, page, jump and release pagination buttons set `outline: none` and showed only an aqua border (2.50:1), below the 3:1 WCAG 1.4.11 asks of focus indicators; the border stays as an extra cue. Matches the Academic Website port.
- Added `--coral-text` and used it wherever coral colours text: eyebrow labels, the selected-week and today chips, data-error headings, and the notes and footer licence links on hover or focus. Bright coral (2.97:1 on white) stays for icons, borders and backgrounds.
- Made the special-states gallery a keyboard tab stop (`tabIndex={0}`), like the timeline and state-matrix scrollers, so it shows the same focus outline. On narrow screens Chrome already made this horizontal scroller focusable, but it fell back to the browser's default ring.

### Tooling

- Pinned Netlify builds to Node 24 in a new `netlify.toml` (build command and publish settings stay in the Netlify UI), added `.nvmrc` with `24`, and `.gitattributes` to keep LF line endings, as in organisation-site-template. `package.json` `engines` still allows Node 22.
- CI now reads its Node version from `.nvmrc` (`node-version-file`), so it tests on the same Node 24 that Netlify builds with.

### Security

- Corrected the repository security settings: Dependabot alerts and security updates, secret scanning and push protection were documented as enabled in v0.1.0-beta.3 but were off in GitHub. They are now enabled, together with Dependabot malware alerts, private vulnerability reporting and CodeQL default setup.
- The "Protect main" ruleset now requires the CI `check` job to pass before anything merges into `main`; it already required a pull request and blocked force-pushes and deletion.
- Dependabot security updates for npm now arrive grouped in one pull request, still as soon as an advisory is published, and Dependabot commits and pull request titles carry `[skip netlify]`.
- Hardened CI to match the Catholic Calendar repository: a read-only `GITHUB_TOKEN`, cancellation of superseded runs, a 15-minute timeout, `actions/checkout` and `actions/setup-node` v7 pinned by commit SHA, npm caching and an `npm audit --omit=dev --audit-level=high` step before the existing checks and build.

### Dependencies

- Updated `react` and `react-dom` from `19.2.8` to `19.3.1`, and `@supabase/supabase-js` from `2.117.2` to `2.118.0` (Dependabot minor/patch group, PR #33). These are routine updates, not security fixes.
- `npm audit --omit=dev` still reports 0 vulnerabilities. The 16 moderate, development-only ESLint 9 / `minimatch` 3 findings documented in beta.3 remain. Dependabot cannot raise a security update for them (`security_update_not_possible`) because the only fixed `minimatch` is a major version that ESLint 9 does not accept.

### Verification

- GitHub Actions CI passed on Node 24, resolved from `.nvmrc`, for PR #35 (run 41817771011), for `main` after it merged (run 41818199142), for the rebased PR #33 (run 41818610337) and for the release branch head. CodeQL passed on PR #35.
- Locally, `npm run check` passed (116 tests) on Node 24 and on Node 22, which `engines` still allows. `npm run build` succeeded, `npm audit --omit=dev` reported 0 vulnerabilities, and the full-history Gitleaks scan (454 commits) found no leaks.
- In headless Chrome keyboard QA at 1440, 1024, 760, 390 and 360px, all 27 tab stops showed the solid 3px `#b8322c` outline with a 2px offset. All 10 text elements using `--coral-text` measured at least 4.79:1 against their backgrounds, the lowest being the "Current week" chip. The hero eyebrow on its faint gradient is about 5.3:1 at worst.
- The beta.3 metric-chip check was repeated with every label up to `10–12h`/`12h+` and `8–10`/`11+`, at widths from 1440 to 360px, and was unchanged: no overflow, no horizontal page scroll, and identical navigation results.
- With React 19.3.1, the page loaded at 1440 and 390px with no console errors, warnings or hydration problems. Day navigation worked, and all 52 images loaded once scrolled into view.

## v0.1.0-beta.3 "Violet Meadow" — 3 November 2026

### Summary

- Remediate critical Next.js advisories and patch vulnerable development dependencies.
- Restore the live Timeline by accepting the Academic API's new `Guest lecture` conference presentation type.
- Improve the fit of Work/Coffee indicators across desktop, tablet and mobile layouts.
- Enable Dependabot version updates, security updates and secret scanning.

### Security remediation

- Upgraded `next` and `eslint-config-next` from `16.3.8` to `16.4.4`, closing three critical Next.js advisories that affected the deployed version: unauthenticated remote code execution in the Image Optimization API when SVG files are used, denial of service in the App Router through Server Actions, and unauthenticated remote code execution in `use cache` functions returning typed arrays.
- Pinned `vitest` to `4.1.12`, which brings `@vitest/mocker` `4.1.12` and closes the manual-mock code-injection and Windows redirect-allowlist advisories.
- The regenerated lockfile moves the transitive `vite` (`8.3.5`) and `zod` (`4.6.7`) dependencies out of their high-severity advisory ranges; both are development-only.
- `npm audit --omit=dev` reports 0 vulnerabilities. The full audit reports 16 moderate, development-only findings in the ESLint 9 / `minimatch` 3 and `eslint-config-next` chain. They are accepted until upstream ESLint releases a compatible fix: they are not shipped to the browser or server, and `npm audit fix --force` would only offer an incompatible `eslint@4` / `eslint-config-next@0.2.4` downgrade.
- Added `.github/dependabot.yml`, matching the Catholic Calendar repository: weekly grouped npm minor/patch updates (majors are planned deliberately) and monthly grouped GitHub Actions updates. Dependabot alerts and security updates, secret scanning and push protection are enabled in the repository settings.

### Academic API contract alignment

- Accepted `Guest lecture` in the validated conference presentation-type vocabulary, following its addition to the Research Dashboard Public Academic API on 1 November 2026. Until this release, the live Timeline failed closed with "Live timeline unavailable" because three public rows used the new type.
- Attended guest lectures render as Conference days with their short name, and Trip days follow `involves_trip`, exactly as for other presentation types.

### Timeline presentation

- Ported the metric-chip sizing refinements validated in the Academic Website: centred chip contents, reduced icon/text spacing and horizontal padding, and slightly decreased the default font size.
- Applied the compact chip spacing, padding and font size at widths up to 1180px (the shell's maximum width), so long labels also fit on tablet widths where the seven-day grid sits at its 1050px minimum.
- Preserved the seven-day layout, scrolling/navigation behaviour, activity-state thresholds and approved penguin artwork.

### Verification

- GitHub Actions CI passed asset validation, linting, TypeScript checks, unit tests and the production build on the patched-dependency commit (run 41607729259) and on the release branch head.
- Locally, `npm run check` passed (116 tests) and `npm run build` succeeded; `npm audit --omit=dev` reported 0 vulnerabilities; the full-history Gitleaks scan (446 commits) found no leaks.
- Headless Chrome visual QA at 1440, 1280, 1181, 1180, 1140, 1101, 1024, 761, 760, 390 and 360px set every Work chip to each label up to `10–12h` and `12h+`, and every Coffee chip up to `8–10` and `11+`. No chip overflowed its border or its padding. The page never scrolled horizontally, the timeline's own horizontal scroller and the mobile date rail's scroll-snap were unchanged, and Previous/Next day, Next week, First, Last and Current day produced identical results at every width.

## v0.1.0-beta.2 "Summer Cedar" — 6 October 2026

### Summary

- Align the public-availability consumer with the refined Academic API contract.
- Improve mobile timeline navigation without changing desktop navigation semantics.
- Refresh and visually validate the complete 36-state work × coffee artwork matrix.

### Academic API contract alignment

- Enforced the API's upstream uniqueness guarantee by rejecting exact repeated public availability projections.
- Removed redundant presentation-layer deduplication from `availabilityToSpecialDates()` so uniqueness is validated at the API boundary rather than silently normalised during presentation.
- Kept same-conference presentation coalescing in the conference adapter because multiple public presentation rows remain legitimate.
- Tightened conference validation to the Public RPC v1 presentation-type vocabulary (`Conference paper`, `Keynote`, `Workshop`) and require non-empty author strings.
- Conference and Trip rendering continues to use `list_public_conference_presentations()`; public availability trip projections remain excluded from conference rendering.

### Activity intensity bands

- Rebalanced the six working-time levels to: exactly 0; 1 min–4h; 4h 1m–8h; 8h 1m–10h; 10h 1m–12h; and 12h 1m+.
- Rebalanced the six coffee levels to: exactly 0; 1–2; 3–4; 5–7; 8–10; and 11+.
- Renamed internal activity buckets by interpretation (Light, Normal, Heavy, Very heavy and Extreme) and renamed the 6 × 6 activity artwork files to the same semantic vocabulary.
- Refreshed all 36 activity images after full visual QA so workload clutter/fatigue and caffeine intensity progress as distinct axes; high-coffee/low-work states remain workload-light, while the 12h+ + 11+ state remains the final visual escalation.
- Kept the approved transparent PNG masters as the visual source of truth for deterministic WebP runtime generation.
- Extended the working-hours tester range beyond 12 hours so the Extreme state can be inspected directly.

### Catholic Calendar dependency

- Upgraded the pinned `@bgonzalezbustamante/catholic-calendar` dependency from `0.1.0-alpha.1` to `0.1.0-beta.1` ("Crystal Falcon").
- The Timeline continues to use the same `buildYearObservances`, `MIN_SUPPORTED_YEAR` and `MAX_SUPPORTED_YEAR` package boundary; no Timeline observance subset or precedence behaviour changes are required.

### Mobile timeline navigation

- Kept the existing desktop control layout.
- On screens up to 760px, placed Previous day, Current day and Next day in a dedicated three-control row with larger touch targets.
- Moved the nine date buttons into a horizontally scrollable, snap-aligned rail with stable button widths.
- Automatically centred the selected date in the mobile rail when possible.
- Reflowed Previous week and Next week into the primary shortcut row and visually subordinate First and Last beneath them.
- Preserved all Frozen Ridge navigation semantics: daily stepping remains daily, week navigation remains canonical Monday–Sunday navigation, and Current day restores the current-week presentation.

### Security and validation housekeeping

- Added a narrow `.gitleaksignore` for six historical README fingerprints where the literal `Europe/Amsterdam` timezone was misclassified as a generic API key; no credential or secret was present.

### Release verification

- Finalised for beta pre-release on 6 October 2026.
- Local checks and manual smoke testing were confirmed; GitHub Actions CI passed.
- The production dependency audit reported zero vulnerabilities and the full-history Gitleaks scan cleared with only the six documented historical false-positive fingerprints excluded.

## v0.1.0-beta.1 "Frozen Ridge" — 3 October 2026

### Summary

- Opened the first beta line with a broader live-data timeline, clearer Saturday behaviour and a longer browsing window.
- Added package-backed Catholic observances through `@bgonzalezbustamante/catholic-calendar@0.1.0-alpha.1`.
- Added dedicated Conference and Teaching states while retaining Free Saturday, Trip, holiday and Unavailable states.
- Kept manual/local overrides in `content/special-dates.ts` without duplicating Catholic Calendar rules.

### Penguin states and presentation

- Added `canonical-couple.png` for Free Saturdays, `teaching.png` for current/future Teaching Saturdays and `conference.png` for attended conference dates.
- Registered 46 validated PNG masters in total: one canonical baseline, 36 activity states, six special states, one working-day state, one Saturday couple state and one Teaching state.
- Expanded the contextual state gallery to eight states in two rows of four: Sunday, Teaching Saturdays, Free Saturdays, Trip, Conference, Winter holiday, Summer holiday and Unavailable.
- Kept future illustrations provisional/dimmed and preserved deterministic PNG-to-WebP asset generation.

### Timeline behaviour

- Expanded browsing to roughly three months before and after the current date.
- First load shows the current Monday–Sunday week with today highlighted. Previous/Next day move a rolling seven-day window; Current day restores the initial view; Previous/Next week jump by canonical weeks while preserving the highlighted weekday; First/Last retain range-boundary navigation.
- Recorded Saturday activity always uses the normal activity matrix. Historical 0h/0-coffee Saturdays use Free Saturdays; the current and future Saturday use Teaching only when the current Teaching-season flag is active.
- Personally attended conference dates come from `list_public_conference_presentations()`. If `involves_trip` is true, only the day before and day after use Trip.
- Multiple presentations at the same conference coalesce visually. Distinct overlapping conferences combine labels with ` · `; Conference wins over an overlapping Trip day.
- State precedence is manual/local override → package-backed Catholic celebration → Unavailable → Conference → Trip → Winter/Summer holiday → Saturday/Sunday/future-day rule → normal activity.

### Catholic Calendar

- Replaced the transitional fixed Catholic-date table with the Catholic Calendar package, including observed/transferred dates.
- Package-backed Timeline labels are: Palm Sunday, Holy Thursday, Good Friday, Holy Saturday, Easter Sunday, Divine Mercy, Ascension, Pentecost, Corpus Christi, Assumption, All Saints, All Souls, Immaculate and Christmas.
- Christmas Eve remains the sole local recurring Catholic-style presentation rule; 1 January remains outside the selected Timeline subset.

### Academic API and validation

- Added strict consumers for public availability, public conference presentations and Teaching settings alongside the existing work-analytics consumer.
- Public availability supplies Winter/Summer holidays and generic Unavailable periods. Its trip projection is not used to infer conference dates.
- The Timeline accepts repeated anonymous projections when distinct private source records can legitimately map to the same public tuple, while coalescing identical rendered states.
- The Timeline continues to fail closed when required public data are unavailable or violate their expected contract.

### Testing and release

- Added regression coverage for conference/travel resolution, overlap precedence and labels, historical/current/future Saturday boundaries, Catholic Calendar transfers, availability multiplicity, navigation, API validation and asset resolution.
- Final beta verification passed asset validation, linting, TypeScript checks, the Vitest suite, the production build and the Netlify deploy preview.
- Release date: 3 October 2026.

## v0.1.0-alpha.1 "Bold Cipher" — 2 October 2026

### Summary

- Established the first named alpha release of Weekly Penguin Timeline.
- Reworked the penguin visual system towards a softer kawaii illustration while retaining the Academic Website colour palette.
- Added live state inspection and started formal release documentation.

### Code changes

`penguin visual system`

- Replaced the harder-edged sprite treatment with a softer kawaii SVG illustration using the Academic Website Oxford blue, dark blue, coral, aqua, sky blue, off-white and neutral colours.
- Refined the character towards the supplied glossy kawaii reference with a rounded chibi body, oversized glasses, larger glossy eyes, forehead highlights, blush and stronger dark outlines.
- Rebuilt the shared baseline mascot around a wider plush silhouette, heart-like white face patches, a brighter blue belly, thicker spectacle frames, a smaller beak, an open smiling mouth, stronger head gloss and softer flippers/feet. All normal and special states now inherit this same baseline character without changing the 36-state logic.
- Reworked the baseline a second time after visual comparison with the supplied reference: the head now dominates the silhouette, the white face lobes form a clearer central V, the glasses are wider and more rectangular, the eyes are larger and more circular, the body is shorter and rounder, and the tail/flippers/feet follow the reference proportions more closely.
- Replaced that baseline entirely with a from-scratch mascot drawing. The new shared character uses a broader glossy head, stronger dark outline, larger white facial lobes, more dominant square glasses, larger highlighted eyes, a compact blue-and-white body, small coral feet and a clearer smiling beak/mouth treatment. Activity and special-state layers remain unchanged.
- Retired the hand-authored baseline shell and face from the runtime renderer after approving a canonical glossy mascot image.
- Replaced the incomplete low-quality SVG wrapper assets with the user-supplied `public/penguins/canonical-baseline.png`. The PNG is the immutable mascot ground truth.
- Replaced runtime-drawn work, coffee, stress and special-state SVG overlays with the complete approved PNG asset set: 36 normal work × coffee states and five special states.
- Added `lib/penguin-assets.ts` as the deterministic asset resolver. The canonical baseline is used directly for the 0h + 0 coffee state and for upcoming Saturdays; `working-day.png` is used for upcoming Monday–Friday dates.
- Simplified `PenguinSprite` to render resolved approved assets through Next.js Image while retaining PNG masters in the repository.
- Marked the complete 36-state activity matrix, five special-state images and dedicated upcoming working-day image as the validated visual set for alpha.1.
- Added automated integrity checks for the canonical baseline and all 42 state PNG masters, including the dedicated upcoming working-day scene, filename coverage, PNG structure, minimum dimensions and transparency diagnostics.
- Added incremental WebP generation for development and production builds. PNG masters remain unchanged and generated WebP runtime assets are ignored by Git.
- Switched runtime rendering to the generated WebP files and disabled redundant Next.js image reprocessing for these already-optimised assets.
- Strengthened work-intensity progression from resting through notes, reading and laptop work to book stacks, a measuring tape and overloaded high-work scenes inspired by the supplied reference.
- Expanded coffee to six matching intervals and up to five clear mugs, with visible handles, coffee surfaces, saucers and steam.
- Reworked special illustrations so each state has a distinct scene: prayer and cross motif for Sunday; hat, scarf, snow and present for winter holiday; sunglasses, sun, beach ball and cold drink for summer holiday; suitcase, ticket and aircraft for trip; and blanket, thermometer, tissue box and cooling pack for sickness.
- Added combined stress cues so high working time and/or coffee levels produce wider eyes, stronger blush, sweat, agitation marks, loose papers and denser desk clutter.

`timeline presentation`

- Moved Sunday and manual special-date labels from the body of the daily card to its footer.
- Added a small note below the Sunday card in the state matrix clarifying that the icon is also used for major, widely observed Catholic celebrations.
- Kept future days distinct from zero-activity days; future Monday–Friday dates use `working-day.png`, Saturdays use the canonical baseline, Sundays retain the Sunday scene, all future images are dimmed, and special dates retain priority.
- Expanded the introductory copy to use the full available content width.
- Reduced the vertical gap between the hero and the Seven-day view.
- Allowed the Penguin state tester and visual-QA introductory copy to use the full section width.
- Formatted timeline dates in British style, for example `28 Sept 2026`.
- Renamed the timeline legend category from `Manual override / Sunday` to `Special state`.
- Added weekly pagination across nine pages: four weeks before the current week, the current week, and four weeks after, with direct week buttons plus Older/Newer controls.
- Kept Today and Upcoming semantics anchored to the real current date while browsing adjacent weeks.

`Academic API`

- Removed all built-in demo work and coffee data.
- Weekly timeline data now come only from `get_public_work_analytics(year)`.
- Added an explicit live-data-unavailable state rather than silently substituting fixture values.
- Marked the demonstration page as dynamically rendered so production builds do not require runtime Academic API credentials.
- Simplified the visible data-source label to Academic API, with a green point when the live request succeeds and a muted red point when the API is unavailable.
- Linked the Academic API status label to `https://dashboard.bgonzalezbustamante.com/api`.
- Added strict runtime validation for the public work-analytics payload: expected year, annual averages, valid/unique calendar dates, non-negative integer daily metrics and complete 365/366-day coverage.
- Prevented New Year-crossing weeks from requesting a future calendar year that the upstream Academic API rejects, while retaining both displayed calendar years for special-date resolution.
- Expanded API-year discovery to the nine-week pagination window, fetching previous-year data when required while never requesting unsupported future years.

`interactive state testing`

- Added a Penguin state tester between the weekly timeline and architecture cards.
- Added working-hours and coffee sliders that reuse the production state resolver.
- Displayed the resolved work and coffee buckets while removing the redundant internal state identifier from the tester UI.
- Standardised work and coffee into six matching bands: zero, under 4, 4–6, 6–8, 8–10 and 10-plus, producing 36 normal combinations.
- Added mutually exclusive tick-box controls for Sunday, winter holiday, summer holiday, trip and sickness states so special illustrations can be tested directly.
- Added a complete visual QA matrix showing all 36 normal activity states and all five special-state assets on one page.
- Replaced the fieldset legend treatment with an in-panel Special state heading so the title no longer overlaps the control border.
- Extended manual special dates with a labelled `sunday` type so Christian holidays can reuse the praying mascot independently of weekday.
- Ensured a custom label on a manual `sunday` override replaces the default “Sunday” footer label, while automatic Sundays continue to display “Sunday”.
- Added a `ENABLE_CATHOLIC_FIXED_DATES` switch and recurring fixed Catholic dates for Assumption, All Saints, All Souls, Immaculate Conception, Christmas Eve and Christmas Day; 1 January remains excluded.
- Applied precedence as manual special date → enabled fixed Catholic date → future weekday/weekend rule or automatic Sunday → normal activity state.


`component hardening`

- Added Vitest regression coverage for all work and coffee bucket boundaries.
- Added timeline tests for labelled Sunday-style holidays, explicit-override precedence, missing API days and future-day behaviour.
- Added regression coverage for the fixed Catholic date set, its TRUE/FALSE switch, year expansion, duplicate-year handling and manual-first precedence.
- Added runtime validation for manual special-date rules, including impossible dates, reversed ranges, empty labels and ambiguous overlaps; ordered manual-over-built-in overlap remains supported.
- Added regression coverage for Monday-to-Sunday weeks crossing New Year, British date formatting and working-time formatting.
- Added deterministic asset-resolver tests for canonical, activity, Sunday, future working-day and generic Upcoming states.
- Added regression tests for malformed/incomplete work data, duplicate daily rows, strict numeric inputs, New Year API availability and Europe/Amsterdam DST week boundaries.
- Added pagination regression coverage for the -4…+4 week window, offset resolution, current-day anchoring and cross-year API loading.
- Added the unit test suite to `npm run check` and GitHub Actions CI.

`release documentation`

- Set the application version to `0.1.0-alpha.1`.
- Added `lib/releases.ts` as the readable release-note source.
- Added a release-notes section to the demonstration page.
- Added this technical CHANGELOG.
- Expanded the reader-facing release summary to use the full release-note card width.
- Added asset validation to CI so missing or malformed mascot states fail before merge.

### Release status

- Bold Cipher alpha.1 is ready for publication as a GitHub pre-release.
- Release date: 2 October 2026.
- Release verification: all npm checks passed; Gitleaks scanned 200 commits with no leaks found.
