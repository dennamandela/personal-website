# Shared case study page template

All case study pages use the site-wide tokens in `css/tailwind.css` and the reusable components in `css/case-study.css`. The page is static HTML; no new framework or runtime dependency is needed.

## Required page shell

Copy an existing `projects/<slug>/index.html` and preserve the shared head, theme initialization, site header, navigation, and footer. Set a canonical URL and unique title/description. The page main element uses:

```html
<main id="main-content" class="case-study section-wrap">
  <nav class="case-study-breadcrumb" aria-label="Breadcrumb">…</nav>
  <header class="case-study-hero">…</header>
  <details class="case-study-toc">…</details>
  <!-- numbered .case-study-section elements -->
  <nav class="case-study-pagination" aria-label="Previous and next case studies">…</nav>
</main>
```

## Shared components

- `.case-study-breadcrumb`: Portfolio → Selected work → current page.
- `.case-study-hero`, `.case-study-lede`, and `.case-study-meta`: title, summary, and factual technology/status badges.
- `.case-study-toc` and `.case-study-nav`: keyboard-operable section index. Keep each link target in sync with a unique section ID.
- `.case-study-section` and `.case-study-content`: shared desktop two-column layout that collapses to one column below 900px.
- `.case-study-grid`, `.case-study-list`, `.decision-list`, and `.case-study-note`: common content patterns.
- `.technical-figure.technical-figure--scroll` with a `.technical-diagram.technical-diagram--wide` image: shared SVG treatment. Figures scroll inside their own bounds, announce the horizontal scroll affordance on narrow screens, and are keyboard-focusable with `tabindex="0"`.
- `.case-study-pagination` and `.case-study-page-link`: consistent adjacent-page navigation.

The SVG source files should use the shared portfolio colors and technical label style. Page CSS applies the light theme to the diagrams. Supply descriptive `alt` text and a `figcaption`; state whether a diagram is conceptual or evidence.

## Recommended narrative order

1. Overview
2. My contribution
3. Architecture
4. Implementation
5. Engineering challenges
6. Operational workflow
7. Outcomes
8. Technology stack
9. Previous / next case study navigation

Adapt or omit sections when the source material does not support them. Do not fill gaps with invented metrics, screenshots, outcomes, or implementation details.

## Add a page to deployment

Add its HTML and every referenced visual asset to the `publicFiles` allowlist in `scripts/copy-production-files.mjs`. Add a route rewrite to `vercel.json` when the route needs a clean path. Use the shared theme bootstrap and `js/main.js`; do not add page-specific palette or typography tokens.
