# Design Gap Analysis

**Repository:** `C:\laragon\www\personal-website`  
**Comparison:** current working tree against `HEAD` (`4a4b74b`, 2026-10-27, `perf: self-host AWS logo to remove third-party cookie`)  
**Scope:** code-level HTML/CSS comparison. No source files were changed for this audit. This report does not claim browser-rendered visual QA.

## Executive assessment

The current page is **more than a color, font, or styling pass**. Its HTML hierarchy and content distribution changed substantially: the previous profile and toolkit sections were removed as standalone chapters, the hero's large network illustration was replaced with a concise work-context panel, the former collection of case-study entries became a featured workplace initiative and a smaller set of previous-role examples, and career direction became its own section.

At the same time, the redesign retains the site's established editorial grammar. The previous version already used a sticky horizontal navigation, a two-column hero, dark technical styling, numbered section markers, and a repeated narrow section index beside a main content column. Current experience, work, direction, principles, and contact all reuse that same sidebar-plus-content grid. So this is a **significant information-architecture and content-composition change with a partial, not wholesale, page-composition transformation**.

The earlier version was already custom and technical rather than a plain generic portfolio template. The current version reduces dense diagrams and repeated boxed case studies, but its numbered labels, fine rules, monospace microcopy, and repeated editorial rows still use the same visual language.

## Method and repository evidence

Git history is available. At the time of this audit, the redesigned files are uncommitted changes in the working tree; `HEAD` is the latest committed pre-redesign baseline. The tracked diff at inspection time covered `index.html`, `css/tailwind.css`, `css/app.css`, `js/main.js`, and `README.md`. Existing unrelated/untracked files were present before this report; this audit did not modify them.

The comparison uses the actual markup and CSS at those two revisions. Current HTML section anchors are at `index.html:63, 93, 138, 172, 199, 213`; baseline's principal chapter anchors include `HEAD:index.html:91, 317, 370, 669, 882, 1295, 1353`. The baseline also included a standalone toolkit chapter and a manifesto/profile chapter, neither of which remains a top-level section in the current page.

## Section-by-section analysis

| Section | Previous Layout | Current Layout | Actual Change | Assessment |
|---|---|---|---|---|
| **Hero** | `HEAD:index.html:91-~316`: full-width hero with a three-part topline, a two-column `.hero-heading`, copy and CTA, professional-summary console, then a large SVG/CSS network illustration (`.hero-art`, `.net`). CSS used a two-column heading grid (`HEAD:css/tailwind.css:133-135`) and a separate artwork area (`:184`). | `index.html:63-91`: two-column hero with concise identity and CTA on the left; a compact “Current Working Context” panel on the right lists delivery, workloads, networking, access, and environment. A short footnote closes the hero. CSS grid is explicit at `css/tailwind.css:81`. | The right-side visual changed from a network illustration plus console to a compact scope summary. The main two-column hero, left-aligned message, and supporting right-side visual remain. | **SIGNIFICANT CHANGE** in content composition; **MINOR CHANGE** to the hero's underlying column grammar. |
| **Professional Experience** | `HEAD:index.html:669-881`: one section-band with marker/sidebar and main body; grouped career entries use date/content columns (`HEAD:css/tailwind.css:251, 316`). Current and previous roles, independent study, and learning all sit in this long career section. Current role had a generic placement line and a tenure stamp. | `index.html:93-136`: same marker/main-column chapter grammar. Current role is promoted to a feature block, employer and BNI placement are distinguished, access/environment are stated, the application stack and DevOps toolchain are called out, and previous roles are a date-led timeline with expandable detail. | New current-role hierarchy and clearer separation of current work from previous roles; detailed scope/tool content moved into this section. The section still relies on a vertical chronology and date/content rows. | **MINOR CHANGE** to layout; meaningful hierarchy and content clarification. |
| **Selected Work** | `HEAD:index.html:882-~1294`: Field Notes section with repeated `.log-entry` records. Each entry combines a number rail, project narrative/specification, and a technical diagram. The three-column pattern is explicit in `HEAD:css/tailwind.css:338`; the section contains several case-study entries. | `index.html:138-170`: one featured workplace initiative with a numbered index, narrative, capability/status information, and a narrow rail, followed by a two-column set of previous-role work threads. Grid rules are at `css/tailwind.css:160, 179`. | Replaces a repeated case-study/diagram system with one featured initiative and a more compact editorial index of previous-role examples. This changes both number and type of visual units, and makes the main item dominant. | **SIGNIFICANT CHANGE** |
| **Career Roadmap / Labs** | No standalone roadmap chapter. Learning and study appeared as grouped entries inside Experience (`HEAD:index.html:833-881`), sharing its timeline structure. | `index.html:172-197`: dedicated section; a four-stage career path is followed by three lab rows with explicit planned/learning status. The path and rows have distinct grids (`css/tailwind.css:192, 200`). | A new section and visual hierarchy distinguish current role, future direction, and learning areas. This is a genuine page-composition and storytelling change. | **SIGNIFICANT CHANGE** |
| **Working Principles** | `HEAD:index.html:1295-1352`: section-band with marker, heading, then numbered principles in horizontal three-column rows (number, title, explanation); CSS at `HEAD:css/tailwind.css:407-412`. | `index.html:199-210`: same marker/content chapter structure; content is a two-column composition with heading left and numbered list right. Rows keep number/title/body hierarchy. CSS at `css/tailwind.css:208-209`. | Heading and list now sit side by side rather than title preceding a full-width list; individual principles still use numbered, rule-separated rows. | **MINOR CHANGE** |
| **Contact** | `HEAD:index.html:1353-~1400`: footer contact-top marker plus contact-body; large heading and contact details aligned in two columns. Relevant CSS: `HEAD:css/tailwind.css:415-420`. | `index.html:213-220`: footer itself uses the shared marker/main grid, with heading and contact detail columns plus footer metadata. CSS at `css/tailwind.css:217-218`. | Contact retains the same editorial marker and headline/details split. The footer and its grid are simplified/reorganized, but the core composition and action hierarchy are familiar. | **MINOR CHANGE** |

