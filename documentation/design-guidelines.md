# Design guidelines

Binding visual and layout rules for every page and component. Read this before any UI work. Accessibility rules in CLAUDE.md always win over aesthetics. The code is the reference implementation of these rules — when in doubt, look at `docs/styles/tokens.css`, `docs/scripts/component-styles.js` and an existing lesson.

## 1. Personality

Joyful, modern, playful, clean. The site should feel like a polished children's learning app, not a scanned workbook and not a 2005 school website.

- Bright, cheerful colors on a light, airy background.
- Big rounded shapes, soft shadows, generous white space.
- Every screen has one obvious focal point: the math activity. A lesson shows **one task at a time**.
- Playful details (small animations, the celebration screen) support learning and never compete with it.

## 2. Color

Define everything in `docs/styles/tokens.css`. Never use raw hex values outside that file — not in components, not in lesson pages, not as `#fff` (use `--color-on-primary`).

### UI palette (current values)

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#F4F8FF` | page background (soft blue-white) |
| `--color-surface` | `#FFFFFF` | cards (`.task-card`), inputs, option buttons |
| `--color-text` | `#1A2D50` | main text (deep navy, not black) |
| `--color-text-muted` | `#4A6080` | instructions, secondary text, reset button |
| `--color-border` | `#C4D9EF` | card/input/button outlines |
| `--color-primary` | `#3574BE` | default primary; **replaced per lesson by the accent theme** |
| `--color-primary-dk` | `#255A96` | hover state of primary buttons |
| `--color-primary-soft` | `#DDEEFF` | selected items, drag-over, disabled inputs |
| `--color-primary-rgb` | `74 143 212` | for `rgb(var(--color-primary-rgb) / 0.4)` shadows |
| `--color-on-primary` | `#FFFFFF` | text on primary buttons and the header band |
| `--color-success` | `#2E7D5E` | correct answer text/border |
| `--color-success-soft` | `#D4EFE8` | correct answer background |
| `--color-retry` | `#E07B00` | "try again" text/border — warm orange, never red |
| `--color-retry-soft` | `#FFF0D6` | "try again" background |
| `--color-focus` | `#3574BE` | focus outline |
| `--color-sun`, `--color-coral`, `--color-mint`, `--color-sky`, `--color-berry` | | decoration only (dark text on them) |

### Lesson accent themes

Each lesson has one accent theme, chosen with `<body data-accent="name">` and listed with the same name in `lessons.js`. A theme defines `--accent`, `--accent-dk`, `--accent-soft`, `--accent-rgb`; on a lesson `<body>` these replace the whole primary family (header band, buttons, operators, selection). On the home page the same attribute colors the top border of each lesson card.

| Theme | `--accent` | Used by |
|---|---|---|
| `purple` | `#7854C8` | lesson-001 (white text 5.4:1) |
| `teal` | `#147A74` | lesson-002, lesson-007 (white text 5.2:1; lesson 7 like its workbook header) |
| `orange` | `#C2501D` | lesson-003 (white text 4.7:1) |
| `plum` | `#8A3FA0` | lesson-004, lesson-008 (white text 6.4:1) |
| `berry` | `#B83275` | lesson-005, lesson-010 (white text 5.6:1; darker than bead 3 pink so it is not confused with it) |
| `amber` | `#9A5B00` | lesson-006 (white text 5.4:1; like the workbook header, much darker than the golden bead) |

To add a theme: add `[data-accent="name"] { … }` in `tokens.css` and a chip in `styleguide.html`.

### Rules

- **Contrast:** every text/background pair ≥ 4.5:1; ≥ 3:1 only for large text (≥ 24px, or ≥ 18.66px bold). Check a new accent with white text before using it, and record the ratio in `styleguide.html`.
- Bright decoration colors carry **dark** text only.
- **UI colors are separate from math colors.** Bead colors (`--bead-color-1…10`, plus `--bead-color-7-border` for the cream bead) come only from `documentation/pedagogy.md`, are applied only through `beadColorsCSS()`; strip board colors (`--strip-blue` = first addend / subtrahend, `--strip-red` = second addend) and place-value colors (`--pv-ten` blue line/digit, `--pv-unit` green dot/digit, via `scripts/place-value.js`) likewise. Math colors are never reused for buttons, accents or feedback (pick lesson accents far from blue and red), so a child never confuses "the red bead" with "the red button".
- Feedback colors are fixed: **success = green, try again = orange** in every component. Meaning is never carried by color alone (✓ icon + text).
- Use soft tints for backgrounds; avoid large areas of fully saturated color (the header band is the exception).

### Measured contrast

