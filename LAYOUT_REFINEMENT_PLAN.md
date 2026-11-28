# Detailed Layout Refinement Plan

**Repository:** `C:\laragon\www\personal-website`  
**Design direction:** Hybrid — Editorial Modern + Engineering-inspired details  
**Status:** Planning only. No source code, styling, design tokens, or assets were changed to prepare this plan.

## 1. Objective and baseline

The refinement should make the page read as a sequence of distinct editorial compositions instead of repeating one section template. Preserve the existing dark-first visual language, typography, colors, design tokens, content facts, navigation behavior, accessibility conventions, and responsive breakpoints unless implementation QA demonstrates a specific defect.

Current HTML is a single page in `index.html`. The header/nav occupies lines 38-60. The sections are Hero (`63-91`), Professional Experience (`93-136`), Selected Work (`138-170`), Career Roadmap/Labs (`172-197`), Working Principles (`199-210`), and Contact (`213-220`).

The primary repetition comes from the shared `.experience, .work, .direction, .principles, .contact` grid at `css/tailwind.css:117`, which gives every section a 150px index column and a content column. Work and Principles have custom grid overrides (`:156-160`, `:208-209`), but retain the same chapter-index grammar. The hero is already two-column (`:81`); the roadmap is already a four-step row (`:192`). This plan refines these actual structures rather than introducing a new framework or changing the color system.

## 2. Proposed page composition, top to bottom

1. **Header:** retain the current sticky horizontal navigation. It is the persistent navigation layer and should not be turned into another visual section marker.
2. **Hero:** a broad editorial statement occupying roughly 60% of the content width, with the concise work-context panel in a narrower right column. The hero remains the page's strongest typographic moment.
3. **Professional Experience:** remove the repeated chapter sidebar. Use a single experience heading, a visually dominant current-role timeline node, then a smaller previous-experience timeline below it.
4. **Selected Work:** remove the chapter sidebar and use a full-width feature-led composition. DevOps Toolkit gets the primary region; a safe abstract API workflow is attached to the feature. Previous work is a short, compact evidence strip below.
5. **Career Roadmap:** remove the chapter sidebar. Use a full-width four-stage horizontal journey followed by a visually separate lab/learning area. Make current role visually distinct from three future stages.
6. **Working Principles:** a compact editorial interlude with a short heading and a clean two-column principle list; no numbered sidebar, oversized section canvas, or card grid.
7. **Contact:** close with one large, direct invitation and a secondary action group aligned to it. Keep the footer metadata as a quiet baseline.

Section distinction should come from composition and alignment, not new colors or decorative elements. Maintain shared outer page width, gutters, typography scale, border vocabulary, and consistent vertical rhythm while varying the internal grid.

## 3. Section plans

### 3.1 Hero

**Current structure**

- `index.html:63-91`: `.hero.section-wrap` contains `.hero-copy`, `.work-surface`, and `.hero-footnote`.
- Copy contains an eyebrow, long multi-line headline, exact positioning statement, supporting paragraph, and two CTAs (`:64-73`).
- The work-context surface summarizes delivery, workloads, networking, access, and DEV environment (`:75-88`).
- CSS uses a 1.3fr / 0.7fr two-column grid with a 320px minimum on the supporting side (`css/tailwind.css:81`).

**Proposed structure**

- Keep one semantic `h1` and the existing facts/CTA links.
- Group eyebrow, headline, positioning sentence, and CTA as the primary text column. Treat the longer explanation as secondary support, not as another headline-level statement.
- Keep the current working context as one compact, labeled aside. Preserve its three scope rows and access/environment footer. Do not add an infrastructure topology or new technical claims.
- Put the hero footnote on a clear full-width baseline below both columns; avoid having it visually compete with the CTA.

**HTML changes required**

- Reorder the existing hero content so the short professional positioning is adjacent to the headline and the explanatory paragraph follows it.
- Keep `.work-surface` as an `<aside>` with its heading association. Remove the literal clarification “Not an infrastructure topology” only if the panel's presentation makes its scope unambiguous; otherwise retain a concise scope qualifier. No additional company-specific details.
- Use existing CTA anchors and heading IDs. Avoid adding decorative SVG/canvas or new dependencies.

**Grid/Flexbox composition**

- Desktop: two columns around `minmax(0, 1.45fr) minmax(280px, .75fr)`, aligned near the vertical center; context panel constrained to readable width. Hero footnote spans both columns.
- Tablet: transition to approximately `minmax(0, 1.15fr) minmax(250px, .85fr)` while sufficient room remains; reduce gap using existing spacing values, not new color tokens.
- Mobile: one column; headline and CTAs first, then work-context panel, then footnote. CTAs may wrap but must remain comfortably tappable.