## Design transformation assessment

| Dimension | Assessment | Evidence |
|---|---|---|
| Page composition | **SIGNIFICANT CHANGE, PARTIAL** | Current page has six main chapters and a dedicated career-direction section. Previous page had separate manifesto and toolkit chapters, plus a much longer diagram-led Field Notes section. The common section frame is retained. |
| Section hierarchy | **SIGNIFICANT CHANGE** | Current chapters prioritize experience, selected work, then labs/direction (`index.html:93-197`). Former profile and toolkit chapters are gone as standalone sections. |
| Grid system | **MINOR CHANGE** | Both versions rely on CSS Grid and Flexbox. Baseline already had multi-column hero, chapter grids, a three-column project entry, and responsive grids. Current uses new feature, roadmap, and list grids (`css/tailwind.css:81, 117, 160, 179, 192, 200, 209, 218`). |
| Column distribution | **SIGNIFICANT CHANGE IN SOME SECTIONS** | Work shifted from repeated number/content/diagram columns to a feature plus two-column threads. Career direction introduced a four-step horizontal path. Most other chapters still share a 150px index column and main content column. |
| Content alignment | **MINOR CHANGE** | Section markers and left-aligned editorial copy continue from the prior design. Principles changed to a side-by-side heading/list. Hero right-side content changed form while retaining its secondary-column placement. |
| Typography hierarchy | **MINOR CHANGE** | Current uses large editorial headings and small uppercase/monospace labels, but this hierarchy existed before. It is refined to support the shorter, more focused content. This is not the primary structural change. |
| Whitespace distribution | **MINOR CHANGE** | Current CSS continues large vertical section padding and controlled max-width/gutters. The reduction in diagrams and dense case-study details leaves more open space, but section padding and chapter rhythm remain systematic (`css/tailwind.css:117` onward). |
| Card usage | **SIGNIFICANT CHANGE** | Baseline repeated detailed case-study rows with diagram panels and career-entry rows. Current favors borders, editorial rows, a single featured initiative, and a work-context surface. It still has bounded feature blocks and repeated rows, but is less card-driven. |
| Visual storytelling | **SIGNIFICANT CHANGE** | Current story is explicitly “current DevOps work → selected engineering work → future learning direction.” Prior story was an identity/manifesto → toolkit → combined experience/learning → multiple case studies. The current work-context panel replaces the large network illustration. |
| Navigation experience | **MINOR CHANGE** | Baseline `.side-rail` provided sticky top navigation and a mobile menu; current `.site-header` is also sticky, with horizontal links, mobile toggle, theme control, and scroll progress (`index.html:38-60`). It is a clearer, more conventional header but retains the same overall navigation model. |