| Pair | Ratio | Status |
|---|---|---|
| white on default primary `#3574BE` (home header, style guide) | 4.8 | OK (was 3.4 with `#4A8FD4`) |
| white on `teal` `#147A74` | 5.2 | OK (was 4.0) |
| white on `orange` `#C2501D` | 4.7 | OK (was 3.6) |
| white on `purple` / `plum` / any `-dk` hover color | 5.4–7.5 | OK |
| success on white, muted text on bg, navy on strip colors | 4.6–6.0 | OK |
| `--pv-ten` / `--pv-unit` digits on white | 5.0 / 4.6 | OK |
| white on `amber` `#9A5B00` | 5.4 | OK |
| `--color-retry` `#E07B00` text on white | 3.0 | **debt:** large/bold text only — feedback is 18px+ / weight 800, borderline |

## 3. Typography

- **Nunito** (SIL OFL), self-hosted from `docs/assets/fonts/` with `@font-face` in `base.css` and `font-display: swap`; latin, latin-ext and cyrillic; weights 400, 700, 800. No CDN. Fallback `system-ui, sans-serif`.
- Sizes are tokens with `clamp()`:

| Token | Use |
|---|---|
| `--font-size-body` (18–20px) | body text, buttons |
| `--font-size-instr` (18–22px, weight 700) | task instruction, feedback (weight 800) |
| `--font-size-title` | section headings, celebration title |
| `--font-size-page-h1` | home hero title |
| `--font-size-num` (40–72px, weight 800, `tabular-nums`) | big target numbers |

- Line height 1.5 for text, 1 – 1.1 for big numbers and operators. Instructions max ~50 characters per line (`max-width: 50ch`).
- All student-facing text comes from `i18n.js` in Latin and Cyrillic; layouts must fit both (Cyrillic words are often longer).

## 4. Shape, depth, spacing

- Spacing scale (8px based): `--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`, `--space-4: 16px`, `--space-5: 24px`, `--space-6: 32px`, `--space-7: 48px`, `--space-8: 64px`. Only use tokens.
- Radii: `--radius-sm: 12px` (small chips), `--radius-md: 20px` (inputs, option tiles), `--radius-lg: 32px` (task card, drop zone, bead track), `--radius-pill: 999px` (buttons, script toggle).
- Shadows: soft navy, never harsh black: `--shadow-card`, `--shadow-raised` (hover/drag). Primary buttons use a tinted shadow `0 4px 14px rgb(var(--color-primary-rgb) / 0.4)`.
- Icons: the app currently uses text glyphs (`←`, `↺`, `✓`, `+`, `−`) and one emoji on the celebration screen (decorative, `aria-hidden`). If icons are added, use one consistent inline-SVG set in `docs/assets/icons/` (rounded 2px strokes); never rely on an emoji for meaning.
- Optional decoration (not implemented yet): a few large, low-opacity SVG shapes in the page background (`position: fixed`, `pointer-events: none`, `aria-hidden`), never behind text.

## 5. Page layout

### Lesson page (full viewport, no page scroll)

```
┌──────────────────────────────────────────────┐
│ ←   Lesson title (h1)       3 / 20  Lat|Ћир  │  header band in lesson accent
├──────────────────────────────────────────────┤
│                                              │
│        Instruction (1–2 sentences)           │
│   ┌──────────────────────────────────────┐   │
│   │            task-card                 │   │  one task, centered,
│   │   [ stage: beads / numbers / input ] │   │  max-width 560px
│   │   [ Proveri ]  [ ↺ Pokušaj ponovo ]  │   │
│   │   ✓ Tačno! 3 + 5 = 8                 │   │  feedback (aria-live)
│   └──────────────────────────────────────┘   │
│              [ Sledeći → ]                   │  appears only after solving
│                                              │
└──────────────────────────────────────────────┘
```

- Header order is fixed: home link `←` · `h1` (`flex: 1`, ellipsis) · task counter · script toggle (always top-right).
- `body` is a full-height flex column with `overflow: hidden`; `main` takes the rest, centers the task with auto margins and scrolls (`overflow-y: auto`) only when a task is taller than the screen (`lesson.css`).
- `.task-wrap` (max-width 560px) stacks: instruction `.task-instr` → component → `.btn-next`. Components that declare `static wide = true` get `.task-wrap--wide` (max-width 960px) and use `columnsCSS`: two columns (task left, answer right) when the card is ≥ 800px wide, one column below that.
- There is **no footer navigation** between lessons; the child returns home with `←`.

### Task card (the core building block)

- Every task component is wrapped in the same white card: the sequencer adds `.task-card` (defined in `base.css`). Never style a component's card per tag name.
- Inside the card, the component's `.stage` (from `stageCSS`) is a centered column: math visual → input/options → controls → feedback.
- Controls are always in the same order: primary action first (`.btn-check` "Proveri"), then `.btn-reset` "↺ Pokušaj ponovo". Button styles come only from `buttonCSS`.
- Feedback line sits at the bottom of the card, reserves its height (`min-height`) so the layout does not jump.
- The instruction is outside the card, above it, so the card holds only the math.

### Home page