**Keep / remove**

- Keep the two-column concept, headline, positioning, CTA, current context, access/environment, and full-width footnote.
- Remove redundant copy that repeats the headline's positioning. Keep the panel visually compact; do not reintroduce a large decorative network graphic.

### 3.2 Professional Experience

**Current structure**

- `index.html:93-136`: section uses `.section-aside` and `.experience-main` within the shared 150px/sidebar grid.
- `.section-intro` combines the title and a deck (`:96-99`).
- `.current-role` contains a role marker/date, role/employer/placement, scope summary, application stack, and toolchain (`:101-111`).
- A second “PREVIOUS EXPERIENCE / SELECTED HISTORY” marker precedes `.experience-timeline`; each `.timeline-entry` repeats dates and role kicker (`:113-134`).

**Proposed structure**

- Use a single section heading at the content edge with a small section label, eliminating the independent left rail.
- Build one continuous vertical timeline spine for the current position and previous roles. The current role is the first and largest node; previous positions are compact nodes downstream.
- Place employer and client assignment together in the current node, with role title and DEV/OpenShift/Developer context grouped once.
- Place a short role summary directly under the title; group application stack and toolchain into one secondary “supported environment” disclosure or compact line so it does not compete with current-role identity.
- Keep previous roles as supporting evidence, with dates and role/company, then existing expandable responsibilities/tools.

**HTML changes required**

- Remove the `.section-aside` marker element for this section.
- Convert `.current-role` and `.experience-timeline` to children of a single semantic timeline wrapper. Current role must remain a distinct `<article>` with a “Current role” status; previous roles remain separate articles.
- Remove `.timeline-heading`'s paired labels or consolidate to one “Earlier experience” heading. Avoid a repeated marker, kicker, and date label all saying the same thing.
- Retain exact employer/placement distinction, access boundary, and current scope. Do not imply cluster administration.
- Keep technology involvement descriptions proportional; React/Java/Spring Boot remain technologies of the supported application environment.

**Grid/Flexbox composition**

- Desktop: section heading spans the full content width. Timeline is a two-column grid: a narrow date/marker rail around 150-190px and a flexible content column. Current role content spans the full width of the content column; previous entries have smaller vertical spacing and reduced detail density.
- Tablet: timeline rail narrows to about 125-145px; move dates above role/company within the node if that avoids squeezed copy. Keep one continuous vertical line.
- Mobile: one column; date/status precede title, followed by role summary. The timeline line becomes a left-side marker with content padded to its right. Tool details remain in native `<details>` controls or wrap as plain text.

**Keep / remove**

- Keep the timeline, current-role focal treatment, dates, previous roles, expandable detail, and accurate scope/tool facts.
- Remove the repeated 150px section marker, duplicate “selected history” label, and visual parity between current and previous roles.

### 3.3 Selected Work

**Current structure**

- `index.html:138-170`: section marker plus `.work-main` (`:138-145`).
- `.initiative` uses a three-column index/body/rail layout (`:146-156`; CSS `:160`).
- `.work-threads` is a two-column grid containing previous-role work threads (`:158-168`; CSS `:179`).

**Proposed structure**

- Remove the section sidebar and let the work heading align to the overall page grid.
- Create a feature-led composition: a compact project classification and title in a left feature column; summary, verified GitLab capability list, implementation state, and safe workflow in a wider right content region.
- Put a simple abstract workflow directly below or alongside the capability list: `GitLab project → pipeline → jobs → job traces`. Label it as the implemented integration flow. It must not show hostnames, endpoint URLs, project IDs, private repository data, actual traces, credentials, tokens, or company architecture.
- Keep Jenkins and Harbor in a clearly separate “Planned” line, outside the implemented flow.
- Render previous-role work as three concise evidence rows in a single-column list or 3-column editorial strip depending on available width; avoid new cards.

**HTML changes required**

- Remove `.section-aside` and the narrow `.initiative-rail` if it remains purely decorative. Reuse the initiative content; do not introduce new claims or use the BNI name beyond the existing workplace context.
- Add a semantic `<figure>` or labeled `<ol>`/list for the abstract four-step workflow. Each step should have visible text; connecting lines/arrows are decorative and `aria-hidden` if text already communicates order.
- Keep implemented status and planned integrations separate in DOM order and accessible text.
- Condense previous-role paragraphs without deleting factual evidence; retain the explicit “previous role” classification.

**Grid/Flexbox composition**

