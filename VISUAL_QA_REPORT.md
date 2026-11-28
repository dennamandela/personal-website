# Visual QA Report

**Date:** 2026-11-28  
**Repository:** `C:\laragon\www\personal-website`  
**Scope:** Manual browser rendering check only. No website source, stylesheet, deployment configuration, or dependencies were changed for this audit. No Playwright, Puppeteer, Selenium, or browser automation framework was used.

## Result

Microsoft Edge was visibly opened and rendered the local portfolio. I inspected and captured the visible hero in dark and light appearance. The browser was constrained to approximately 680px wide in the available desktop session, and I could not operate DevTools' responsive viewport controls from this session. Therefore **none of the four requested exact viewport sizes is marked verified**, and the page sections below the visible hero, keyboard interactions, console, and reduced-motion behavior are not verified.

The screenshots are genuine captures of the rendered local page, cropped to the Edge window. They are **approximate-window screenshots, not the requested 1440px, 768px, 390px, or 320px viewport captures**.

## Method and environment

- **Browser:** Microsoft Edge `158.0.4370.45`.
- **Environment:** Windows 11 desktop session; captured desktop was 1366×768. The visible Edge window occupied approximately the left half of the desktop. Inner CSS viewport dimensions were not available from DevTools and are not asserted.
- **Site:** local static site served at `http://127.0.0.1:8765` for the dark capture. The light capture rendered the same local `index.html` from the repository file path.
- **Theme:** dark and light appearances were visibly rendered. Theme switching behavior itself was not operated or verified.
- **Inspection:** screenshot review only. DevTools responsive emulation, console, accessibility tree, keyboard traversal, and reduced-motion emulation were not available for inspection.
- **Changes:** no source files or deployment settings changed. Two screenshot artifacts were retained; temporary full-desktop captures were removed so the report only references cropped browser captures.

## Viewport and theme matrix

| Requested viewport | Dark | Light | Screenshot / evidence |
|---|---|---|---|
| Desktop 1440px | **NOT VERIFIED** | **NOT VERIFIED** | No exact viewport capture. |
| Tablet 768px | **NOT VERIFIED** | **NOT VERIFIED** | No exact viewport capture. |
| Mobile 390px | **NOT VERIFIED** | **NOT VERIFIED** | No exact viewport capture. |
| Small mobile 320px | **NOT VERIFIED** | **NOT VERIFIED** | No exact viewport capture. |
| Approx. 680px browser window | Hero visible in dark appearance; rest **NOT VERIFIED** | Hero visible in light appearance; rest **NOT VERIFIED** | `artifacts/visual-qa/edge-dark-render-window-approx-680px.png`, `artifacts/visual-qa/edge-light-render-window-approx-680px.png` |

## Findings by section

| Area | Result | Finding |
|---|---|---|
| Hero | **PARTIALLY OBSERVED** | At the approximate 680px window width, the headline and supporting copy wrap into several lines and dominate the initial view. The CTA is visible near the bottom edge; the working-context panel is below the captured fold. No overlap is apparent in the visible crop, but its balance against the supporting panel is **NOT VERIFIED** because the panel is not in view. This is not a finding at the requested 390px or 768px CSS viewport. |
| Professional Experience timeline | **NOT VERIFIED** | Not reached in the captured view. Timeline alignment, current-role focus, date wrapping, details disclosure, and clipping were not visually inspected. |
| Selected Work / GitLab workflow | **NOT VERIFIED** | Not reached in the captured view. Feature-led balance, workflow connectors, and planned status wrapping were not visually inspected. |
| Career Roadmap / Learning Areas | **NOT VERIFIED** | Not reached in the captured view. Four-step ordering, tablet/mobile adaptation, lab column balance, and status wrapping were not inspected. |
| Working Principles | **NOT VERIFIED** | Not reached in the captured view. Compact spacing and list wrapping were not inspected. |
| Contact | **NOT VERIFIED** | Not reached in the captured view. Email/social action hierarchy and narrow-screen wrapping were not inspected. |
| Navigation and theme control | **PARTIALLY OBSERVED** | Header and controls are visible in both screenshots. The narrow layout presents the Menu button and theme control. Menu opening, anchor navigation, keyboard focus, and actual theme-toggle operation were not tested. |
| Horizontal overflow | **NOT VERIFIED** | No full-page rendered width measurement or DevTools layout inspection was possible. The hero crop alone cannot establish page-wide overflow. |
| Typography, spacing, alignment, clipping | **PARTIALLY OBSERVED** | Only the first viewport's hero was viewed. Headline/copy are legible in that crop; other sections and target viewport line wrapping remain unverified. |
| Console / JavaScript errors | **NOT VERIFIED** | DevTools console was not opened. No statement about runtime errors is made. |
| Keyboard focus / reduced motion | **NOT VERIFIED** | No keyboard traversal or reduced-motion preference check was performed in the browser. |

## Bugs and severity

No confirmed visual bug was observed in the visible hero crop. This does **not** mean the page passed visual QA: all target viewport combinations and most requested checks remain unverified.

| Severity | Confirmed issue | Notes |
|---|---|---|
| None assigned | No confirmed issue | The hero's position near the bottom of the captured window is normal page scrolling and is not classified as clipping. |

## Recommendations

1. Repeat the audit in an interactive browser session where DevTools' device toolbar can set the exact CSS viewports: 1440px, 768px, 390px, and 320px.
2. Capture both themes at each exact viewport, and inspect the full page section by section—not only the initial hero.
3. Use DevTools to check `document.documentElement.scrollWidth` against `window.innerWidth` at each size, inspect the console, and review any overflow nodes.
4. Operate the menu and theme toggle, navigate by keyboard, confirm visible focus, and emulate `prefers-reduced-motion: reduce`.
5. Specifically inspect the hero context panel, timeline date/employer wrapping, workflow sequence, 2×2 tablet roadmap, mobile vertical roadmap, lab statuses, principle list, and contact email at 320px.

## Screenshots

- [Dark appearance — approximate 680px Edge window](artifacts/visual-qa/edge-dark-render-window-approx-680px.png)
- [Light appearance — approximate 680px Edge window](artifacts/visual-qa/edge-light-render-window-approx-680px.png)

These captures show a browser render, but they are not substitutes for the requested exact viewport/theme set. The report intentionally leaves unavailable checks as **NOT VERIFIED**.
