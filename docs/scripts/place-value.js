/**
 * Tens and units (place value), as drawn in the workbook "Brojevi do 99" (p. 23–27):
 *   graphic – a ten is a blue vertical line, a unit is a green dot;
 *   card    – a number card with the tens digit blue and the units digit green.
 *
 * Plain HTML helpers (no own Shadow DOM), so a component can put them inside its
 * buttons and give the button the accessible name. Include placeValueCSS once.
 * The pictures are decorative (aria-hidden); the host provides a text label.
 */
import { placeValue } from './math.js';

/**
 * Lines for the tens, then a column of dots for the units, bottom-aligned.
 * A line is as tall as a column of ten dots: one ten = ten units.
 * @param {number} n - 0–99
 */
export function tensUnitsHTML(n) {
  const { tens, units } = placeValue(n);
  const items = (kind, count) => `<span class="tu__${kind}"></span>`.repeat(count);
  const lines = items('ten', tens);
  const dots = items('dot', units);
  const cls = tens ? 'tu tu--tens' : 'tu'; // only lines need the full ten-dot height
  return `<span class="${cls}" aria-hidden="true">${lines}${
    units ? `<span class="tu__units">${dots}</span>` : ''
  }</span>`;
}

/**
 * Number card: tens digit blue, units digit green (one-digit numbers: green only).
 * @param {number} n - 0–99
 */
export function numberCardHTML(n) {
  const { tens, units } = placeValue(n);
  const ten = tens ? `<span class="card__digit card__digit--ten">${tens}</span>` : '';
  return `<span class="card" aria-hidden="true">${ten}<span class="card__digit card__digit--unit">${units}</span></span>`;
}

/**
 * Montessori golden bead material: one golden bead, or a bar of ten golden beads.
 * (Golden like the ten-bar of lesson 1 — provisional, see pedagogy.md.)
 */
export const unitBeadHTML = () => '<span class="gb"></span>';
export const tenBarHTML = () => `<span class="ten-bar">${unitBeadHTML().repeat(10)}</span>`;

/**
 * Montessori stamp game ("markice", workbook p. 44–47): a blue stamp "10" for a ten,
 * a green stamp "1" for a unit.
 * @param {'ten'|'unit'} kind
 */
export const stampHTML = (kind) =>
  `<span class="stamp stamp--${kind}">${kind === 'ten' ? 10 : 1}</span>`;

/**
 * A number in stamps: a column of "10" stamps next to a column of "1" stamps,
 * both starting at the top (as in the workbook).
 * @param {number} n - 0–99
 */
export function stampsHTML(n) {
  const { tens, units } = placeValue(n);
  return `<span class="stamps" aria-hidden="true">
      <span class="stamps__col">${stampHTML('ten').repeat(tens)}</span>
      <span class="stamps__col">${stampHTML('unit').repeat(units)}</span>
    </span>`;
}

/* ── Stamps the child colors by tapping (stamp-color, stamp-add) ──────────────
 * Two columns of nine big stamps, "10" and "1" (workbook p. 47–54). A tap on a stamp
 * colors it and every stamp above it; a tap on the last colored one takes it back.
 * The colored counts are kept by the component as { ten, unit }.
 */

/** Stamps per column: a number up to 99. */
export const STAMP_ROWS = 9;

/** How many stamps of a column are colored after a tap on `row` (1–9). */
export const tapStamp = (colored, row) => (colored === row ? row - 1 : row);

/**
 * The 18 stamp buttons, row by row ("10" left, "1" right).
 * @param {(value: number, row: number) => string} cellLabel - aria-label of a stamp
 * @param {string} [group] - data-group of every stamp, when a component has several grids
 */
export function stampGridHTML(cellLabel, group = '') {
  const cell = (kind, row) => {
    const value = kind === 'ten' ? 10 : 1;
    return `<button type="button" class="cell stamp" data-kind="${kind}" data-row="${row}"
                    ${group ? `data-group="${group}"` : ''} aria-label="${cellLabel(value, row)}">${value}</button>`;
  };
  let html = '';
  for (let row = 1; row <= STAMP_ROWS; row++) html += cell('ten', row) + cell('unit', row);
  return html;
}

/** Colors the stamp buttons in place (no re-render: focus stays on the tapped stamp). */
export function paintStampCells(cells, colored, locked) {
  cells.forEach((cell) => {
    const on = Number(cell.dataset.row) <= colored[cell.dataset.kind];
    cell.classList.toggle(`stamp--${cell.dataset.kind}`, on);
    cell.setAttribute('aria-pressed', on);
    cell.disabled = locked;
  });
}

