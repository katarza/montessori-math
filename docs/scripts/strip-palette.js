/**
 * Shared "pick the bead strip" UI: a palette of compact bead strips (1…max)
 * and the result slot where the chosen strip is shown.
 * Used by bead-add-build (sum) and bead-sub-cross (difference).
 *
 * A component embeds `stripPaletteCSS` in its <style>, renders the slot with
 * `resultSlotHTML()` and the palette with `stripPaletteHTML()`, and listens for
 * clicks on `.pal-item` (each has `data-count`).
 */
import { beadColorsCSS } from './component-styles.js';

/** Markup for n small beads in the Montessori color of n. */
export const smallBeadsHTML = (n) =>
  `<span class="pc pc--${n}" aria-hidden="true"></span>`.repeat(n);

/**
 * Palette of strips 1…max.
 * @param {object}  o
 * @param {number}  o.max     - largest strip (10 for sums, 9 for differences)
 * @param {number}  o.placed  - strip currently in the result slot (0 = none)
 * @param {boolean} o.locked  - task solved: palette disabled
 * @param {string}  o.msgType - '' | 'success' | 'retry': a placed strip is only marked
 *                             orange after a check said "try again"
 * @param {2|3}     [o.columns=2] - 3 = compact palette (9 strips in 3 rows, no scrolling on phones)
 * @param {object}  o.str     - current i18n strings (t())
 */
export function stripPaletteHTML({ max, placed, locked, msgType = '', columns = 2, str }) {
  const items = Array.from({ length: max }, (_, i) => i + 1).map((n) => {
    const isPlaced = placed === n;
    let modifier = '';
    if (isPlaced && locked) modifier = 'pal-item--success';
    else if (isPlaced) modifier = msgType === 'retry' ? 'pal-item--retry' : 'pal-item--selected';
    else if (locked) modifier = 'pal-item--done';
    return `
      <button type="button" class="pal-item ${modifier}" data-count="${n}"
              aria-label="${str.beadLabel(n)}" aria-pressed="${isPlaced}"
              ${locked ? 'disabled' : ''}>
        <span class="beads">${smallBeadsHTML(n)}</span>
      </button>`;
  });
  const cls = columns === 3 ? 'palette palette--3' : 'palette';
  return `<div class="${cls}" role="group" aria-label="${str.chooseNum}">${items.join('')}</div>`;
}

/**
 * Slot that shows the chosen strip as a full bead bar ("?" when empty).
 * The bead-bar pops in when a strip is placed.
 * @param {object} o
 * @param {number} o.placed  - chosen strip (0 = none)
 * @param {string} o.msgType - '' | 'success' | 'retry' (colors the slot)
 * @param {object} o.str     - current i18n strings (t())
 */
export function resultSlotHTML({ placed, msgType, str }) {
  const content = placed
    ? `<bead-bar class="placed" count="${placed}"></bead-bar>`
    : '<span class="drop-zone__placeholder" aria-hidden="true">?</span>';
  return `
    <div class="drop-zone drop-zone--${msgType}" role="img"
         aria-label="${placed ? str.beadLabel(placed) : str.chooseNum}">${content}</div>`;
}

export const stripPaletteCSS = `
  ${beadColorsCSS('pc', '1px')}

  /* ── Result slot ── */
  .drop-zone {
    align-self: stretch;
    min-height: calc(var(--bead-size) + 32px);
    border: 3px dashed var(--color-border);
    border-radius: var(--radius-lg);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--space-2) var(--space-4);
    transition: border-color var(--duration-fast) ease,
                background   var(--duration-fast) ease;
  }
  .drop-zone--success {
    border-style: solid;
    border-color: var(--color-success);
    background: var(--color-success-soft);
  }
  .drop-zone--retry {
    border-style: solid;
    border-color: var(--color-retry);
    background: var(--color-retry-soft);
  }
  .drop-zone__placeholder {
    font-size: clamp(1.5rem, 4vw, 2.5rem);
    font-weight: 800;
    color: var(--color-text-muted);
    user-select: none;
    line-height: 1;
  }
  /* The chosen strip "lands" in the slot */
  .placed { animation: strip-land var(--duration-slow) var(--ease-bounce); }
  @keyframes strip-land {
    from { transform: translateY(40px) scale(0.6); opacity: 0; }
    to   { transform: translateY(0) scale(1);      opacity: 1; }
  }

  /* ── Palette: 2-column grid of compact strips ── */
  .palette {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-2);
    align-self: stretch;
  }
  .pal-item {
    display: flex;
    align-items: center;
    padding: 10px;
    font-family: inherit;
    border: 2px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    cursor: pointer;
    user-select: none;
    min-height: 3rem;
    transition: transform    var(--duration-fast) ease,
                border-color var(--duration-fast) ease,
                box-shadow   var(--duration-fast) ease;
    box-shadow: var(--shadow-card);
  }
  .pal-item:hover:not(:disabled) {
    border-color: var(--color-primary);
    transform: translateY(-2px);
    box-shadow: var(--shadow-raised);
  }
  .pal-item:active:not(:disabled) { transform: scale(0.96); }
  .pal-item:focus-visible {
    outline: 3px solid var(--color-focus);
    outline-offset: 3px;
  }
  .pal-item--success {
    border-color: var(--color-success);
    background: var(--color-success-soft);
    cursor: default;
  }
  .pal-item--retry {
    border-color: var(--color-retry);
    background: var(--color-retry-soft);
  }
  .pal-item--selected {
    border-color: var(--color-primary);
    background: var(--color-primary-soft);
  }
  .pal-item--done { opacity: 0.45; cursor: not-allowed; }

  /* A strip never wraps (a wrapped strip misrepresents the quantity) — beads shrink instead */
  .beads { display: flex; align-items: center; gap: 2px; flex-wrap: nowrap; }

  /* Compact variant: 3 columns. Smaller beads and padding so a 9-bead strip still
     fits on one row at 360px; buttons stay at least 48px high. */
  .palette--3 { grid-template-columns: repeat(3, 1fr); }
  .palette--3 .pal-item {
    justify-content: center;
    min-height: 48px;
    padding: var(--space-1);
  }
  .palette--3 .beads { gap: 1px; }
  .palette--3 .pc {
    width: clamp(5px, 1.7vw, 12px);
    height: clamp(5px, 1.7vw, 12px);
  }

  /* Compact bead circles (colors from beadColorsCSS) */
  .pc {
    display: inline-block;
    width: clamp(7px, 2.2vw, 12px);
    height: clamp(7px, 2.2vw, 12px);
    border-radius: 50%;
    flex-shrink: 0;
    box-shadow: inset -1px -1px 2px rgb(0 0 0 / 0.2);
  }

  @media (prefers-reduced-motion: reduce) { .placed { animation: none; } }
`;
