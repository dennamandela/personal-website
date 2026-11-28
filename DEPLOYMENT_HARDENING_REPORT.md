# Deployment Hardening Implementation Report

**Repository:** `C:\laragon\www\personal-website`  
**Scope:** Build-output isolation and Vercel deployment readiness. No dependency was added, no deployment was run, and existing audit/planning files were preserved.

> **Current inventory note (2026-11-28):** The implementation details and five-file validation below are a historical snapshot. The current production copy script allowlists seven website files: the homepage, case study HTML and stylesheet, JavaScript, favicon, and two social preview SVGs. A successful current build adds the generated shared CSS, for eight files total. The former standalone DM SVG is no longer referenced by either page; the header mark is inline and theme-aware. Re-run the build before relying on the historical output-size or local-serving figures below.

## Implementation

- Changed the production build to use npm lifecycle hooks:
  - `prebuild` cleans and prepares the generated `dist/` tree using a Node script.
  - `build` compiles minified Tailwind CSS directly to `dist/css/app.css`.
  - `postbuild` copies an explicit allowlist of public site files.
- The allowlist includes `index.html`, `js/main.js`, `assets/images/favicon.svg`, and `assets/images/social-preview.svg`. The generated CSS completes the five-file output. Reports, screenshots, README, package files, source CSS, scripts, and other development files are not copied.
- Updated `vercel.json` to use `dist` as its output directory.
- Added `dist/` to `.gitignore`; generated production output remains untracked.
- Updated README build/preview/deployment instructions to describe the new output directory.
- Updated the social preview footer to distinguish **CURRENT ROLE / DEVOPS ENGINEER** from **DEVELOPING TOWARD / PLATFORM ENGINEERING / RELIABILITY / AI INFRASTRUCTURE**. The Open Graph/Twitter image URL remains the same and maps to the copied file under `dist/assets/images/social-preview.svg`.

## Files changed in this implementation

- `.gitignore`
- `README.md` (build and deployment instructions only)
- `package.json`
- `vercel.json`
- `assets/images/social-preview.svg`
- `scripts/prepare-dist.mjs` (new)
- `scripts/copy-production-files.mjs` (new)
- `DEPLOYMENT_HARDENING_REPORT.md` (this report)

No dependency manifests/lockfile were regenerated. The earlier working-tree changes in `index.html`, `css/tailwind.css`, `css/app.css`, `js/main.js`, audit reports, planning documents, and screenshots were preserved. The build did not write to source `css/app.css`.

## Validation results

| Check | Result |
|---|---|
| Production build | **Passed.** `npm.cmd run build` ran `prebuild`, Tailwind CSS v4.3.3, then `postbuild` successfully on Windows. |
| Build output allowlist | **Passed.** `dist/` contains exactly 5 files: `index.html`, `css/app.css`, `js/main.js`, `assets/images/favicon.svg`, and `assets/images/social-preview.svg`. |
| No development/documentation artifacts in `dist/` | **Passed.** No README, Markdown reports, planning docs, screenshots, source CSS, scripts, or package files are present. |
| HTML local references | **Passed.** Favicon, stylesheet, and JavaScript references resolve inside `dist/`. The absolute OG/Twitter image URL path maps to the copied social preview. |
| Local production serving | **Passed.** Served `dist/` locally; `/`, `/css/app.css`, `/js/main.js`, `/assets/images/favicon.svg`, and `/assets/images/social-preview.svg` all returned HTTP 200. |
| Social image content | **Passed.** Social SVG names DevOps Engineer as the current role and labels platform/reliability/AI infrastructure as development direction. |
| Output size | **Passed.** 56,524 bytes total: HTML 18,593; CSS 31,115; JS 4,508; favicon 558; social preview 1,750. |
| Generated directory ignore | **Passed.** `git check-ignore dist/index.html` confirms `dist/` is ignored. |
| JavaScript syntax | **Passed.** `node --check js/main.js`, `node --check scripts/prepare-dist.mjs`, and `node --check scripts/copy-production-files.mjs` completed successfully. |
| Diff formatting | **Passed.** `git diff --check` returned no whitespace errors (Git may report existing LF-to-CRLF notices for pre-existing files). |
| Linux execution | **Not run.** The build scripts use npm lifecycle hooks, the existing Tailwind CLI command, and Node built-in filesystem/path modules without OS-specific shell utilities. Portability is based on implementation design; Linux runtime was not available for direct verification. |
| Vercel deployment | **Not run**, as requested. |

## Output inventory

```text
dist/
├── index.html
├── css/
│   └── app.css
├── js/
│   └── main.js
└── assets/
    └── images/
        ├── favicon.svg
        └── social-preview.svg
```

## Remaining notes

- Existing unrelated/uncommitted working-tree changes were not staged, committed, reverted, or attributed to this task.
- The live social preview URL will reflect this asset only after a future deployment that includes the local asset; this work did not deploy.
- Linux build execution and Vercel's remote build environment remain unverified.