/** Big tappable stamps (≥ 48px): white with a grey number until colored. Width: --stamp-cell. */
export const stampGridCSS = `
  .grid {
    display: grid;
    grid-template-columns: repeat(2, var(--stamp-cell, 4.5rem));
    gap: 3px;
  }
  button.cell {
    width: 100%;
    height: auto;
    min-height: var(--touch-target-min);
    font-family: inherit;
    font-size: 1.1rem;
    font-weight: 800;
    border-radius: var(--radius-sm);
    border: 2px solid var(--color-border);
    background: var(--color-surface);
    color: var(--color-text-muted);
    cursor: pointer;
    transition: background var(--duration-fast) ease, color var(--duration-fast) ease;
  }
  /* Colored: the background is repeated here, because "button.cell" above is more
     specific than ".stamp--ten" from placeValueCSS (white text on white otherwise) */
  button.cell.stamp--ten, button.cell.stamp--unit {
    color: var(--color-on-primary);
    border-color: transparent;
  }
  button.cell.stamp--ten { background: var(--pv-ten); }
  button.cell.stamp--unit { background: var(--pv-unit); }
  button.cell:active { transform: none; }
  button.cell:disabled { opacity: 1; cursor: default; }
  button.cell:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { button.cell { transition: none; } }
`;

/**
 * Styles for the pictures, the stamps (size: --stamp-size), the golden beads (size: --gb-size) and the blue/green
 * digit inputs (`input.in--ten`, `input.in--unit`).
 * Size with --tu-size on a parent (diameter of one dot; default 8px);
 * --tu-units-gap sets the space between the lines and the dots.
 */
export const placeValueCSS = `
  .tu {
    --tu-dot: var(--tu-size, 8px);
    --tu-gap: calc(var(--tu-dot) * 0.45);
    display: inline-flex;
    align-items: flex-end;
    gap: calc(var(--tu-dot) * 0.9);
  }
  .tu--tens { height: calc(10 * var(--tu-dot) + 9 * var(--tu-gap)); }
  .tu__ten {
    width: max(3px, calc(var(--tu-dot) * 0.45));
    height: 100%;
    border-radius: 2px;
    background: var(--pv-ten);
  }
  .tu__units {
    display: flex;
    flex-direction: column;
    gap: var(--tu-gap);
    margin-inline-start: var(--tu-units-gap, calc(var(--tu-dot) * 0.3));
  }
  .tu__dot {
    width: var(--tu-dot);
    height: var(--tu-dot);
    border-radius: 50%;
    background: var(--pv-unit);
  }

  .card {
    display: inline-flex;
    border: 2px solid var(--color-border);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    font-size: clamp(1.6rem, 5vw, 2.4rem);
    font-weight: 800;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }
  .card__digit { padding: var(--space-1) var(--space-2); }
  .card__digit + .card__digit { border-inline-start: 2px solid var(--color-border); }
  .card__digit--ten { color: var(--pv-ten); }
  .card__digit--unit { color: var(--pv-unit); }

  /* Stamps: blue "10", green "1"; white text (5.0:1 and 4.6:1) */
  .stamps { display: inline-flex; align-items: flex-start; gap: 1px; }
  .stamps__col { display: flex; flex-direction: column; gap: 1px; }
  .stamp {
    display: flex;
    align-items: center;
    justify-content: center;
    width: calc(var(--stamp-size, 1.25rem) * 1.5);
    height: var(--stamp-size, 1.25rem);
    font-size: calc(var(--stamp-size, 1.25rem) * 0.55);
    font-weight: 800;
    line-height: 1;
    color: var(--color-on-primary);
    border-radius: 2px;
  }
  .stamp--ten { background: var(--pv-ten); }
  .stamp--unit { background: var(--pv-unit); }

  /* A given digit: tens blue, units green */
  .digit {
    font-size: clamp(1.6rem, 5vw, 2.25rem);
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    text-align: center;
  }
  .digit--ten { color: var(--pv-ten); }
  .digit--unit { color: var(--pv-unit); }

  /* The carried ten over the sum's tens, like the circled "1" in the workbook
     (the parent of .carry needs position: relative) */
  .carry {
    position: absolute;
    top: -0.9rem;
    left: 50%;
    transform: translateX(-50%);
    padding: 0 var(--space-1);
    border: 2px solid var(--pv-ten);
    border-radius: var(--radius-pill);
    background: var(--color-surface);
    color: var(--pv-ten);
    font-size: 0.85rem;
    font-weight: 800;
    line-height: 1.2;
    animation: carry-pop var(--duration-slow) var(--ease-bounce) both;
  }
  @keyframes carry-pop { from { opacity: 0; transform: translate(-50%, 8px) scale(0.5); } }
  @media (prefers-reduced-motion: reduce) { .carry { animation: none; } }

  /* Digit inputs: tens digit blue, units digit green ("poštujući kôd boja") */
  input.in--ten { color: var(--pv-ten); border-color: var(--pv-ten); }
  input.in--unit { color: var(--pv-unit); border-color: var(--pv-unit); }

  .gb {
    display: block;
    width: var(--gb-size, 12px);
    height: var(--gb-size, 12px);
    border-radius: 50%;
    background: var(--bead-color-10);
    box-shadow: inset 0 -2px 0 rgb(0 0 0 / 0.15);
  }
  /* A ten-bar is held together by a wire: an outline around its ten beads,
     so it never looks like ten loose beads */
  .ten-bar {
    display: inline-flex; /* only as wide as the beads, also in a table cell */
    flex-direction: column;
    gap: 1px;
    padding: 1px;
    border: 2px solid var(--gb-wire);
    border-radius: 999px;
  }
`;