- Desktop: asymmetric feature grid around 30/70. Left: “Workplace Engineering Initiative” label, DevOps Toolkit title, Python/GitLab API. Right: summary, capability list, and workflow visualization. The feature spans the full page content width instead of the old 150px marker + main column. Under it, previous work uses three equal columns with text-only separators, not bordered cards.
- Tablet: feature changes to 35/65 or stacks title above details at the narrower breakpoint. Previous work becomes a two-column grid, with the third item spanning or flowing naturally.
- Mobile: one-column feature; classification/title, summary, capability list, workflow, planned items in that order. Workflow nodes stack vertically with a visible connector. Previous work becomes a compact vertical list. No horizontal scrolling.

**Keep / remove**

- Keep DevOps Toolkit as a workplace initiative, GitLab integration tested status, project/pipeline/jobs/job-trace capabilities, and planned Jenkins/Harbor statements.
- Remove redundant numbered section rail and decorative initiative rail if it has no explanatory function. Do not add internal system details.

### 3.4 Career Roadmap and Labs

**Current structure**

- `index.html:172-197`: shared section marker + `.direction-main`.
- Intro describes the roadmap as learning, then `.career-path` is a four-stage horizontal grid (`:179-184`; CSS `:192`).
- Three `.lab-row` items follow, each with number, description, status (`:185-195`; CSS `:200`).

**Proposed structure**

- Keep the four-stage journey, but make its structure visually independent of the shared chapter rail. Place a full-width roadmap label/title above it.
- Make stage 1 “Current role — DevOps Engineer” the only filled/current node. Stages 2-4 should explicitly be direction/development targets, not role claims.
- Separate learning activities from the career line using a secondary “Learning areas” heading and a distinct three-column lab composition. Keep status/learning activity text at the same level within each lab.
- If the current roadmap lacks completed lab work, keep statuses `PLANNED` or “Learning direction”; do not change them to `Implemented` without implementation evidence.

**HTML changes required**

- Remove `.section-aside`; make `.direction-main` a normal full-width section content element.
- Keep the four current labels/stages and accessible journey description. Use an ordered list for the linear path; hide connector elements from assistive technology.
- Give the lab list its own heading and semantic list structure. Avoid presenting all listed technologies as mastered skills.
- Maintain explicit separation of current professional role and future direction in the text, not only by color or position.

**Grid/Flexbox composition**

- Desktop: title/deck full width; roadmap uses four equal flexible stage columns with three narrow connector tracks. Give current stage a larger content share or stronger typographic scale, not a different color token. Lab areas sit below as three columns with open separators and concise status.
- Tablet: roadmap becomes a 2x2 sequence with connectors that preserve order (horizontal across row, then vertical to the next); labs become two columns, with the final item spanning or flowing to its own row.
- Mobile: roadmap becomes a vertical ordered path with one continuous connector at the left; labs become full-width rows. Avoid rendering a four-step grid at 390px where labels would wrap into narrow columns.

**Keep / remove**

- Keep the four phases, three learning areas, current vs future distinction, and explicit planned status.
- Remove the repeated chapter marker. Avoid adding separate cards around every stage or lab; use spacing and lines to define groups.

### 3.5 Working Principles

**Current structure**

- `index.html:199-210`: `.section-aside` followed by `.principles-main`.
- The main grid places heading and principle list in two columns (`css/tailwind.css:209`). Four numbered list items contain title and explanation (`index.html:203-208`).

**Proposed structure**

- Treat principles as a compact typographic interlude rather than a full section chapter.
- Place a short heading and one-sentence framing line on a top row, then the four principles in a two-column list beneath. Each item should be number + short title + one concise supporting line.
- Use no extra section number/sidebar. Keep the list's semantic order and restrained separators.

**HTML changes required**

- Remove `.section-aside`.
- Reorganize `.principles-main` into a heading block and list block. Keep the `<ol>` and its four principles; do not replace with non-semantic div cards.
- Consider removing explicit line breaks in the heading if they constrain tablet/mobile wrapping.

**Grid/Flexbox composition**

- Desktop: heading/frame across the top. Principle list below as a two-column grid, two items per column; each item uses a small number rail plus text. Avoid bordered box backgrounds.
- Tablet: preserve the two-column list until text measure becomes too narrow; otherwise switch to one column with more compact row spacing.
- Mobile: one-column ordered list; number and title share a line where possible, explanation sits below. No horizontal multi-column row.

**Keep / remove**

- Keep the four existing principle themes and short explanations.
- Remove the section marker/number, redundant kicker if the heading already identifies the section, and any oversized vertical spacing that makes this small content block feel like a separate hero.

