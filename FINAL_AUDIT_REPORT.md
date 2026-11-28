# Final Technical & Security Audit Report

**Repository:** `C:\laragon\www\personal-website`  
**Audit mode:** Read-only. No source, configuration, dependencies, or deployment were changed.  
**Date:** 2026-11-28

## Executive summary

The portfolio has sound SEO fundamentals, semantic section structure, small self-hosted assets, no detected credentials or private infrastructure endpoints, and a Tailwind production CSS build completed successfully when output was redirected to a temporary file.

**Final verdict: READY WITH ISSUES.** Two items should be resolved or explicitly accepted before publishing the current tree:

1. The deployed page responds with HTTP 200, but its configured Open Graph image URL currently responds with **404**. The local image exists, but Git reports it as untracked, so it will not be included in a normal Git-based deployment until committed.
2. Vercel's configured output directory is the project root (`.`), while the root contains documentation and visual QA screenshots. The screenshots include local-environment context (the light capture's browser address bar shows a local filesystem path). These are currently untracked, so a Git integration will not include them unless committed; a local CLI deployment may upload them unless excluded. Vercel documents that only output-directory contents are served and that `.vercelignore` can exclude private/unneeded files. [Output directory documentation](https://vercel.com/docs/builds/configure-a-build), [`.vercelignore` documentation](https://vercel.com/docs/deployments/vercel-ignore).

No Critical or High severity vulnerabilities were found in the inspected files. The working tree is not clean; this is reported as state, not attributed to this audit or treated as authorization to publish every change.

## Findings by category

### SEO

| Severity | Finding | Location / evidence | Recommendation |
|---|---|---|---|
| Low | The configured social preview is broken on the currently deployed site. The deployed homepage returned HTTP 200, while `https://dennamandela.vercel.app/assets/images/social-preview.svg` returned HTTP 404. The local asset is present but untracked. | `index.html:14,19`; `assets/images/social-preview.svg`; `git status` shows `?? assets/images/social-preview.svg`. | Ensure the image is included in the deployment and verify the public asset URL after deployment. Validate the final preview in social metadata validators. |
| Informational | Title, description, canonical, Open Graph and Twitter card fields are present and consistent with the DevOps Engineer positioning. | `index.html:5-20`. | Keep these values synchronized with the canonical production domain and final social image. |
| Low | The social preview SVG's footer lists “DEVOPS ENGINEER / PLATFORM ENGINEERING / RELIABILITY / AI INFRASTRUCTURE” as one slash-separated line. This could be read as multiple current roles, unlike the page's clear current-role/future-direction separation. | `assets/images/social-preview.svg:11`. | Clarify the visual hierarchy in the social image so DevOps Engineer is the current identity and the other areas read as career direction. |
| Informational | One `h1` is used, followed by section-level `h2` headings and nested `h3`/`h4` content headings. A small single-page site does not require a sitemap or `robots.txt` to render or be indexed. Neither file exists. | `index.html:66,96,140,179,207,220`; root file listing. | Optional: add a one-URL sitemap and a minimal `robots.txt` with the sitemap location if discoverability is a goal. Ensure it does not disallow the site. |

### Technical

| Severity | Finding | Location / evidence | Recommendation |
|---|---|---|---|
| Low | `css/tailwind.css` contains an unused `.scope-line` rule and child rule after the technology content was moved into `<details>`. | `css/tailwind.css:142-143`; no `.scope-line` class in current `index.html`. | Remove during a later cleanup or restore the class only if that presentation is reintroduced. |
| Low | The checked-in generated stylesheet differs from a fresh production Tailwind build: current `css/app.css` is 31,034 bytes; redirected fresh output is 31,064 bytes. The first difference is an additional `.collapse` utility in the fresh output. | `css/app.css`; `css/tailwind.css`; fresh output was written only to `%TEMP%\personal-website-final-audit.css`. | Regenerate and review the tracked stylesheet as part of a normal implementation commit. The deployment build command also regenerates CSS. |
| Informational | Production CSS compilation passed using the installed Tailwind CLI v4.3.3, with output redirected to a temporary path to preserve audit-only scope. | `package.json:5`; build command: `tailwindcss -i ./css/tailwind.css -o <temp> --minify`. | No immediate action. The exact Vercel environment/build was not invoked. |
| Informational | Internal fragment validation found 8 fragment links, 16 unique IDs, zero missing targets, and zero duplicate IDs. Local favicon, stylesheet, and script paths all exist. | `index.html:31-33,36-71`; static path and ID scan. | No action required. |
| Informational | GitHub returned HTTP 200. LinkedIn returned HTTP 405 to a HEAD request; this indicates the method was rejected and does not establish that the profile URL is broken. | Public URLs in `index.html:221`; read-only HTTP HEAD checks. | Manually open the LinkedIn URL in a normal browser before release if external link certainty is required. |
| Informational | No external font or icon runtime dependency is used. Core assets are small: generated CSS ~31 KB, source CSS ~29 KB, JS ~4.5 KB, social SVG ~1.5 KB. No image element is currently used in page content. | `index.html:31-33`; `css/tailwind.css`; `css/app.css`; `js/main.js`; assets inventory. | No action required. |
| Informational | JavaScript has guarded selectors for optional page elements, checks `IntersectionObserver`, catches local storage access errors, and includes no obvious syntax/control-flow error from static inspection. | `js/main.js:3-124`. | Browser-console execution was not part of this repository audit. |

### Security & privacy

| Severity | Finding | Location / evidence | Recommendation |
|---|---|---|---|
| Medium | Project output is configured as the repository root. Root files include `README.md`, `package.json`, generated/source CSS, JavaScript, multiple audit/planning reports, and `artifacts/visual-qa/*.png`. If included in an output-root deployment, these become static files. The screenshots include local address/path context. Current reports/screenshots are untracked; Git-based deployment will exclude untracked files unless they are added, while a local CLI deployment needs explicit exclusions. | `vercel.json:3-4`; `.gitignore:1`; root file listing; `artifacts/visual-qa/`. Vercel describes the output directory as the files served and `.vercelignore` as the deployment exclusion mechanism. [Output directory](https://vercel.com/docs/builds/configure-a-build), [`.vercelignore`](https://vercel.com/docs/deployments/vercel-ignore). | Before deployment, deploy an explicit public-only output set or configure `.vercelignore` to exclude internal reports, planning documents, screenshots, and non-public project files. Review the deployment file manifest. |
| Low | `.gitignore` only excludes `node_modules/`; no `.vercelignore` exists. No `.env`, key, source map, dump, or log file was found in the inspected repository outside dependencies. | `.gitignore:1`; root inventory and recursive file search. | Add ignore rules for local environment files, generated artifacts, reports, and screenshots as appropriate. `.gitignore` and Vercel deployment exclusions serve different purposes; verify both Git and deployment behavior. |
| Informational | Static scanning found no API keys, credential values, private keys, internal hostnames/IPs/endpoints, repository identifiers, project IDs, or job trace data. Public copy names the employer/client assignment, DEV environment, and allowed work scope without private infrastructure identifiers. | `index.html:105-106,150-157`; repository text scan. | Keep future examples sanitized; do not publish traces or internal endpoints. |
| Informational | Name, professional email, city/country, employer/client placement, GitHub, and LinkedIn are public in page content. These are intentional portfolio details in current markup, but personal email is harvestable. | `index.html:41,65,105,71,221-222`. | Confirm these specific personal/contact details are intended to be public. Consider a separate professional email if desired. |
| Low | No security response headers (for example, Content-Security-Policy, Referrer-Policy, X-Content-Type-Options, or Permissions-Policy) are declared in the inspected Vercel configuration. This is a static portfolio with no user-input surface, so the practical exposure is limited, but baseline hardening is absent. | `vercel.json:1-5`. | Consider static response headers in a later configuration change. A strict CSP must account for the inline theme bootstrap in `index.html:21-30`. |

### Accessibility

| Severity | Finding | Location / evidence | Recommendation |
|---|---|---|---|
| Informational | Semantic landmarks and skip navigation are present: header, labeled navigation, main, sections, footer, aside, articles, ordered lists, and native `<details>/<summary>`. | `index.html:36-63,75,93,101,145,181,218`; headings and elements. | No structural action indicated by static inspection. |
| Informational | No `<img>` elements require alt text. Inline theme SVG icons are marked `aria-hidden`; the Open Graph image provides `og:image:alt`. | `index.html:14-15,56-57`; image scan. | If content images are added, give them meaningful alt text; mark decorative SVGs hidden. |
| Informational | Text links have visible labels; external links opened in a new tab use `rel="noopener noreferrer"`. Focus styling covers links, buttons, and summaries. | `index.html:48-58,221`; `css/tailwind.css:56`. | Keep focus-visible rules when adjusting styles. |
| Informational | Static contrast calculation from declared theme colors exceeds 4.5:1 for body, muted, and accent text against the main background in both themes: dark 16.84 / 8.79 / 10.90; light 15.11 / 6.37 / 5.51. Accent on raised background is 10.04 dark and 5.15 light. | `css/tailwind.css:17-45`. | These are token-pair calculations only; recheck actual component pairings and rendered states if colors change. |
| Informational | A `prefers-reduced-motion: reduce` rule disables smooth scrolling and reduces animation/transition durations. | `css/tailwind.css:360-362`. | Static presence confirmed; runtime preference behavior was not tested. |

### Deployment readiness and Git state

| Severity | Finding | Location / evidence | Recommendation |
|---|---|---|---|
| Medium | The working tree is not clean. Modified tracked files: `README.md`, `css/app.css`, `css/tailwind.css`, `index.html`, `js/main.js`. Untracked files/directories: `DESIGN_GAP_ANALYSIS.md`, `LAYOUT_REFINEMENT_IMPLEMENTATION_REPORT.md`, `LAYOUT_REFINEMENT_PLAN.md`, `VISUAL_QA_REPORT.md`, `artifacts/`, and `assets/images/social-preview.svg`. These changes predate this audit except `FINAL_AUDIT_REPORT.md`; no ownership or task attribution is assumed. | `git status --short` before report creation. Current report is also newly untracked. | Review and stage only intended files. In particular, include the social preview asset if the HTML metadata is being deployed, and exclude audit artifacts unless intentionally public. |
| Informational | Vercel build configuration runs `npm run build` and sets output to `.`. The package has only Tailwind build tooling as dev dependencies and no runtime package dependency. | `vercel.json:1-5`; `package.json:1-16`. | Confirm the Vercel project dashboard's framework/build/output settings do not override repository configuration. |
| Informational | Root `README.md`, source CSS, JS, and package manifests are within the configured root output scope. These are not credentials, but source and maintenance instructions may be intentionally public or can be excluded. | `README.md`, `css/tailwind.css`, `js/main.js`, `package*.json`; `vercel.json:4`. | Decide whether public source/docs are intentional; use an explicit public output allowlist if not. |

## Checks passed

- Tailwind production CSS compilation to a temporary output file: **passed**; repository output was not overwritten.
- JavaScript syntax (`node --check js/main.js`): **passed**.
- Internal section links: **8 found, 0 missing targets**.
- Duplicate IDs: **0**.
- Local references for favicon, CSS, and JS: **all exist**.
- Static secret/internal endpoint scan: **no credential values or private infrastructure identifiers detected**.
- Source map, private key, environment, dump, and log file search: **none found outside `node_modules`**.
- `git diff --check`: **passed**, with only Git's LF/CRLF advisory notices.
- Public homepage HTTP HEAD: **200**; GitHub profile: **200**.

## Not verified

- A full Vercel deployment/build and its exact uploaded-file manifest were not run or inspected.
- The deployment dashboard's framework preset, environment variables, and project-level overrides were not inspected.
- LinkedIn HEAD returned 405; a normal GET/browser check is needed to confirm link usability.
- The current deployed social preview URL returns 404; local file presence does not confirm a future deployment will include it.
- Browser runtime console, rendered SEO/structured data, accessibility tree, and cross-browser behavior were not inspected in this technical/security audit.
- Sitemap/robots need depends on the desired indexing policy; neither exists in this repository.
- No dependency vulnerability database scan was performed. Dependencies are build-time only based on `package.json`; installed package advisories were not evaluated.

## Final verdict

**READY WITH ISSUES.** The source has no detected secrets or internal infrastructure exposure and its local production CSS build passes. Before treating it as publication-ready, ensure the social preview asset is part of the deployment, review the non-clean Git state, and prevent unintended reports/screenshots or project files from entering the public output root. This audit did not change files other than creating this report and did not deploy.