## HTML and CSS findings

### Structure and layout primitives

- **Current HTML is a major rewrite in structure and length**, not just class/style replacement: `HEAD:index.html` had approximately 1,400 lines while current `index.html` has 222 lines. This primarily reflects removal of repeated project diagrams/details and content consolidation; line-count reduction alone is not proof of a better visual design.
- **Current shared chapter wrapper:** `.experience`, `.work`, `.direction`, `.principles`, and `.contact` share a 150px marker column plus flexible content column (`css/tailwind.css:117`). This consistency aids orientation, but makes most chapters feel like variants of one recurring composition.
- **Baseline already used that wrapper pattern:** `.section-band` used the same 150px sidebar and main column (`HEAD:css/tailwind.css:251`). The recurring chapter-index grammar is inherited rather than newly introduced.
- **Both versions use CSS Grid and Flexbox rather than a component framework for layout.** Baseline grids included `.hero-heading` (`HEAD:css/tailwind.css:133-135`), `.stack-row` (`:277`), `.career-entry` (`:316`), `.log-entry` (`:338`), principles (`:408`), and contact (`:415-420`). Current grids include the hero (`css/tailwind.css:81`), shared section frame (`:117`), initiative (`:160`), work threads (`:179`), roadmap (`:192`), labs (`:200`), principles (`:209`), and contact (`:218`).
- **Responsive composition is explicit in CSS.** Current breakpoints are at `css/tailwind.css:229` (1050px), `:241` (760px), `:311` (420px), with reduced-motion rules at `:331`. Baseline used more breakpoint steps (`HEAD:css/tailwind.css:462, 515, 539, 612, 620`) and also had reduced-motion support (`:629`). The current breakpoint set is leaner, but code inspection alone cannot establish that every viewport renders without clipping or overflow.

### Repetition and template character

- The current HTML is static rather than built from reusable UI components. It uses reusable **CSS layout classes and repeated semantic item patterns**: `.timeline-entry`, `.work-thread`, `.lab-row`, and principle list items. There is no repeated generic card component dominating every section.
- The most repeated design pattern is instead the **numbered chapter marker + main content column**. Experience, work, direction, principles, and contact all follow it. That delivers editorial continuity but limits how distinct each section feels.
- The previous version also had repeated structures (`.career-entry`, `.log-entry`, `.principle-lines li`), but its project diagrams and toolkit rows introduced more varied technical forms. Current work/lab rows look calmer and less like a repeated card grid, though the section scaffolding remains consistent.
- Based on source structure, current design does **not** read as an untouched off-the-shelf card-template layout: it has bespoke grids, editorial labels, asymmetrical sections, and project-specific presentation. However, the repeated chapter grammar and labeled rows can still feel like a familiar portfolio system. This is a code-based design inference, not a browser visual test.

### Content grouping impacts

- Experience now directly distinguishes employer (`PT Adi Data Informatika`) from client assignment/work placement (`PT Bank Negara Indonesia (Persero) Tbk`) and identifies DEV/OpenShift and Developer access (`index.html:101-109`).
- The featured DevOps Toolkit is accurately categorized as a workplace initiative; its GitLab capabilities and planned Jenkins/Harbor integrations are separated in the content (`index.html:146-153`).
- Previous work threads are explicitly marked as previous-role examples (`index.html:158-167`), and the three labs are labeled as planned learning rather than production work (`index.html:185-194`). This stronger classification is a notable content and trust improvement, although not every content improvement creates a new layout.

## Design direction options

### A. Editorial / Modern

**Character:** asymmetrical type-led compositions, large display headlines, deliberate alignment shifts, generous whitespace, and a small number of restrained rules or labels.