### 3.6 Contact

**Current structure**

- `index.html:213-220`: footer uses `.section-aside` plus `.contact-main`; main has heading, short positioning sentence, email, social links, and footer metadata.
- CSS uses a two-column headline/details grid (`css/tailwind.css:217-218`).

**Proposed structure**

- Use a full-width closing composition with no section sidebar. Align a short invitation and the contact action group across one intentional baseline.
- Make email the primary action, with LinkedIn and GitHub as quieter secondary links. Put the short identity line close to the actions, not competing with the headline.
- Keep footer metadata on a separate, quiet bottom rule. Avoid extra decorative CTA cards.

**HTML changes required**

- Remove `.section-aside`; let footer content own the full grid.
- Keep the heading ID and mailto/social hrefs. Use a semantic nav or list for outbound links; preserve labels and external-link behavior.
- Keep the identity statement concise and consistent with DevOps Engineer as current role.

**Grid/Flexbox composition**

- Desktop: two-column composition, approximately 60/40. Headline on the left; email and secondary links on the right, vertically aligned around the headline's lower half. Footer metadata spans full width below.
- Tablet: keep two columns if each retains a readable measure; otherwise stack actions below headline at the tablet breakpoint.
- Mobile: headline first, prominent email action next, then LinkedIn/GitHub links, then metadata. Actions wrap into separate rows with comfortable tap targets.

**Keep / remove**

- Keep direct email, LinkedIn, GitHub, identity line, and copyright/location metadata.
- Remove the repeated section marker and any competing secondary text. Do not add contact forms or new dependencies.

## 4. Cross-section hierarchy and whitespace

### Visual hierarchy

1. **Hero headline** — largest type and most prominent statement.
2. **Current role** — the clearest focal point after the hero; maintain the strongest role-specific detail and timeline node.
3. **DevOps Toolkit** — the single featured initiative with verified implementation status.
4. **Career journey** — visible, but distinguish future steps from current role through labels and structure.
5. **Previous experience and labs** — supporting evidence, readable without equal visual weight to the current role/featured initiative.
6. **Principles** — compact pause, no strong chapter furniture.
7. **Contact** — strong closing heading and direct email action.

### Whitespace rules

- Preserve the existing outer page gutter and content max-width tokens. Do not add colors or alter design tokens as part of this refinement.
- Use larger vertical gaps only at transitions between major narrative chapters; reduce spacing within grouped timelines, initiative details, and lab items.
- Use alignment and whitespace to distinguish content groups rather than wrapping each item in a box.
- Avoid cumulative top padding from both a section wrapper and an inner heading block. Each section should have one primary vertical spacing owner.
- Give the feature and roadmap enough breathing room to read as chapters, while keeping principles and footer deliberately compact.

## 5. Responsive risks and mitigations

| Risk | Where it can occur | Planned mitigation |
|---|---|---|
| Hero headline and support panel compete or force a narrow text measure | Hero at tablet widths; current minimum second column is 320px (`css/tailwind.css:81`) | Collapse the context panel below the text once the two columns cannot preserve readable widths; avoid shrinking headline column below useful measure. |
| Current role content overwhelms the timeline rail | Experience at tablet/mobile; current role contains employer, client, scope, application stack, and toolchain (`index.html:101-109`) | Put dates/status above node content on mobile; keep stack/toolchain in a collapsible or wrapping secondary group. Test long employer/client lines. |
| Workflow visualization becomes unreadable or implies private topology | Selected Work | Use only the four generic public capability labels; stack nodes at mobile, label the flow and planned integrations separately. No endpoint-like strings. |
| Four-step career path creates cramped labels | Roadmap at widths around existing 760px breakpoint (`css/tailwind.css:241`) | Use a 2x2 ordered layout at tablet and vertical sequence on mobile; preserve actual stage order for keyboard/screen-reader reading. |
| Uneven height in three lab columns | Roadmap desktop/tablet | Align headings/status consistently and allow descriptions to grow naturally; do not force fixed heights. |
| Principle columns become too narrow for explanations | Principles tablet | Switch from 2 columns to one based on available content width; avoid relying only on a fixed viewport breakpoint if the text measure fails earlier. |
| Contact actions overflow on small screens | Contact mobile | Stack primary email and social actions, permit wrapping, and test long labels at 320-390px. |
| Shared section CSS overrides remain coupled | All sections because of combined selector at `css/tailwind.css:117` | In implementation, decouple section layout rules so each section can opt into its own grid without accidentally inheriting the old sidebar template. Preserve shared spacing/border primitives separately. |