- Header band with site title and script toggle; hero title + one-line subtitle; "Lekcije" section with the lesson grid `repeat(auto-fill, minmax(260px, 1fr))`.
- Lesson card: whole card is one link, accent-colored top border (`data-accent`), lifts on hover and focus.
- Planned when there are more lessons: lesson number, topic chip, number of tasks, grouping by topic (Brojanje, Sabiranje, Oduzimanje…) when there are more than ~6 lessons.

## 6. Lesson flow: single-task sequencer

Lessons are **not** organized in tabs. `docs/scripts/sequencer.js` drives every lesson:

- The lesson page defines one flat `tasks` array with `makeTasks(tag, instrKey, attrsList)` and calls `initLesson({ tasks })`. Workbook activities keep their order as groups; tasks inside a group may be shuffled. The first task is usually fixed so `?t=0` is stable for screenshot tests.
- One task is on screen. The counter shows "N / total".
- When the component fires `solved`, the "Sledeći →" button pops in and receives focus. No auto-advance, no timers, no points.
- After the last task: celebration screen (big star, "Bravo! Sve je gotovo!" — gender-neutral, like every message to the child, "↺ Ponovi sve" restarts from task 1).
- `?t=N` opens task N directly (used by tests; invalid values fall back to the first task).
- Focus moves to the first control of each new task.
- Switching Latin ↔ Cyrillic re-translates everything on screen, including an already shown feedback message, without losing the child's progress or typed input.
- Record which workbook activity each task group comes from in `documentation/lessons.md` and as a comment in the lesson page.

## 7. Responsive design

Design mobile-first, optimize for tablet (main device).

| Viewport | Size | Layout |
|---|---|---|
| Phone | 360–599px | compact header (title ellipsis), task card full width minus gutters, controls may wrap |
| Tablet portrait | 600–899px | card at max 560px, centered |
| Tablet landscape / laptop | 900–1199px | wide components switch to two columns; others same, more white space |
| Desktop | ≥ 1200px | wide components: two columns, card up to 960px; others: 560px task column |

- Prefer intrinsic layouts (`flex-wrap`, `minmax`, `clamp`) over breakpoints.
- **Bead bars never wrap.** A bar of 8 beads broken into 6 + 2 (or 2 × 2) misrepresents the quantity. Components shrink beads on small screens with `--bead-size` (and `--bead-bar-padding`) on a parent instead. Check the longest bar of every task at 360px and 390px.
- Long rows (equations) may scroll inside their own box (`overflow-x: auto`) with padding so focus outlines are not clipped; the page itself never scrolls horizontally.
- Touch targets: 48×48px minimum, 56px (`--touch-target`) for buttons, inputs and tappable tiles.
- Test every lesson at 390×844, 768×1024, 1024×768 and 1440×900 (and 360px width for long bead bars).

## 8. Motion and delight

- Tokens: `--duration-fast: 150ms`, `--duration-base: 300ms`, `--duration-slow: 600ms`, `--ease-bounce`, `--ease-out`.
- Micro-interactions: buttons scale to ~0.95 on press, palette strips and lesson cards lift on hover, a new bead "pops" in, the "Sledeći" button pops in.
- Correct answer: green ✓ with a short scale/rotate "celebrate" animation and text (`feedbackCSS`), once per task. End of lesson: bouncing star on the celebration screen.
- Try again: orange text with a gentle 300ms wiggle (`feedbackCSS`); a wrong match flashes orange and shakes for 500ms. Never red, never a sound.
- Math animations show the operation and are replayable. Reference: `strip-board` — the blue strip grows from 1, then the red strip joins it and the sum field pops; "▶ Pokaži ponovo" replays it. A parent keeps the same animated element across re-renders (`mountStripBoard`) so the animation runs only when it means something.
- `prefers-reduced-motion: reduce` → no movement (every component disables its animations; `base.css` also shortens all animations globally); end states and text feedback stay.

## 9. Living style guide

Maintain `docs/styleguide.html` (not linked from the child-facing navigation; open it directly). It shows: bead colors, UI palette, lesson accent themes, typography scale, and **every component in a `.task-card`** with its example attributes. Update it whenever tokens or components change. Planned: contrast ratio next to each color pair.

## 10. Visual quality checklist (before finishing any UI task)

Take Playwright screenshots at the four viewports (plus 360px for long bead bars) and check:

- [ ] One task on screen; card centered and dominant; instruction above it.
- [ ] Same card, button order and feedback position as in the other lessons.
- [ ] No overflow, clipping (including focus outlines), overlapping or horizontal page scroll.
- [ ] Bead bars on one row; quantities read correctly.
- [ ] Colors only from tokens; lesson accent applied; contrast checked (§2).
- [ ] Hover, focus, pressed, disabled, correct (green ✓) and try-again (orange) states all styled.
- [ ] Works with mouse, touch and keyboard (Tab, Enter, Space); drag has a tap/keyboard alternative.
- [ ] Latin and Cyrillic both fit; switching script keeps progress.
- [ ] Reduced-motion mode still understandable.
- [ ] Looks cheerful and modern — if a screen looks plain or crowded, improve it before finishing.