**Advantages:** clear personal voice; easy for recruiters to scan; provides room for concise career narrative; works well with a small, evidence-backed portfolio.

**Trade-offs:** without carefully chosen technical evidence, it can become an attractive but generic text portfolio. Large type and whitespace can also push concrete project detail too far down the page.

**Fit for a DevOps Engineer:** good for professional identity and career storytelling, but should include real engineering evidence and precise status labels so the site does not feel like a design portfolio.

### B. Engineering / Technical

**Character:** structured grids, workflow or system diagrams, terminal/documentation cues, architecture-inspired relationships, and visible implementation evidence.

**Advantages:** makes engineering work legible; can show boundaries, flow, and operating context quickly; aligns naturally with DevOps, automation, and platform work.

**Trade-offs:** diagrams can imply infrastructure ownership or production scope that is not accurate; dense technical panels can reduce readability and mobile clarity; faux-terminal decoration can look performative.

**Fit for a DevOps Engineer:** strong when diagrams show only safe, verified work patterns and avoid private company architecture or unsupported claims.

### C. Hybrid — recommended

**Character:** editorial storytelling as the page-level system, with a different composition per chapter and restrained engineering visuals only where they explain work. For example: a type-led hero with a scope panel, a timeline for experience, a feature-led initiative page, a horizontal career path, and a concise principles/contact close.

**Advantages:** balances recruiter readability with technical credibility; makes current experience and future learning visibly distinct; allows real engineering details to appear without turning the entire portfolio into a dashboard or terminal mockup.

**Trade-offs:** requires stronger art direction and consistency rules; distinct layouts can become fragmented unless type scale, grid edges, spacing, and color are shared.

**Fit for a DevOps Engineer:** strongest fit. It presents present-day delivery and troubleshooting work confidently while keeping platform, reliability, and AI infrastructure visibly in the development roadmap.

**Recommendation:** continue with the **Hybrid** direction. The current implementation has already moved toward it. Further work should focus on making each major section's composition more distinct while preserving a consistent editorial grid and engineering-specific, factual content.

## Final assessment

1. **Did the redesign really change the layout?** Yes. It changes section hierarchy and content composition beyond color and typography, especially in the hero, selected work, and a newly independent career roadmap. It is best described as a significant structural/content redesign with a partially retained page-level layout system.
2. **Which parts still look structurally like the earlier layout?** The sticky horizontal navigation; two-column hero; narrow numbered section marker beside a main column; experience timeline; rule-separated principle rows; and split headline/contact footer. The shared `.section-wrap`/150px marker grid is the clearest inherited pattern.
3. **Major redesign or layout refinement?** A second full major redesign is not indicated by this code comparison. The current page already has meaningful structural changes. The next step should be **targeted layout refinement**: reduce the same sidebar-plus-content rhythm across consecutive sections and make selected sections more compositionally distinctive.
4. **Concrete next visual changes:**
   - Break the repeated 150px section-index template in one or two chapters. Let Selected Work use a wider, edge-aligned feature composition; let Career Direction become a clearly separate path/learning canvas.
   - Give the current-role experience entry a stronger timeline/role treatment and reserve the shared chapter marker for section navigation, avoiding a marker plus timeline plus multiple kicker labels competing at the same level.
   - Keep technical diagrams only when they explain a verified workflow. A safe, abstract DevOps Toolkit flow could explain GitLab project → pipeline → jobs → job traces without reproducing internal topology or data.
   - Preserve the reduction in repeated cards, but vary the visual rhythm between feature content, timeline, roadmap, and principle list rather than changing all sections back to cards.
   - Validate actual desktop/tablet/mobile renders before making claims about whitespace, clipping, line wrapping, or responsive success. Code inspection cannot verify rendered balance.

## Limitations

This report compares repository markup and styles at the current working tree and Git `HEAD`. It does not evaluate screenshots, browser behavior, final deployed site, or changes that may have been made to the remote deployment without corresponding repository code. Assessment of whether something “feels” generic is an interpretation of the repeated structures and design cues in source, not a user study or rendered visual inspection.