Current CSS has breakpoints at 1050px, 760px, and 420px (`css/tailwind.css:229, 241, 311`). The plan does not require adding breakpoints up front. Use the existing transitions where they match the proposed composition, then add or adjust a breakpoint only if rendered content demonstrates a real layout failure.

## 6. Elements to preserve globally

- Existing dark/light theme behavior and color/design tokens.
- Existing heading and body font families, sizes as a system, and technical label treatment; this plan changes hierarchy through layout rather than typography-token replacement.
- Sticky navigation, keyboard focus treatment, skip link, semantic section headings, accessible names, and reduced-motion behavior.
- Current facts and classifications: DevOps Engineer, employer/client placement distinction, DEV/OpenShift/Developer access, workplace initiative, tested GitLab integration, planned Jenkins/Harbor, previous-role evidence, and learning roadmap status.
- Existing breakpoints and JavaScript interactions unless implementation testing identifies a concrete need to change them.

## 7. Acceptance criteria for later implementation

### Composition

- [ ] Hero remains a two-part editorial composition on wide screens; its work-context panel is compact and does not read as infrastructure topology.
- [ ] Professional Experience has one clearly dominant current-role node and visually secondary previous roles.
- [ ] Experience no longer uses the same 150px section marker grid as every other section; duplicate labels are removed.
- [ ] Selected Work gives DevOps Toolkit the largest project area, clearly identifies it as a workplace initiative, and separates implemented GitLab capability from planned Jenkins/Harbor.
- [ ] Any workflow graphic contains only the generic sequence project → pipeline → jobs → job traces; it contains no company endpoint, project identifier, trace contents, or credentials.
- [ ] Career Roadmap visibly contains four ordered stages and separates the current DevOps role from future directions; labs have their own sub-composition and accurate status.
- [ ] Working Principles is compact, retains all four semantic list items, and has no repeated section sidebar.
- [ ] Contact closes the page with headline first, email as the primary action, social links as secondary actions, and quiet footer metadata.
- [ ] At least four distinct composition patterns are visible across the six sections (hero split, timeline, feature/workflow, roadmap/labs, compact principles, closing contact), without turning each item into a card.

### Responsive behavior

- [ ] At 1440px, composition uses the planned asymmetric feature and readable text widths without stretching body copy across the full viewport.
- [ ] At 768px, hero, experience, work feature, roadmap, principle list, and contact use deliberate tablet arrangements without squeezed columns.
- [ ] At 390px and 320px, all sections stack in logical reading order; roadmap/workflow connectors remain understandable; no page-level horizontal overflow appears.
- [ ] Browser zoom/reflow and long-link wrapping do not hide content or actions.

### Content, accessibility, and interaction

- [ ] DOM reading order matches visual order at all breakpoints; CSS reordering does not create a confusing screen-reader sequence.
- [ ] Workflow connectors and purely decorative marks are hidden from assistive technology; every process step has text.
- [ ] Timeline current/previous status is conveyed in text, not color alone.
- [ ] All links and controls remain keyboard operable with visible focus; section anchors and mobile navigation remain functional.
- [ ] Existing reduced-motion behavior remains active; this layout refinement adds no nonessential animation.
- [ ] Employer, placement, role, access level, implemented features, planned integrations, and learning status remain accurate.

### Validation needed after implementation

- [ ] Build production assets successfully and check browser console for JavaScript errors.
- [ ] Render desktop 1440×900, tablet 768×1024, and mobile 390×844 in light and dark themes.
- [ ] Inspect full-page and section-level captures for overlap, clipping, awkward wrapping, uneven whitespace, and alignment drift.
- [ ] Test desktop/mobile navigation, keyboard-only traversal, reduced motion, and horizontal overflow.
- [ ] Recheck public HTML/assets for internal company endpoints, identifiers, credentials, source, or trace data.

## 8. Suggested implementation order

1. Decouple the shared section grid from the combined selector at `css/tailwind.css:117`, preserving shared border and vertical-spacing primitives.
2. Refine the section hierarchy in HTML: remove marker columns from Experience, Work, Direction, Principles, and Contact where specified; preserve semantic labels/headings.
3. Implement the current-role timeline and selected-work feature composition.
4. Refine the four-step career path and separate lab composition.
5. Simplify Principles and strengthen Contact closing hierarchy.
6. Tune tablet/mobile compositions at existing breakpoints; add a breakpoint only when screenshot evidence requires one.
7. Run the acceptance and validation checks above before treating the refinement as complete.

This is a plan only. No implementation is included in this document.
